import { useEffect, useState } from "react";
import { api } from "../api/baseApi.ts";
import { AuthContext } from "./AuthContext.tsx";

type User = {
  id: string;
  name: string;
  email: string;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function refreshUser() {
    try {
      const res = await api.get("/me");
      setUser(res.data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(email: string, password: string) {
    const res = await api.post("/login", { email, password });
    setUser(res.data);
    setLoading(false);
  }

  async function logout() {
    await api.post("/logout");
    setUser(null);
  }

  useEffect(() => {
    refreshUser(); // runs once on app load
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
