import { useEffect, useState } from "react";
import { getDashboardAlerts, getDashboardSummary } from "../services/api.js";
import KPIBox from "../components/KPIBox.jsx";
import AlertList from "../components/AlertList.jsx";
import FilterBar from "../components/FilterBar.jsx";

export default function DashboardPage({ token, user }) {
  const [summary, setSummary] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const summaryResponse = await getDashboardSummary(token);
        const alertsResponse = await getDashboardAlerts(token);
        setSummary(summaryResponse.data);
        setAlerts(alertsResponse.data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadData();
  }, [token]);

  if (error) {
    return <div className="panel error-box">{error}</div>;
  }

  if (!summary) {
    return <div className="panel">Cargando dashboard...</div>;
  }

  return (
    <div className="dashboard-grid">
      <section className="panel">
        <h2>Resumen operativo</h2>
        <p className="subtle">
          Usuario actual: {user.name} · Rol: {user.role}
        </p>

        <div className="kpi-grid">
          <KPIBox label="Total personal" value={summary.totalPersonal} />
          <KPIBox label="Novedades" value={summary.totalNovedades} />
          <KPIBox label="Alertas" value={summary.totalAlertas} />
          <KPIBox label="Campaña activa" value={summary.campanaActiva} />
        </div>
      </section>

      <FilterBar />
      <AlertList alerts={alerts} />
    </div>
  );
}
