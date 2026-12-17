// Import Axios Library
import axios from "axios";

// Create Axios Instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Add Request Interceptor
API.interceptors.request.use((config) => {
  // Get JWT Token from Local Storage
  const token = localStorage.getItem("token");

  // Attach Token to Request
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Return Updated Request
  return config;
});

// Export API
export default API;