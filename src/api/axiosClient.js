import axios from "axios";
import { isTokenExpired } from "../utils/authUtil";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});

// request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("coursetoken");

     if (!token || isTokenExpired(token)) {
      localStorage.removeItem("coursetoken");
      window.location.href = "/login";
      return Promise.reject("Token expired or missing");
    }

    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem("coursetoken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;