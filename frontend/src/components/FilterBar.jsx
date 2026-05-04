export default function FilterBar() {
  return (
    <section className="panel">
      <h2>Filtros visuales del MVP</h2>
      <div className="filter-grid">
        <label>
          Fecha
          <input type="date" />
        </label>

        <label>
          Campaña
          <select defaultValue="">
            <option value="">Todas</option>
            <option value="collections">Collections BPO</option>
            <option value="backoffice">Backoffice Norte</option>
          </select>
        </label>

        <label>
          Supervisor
          <select defaultValue="">
            <option value="">Todos</option>
            <option value="norte">Equipo Norte</option>
            <option value="sur">Equipo Sur</option>
          </select>
        </label>
      </div>
    </section>
  );
}
