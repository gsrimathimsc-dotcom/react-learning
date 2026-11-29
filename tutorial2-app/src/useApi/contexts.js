// contexts.js
import { createContext } from "react";

export const ThemeContext = createContext("light"); // default value: "light"
export const UserContext = createContext(null); // default value: null (no user)
export const DiscountContext = createContext(0); // default discount %
