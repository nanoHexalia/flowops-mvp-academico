import { useState } from "react";
import { login } from "../services/api.js";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("supervisor@workflowcx360.com");
  const [password, setPassword] = useState("Supervisor123*");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(email, password);
      onLogin(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-shell">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>FlowOps</h1>
        <p>Ingreso al MVP funcional de control operativo.</p>

        <label>
          Correo
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error ? <div className="error-box">{error}</div> : null}

        <button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        <small className="subtle">
          Usa las credenciales demo del backend para la prueba académica.
        </small>
      </form>
    </div>
  );
}
