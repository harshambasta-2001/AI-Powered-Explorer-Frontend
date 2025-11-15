import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000"; // your FastAPI backend URL

const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  // The backend expects the token in a header named 'token'
  if (token) config.headers.token = token;
  return config;
});

export default axiosInstance;
