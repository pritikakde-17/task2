import "./dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="header-card">
        <div>
          <h1>Social Media Analytics</h1>
          <p>Real-time insights across all your connected platforms</p>
          <button className="connect-btn">+ Connect Account</button>
        </div>

        <div className="filters">
          <select><option>All accounts</option></select>
          <select><option>All Platforms</option></select>
          <select><option>Last 30 Days</option></select>
          <button className="refresh-btn">⟳ Refresh</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats">
        <Stat title="POSTS" color="blue" icon="📄" />
        <Stat title="LIKES" color="pink" icon="❤️" />
        <Stat title="COMMENTS" color="purple" icon="💬" />
        <Stat title="SHARES" color="green" icon="🔗" />
      </div>
      </div>

);
}
    
       