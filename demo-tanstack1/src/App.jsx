import "./App.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home } from "./components/Home";
import { RegularFetch } from "./components/RegularFetch";

import { ReactQueryFetch } from "./components/ReactQueryFetch";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/regular">RegularFetch</NavLink>
        <NavLink to="/react-query">ReactQueryFetch</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regular" element={<RegularFetch />} />
        <Route path="/react-query" element={<ReactQueryFetch />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
