# Zelos Tech MVP — Product Requirements Document

## 1. Vision & Positioning
- **Vision**: Provide B2B clients in Singapore with an on-demand same-day delivery web experience that showcases how autonomous/driver-optional logistics could work, starting with manual dispatch and simulated drivers.
- **Goal (Week 1 Demo)**: Demonstrate the full order lifecycle (client order → dispatcher assigns → courier en route → delivery complete) with a polished UI, real-time map updates (simulated), and a lightweight admin console.
- **Target Customers**: SMEs and enterprise operations managers who regularly move documents, electronics, or light equipment within Singapore.

## 2. Personas
1. **Operations Manager (Client)**
   - Needs dependable pickups, clear ETAs, invoicing trail.
   - Pain: juggling multiple courier contacts, lack of visibility.
2. **Dispatch Lead (Zelos)**
   - Oversees orders, matches drivers, manages SLAs.
   - Pain: manual spreadsheets, slow comms, no unified map.
3. **Courier / Autonomous Pod Supervisor (Internal)**
   - Receives tasks, reports proofs of delivery.
   - Pain: unclear instructions, payment tracking.

## 3. Core User Journeys (MVP)
1. **Client places a delivery order**
   - Login → create order (pickup/dropoff, package type, pickup window) → quote preview → confirm.
2. **Dispatcher reviews & assigns**
   - See live queue → click order → assign to available courier (real or simulated) → watch status update.
3. **Courier accepts & updates location**
   - For MVP, dashboard simulates courier movement; manual status controls allow progression (En Route, Arrived, Delivered).
4. **Client tracks order**
   - Order list detail page with real-time map, status timeline, and receipt download.

## 4. Feature Scope (MVP)
### Client Portal (Web)
- Authentication: Email magic-link (Supabase).  
- Dashboard: upcoming / in-progress / completed orders list.  
- Create Order Form: contact info, pickup/dropoff, package type, optional notes.  
- Live Order Detail: map (Mapbox) with courier marker (simulated), status timeline, contact button.  
- Settings: company profile + invoice email.

### Dispatcher Console (Internal Web view or role-based area)
- Login through same Auth with `role = dispatcher`.  
- Orders Table: filters by status, quick actions (Assign, Mark En Route, etc.).  
- Courier Pool: list of simulated couriers with availability toggle.  
- Map Overview: plot all active orders + couriers.

### System/Simulator
- Courier Simulator job: Node/Next API route that updates locations periodically (randomized path between pickup & dropoff).  
- Notification stub: send email (via Resend) or console log when order assigned/completed.

### Out-of-Scope (mention for roadmap)
- Payments, pricing engine, multi-stop routes, native apps, automated optimization.

## 5. Success Metrics
- MVP Demo: Able to create at least one order, assign, simulate courier movement, and mark as delivered within 5 minutes.
- Latency: Map/status updates visible within 2 seconds interval (via Supabase Realtime or polling).
- Reliability: Demo environment auto-recovers on redeploys, no manual DB tweaks.

## 6. Technical Requirements
- Stack: Next.js (App Router) + Supabase (Postgres, Auth, Edge Functions) + Mapbox GL JS.  
- Deployment: Vercel (Region: Singapore) connected to GitHub repo.  
- Config: `.env.local` with Supabase keys, Mapbox token, Resend API key. Use Vercel env vars.
- Code Quality: TypeScript, ESLint+Prettier, basic unit tests on core utilities.

## 7. Delivery Plan (7-Day Target)
| Day | Deliverable |
| --- | ----------- |
| 1 | Finalize PRD, UX map, brand moodboard, repo scaffolding |
| 2 | Figma wireframes (client + dispatcher), implement auth + layout |
| 3 | Order form, Supabase schema & CRUD API, dashboard lists |
| 4 | Map integration, courier simulator service |
| 5 | Dispatcher console, assignment workflow |
| 6 | Polish UI, seed data, smoke tests, demo script |
| 7 | Buffer, record walkthrough, prep docs |

## 8. Risks & Mitigations
- **No accounts yet**: Need Jason to register GitHub + Supabase + Vercel + Mapbox promptly; otherwise use my local mocks.  
- **Simulator accuracy**: Start with deterministic tween between two coords; upgrade to map-matched paths later.  
- **Latency**: Start with Supabase Realtime; fall back to API polling if WebSocket blocked.

## 9. Next Steps
1. Approve this PRD (edits welcome).  
2. Provide/confirm color palette & any Zelos Tech logo direction.  
3. Create the required cloud accounts and share collaborator access.  
4. I begin UX flow + repo setup immediately after sign-off.
