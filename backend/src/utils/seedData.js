export const users = [
  { id: 1, name: "Administrador", email: "admin@workflowcx360.com", password: "Admin123*", role: "admin" },
  { id: 2, name: "Supervisor", email: "supervisor@workflowcx360.com", password: "Supervisor123*", role: "supervisor" },
  { id: 3, name: "Analista", email: "analista@workflowcx360.com", password: "Analista123*", role: "analista" },
  { id: 4, name: "Coordinador", email: "coordinador@workflowcx360.com", password: "Coordinador123*", role: "coordinador" }
];

export const dashboardSummary = {
  totalPersonal: 128,
  totalNovedades: 11,
  totalAlertas: 5,
  campanaActiva: "Collections BPO",
  supervisorActivo: "Equipo Norte"
};

export const alerts = [
  { id: 1, level: "alta", title: "Ausentismo crítico", detail: "5 agentes no conectados en turno AM" },
  { id: 2, level: "media", title: "Desviación de adherencia", detail: "Adherencia por debajo del objetivo en campaña A" },
  { id: 3, level: "baja", title: "Carga pendiente", detail: "Falta consolidar 1 bloque operativo del día" }
];

export const operationalRecords = [
  {
    id: 1,
    employeeName: "Laura Gómez",
    campaign: "Collections BPO",
    operationalStatus: "Conectado",
    novelty: "Sin novedad",
    observation: "Operación normal"
  }
];
