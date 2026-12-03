
import axios from "axios";
import { getToken } from "../utils/storage";

// Backend API URL
const API_URL = process.env.EXPO_PUBLIC_API_URL;

if (!API_URL) {
  console.warn("EXPO_PUBLIC_API_URL is missing from .env");
}

// Create Axios instance
const api = axios.create({
  baseURL: API_URL || "http://10.0.2.2:5000/api",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Automatically attach JWT token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await getToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    } catch (error) {
      console.log("Token Error:", error.message);
      return config;
    }
  },
  (error) => Promise.reject(error)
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
    } else if (error.request) {
      console.log("Network Error: Cannot reach backend server");
      console.log("API URL:", error.config?.baseURL || API_URL);
      console.log("Error details:", error.message);
    } else {
      console.log("Request Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
