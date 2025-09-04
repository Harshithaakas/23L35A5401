import { useState } from "react";
import "./App.css";
import { addUrl } from "./reacthandles";

function ShortenerPage({ urls, setUrls }) {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setMessage("✅ Short URL copied!");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="card">
      <h1 className="main-title">🚀 Shortener</h1>
      <h2 className="subtitle">Fast & Simple URL Shortener</h2>
      <p className="counter">
        Total links shortened: <span>{urls.length}</span>
      </p>

      <div className="input-area">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your long URL here..."
        />
        <button onClick={() => addUrl(url, urls, setUrls, setUrl)}>
          Shorten ✂️
        </button>
      </div>

      {message && <div className="toast">{message}</div>}

      <ul className="url-list">
        {urls.map((item, i) => (
          <li key={i}>
            <span className="long">{item.original}</span>
            <span className="arrow">→</span>
            <button
              className="short-btn"
              onClick={() => copyToClipboard(item.short)}
            >
              {item.short}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ShortenerPage;
