# WorkflowCx360 Lite - Backend MVP

Backend mínimo funcional para la segunda entrega del proyecto de software.

## Funcionalidades incluidas
- Login por roles con JWT
- Dashboard con KPIs y alertas mock
- Registro operativo básico en memoria

## Instalación
1. Copia `.env.example` a `.env`
2. Ejecuta `npm install`
3. Ejecuta `npm run dev`

## Endpoints
- POST `/api/auth/login`
- GET `/api/dashboard/summary`
- GET `/api/dashboard/alerts`
- POST `/api/operational-records`

## Credenciales demo
- `admin@workflowcx360.com` / `Admin123*`
- `supervisor@workflowcx360.com` / `Supervisor123*`
- `analista@workflowcx360.com` / `Analista123*`
- `coordinador@workflowcx360.com` / `Coordinador123*`
