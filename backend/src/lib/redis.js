import { Redis as UpstashRedis } from "@upstash/redis";
import { createClient } from "redis";
import { ENV } from "./env.js";

const SNAPSHOT_TTL_SECONDS = 2 * 60 * 60; // 2 hours
const SNAPSHOT_DEBOUNCE_MS = 800;

let hasConnectedTcpOnce = false;
let lastTcpStartupError = null;
let upstashAvailable = Boolean(
  ENV.UPSTASH_REDIS_REST_URL && ENV.UPSTASH_REDIS_REST_TOKEN
);

const pendingSnapshots = new Map();

function getRoomSnapshotKey(roomId) {
  return `session:room:${roomId}:snapshot`;
}

function formatRedisError(error) {
  if (!error) return "Unknown Redis error";
  if (error.message) return error.message;
  if (error.code) return error.code;
  if (Array.isArray(error.errors) && error.errors.length > 0) {
    return error.errors.map((e) => e.message || e.code).filter(Boolean).join("; ");
  }
  return String(error);
}

export const upstashRedis = upstashAvailable
  ? new UpstashRedis({
      url: ENV.UPSTASH_REDIS_REST_URL,
      token: ENV.UPSTASH_REDIS_REST_TOKEN,
      retry: { retries: 2 },
    })
  : null;

// Keep raw strings intact so editor contents like "1234" or "{}" are not auto-parsed by @upstash/redis.
const upstashSnapshotRedis = upstashAvailable
  ? new UpstashRedis({
      url: ENV.UPSTASH_REDIS_REST_URL,
      token: ENV.UPSTASH_REDIS_REST_TOKEN,
      automaticDeserialization: false,
      retry: { retries: 2 },
    })
  : null;

export function isUpstashAvailable() {
  return Boolean(upstashRedis && upstashAvailable);
}

export const tcpRedis =
  !upstashRedis && ENV.REDIS_URL
    ? createClient({
        url: ENV.REDIS_URL,
        socket: {
          connectTimeout: 3000,
          reconnectStrategy: (retries) => {
            if (!hasConnectedTcpOnce && retries >= 2) {
              return new Error(
                lastTcpStartupError
                  ? formatRedisError(lastTcpStartupError)
                  : "Redis server unavailable at startup"
              );
            }
            return Math.min(retries * 200, 3000);
          },
        },
      })
    : null;

if (tcpRedis) {
  tcpRedis.on("error", (error) => {
    if (!hasConnectedTcpOnce) {
      lastTcpStartupError = error;
      return;
    }
    console.error("Redis error:", formatRedisError(error));
  });
}

export const redis = upstashRedis || tcpRedis;

function hasActiveRedis() {
  return Boolean((upstashSnapshotRedis && upstashAvailable) || tcpRedis?.isReady);
}

function buildSnapshotFields({ code, language, output } = {}) {
  const fields = {};

  if (typeof code === "string") {
    fields.code = code;
  }

  if (typeof language === "string" && language.trim()) {
    fields.language = language;
  }

  if (output !== undefined) {
    fields.output = JSON.stringify(output);
  }

  return fields;
}

async function writeSnapshotFields(roomId, fields) {
  if (!hasActiveRedis() || !fields || Object.keys(fields).length === 0) return;

  const payload = { ...fields, updatedAt: String(Date.now()) };
  const key = getRoomSnapshotKey(roomId);

  try {
    if (upstashSnapshotRedis && upstashAvailable) {
      const pipeline = upstashSnapshotRedis.pipeline();
      pipeline.hset(key, payload);
      pipeline.expire(key, SNAPSHOT_TTL_SECONDS);
      await pipeline.exec();
      return;
    }

    if (tcpRedis?.isReady) {
      await tcpRedis.multi().hSet(key, payload).expire(key, SNAPSHOT_TTL_SECONDS).exec();
    }
  } catch (error) {
    console.error("Error saving room snapshot to Redis:", formatRedisError(error));
  }
}

async function flushPendingSnapshot(roomId) {
  const pending = pendingSnapshots.get(roomId);
  if (!pending) return;

  clearTimeout(pending.timer);
  pendingSnapshots.delete(roomId);
  await writeSnapshotFields(roomId, pending.fields);
}

/**
 * Verifies Upstash REST connectivity or connects the optional TCP Redis fallback at startup.
 */
