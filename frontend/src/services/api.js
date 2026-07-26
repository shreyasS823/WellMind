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

// ================= BEHAVIORAL =================

// Computes behavioral risk for a user
export const computeBehavioralRisk = (userId) =>
  api.post(`/behavioral/compute/${userId}`);

// ================= CONVERSATION =================

// Create a new chat session
export const startSession = () =>
  api.post("/conversation/sessions");

// Send a message
export const sendMessage = (data) =>
  api.post("/conversation/messages", data);

// Load previous messages
export const getSessionHistory = (sessionId) =>
  api.get(`/conversation/sessions/${sessionId}`);

// ================= EXPORT =================

export default api;