import React, { createContext, useContext, useState, useCallback } from "react";

export type UserRole = "admin" | "proponent" | "scrutiny" | "mom";

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (data: { name: string; username: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Mock users for demo
const MOCK_USERS: Record<string, User & { password: string }> = {
  admin: { id: "1", name: "Admin Officer", email: "admin@ecportal.gov.in", username: "admin", role: "admin", password: "admin123" },
  proponent: { id: "2", name: "Rajesh Kumar", email: "rajesh@company.com", username: "proponent", role: "proponent", password: "prop123" },
  scrutiny: { id: "3", name: "Dr. Priya Sharma", email: "priya@ecportal.gov.in", username: "scrutiny", role: "scrutiny", password: "scrut123" },
  mom: { id: "4", name: "Amit Verma", email: "amit@ecportal.gov.in", username: "mom", role: "mom", password: "mom123" },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("ec_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (username: string, password: string) => {
    const found = Object.values(MOCK_USERS).find(u => u.username === username && u.password === password);
    if (!found) throw new Error("Invalid credentials");
    const { password: _, ...userData } = found;
    setUser(userData);
    localStorage.setItem("ec_user", JSON.stringify(userData));
  }, []);

  const register = useCallback(async (data: { name: string; username: string; email: string; password: string }) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      username: data.username,
      role: "proponent",
    };
    setUser(newUser);
    localStorage.setItem("ec_user", JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("ec_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
