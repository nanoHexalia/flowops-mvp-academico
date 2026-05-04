import { operationalRecords } from "../utils/seedData.js";

export function createOperationalRecord(req, res) {
  const { employeeName, campaign, operationalStatus, novelty, observation } = req.body;

  if (!employeeName || !campaign || !operationalStatus) {
    return res.status(400).json({
      ok: false,
      message: "employeeName, campaign y operationalStatus son obligatorios"
    });
  }

  const newRecord = {
    id: operationalRecords.length + 1,
    employeeName,
    campaign,
    operationalStatus,
    novelty: novelty || "Sin novedad",
    observation: observation || ""
  };

  operationalRecords.push(newRecord);

  return res.status(201).json({
    ok: true,
    message: "Registro operativo creado correctamente",
    data: newRecord
  });
}
