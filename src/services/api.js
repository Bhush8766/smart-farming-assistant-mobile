
import axios from "axios";
import { getToken } from "../utils/storage";

// Backend API URL
const API_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  "http://10.0.2.2:5000/api";

// Create Axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Automatically attach JWT token
api.interceptors.request.use(
  async (config) => {
    const token = await getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.log(
        "API Error:",
        error.response.status,
        error.response.data
      );
    } else {
      console.log("Network Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;