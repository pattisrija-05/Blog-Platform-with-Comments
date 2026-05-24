import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("blogUser"));
    } catch {
      return null;
    }
  });

  const saveUser = (nextUser) => {
    localStorage.setItem("blogUser", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  useEffect(() => {
    const handleLogout = () => setUser(null);

    window.addEventListener("blog:logout", handleLogout);
    return () => window.removeEventListener("blog:logout", handleLogout);
  }, []);

  const login = async (email, password) => {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    saveUser(data);
  };

  const register = async (name, email, password) => {
    const data = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });
    saveUser(data);
  };

  const updateAccount = async (payload) => {
    const data = await apiRequest("/auth/me", {
      method: "PUT",
      body: JSON.stringify(payload)
    });
    saveUser(data);
  };

  const logout = () => {
    localStorage.removeItem("blogUser");
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, login, register, updateAccount, logout }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
