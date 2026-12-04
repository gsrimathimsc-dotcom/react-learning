import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./banner.css";

import "./slogan.css";
//import App from "./App.jsx";
import { UserCard } from "./Components/UserCard.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/*<App />*/}
    <UserCard/>
  </StrictMode>,
);
