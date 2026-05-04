import { useState } from "react";
import { createOperationalRecord } from "../services/api.js";

const initialForm = {
  employeeName: "",
  campaign: "",
  operationalStatus: "",
  novelty: "",
  observation: ""
};

export default function LoadOperationalPage({ token }) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const result = await createOperationalRecord(token, form);
      setMessage(result.message);
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="panel">
      <h2>Registro operativo</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Nombre del empleado
          <input
            value={form.employeeName}
            onChange={(e) => updateField("employeeName", e.target.value)}
            required
          />
        </label>

        <label>
          Campaña
          <input
            value={form.campaign}
            onChange={(e) => updateField("campaign", e.target.value)}
            required
          />
        </label>

        <label>
          Estado operativo
          <input
            value={form.operationalStatus}
            onChange={(e) => updateField("operationalStatus", e.target.value)}
            required
          />
        </label>

        <label>
          Novedad
          <input
            value={form.novelty}
            onChange={(e) => updateField("novelty", e.target.value)}
          />
        </label>

        <label className="full-width">
          Observación
          <textarea
            rows="4"
            value={form.observation}
            onChange={(e) => updateField("observation", e.target.value)}
          />
        </label>

        {message ? <div className="success-box full-width">{message}</div> : null}
        {error ? <div className="error-box full-width">{error}</div> : null}

        <button type="submit">Guardar registro</button>
      </form>
    </section>
  );
}
