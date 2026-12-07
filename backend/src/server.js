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
import Session from "./models/Session.js";

import chatRoutes from "./routes/chatRoutes.js";
import sessionRoutes from "./routes/sessionRoute.js";
import codeRoutes from "./routes/codeRoutes.js";

const app = express();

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

  socket.on("join-room", async (roomId) => {
    try {
      if (!roomId || typeof roomId !== "string") return;

      const activeSession = await Session.exists({
        callId: roomId,
        status: "active",
      });
      if (!activeSession) return;

      socket.join(roomId);
      console.log(`Socket ${socket.id} joined room ${roomId}`);
    } catch (error) {
      console.error("Error joining socket room:", error.message);
    }
  });

  socket.on("code-change", ({ roomId, code, language }) => {
    socket.to(roomId).emit("receive-code", { code, language });
  });

  socket.on("output-change", ({ roomId, output }) => {
    socket.to(roomId).emit("receive-output", { output });
  });

  socket.on("disconnect", () => {
    console.log("USER DISCONNECTED:", socket.id);
  });
});

const startServer = async () => {
  try {
    await connectDB();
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
