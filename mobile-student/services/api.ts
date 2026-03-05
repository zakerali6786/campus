import axios from "axios";
import { Platform } from "react-native";
import {
  getAccessToken,
  getRefreshToken,
  saveTokens,
  clearTokens,
} from "./tokenService";

const BASE_URL =
  Platform.OS === "android" || Platform.OS === "ios"
    ? "http://172.17.21.169:5000/api"
    : "http://localhost:5000/api";

console.log("Using API:", BASE_URL);

export const api = axios.create({
  baseURL: BASE_URL,
});

// Attach access token automatically
api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const refreshToken = await getRefreshToken();

      if (!refreshToken) {
        await clearTokens();
        return Promise.reject(error);
      }

      try {
        const res = await axios.post(
          `${BASE_URL}/auth/refresh`,
          { refreshToken }
        );

        await saveTokens(
          res.data.accessToken,
          res.data.refreshToken
        );

        originalRequest.headers.Authorization =
          `Bearer ${res.data.accessToken}`;

        return api(originalRequest);
      } catch (err) {
        await clearTokens();
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);