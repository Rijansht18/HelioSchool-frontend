// src/auth/AuthContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import axios from "axios";
import { API_BASE_URL } from "../../utils/hostURL";

const AuthContext = createContext(null);

const BASE_URL = `${API_BASE_URL}`;

const STORAGE_KEY = "helioschool_admin_user";
const TOKEN_KEY = "helioschool_token"; // Consistent token key

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null); // ADD TOKEN STATE
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("🔄 AuthProvider mounting...");

    // Load user AND token from localStorage
    const savedUser = localStorage.getItem(STORAGE_KEY);
    const savedToken = localStorage.getItem(TOKEN_KEY);

    console.log("📦 Loading from localStorage:", {
      hasUser: !!savedUser,
      hasToken: !!savedToken,
    });

    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setToken(savedToken); // SET TOKEN STATE

        // Set axios default header
        axios.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
        console.log("✅ Auth loaded from localStorage");
      } catch (err) {
        console.error("❌ Failed to parse saved auth:", err);
        clearAuth();
      }
    } else {
      console.log("ℹ️ No saved auth found");
    }

    setLoading(false);
  }, []);

  // Clear all auth data
  const clearAuth = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TOKEN_KEY);
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
    setToken(null);
    setError(null);
    console.log("🧹 Auth cleared");
  };

  // Persist user AND token
  const persistAuth = (userData, authToken) => {
    console.log("💾 Persisting auth:", {
      user: userData?.email,
      tokenLength: authToken?.length,
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    localStorage.setItem(TOKEN_KEY, authToken);
    axios.defaults.headers.common["Authorization"] = `Bearer ${authToken}`;

    setUser(userData);
    setToken(authToken); // UPDATE TOKEN STATE
    setError(null);
  };

  const login = async (payload) => {
    setError(null);

    try {
      console.log("🔐 Attempting login...", { email: payload.email });
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        {
          email: payload.email,
          password: payload.password,
        },
      );

      // Check if response indicates failure
      if (response.data.success === false) {
        const errorMsg = response.data.error || "Login failed";
        console.error("❌ Login failed - backend returned error:", errorMsg);
        setError(errorMsg);
        throw new Error(errorMsg);
      }

      const { user: userData, token: authToken } = response.data;

      if (!authToken) {
        throw new Error("No authentication token received");
      }

      if (!userData) {
        throw new Error("No user data received");
      }

      console.log("✅ Login successful:", {
        user: userData.email,
        token: authToken.substring(0, 20) + "...",
      });

      persistAuth(userData, authToken);
      return userData;
    } catch (err) {
      console.error("❌ Login failed:", err);
      let errorMessage = "Login failed";

      if (axios.isAxiosError(err)) {
        if (err.response) {
          // Backend returns error in 'error' field, not 'message'
          errorMessage =
            err.response.data?.error ||
            err.response.data?.message ||
            "Invalid credentials";
          console.error("❌ Backend error response:", {
            status: err.response.status,
            data: err.response.data,
          });
        } else if (err.request) {
          errorMessage = "Network error. Please check your connection.";
          console.error(
            "❌ Network error - no response received:",
            err.request,
          );
        }
      } else if (err.message) {
        // Use the error message if it's already set
        errorMessage = err.message;
      }

      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const logout = async () => {
    console.log("🚪 Logging out...");

    try {
      // Call backend logout endpoint
      if (token) {
        await axios.post(
          `${BASE_URL}/api/auth/logout`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }
    } catch (error) {
      console.error("Logout API error:", error);
      // Continue with logout even if API call fails
    } finally {
      // Clear auth data regardless of API call result
      clearAuth();
    }
  };

  const value = useMemo(
    () => ({
      user,
      token, // EXPOSE TOKEN
      login,
      logout,
      loading,
      error,
      api: axios,
      isAuthenticated: !!user && !!token, // Use both user AND token
    }),
    [user, token, loading, error], // Include token in dependencies
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
