import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("wellmind_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ================= AUTH =================

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const getProfile = () =>
  api.get("/auth/profile");

// ================= MOOD =================

export const logMood = (data) =>
  api.post("/mood", data);

export const getMoodHistory = () =>
  api.get("/mood/history");

export const getAverageMood = (days = 7) =>
  api.get("/mood/average", {
    params: { days },
  });

// ================= EXPORT =================

export default api;