export async function connectRedis() {
  if (upstashRedis) {
    upstashAvailable = true;
    try {
      await upstashRedis.ping();
      console.log("✅ Connected to Upstash Redis");
    } catch (error) {
      console.warn(
        `⚠️ Upstash Redis startup ping failed (${formatRedisError(error)}); will keep trying Upstash requests`
      );
    }
    return;
  }

  if (!tcpRedis || tcpRedis.isOpen) return;

  try {
    await tcpRedis.connect();
    hasConnectedTcpOnce = true;
    console.log("✅ Connected to Redis");
  } catch (error) {
    console.warn(
      `⚠️ Redis unavailable (${formatRedisError(error)}); continuing without room snapshot cache`
    );
  }
}

/**
 * Loads the persisted editor snapshot (code, language, output) for an active room.
 */
function normalizeHashResult(raw) {
  if (!raw) return null;

  if (Array.isArray(raw)) {
    const result = {};
    for (let i = 0; i + 1 < raw.length; i += 2) {
      result[raw[i]] = raw[i + 1];
    }
    return Object.keys(result).length > 0 ? result : null;
  }

  return Object.keys(raw).length > 0 ? raw : null;
}

export async function getRoomSnapshot(roomId) {
  if (!roomId || typeof roomId !== "string" || !hasActiveRedis()) return null;

  await flushPendingSnapshot(roomId);

  try {
    const rawResult =
      upstashSnapshotRedis && upstashAvailable
        ? await upstashSnapshotRedis.hgetall(getRoomSnapshotKey(roomId))
        : await tcpRedis.hGetAll(getRoomSnapshotKey(roomId));

    const raw = normalizeHashResult(rawResult);
    if (!raw) return null;

    const snapshot = {};

    if (typeof raw.code === "string") {
      snapshot.code = raw.code;
    }

    if (typeof raw.language === "string") {
      snapshot.language = raw.language;
    }

    if (typeof raw.output === "string") {
      try {
        snapshot.output = JSON.parse(raw.output);
      } catch {
        // Ignore malformed cached output
      }
    }

    return Object.keys(snapshot).length > 0 ? snapshot : null;
  } catch (error) {
    console.error("Error reading room snapshot from Redis:", formatRedisError(error));
    return null;
  }
}

/**
 * Debounces frequent editor keystroke writes while merging fields for that room.
 */
export function scheduleRoomSnapshotUpdate(roomId, patch = {}) {
  if (!roomId || typeof roomId !== "string" || !hasActiveRedis()) return;

  const fields = buildSnapshotFields(patch);
  if (Object.keys(fields).length === 0) return;

  const existing = pendingSnapshots.get(roomId);
  if (existing) {
    clearTimeout(existing.timer);
    Object.assign(existing.fields, fields);
    existing.timer = setTimeout(() => {
      void flushPendingSnapshot(roomId);
    }, SNAPSHOT_DEBOUNCE_MS);
    return;
  }

  const entry = {
    fields,
    timer: setTimeout(() => {
      void flushPendingSnapshot(roomId);
    }, SNAPSHOT_DEBOUNCE_MS),
  };
  pendingSnapshots.set(roomId, entry);
}

/**
 * Flushes pending debounced fields and saves the snapshot patch immediately.
 */
export async function updateRoomSnapshot(roomId, patch = {}) {
  if (!roomId || typeof roomId !== "string" || !hasActiveRedis()) return;

  const fields = buildSnapshotFields(patch);
  const pending = pendingSnapshots.get(roomId);
  if (pending) {
    clearTimeout(pending.timer);
    pendingSnapshots.delete(roomId);
    await writeSnapshotFields(roomId, { ...pending.fields, ...fields });
    return;
  }

  await writeSnapshotFields(roomId, fields);
}

/**
 * Clears pending snapshot timers and removes a room's cached snapshot when completed.
 */
export async function deleteRoomSnapshot(roomId) {
  if (!roomId || typeof roomId !== "string") return;

  const pending = pendingSnapshots.get(roomId);
  if (pending) {
    clearTimeout(pending.timer);
    pendingSnapshots.delete(roomId);
  }

  if (!hasActiveRedis()) return;

  try {
    if (upstashSnapshotRedis && upstashAvailable) {
      await upstashSnapshotRedis.del(getRoomSnapshotKey(roomId));
      return;
    }

    if (tcpRedis?.isReady) {
      await tcpRedis.del(getRoomSnapshotKey(roomId));
    }
  } catch (error) {
    console.error("Error deleting room snapshot from Redis:", formatRedisError(error));
  }
}
