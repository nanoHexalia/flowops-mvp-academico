export default function Navbar({ appName, user, currentView, onChangeView, onLogout }) {
  return (
    <header className="navbar">
      <div>
        <h1>{appName}</h1>
        <p className="subtle">WorkflowCx360 Lite - MVP académico</p>
      </div>

      <nav className="nav-actions">
        <button
          className={currentView === "dashboard" ? "active" : ""}
          onClick={() => onChangeView("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={currentView === "operational" ? "active" : ""}
          onClick={() => onChangeView("operational")}
        >
          Carga operativa
        </button>

        <span className="user-badge">{user.name} · {user.role}</span>
        <button onClick={onLogout}>Salir</button>
      </nav>
    </header>
  );
}
