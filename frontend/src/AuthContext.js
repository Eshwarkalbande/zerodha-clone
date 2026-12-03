import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import config from "./config";

const AuthContext = createContext(null);
const tokenStorageKey = "zerodha_auth_token";

function readToken() {
  try {
    return window.localStorage.getItem(tokenStorageKey);
  } catch {
    return null;
  }
}

function clearToken() {
  try {
    window.localStorage.removeItem(tokenStorageKey);
  } catch {
    // The HttpOnly session cookie remains authoritative across frontend ports.
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const token = readToken();
    if (!token) {
      setIsLoading(false);
      return undefined;
    }

    let active = true;
    fetch(`${config.apiUrl}/api/me`, {
      credentials: "include",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (response.status === 401) {
          clearToken();
          if (active) setUser(null);
          return;
        }
        if (!response.ok) throw new Error(data.error || "Your session has expired.");
        if (active) {
          setUser(data);
          setAuthError("");
        }
      })
      .catch((error) => {
        if (active) {
          setAuthError(
            error instanceof Error ? error.message : "Could not verify your session."
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const acceptSession = useCallback((session) => {
    if (
      typeof session?.token !== "string" ||
      !session.token ||
      typeof session.name !== "string" ||
      typeof session.email !== "string"
    ) {
      throw new Error("The server did not return a valid sign-in session.");
    }
    window.localStorage.setItem(tokenStorageKey, session.token);
    setUser({ id: session.id, name: session.name, email: session.email });
    setAuthError("");
    setIsLoading(false);
  }, []);

  const logout = useCallback(async () => {
    const token = readToken();
    try {
      const response = await fetch(`${config.apiUrl}/api/logout`, {
        method: "POST",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!response.ok) throw new Error("The server could not end the session.");
    } finally {
      clearToken();
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, authError, acceptSession, logout }),
    [user, isLoading, authError, acceptSession, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider.");
  return context;
}
