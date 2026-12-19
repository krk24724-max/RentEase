// Import Axios Library
import axios from "axios";

// Create Axios Instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Create Product Image URL
export const getImageUrl = (imagePath) => {
  if (!imagePath) return "";

  // Return Cloudinary URL Directly
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  // Convert Windows Backslashes to Forward Slashes
  const cleanPath = imagePath.replace(/\\/g, "/");

  // Return Local Backend Image URL
  return `${import.meta.env.VITE_BACKEND_URL}/${cleanPath}`;
};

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
