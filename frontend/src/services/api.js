
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Keep the authentication token for this browser session
let authToken = sessionStorage.getItem("nexora_token");

export const setAuthToken = (token) => {
    authToken = token;

    if (token) {
        sessionStorage.setItem("nexora_token", token);
    } else {
        sessionStorage.removeItem("nexora_token");
    }
};

// Automatically attach JWT to protected requests
api.interceptors.request.use((config) => {
    if (authToken) {
        config.headers.Authorization = `Bearer ${authToken}`;
    }

    return config;
});

export default api;
