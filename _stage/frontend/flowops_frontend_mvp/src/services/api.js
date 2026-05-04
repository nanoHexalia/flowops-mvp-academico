const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error de conexión");
  }

  return data;
}

export async function login(email, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
}

export async function getDashboardSummary(token) {
  return request("/dashboard/summary", {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function getDashboardAlerts(token) {
  return request("/dashboard/alerts", {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function createOperationalRecord(token, payload) {
  return request("/operational-records", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
}
