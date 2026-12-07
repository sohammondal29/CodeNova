import mongoose from "mongoose";
import { customAlphabet } from "nanoid";
import { chatClient, streamClient } from "../lib/stream.js";
import {
  completeSession,
  expireStaleSessions,
  isSessionExpired,
} from "../lib/sessionLifecycle.js";
import Session from "../models/Session.js";

const generateCallCode = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 8);

async function generateUniqueCallId() {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = `CN-${generateCallCode()}`;
    const existing = await Session.exists({ callId: candidate });
    if (!existing) return candidate;
  }

  throw new Error("Failed to generate a unique call ID");
}

function getIdString(entity) {
  if (!entity) return null;
  return entity._id ? entity._id.toString() : entity.toString();
}

function isSessionMember(session, userId) {
  if (!userId) return false;
  const userIdStr = userId.toString();
  return (
    getIdString(session.host) === userIdStr ||
    getIdString(session.participant) === userIdStr
  );
}

function sanitizeSessionForUser(session, userId) {
  const sessionObj = session.toObject ? session.toObject() : { ...session };
  // Keep callId private until a user is verified as host or participant
  if (!isSessionMember(session, userId)) {
    delete sessionObj.callId;
  }
  return sessionObj;
}

async function assignParticipantAndSyncChat(session, userId, clerkId) {
  if (session.status !== "active") {
    return { errorStatus: 400, message: "Cannot join a completed session" };
  }

  if (isSessionExpired(session)) {
    await completeSession(session._id);
    return { errorStatus: 400, message: "Session has expired" };
  }

  if (session.host.toString() === userId.toString()) {
    return { errorStatus: 400, message: "Host cannot join their own session as participant" };
  }

  if (session.participant) {
    if (session.participant.toString() === userId.toString()) {
      return { session };
    }
    return { errorStatus: 409, message: "Session is full" };
  }

  const updatedSession = await Session.findOneAndUpdate(
    { _id: session._id, status: "active", participant: null },
    { participant: userId },
    { new: true }
  );

  if (!updatedSession) {
    return { errorStatus: 409, message: "Session is full" };
  }

  const channel = chatClient.channel("messaging", updatedSession.callId);
  await channel.addMembers([clerkId]);

  return { session: updatedSession };
}

export async function createSession(req, res) {
  try {
    const { problem, difficulty } = req.body;
    const userId = req.user._id;
    const clerkId = req.user.clerkId;

    if (!problem || !difficulty) {
      return res.status(400).json({ message: "Problem and difficulty are required" });
    }

    // generate a unique call id for stream video & session access control
    const callId = await generateUniqueCallId();

    // create session in db
    const session = await Session.create({ problem, difficulty, host: userId, callId });

    // create stream video call
    await streamClient.video.call("default", callId).getOrCreate({
      data: {
        created_by_id: clerkId,
        custom: { problem, difficulty, sessionId: session._id.toString() },
      },
    });

    // chat messaging
    const channel = chatClient.channel("messaging", callId, {
      name: `${problem} Session`,
      created_by_id: clerkId,
      members: [clerkId],
    });

    await channel.create();

    res.status(201).json({ session });
  } catch (error) {
    console.log("Error in createSession controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getActiveSessions(_, res) {
  try {
    await expireStaleSessions();

    const sessions = await Session.find({ status: "active" })
      .select("-callId")
      .populate("host", "name profileImage email clerkId")
      .populate("participant", "name profileImage email clerkId")
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ sessions });
  } catch (error) {
    console.log("Error in getActiveSessions controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getMyRecentSessions(req, res) {
  try {
    const userId = req.user._id;

    // get sessions where user is either host or participant
    const sessions = await Session.find({
      status: "completed",
      $or: [{ host: userId }, { participant: userId }],
    })
      .select("-callId")
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ sessions });
  } catch (error) {
    console.log("Error in getMyRecentSessions controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getSessionById(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Session not found" });
    }

    const session = await Session.findById(id)
      .populate("host", "name email profileImage clerkId")
      .populate("participant", "name email profileImage clerkId");

    if (!session) return res.status(404).json({ message: "Session not found" });

    if (session.status === "active" && isSessionExpired(session)) {
      const completed = await completeSession(session._id);
      if (completed) {
        session.status = "completed";
      }
    }

    res.status(200).json({ session: sanitizeSessionForUser(session, req.user._id) });
  } catch (error) {
    console.log("Error in getSessionById controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function joinSession(req, res) {
  try {
    const { id } = req.params;
    const rawCallId = req.body?.callId;
    const normalizedCallId = typeof rawCallId === "string" ? rawCallId.trim() : "";
    const userId = req.user._id;
    const clerkId = req.user.clerkId;

    if (!normalizedCallId) {
      return res.status(400).json({ message: "Call ID is required to join this session" });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Session not found" });
    }

    const session = await Session.findById(id);

    if (!session) return res.status(404).json({ message: "Session not found" });

    if (session.callId.toUpperCase() !== normalizedCallId.toUpperCase()) {
      return res.status(403).json({ message: "Invalid Call ID" });
    }

    const result = await assignParticipantAndSyncChat(session, userId, clerkId);
    if (result.errorStatus) {
      return res.status(result.errorStatus).json({ message: result.message });
    }

    res.status(200).json({ session: result.session });
  } catch (error) {
    console.log("Error in joinSession controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function joinSessionByCallId(req, res) {
  try {
    const rawCallId = req.body?.callId;
    const normalizedCallId = typeof rawCallId === "string" ? rawCallId.trim() : "";
    const userId = req.user._id;
    const clerkId = req.user.clerkId;

    if (!normalizedCallId) {
      return res.status(400).json({ message: "Call ID is required" });
    }

    const session = await Session.findOne({
      callId: { $in: [normalizedCallId, normalizedCallId.toUpperCase()] },
    });

    if (!session) {
      return res.status(404).json({ message: "Invalid Call ID. No session found." });
    }

    const result = await assignParticipantAndSyncChat(session, userId, clerkId);
    if (result.errorStatus) {
      return res.status(result.errorStatus).json({ message: result.message });
    }

    res.status(200).json({ session: result.session });
  } catch (error) {
    console.log("Error in joinSessionByCallId controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function endSession(req, res) {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Session not found" });
    }

    const session = await Session.findById(id);

    if (!session) return res.status(404).json({ message: "Session not found" });

    const expired = isSessionExpired(session);
    const isHost = getIdString(session.host) === userId.toString();
    const isParticipant = getIdString(session.participant) === userId.toString();

    // Only the host can manually end early; once expired, either member can finalize
    if (!expired && !isHost) {
      return res.status(403).json({ message: "Only the host can end the session" });
    }

    if (expired && !isHost && !isParticipant) {
      return res.status(403).json({ message: "Only session members can end this session" });
    }

    // check if session is already completed
    if (session.status === "completed") {
      if (expired) {
        return res.status(200).json({ session, message: "Session ended successfully" });
      }
      return res.status(400).json({ message: "Session is already completed" });
    }

    const completedSession = await completeSession(session._id);

    if (!completedSession) {
      const latestSession = await Session.findById(id);
      if (expired) {
        return res.status(200).json({
          session: latestSession || session,
          message: "Session ended successfully",
        });
      }
      return res.status(400).json({ message: "Session is already completed" });
    }

    res.status(200).json({ session: completedSession, message: "Session ended successfully" });
  } catch (error) {
    console.log("Error in endSession controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
