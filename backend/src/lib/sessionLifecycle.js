import Session from "../models/Session.js";
import { deleteRoomSnapshot } from "./redis.js";
import { chatClient, streamClient } from "./stream.js";

export const SESSION_DURATION_MS = 60 * 60 * 1000; // 60 minutes

let ioInstance = null;

export function setSocketServer(io) {
  ioInstance = io;
}

export function isSessionExpired(session, now = Date.now()) {
  if (!session?.createdAt) return false;
  return now - new Date(session.createdAt).getTime() >= SESSION_DURATION_MS;
}

export async function completeSession(sessionId) {
  const completedSession = await Session.findOneAndUpdate(
    { _id: sessionId, status: "active" },
    { status: "completed" },
    { new: true }
  );

  if (!completedSession) {
    return null;
  }

  // Delete Stream resources independently so one failure cannot leave session active in DB
  try {
    const call = streamClient.video.call("default", completedSession.callId);
    await call.delete({ hard: true });
  } catch (error) {
    console.error("Error deleting Stream video call:", error.message);
  }

  try {
    const channel = chatClient.channel("messaging", completedSession.callId);
    await channel.delete();
  } catch (error) {
    console.error("Error deleting Stream chat channel:", error.message);
  }

  if (ioInstance && completedSession.callId) {
    ioInstance.to(completedSession.callId).emit("session-ended", {
      sessionId: completedSession._id.toString(),
    });
  }

  await deleteRoomSnapshot(completedSession.callId);

  return completedSession;
}

export async function expireStaleSessions() {
  try {
    const cutoff = new Date(Date.now() - SESSION_DURATION_MS);
    const expiredSessions = await Session.find({
      status: "active",
      createdAt: { $lte: cutoff },
    }).select("_id");

    for (const expiredSession of expiredSessions) {
      await completeSession(expiredSession._id);
    }
  } catch (error) {
    console.error("Error expiring stale sessions:", error.message);
  }
}
