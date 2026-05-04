import { dashboardSummary, alerts } from "../utils/seedData.js";

export function getSummary(req, res) {
  return res.json({ ok: true, role: req.user.role, data: dashboardSummary });
}

export function getAlerts(req, res) {
  return res.json({ ok: true, role: req.user.role, data: alerts });
}
