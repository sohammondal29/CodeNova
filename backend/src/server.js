import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

import { serve } from "inngest/express";
import { clerkMiddleware } from "@clerk/express";

import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";
import { inngest, functions } from "./lib/inngest.js";
import {
  expireStaleSessions,
  setSocketServer,
} from "./lib/sessionLifecycle.js";
import {
  connectRedis,
  getRoomSnapshot,
  scheduleRoomSnapshotUpdate,
  updateRoomSnapshot,
} from "./lib/redis.js";
import Session from "./models/Session.js";

import chatRoutes from "./routes/chatRoutes.js";
import sessionRoutes from "./routes/sessionRoute.js";
import codeRoutes from "./routes/codeRoutes.js";

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [
  "http://localhost:5173",
  "https://codenova-soham.vercel.app",
  ENV.CLIENT_URL,
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
};

app.use(express.json());
app.use(cors(corsOptions));
app.use(clerkMiddleware());

app.get("/", (req, res) => {
  res.status(200).send("CodeNova backend is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({ msg: "API is up and running" });
});

app.use("/api/inngest", serve({ client: inngest, functions }));
app.use("/api/chat", chatRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/code", codeRoutes);

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: corsOptions,
});

setSocketServer(io);

io.on("connection", (socket) => {
  console.log("USER CONNECTED:", socket.id);
  const pendingJoinByRoom = new Map();

  const ensureJoinedRoom = async (roomId) => {
    if (!roomId || typeof roomId !== "string") return false;
    if (socket.rooms.has(roomId)) return true;

    const pendingJoin = pendingJoinByRoom.get(roomId);
    if (pendingJoin) {
      await pendingJoin;
    }

    return socket.rooms.has(roomId);
  };

  socket.on("join-room", async (roomId) => {
    if (!roomId || typeof roomId !== "string") return;

    const joinTask = (async () => {
      try {
        const activeSession = await Session.exists({
          callId: roomId,
          status: "active",
        });
        if (!activeSession) return;

        socket.join(roomId);
        console.log(`Socket ${socket.id} joined room ${roomId}`);

        const snapshot = await getRoomSnapshot(roomId);
        if (snapshot) {
          socket.emit("room-state", snapshot);
        }
      } catch (error) {
        console.error("Error joining socket room:", error.message);
      }
    })();

    pendingJoinByRoom.set(roomId, joinTask);
    try {
      await joinTask;
    } finally {
      if (pendingJoinByRoom.get(roomId) === joinTask) {
        pendingJoinByRoom.delete(roomId);
      }
    }
  });

  socket.on("code-change", async ({ roomId, code, language } = {}) => {
    if (!(await ensureJoinedRoom(roomId))) return;

    socket.to(roomId).emit("receive-code", { code, language });
    scheduleRoomSnapshotUpdate(roomId, { code, language });
  });

  socket.on("output-change", async ({ roomId, output } = {}) => {
    if (!(await ensureJoinedRoom(roomId))) return;

    socket.to(roomId).emit("receive-output", { output });
    void updateRoomSnapshot(roomId, { output });
  });

  socket.on("disconnect", () => {
    console.log("USER DISCONNECTED:", socket.id);
  });
});

const startServer = async () => {
  try {
    await connectDB();
    await connectRedis();
    await expireStaleSessions();

    setInterval(expireStaleSessions, 15 * 1000);

    httpServer.listen(ENV.PORT, () => {
      console.log("Server running on port:", ENV.PORT);
    });
  } catch (error) {
    console.error("💥 Error starting the server", error);
  }
};

startServer();
