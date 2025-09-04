import "./App.css";

function StatsPage({ urls }) {
  return (
    <div className="card">
      <h1 className="main-title">📊 Stats</h1>
      <p className="subtitle">Your shortening activity</p>
      <p className="counter">
        Total shortened links: <span>{urls.length}</span>
      </p>

      <ul className="url-list">
        {urls.map((item, i) => (
          <li key={i}>
            <span className="long">{item.original}</span>
            <span className="arrow">→</span>
            <a
              href={item.original}
              target="_blank"
              rel="noreferrer"
              className="short-btn"
            >
              {item.short}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StatsPage;
