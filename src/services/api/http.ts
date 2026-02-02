import axios from "axios";
import { LoginUser } from "../zustand";
import { refreshToken } from "./auth.api";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

http.interceptors.request.use(function (config) {
  const session = LoginUser.getState().user;
  const token = session?.token;
  console.log("TOKEN:", token);
  // ПОТОМ УБРАТЬ
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const store = LoginUser.getState();
    const user = store.user;

    if (
      error.response?.status === 401 &&
      user?.refreshToken &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        const res = await refreshToken(user.refreshToken);
        store.setUser(res.data);
        originalRequest.headers.Authorization = `Bearer ${res.data.token}`;

        return http(originalRequest);
      } catch {
        LoginUser.getState().clearUser();
        window.location.href = "/auth/login";
      }
    }
    return Promise.reject(error);
  }
);
export default http;
