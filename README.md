# Wayo Travel Platform

React and NestJS modular-monolith prototype based on the supplied Wayo design and platform requirements.

## Run locally

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Web: `http://127.0.0.1:5173/`

API: `http://127.0.0.1:4000/api/v1`

Swagger: `http://127.0.0.1:4000/api/docs`

PostgreSQL and Redis can be started with `docker compose up --build`. The full stack is exposed through Nginx at `http://localhost:8080`.

## Included flow

- Welcome, language selection and sign-in entry
- Traveler type and trip setup
- Trip home and daily journey
- Airport exit ETA, airport route and flight status
- SmartPass readiness
- Payment methods and add-card sheet
- Trips and profile tabs

## Data flow

- Guest sessions create persisted users and JWT refresh sessions through the API.
- Profiles, traveler type, trips and itinerary views use PostgreSQL-backed endpoints.
- TanStack Query owns server state; Zustand stores only session tokens and the in-progress trip draft.
- SmartPass, mobility estimates and payment guidance expose their `integrationStatus` and provider in the UI.
- Airline, passport identity and payment-card connections do not return fabricated customer data when a partner integration is unavailable.

## Backend scope

- JWT access/refresh authentication with refresh-token rotation and reuse detection
- User profile and language/currency preferences
- Owner-scoped trip CRUD backed by Prisma/PostgreSQL
- SmartPass and mobility adapters with explicit integration-status metadata
- Payment prepare, confirm and cancel flow with Redis/PostgreSQL idempotency
- BullMQ worker structure for notifications, external synchronization and payment reconciliation

PostgreSQL is required for authentication and persisted user flows. Mobility and SmartPass partner linking remain explicitly labelled scenario adapters. Payments currently exercise internal state transitions only and never claim that external funds were captured.
