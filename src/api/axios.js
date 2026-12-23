
import axios from "axios";

const api = axios.create({
  baseURL: "/backend",
});

let pendingRequests = 0;

const notifyLoading = () => {
  window.dispatchEvent(
    new CustomEvent("api-loading", {
      detail: pendingRequests > 0,
    }),
  );
};

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    pendingRequests++;
    notifyLoading();

    return config;
  },
  (error) => {
    pendingRequests = Math.max(0, pendingRequests - 1);
    notifyLoading();

    return Promise.reject(error);
  },
);

const finishRequest = () => {
  pendingRequests = Math.max(0, pendingRequests - 1);
  notifyLoading();
};

api.interceptors.response.use(
  (response) => {
    finishRequest();
    return response;
  },
  (error) => {
    finishRequest();
    return Promise.reject(error);
  },
);

export default api;
