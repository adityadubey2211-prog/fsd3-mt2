import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard().then(setStats).catch((err) => setError(err.message));
  }, []);

  return (
    <main className="page">
      <h1>Dashboard</h1>
      {error && <div className="error-message">{error}</div>}
      {stats && (
        <div className="stats-grid">
          <StatCard label="Total Reports" value={stats.total} />
          <StatCard label="Lost Items" value={stats.lost} />
          <StatCard label="Found Items" value={stats.found} />
          <StatCard label="Open Reports" value={stats.open} />
          <StatCard label="Returned Items" value={stats.returned} />
        </div>
      )}
    </main>
  );
}

function StatCard({ label, value }) {
  return (
    <article className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

export default Dashboard;
