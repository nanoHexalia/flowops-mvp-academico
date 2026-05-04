export default function KPIBox({ label, value }) {
  return (
    <article className="kpi-box">
      <span className="kpi-label">{label}</span>
      <strong className="kpi-value">{value}</strong>
    </article>
  );
}
