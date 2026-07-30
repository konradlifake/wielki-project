import { createContext, useState } from "react";
import api from "../services/api";
import { AUTH_STORAGE_KEY } from "../utils/constants";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [error, setError] = useState("");

  async function login(email, password) {
    setError("");
    try {
      const response = await api.get("/users", {
        params: { email, password },
      });

      if (response.data.length === 0) {
        setError("Invalid email or password");
        return false;
      }

      const loggedInUser = response.data[0];
      setUser(loggedInUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(loggedInUser));
      return true;
    } catch (err) {
      setError("Something went wrong while logging in");
      return false;
    }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  async function updateUser(updatedFields) {
    if (!user) return false;

    const response = await api.put(`/users/${user.id}`, {
      ...user,
      ...updatedFields,
    });

    const updatedUser = response.data;
    setUser(updatedUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
    return updatedUser;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, error }}>
      {children}
    </AuthContext.Provider>
  );
}
