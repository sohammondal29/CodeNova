import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import { sessionJoinRateLimit } from "../middleware/rateLimit.js";
import {
  createSession,
  endSession,
  getActiveSessions,
  getMyRecentSessions,
  getSessionById,
  joinSession,
  joinSessionByCallId,
} from "../controllers/sessionController.js";

const router = express.Router();

router.post("/", protectRoute, createSession);
router.get("/active", protectRoute, getActiveSessions);
router.get("/my-recent", protectRoute, getMyRecentSessions);
router.post("/join", protectRoute, sessionJoinRateLimit, joinSessionByCallId);

router.get("/:id", protectRoute, getSessionById);
router.post("/:id/join", protectRoute, sessionJoinRateLimit, joinSession);
router.post("/:id/end", protectRoute, endSession);

export default router;
       