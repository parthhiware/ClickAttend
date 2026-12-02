import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import client, { setAccessToken } from "../utils/client";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Get a new access token using refresh_token cookie
        const { data: tokenData } = await client.post(
          "/user/auth/refresh_token/",
        );

        if (!tokenData.access_token || !tokenData.user?.role) {
          throw new Error("Refresh response is missing session user data");
        }

        setAccessToken(tokenData.access_token);
        setUserData(tokenData.user);
        setIsAuthenticated(true);
      } catch (error) {
        setAccessToken(null);
        setUserData(null);
        setIsAuthenticated(false);
        if (error.response?.status !== 401) {
          console.error(
            "Session restoration failed:",
            error.response?.data?.error || error.message,
          );
        }
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const handleSignin = async (email, password) => {
    try {
      const { data: userData } = await client.post("/user/auth/login/", {
        email,
        password,
      });
      if (userData.access_token) {
        setAccessToken(userData.access_token);
        setUserData(userData.user_data);
        setIsAuthenticated(true);

        const role = userData.user_data.role;

        if (role === "STUDENT") {
          navigate("/student", { replace: true });
        } else if (role === "TEACHER") {
          navigate("/teacher", { replace: true });
        } else if (role === "MANAGEMENT") {
          navigate("/management", { replace: true });
        }
      }
      return userData;
    } catch (error) {
      console.error(
        "Login failed:",
        error.response?.data?.error ||
          error.response?.data?.message ||
          error.message,
      );
      return {
        success: false,
        message:
          error.response?.data?.error ||
          error.response?.data?.message ||
          "Login failed",
      };
    }
  };

  const handleLogout = async () => {
    try {
      await client.post("user/auth/logout/");
    } catch (error) {
      console.error(
        "Logout request failed:",
        error.response?.data?.detail ||
          error.response?.data?.error ||
          error.message,
      );
    } finally {
      setAccessToken(null);
      setUserData(null);
      setIsAuthenticated(false);
      navigate("/login", { replace: true });
    }
  };
  return (
    <AuthContext.Provider
      value={{
        userData,
        isAuthenticated,
        handleSignin,
        handleLogout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
