import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import  "./qr.css";
//import "./index.css";
//import "./banner.css";

//import "./slogan.css";
//import App from "./App.jsx";
//import { UserCard } from "./Components/UserCard.jsx";
//import { Qrcode } from "./Components/Qrcode.jsx";
import { GenerateQr } from "./Components/GenerateQr.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/*<App />*/}
    <GenerateQr/>
  </StrictMode>,
);
