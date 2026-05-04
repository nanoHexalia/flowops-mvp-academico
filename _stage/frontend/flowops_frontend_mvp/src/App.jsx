import { useState } from "react";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LoadOperationalPage from "./pages/LoadOperationalPage.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("flowops_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("flowops_token") || "");
  const [view, setView] = useState("dashboard");

  function handleLogin(payload) {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem("flowops_user", JSON.stringify(payload.user));
    localStorage.setItem("flowops_token", payload.token);
  }

  function handleLogout() {
    setUser(null);
    setToken("");
    localStorage.removeItem("flowops_user");
    localStorage.removeItem("flowops_token");
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Navbar
        appName={import.meta.env.VITE_APP_NAME || "FlowOps"}
        user={user}
        currentView={view}
        onChangeView={setView}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {view === "dashboard" && <DashboardPage token={token} user={user} />}
        {view === "operational" && <LoadOperationalPage token={token} user={user} />}
      </main>
    </div>
  );
}
