// src/auth/AuthContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { z } from "zod";
import axios from "axios";

const AuthContext = createContext(null);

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
      hasToken: !!savedToken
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
      tokenLength: authToken?.length 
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
      console.log("🔐 Attempting login...");
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: payload.email,
        password: payload.password,
      });

      const { user: userData, token: authToken } = response.data;
      
      if (!authToken) {
        throw new Error("No authentication token received");
      }

      console.log("✅ Login successful:", { 
        user: userData.email, 
        token: authToken.substring(0, 20) + "..." 
      });
      
      persistAuth(userData, authToken);
      return userData;
    } catch (err) {
      console.error("❌ Login failed:", err);
      let errorMessage = "Login failed";
      
      if (axios.isAxiosError(err)) {
        if (err.response) {
          errorMessage = err.response.data?.message || "Invalid credentials";
        } else if (err.request) {
          errorMessage = "Network error. Please check your connection.";
        }
      }
      
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    console.log("🚪 Logging out...");
    clearAuth();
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
    [user, token, loading, error] // Include token in dependencies
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};