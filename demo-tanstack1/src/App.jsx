import "./App.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home } from "./components/Home";
import { RegularFetch } from "./components/RegularFetch";

import { ReactQueryFetch } from "./components/ReactQueryFetch";
import { ReactQueryFetchByClick } from "./components/ReactQueryFetchByClick";
import { ReactQueryById } from "./components/ReactQueryById";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/regular">RegularFetch</NavLink>
        <NavLink to="/react-query">ReactQueryFetch</NavLink>
              <NavLink to="/react-click">Load Data By Click</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regular" element={<RegularFetch />} />
        <Route path="/react-query" element={<ReactQueryFetch />} />
        <Route path="/react-query/:postId" element={<ReactQueryById />} />
        <Route path="/react-click" element={<ReactQueryFetchByClick />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
