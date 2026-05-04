export default function AlertList({ alerts }) {
  return (
    <section className="panel">
      <h2>Alertas operativas</h2>
      {alerts.length === 0 ? (
        <p>No hay alertas registradas.</p>
      ) : (
        <ul className="alert-list">
          {alerts.map((alert) => (
            <li key={alert.id} className={`alert-item alert-${alert.level}`}>
              <strong>{alert.title}</strong>
              <p>{alert.detail}</p>
              <small>Prioridad: {alert.level}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
