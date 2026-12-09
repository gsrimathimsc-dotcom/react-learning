import "./App.css";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home } from "./components/Home";
import { RegularFetch } from "./components/RegularFetch";
import { ReactQueryFetch } from "./components/ReactQueryFetch";
import { ReactQueryFetchByClick } from "./components/ReactQueryFetchByClick";
import { ReactQueryById } from "./components/ReactQueryById";
import { PaginationQueries } from "./components/PaginationQueries";
import { InfiniteQueries } from "./components/InfiniteQueries";
import InfiniteQueryScroll from "./components/InfiniteQueryScroll";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/regular">RegularFetch</NavLink>
        <NavLink to="/react-query" end>
          ReactQueryFetch
        </NavLink>
        <NavLink to="/react-click">Load Data By Click</NavLink>
        <NavLink to="/react-paginated">Pagination</NavLink>
        <NavLink to="/react-infinite" end>
          Infinite Queries
        </NavLink>
        <NavLink to="/react-infinite-scroll">InfiniteQueryScroll</NavLink>
        <NavLink to="/react-queries">Multiple Queries</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regular" element={<RegularFetch />} />
        <Route path="/react-query" element={<ReactQueryFetch />} />
        <Route path="/react-query/:postId" element={<ReactQueryById />} />
        <Route path="/react-click" element={<ReactQueryFetchByClick />} />
        <Route path="/react-paginated" element={<PaginationQueries />} />
        <Route path="/react-infinite" element={<InfiniteQueries />} />
        <Route
          path="/react-infinite-scroll"
          element={<InfiniteQueryScroll />}
        />
        <Route path="/react-queries" element={<InfiniteQueries />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
