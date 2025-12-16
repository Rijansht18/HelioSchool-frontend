import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { z } from "zod";

const AuthContext = createContext(null);

const loginSchema = z.object({
  email: z.string().email({ message: "Valid email required" }),
  password: z.string().min(6, { message: "Min 6 characters" }),
});

const registerSchema = z
  .object({
    name: z.string().min(2, { message: "Name too short" }),
    email: z.string().email({ message: "Valid email required" }),
    password: z.string().min(6, { message: "Min 6 characters" }),
    confirmPassword: z.string().min(6, { message: "Min 6 characters" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const STORAGE_KEY = "helioschool_admin_user";
const USERS_KEY = "helioschool_admin_users";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const persistUser = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setUser(data);
  };

  const getUsers = () => {
    const savedUsers = localStorage.getItem(USERS_KEY);
    if (savedUsers) return JSON.parse(savedUsers);
    return [
      {
        name: "Admin",
        email: "admin@helio.edu",
        password: "password123",
        role: "admin",
      },
    ];
  };

  const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const login = (payload) => {
    const parsed = loginSchema.safeParse(payload);
    if (!parsed.success) {
      throw parsed.error;
    }
    const users = getUsers();
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === payload.email.toLowerCase() &&
        u.password === payload.password
    );
    if (!found) {
      throw new Error("Invalid credentials");
    }
    const sessionUser = { name: found.name, email: found.email, role: found.role };
    persistUser(sessionUser);
    return sessionUser;
  };

  const register = (payload) => {
    const parsed = registerSchema.safeParse(payload);
    if (!parsed.success) {
      throw parsed.error;
    }
    const users = getUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === payload.email.toLowerCase()
    );
    if (exists) {
      throw new Error("User already exists with this email");
    }
    const newUser = {
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: "admin",
    };
    const nextUsers = [...users, newUser];
    saveUsers(nextUsers);
    const sessionUser = { name: newUser.name, email: newUser.email, role: newUser.role };
    persistUser(sessionUser);
    return sessionUser;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, login, register, logout, loading }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

