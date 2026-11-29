import { useState } from "react";
import { AuthContext } from "./useAuth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(name) {
    setUser({
      name,
      role: name.toLowerCase() === "admin" ? "admin" : "customer",
    });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isLoggedIn: user !== null }}
    >
      {children}
    </AuthContext.Provider>
  );
}
