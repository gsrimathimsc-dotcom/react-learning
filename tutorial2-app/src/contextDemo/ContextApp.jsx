import { ThemeProvider } from "../context/ThemeContext";
import { useTheme } from "../context/useTheme";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import Navbar from "./Navbar";
import LoginBox from "./LoginBox";
import ProductList from "./ProductList";
import CartSummary from "./CartSummary";

function StorePage() {
  const { colors } = useTheme();

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        padding: "15px",
        borderRadius: "8px",
        minHeight: "400px",
      }}
    >
      <Navbar />
      <LoginBox />
      <ProductList />
      <CartSummary />
    </div>
  );
}

function ContextApp() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <StorePage />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default ContextApp;
