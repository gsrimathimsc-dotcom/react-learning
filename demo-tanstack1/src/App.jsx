import "./App.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home } from "./components/Home";
import { RegularFetch } from "./components/RegularFetch";

import { ReactQueryFetch } from "./components/ReactQueryFetch";
import { ReactQueryFetchByClick } from "./components/ReactQueryFetchByClick";
import { ReactQueryById } from "./components/ReactQueryById";
import { PaginationQueries } from "./components/PaginationQueries";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/regular">RegularFetch</NavLink>
        <NavLink to="/react-query">ReactQueryFetch</NavLink>
        <NavLink to="/react-click">Load Data By Click</NavLink>
        <NavLink to="/react-paginated">Pagination</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regular" element={<RegularFetch />} />
        <Route path="/react-query" element={<ReactQueryFetch />} />
        <Route path="/react-click" element={<ReactQueryFetchByClick />} />
        <Route path="/react-query/:postId" element={<ReactQueryById />} />
        <Route path="/react-paginated" element={<PaginationQueries />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
