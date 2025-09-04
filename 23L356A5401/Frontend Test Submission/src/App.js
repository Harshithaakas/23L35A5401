import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ShortenerPage from "./ShortenerPage";
import StatsPage from "./StatsPage";
import "./App.css";

function App() {
  const [urls, setUrls] = useState([]);

  return (
    <Router>
      <div className="container">
        {/* Navbar */}
        <nav className="navbar">
          <Link to="/">🏠 Shortener</Link>
          <Link to="/stats">📊 Stats</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<ShortenerPage urls={urls} setUrls={setUrls} />} />
          <Route path="/stats" element={<StatsPage urls={urls} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
