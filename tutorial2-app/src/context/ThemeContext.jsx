import { useState } from "react";
import { ThemeContext } from "./useTheme";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  const colors =
    theme === "light"
      ? { background: "#ffffff", text: "#000000", card: "#f5f5f5" }
      : { background: "#1e1e1e", text: "#ffffff", card: "#333333" };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}
