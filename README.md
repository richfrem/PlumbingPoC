# Copilot for Trades — AI-Powered OS for Local Service Businesses

**Copilot for Trades** is an AI-enabled web app I built to automate the unglamorous, time-consuming parts of running a local trade business (plumbing, electrical, HVAC, etc.). It turns a simple website form into a **conversational intake**, centralizes **job & quote management**, auto-generates **invoices**, and supports **SMS notifications** — all in one place.

> 🧑‍💻 **Built by:** *Richard Fremmerlid* — IT professional & AI systems builder based in Victoria, BC.
> 🌐 Live demo: https://copilotfortrades.com/
> 📹 5-minute walkthrough: https://www.loom.com/share/1ead7162412140bea1f46988af675adf

---

## ✨ Highlights

- **🧠 Conversational Lead Intake** — An AI assistant collects the right details (and photos) to qualify leads without phone tag.
- **📋 Command Center Dashboard** — Track every request from first contact → quote → scheduled → completed → **paid**.
- **📍 Map-Based View** — See all active jobs on a map to plan efficient routes.
- **💬 Realtime Notes & Updates** — Admin ↔ customer messages update instantly.
- **🧾 Invoice Automation** — Create invoices (and mark them paid) directly from the job flow; optional online payments.
- **📲 SMS Alerts** — Get a text the moment a new lead arrives (be first to respond = win more jobs).

> This is a working prototype designed for local trades — but the architecture fits any service business that needs quoting, scheduling, and billing.

---

## 📸 Application Showcase

### 🧩 Customer Quote Request Flow

Below are screenshots demonstrating how customers interact with the AI-powered quote assistant.

| Step | Description | Screenshot |
|------|--------------|-------------|
| 1️⃣ | Landing Page — Professional trust & clear CTA | ![](docs/screenshots/landing_page.png) |
| 2️⃣ | AI Assistant Start — Context-aware greeting | ![](docs/screenshots/intake_chat_start.png) |
| 3️⃣ | Emergency Triage — Immediate urgency assessment | ![](docs/screenshots/intake_chat_emergency.png) |
| 4️⃣ | Property Details — Residential/Commercial routing | ![](docs/screenshots/intake_chat_property.png) |
| 5️⃣ | Service Selection — Categorization for dispatch | ![](docs/screenshots/intake_chat_service_type.png) |
| 6️⃣ | Location Context — Identification of leak source | ![](docs/screenshots/intake_chat_location.png) |
| 7️⃣ | Severity Analysis — **AI Generated** based on context | ![](docs/screenshots/intake_chat_severity.png) |
| 8️⃣ | Access & Obstacles — **AI Generated** logistics check | ![](docs/screenshots/intake_chat_access.png) |
| 9️⃣ | Confirmation — Summary & contact info collection | ![](docs/screenshots/intake_chat_confirm.png) |

---

### 🧰 Admin Command Center

The following screenshots highlight the internal workflow for trades professionals managing jobs, quotes, and communications.

