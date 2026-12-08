# Digital Land Record Management System (DLRMS / PLRMS)

Enterprise-grade **Pakistan Land Record Management System** inspired by Pakistan's traditional *Patwar Khana* and provincial Board of Revenue record registers — supporting bilingual **English / Urdu (RTL)** interfaces, hierarchical revenue jurisdictions, land parcel registers, mutations (*Intiqal*), *Fard* issuance, *Girdawari* crop inspections, and document digitization.

---

## Architecture

This repository is a monorepo containing the Next.js frontend and the Node.js + GraphQL backend:

```text
Land Record MS/
├── client/                  # Next.js (App Router) + TypeScript + MUI + AG Grid frontend
└── graph-api/               # Node.js + Express + Apollo GraphQL + graphql-compose-mongoose + MongoDB
```

### Frontend (`client/`)
- **Framework:** Next.js (App Router), TypeScript (strict mode)
- **UI & Styling:** Material UI (MUI), Emotion (with `stylis-plugin-rtl` for Urdu RTL support)
- **Data Grids & Forms:** AG Grid (`DlrmsAgGrid`), React Hook Form + Yup
- **State & Charts:** Zustand, Recharts, Day.js, React Leaflet, Apollo Client
- **Modules:** Dashboard, Revenue Administration (Province → Division → District → Tehsil → Qanoongo Halqa → Patwar Circle → Mouza), Landowners, Land Parcels (*Khasra*), *Khewat*, *Khatauni*, *Jamabandi*, Mutations (*Intiqal*), *Fard* Management, Inheritance, *Girdawari*, *Shajra* Map, Historical Records, Documents, Users & Audit Logs.

### Backend (`graph-api/`)
- **Runtime & Server:** Node.js, TypeScript, Express, Apollo Server (`/graphql` + `/health`)
- **Database & Schema Composition:** MongoDB + Mongoose, `graphql-compose` & `graphql-compose-mongoose`, Zod
- **Shared Base Metadata:** Centralized `createBaseSchema` & `IBaseMetadata` (`createdBy`, `updatedBy`, `isDeleted`, `createdAt`, `updatedAt`) in `src/databases/mongoose/model.ts`
- **Modular Structure (`src/modules/<entity>/`):** `interface.ts`, `schema.ts`, `types.ts`, `queries.ts`, `mutations.ts`, `helpers.ts`, `validators.ts`
- **Modules:** `jurisdiction`, `landowner`, `parcel`, `khewat`, `khatauni`, `jamabandi`, `mutation` (explicit `Draft → Submitted → Pending_Verification → Approved / Rejected` workflow), `fard`, `girdawari`, `document`, `user` (JWT Auth, AuditLog, `dashboardStats`).

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local instance or MongoDB Atlas URI)

### 1. Start the GraphQL API (`graph-api`)

```bash
cd graph-api
npm install
cp .env.example .env       # Configure MONGODB_URI and JWT_SECRET
npm run seed               # Optional: seed KP pilot data (Peshawar, Abbottabad, Haripur)
npm run dev                # Starts server on http://localhost:4000/graphql
```

### 2. Start the Web Client (`client`)

```bash
cd client
npm install
npm run dev                # Starts Next.js app on http://localhost:3000
```

---

## Scripts

### `graph-api/`
- `npm run dev` — Run GraphQL server in watch mode
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server
- `npm run seed` — Seed KP pilot jurisdiction & land record data

### `client/`
- `npm run dev` — Run Next.js development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint
