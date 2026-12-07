import axios from "axios";

const rawApiUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");
const API_BASE_URL = rawApiUrl.endsWith("/api") ? rawApiUrl : `${rawApiUrl}/api`;

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

export const setupAxiosInterceptors = (getToken) => {
  const interceptorId = axiosInstance.interceptors.request.use(async (config) => {
    const token = await getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  return () => {
    axiosInstance.interceptors.request.eject(interceptorId);
  };
};

export default axiosInstance;
