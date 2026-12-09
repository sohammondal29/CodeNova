import { io } from "socket.io-client";

/**
 * Resolves the Socket.IO server URL, preferring VITE_SOCKET_URL, then the
 * origin derived from an HTTP(S) VITE_API_URL, and finally the production URL.
 */
function resolveSocketUrl() {
  const configuredSocketUrl = import.meta.env.VITE_SOCKET_URL?.trim();
  if (configuredSocketUrl) {
    return configuredSocketUrl;
  }

  const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
  if (configuredApiUrl && /^https?:\/\//i.test(configuredApiUrl)) {
    return configuredApiUrl.replace(/\/api\/?$/, "");
  }

  return "https://codenova-rmy8.onrender.com/";
}

const SOCKET_URL = resolveSocketUrl();

export const socket = io(SOCKET_URL, {
  autoConnect: true,
});
