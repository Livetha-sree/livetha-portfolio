import { createContext, useCallback, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/session", { credentials: "include" });
      if (!res.ok) {
        setSession(null);
        return;
      }
      const data = await res.json();
      setConfigured(data.configured !== false);
      setSession(data.authenticated ? { role: "admin" } : null);
    } catch {
      setSession(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  async function signIn(password) {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Invalid administrator password.");
    }
    setSession({ role: "admin" });
    return data;
  }

  async function signOut() {
    await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        isConfigured: configured,
        signIn,
        signOut,
        refreshSession: checkSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
