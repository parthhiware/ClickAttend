import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const client = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});

// Separate Axios instance for refreshing tokens
const refreshClient = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});

// Store access token in memory
let accessToken = null;

export const setAccessToken = (token) => {
    accessToken = token;
};

export const getAccessToken = () => {
    return accessToken;
};

// Attach access token to every request
client.interceptors.request.use(
    (config) => {
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Refresh token handling
let refreshPromise = null;

const fetchNewAccessToken = async () => {
    const response = await refreshClient.post("user/auth/refresh_token/");

    const newAccessToken = response.data.access_token;

    setAccessToken(newAccessToken);

    return newAccessToken;
};

client.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url.includes("user/auth/login/") &&
            !originalRequest.url.includes("refresh_token/")
        ) {
            originalRequest._retry = true;

            try {
                if (!refreshPromise) {
                    refreshPromise = fetchNewAccessToken().finally(() => {
                        refreshPromise = null;
                    });
                }

                await refreshPromise;

                return client(originalRequest);

            } catch (refreshError) {
                setAccessToken(null);
                // console.error("Token refresh failed:", refreshError);
                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default client;