| Step | Description | Screenshot |
|------|--------------|-------------|
| 1️⃣ | Dashboard overview (job pipeline) | ![](docs/screenshots/dashboard_overview.png) |
| 2️⃣ | Populated dashboard with multiple active jobs | ![](docs/screenshots/dashboard_filled_pipeline.png) |
| 3️⃣ | Job Docket — reported problem details | ![](docs/screenshots/job_docket_reported_problem.png) |
| 4️⃣ | AI triage summary (urgency and job classification) | ![](docs/screenshots/triage_summary_card.png) |
| 5️⃣ | Profitability and required expertise analysis | ![](docs/screenshots/triage_profitability_card.png) |
| 6️⃣ | Communication log (contractor notes) | ![](docs/screenshots/job_docket_message.png) |
| 7️⃣ | Create new quote (labor & materials input) | ![](docs/screenshots/quote_create_form.png) |
| 8️⃣ | Saved quote summary with taxes and expiry | ![](docs/screenshots/quote_saved_summary.png) |
| 9️⃣ | Quote Accepted — status updates & scheduling prompt | ![](docs/screenshots/quote_accepted.png) |
| 🔟 | Scheduling — calendar input to set job date | ![](docs/screenshots/job_scheduling.png) |
| 1️⃣1️⃣ | Job Scheduled — ready to start (green status) | ![](docs/screenshots/job_ready_to_start.png) |
| 1️⃣2️⃣ | Job In Progress — active job tracking (orange status) | ![](docs/screenshots/job_in_progress.png) |
| 1️⃣3️⃣ | Job Completion — log final cost & notes for profitability tracking | ![](docs/screenshots/job_completion_modal.png) |
| 1️⃣4️⃣ | Billing Pipeline — Tracking unpaid/disputed invoices | ![](docs/screenshots/billing_tab.png) |
| 1️⃣5️⃣ | Create Invoice — One-click generation from quote | ![](docs/screenshots/job_docket_create_invoice.png) |
| 1️⃣6️⃣ | Invoice Editor — Smart defaults & tax calculation | ![](docs/screenshots/invoice_modal_filled.png) |
| 1️⃣7️⃣ | Invoice Sent — Professional PDF delivery | ![](docs/screenshots/invoice_view_sent.png) |
| 1️⃣8️⃣ | Issues Dashboard — Managing overdue/disputed payments | ![](docs/screenshots/dashboard_payment_issues.png) |
| 1️⃣9️⃣ | Map view — route optimization and job clustering | ![](docs/screenshots/map_view.png) |
| 2️⃣0️⃣ | SMS alert received via Twilio (instant notification) | ![](docs/screenshots/sms_received_by_admin.png) |

---

### 🏁 Notes
- Ensure images render correctly in GitHub preview.
- Use absolute paths starting with `docs/screenshots/` (no `./` prefix).
- Add a horizontal divider before this section for clarity (`---`).
- Do **not** alter any other existing README content.

---

## 🧭 Architecture at a Glance

- **Frontend:** React + Vite (TypeScript)
- **Backend:** Node.js / Express (server routes & API)
- **Serverless:** Netlify Functions for agent endpoints
- **Database & Realtime:** Supabase (auth, tables, storage, realtime)
- **AI:** OpenAI Models (conversational intake, triage, structured outputs)
- **Agents:** YAML-defined workflows (quote intake & triage) interpreted by lightweight runners



Frontend (React) → API (Express) → Netlify Functions (Agents)
↑ ↓ ↓
Supabase Auth ← Supabase DB/Realtime ← AI (OpenAI)


- YAML-driven agents keep workflows **transparent and editable** without code changes.
- Realtime updates propagate UI changes instantly (new notes, status changes, etc.).

> ⚙️ Want the deep dive? See: [INTERNAL_DEV_README.md](./INTERNAL_DEV_README.md) for setup, environment variables, and deployment notes.

---

## 🚀 Quick Start (Local)

> Minimal steps; full setup (Supabase, env) lives in **INTERNAL_DEV_README.md**.

```bash
git clone https://github.com/<your-username>/copilot-for-trades.git
cd copilot-for-trades
npm install
# start backend & frontend dev servers (see package.json scripts)
npm run dev


Configure your .env for Supabase & OpenAI (details in INTERNAL_DEV_README.md).

Open the frontend URL (usually http://localhost:5173).

🧩 Why I Built This

I wanted to see if modern AI + realtime web tech could remove the admin drag that local trades shoulder every day. The result is a working system that captures leads conversationally, keeps owners on top of every job, and gets invoices out (and paid) faster.

I’m sharing this publicly to:

Help others learn from (and build on) a real, end-to-end AI application.

Invite thoughtful collaboration and adaptation to other service industries.

Document the practical lessons from applying AI to small-business workflows.

📄 License & Contact

License: MIT © 2026 Richard Fremmerlid

Contact: richard.fremmerlid@gmail.com

Location: Victoria, BC

Need a managed/hosted version or a custom adaptation for another service industry? Reach out.

---

## 📜 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute this project — even commercially — as long as proper credit is given.

© 2025 Richard Fremmerlid
[View full license →](LICENSE)


---



> Last updated: 2025-12-07 
