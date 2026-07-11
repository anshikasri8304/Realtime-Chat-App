import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const api = axios.create({ baseURL: `${API_URL}/api`, timeout: 8000 });

export const fetchMessages = async () => {
  try {
    const res = await api.get("/messages");
    return { data: res.data, error: null };
  } catch (err) {
    return { data: [], error: "Could not load chat history." };
  }
};

export const sendMessage = async (username, text) => {
  try {
    const res = await api.post("/messages", { username, text });
    return { data: res.data, error: null };
  } catch (err) {
    return { data: null, error: "Failed to send message." };
  }
};