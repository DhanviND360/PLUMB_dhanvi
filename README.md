<div align="center">

# Plumb

**The margin-protection layer for small creative agencies.**

Plumb checks client requests against the signed contract, flags unpaid work, and drafts the quote for you to approve.

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Gemini API](https://img.shields.io/badge/Gemini_API-server--side-4285F4?logo=googlegemini&logoColor=white)

Built for the **Gemini Sprints Hackathon**

[Quick start](#quick-start) · [Features](#features) · [How Gemini is used](#how-gemini-is-used) · [Architecture](#architecture)

</div>

![Plumb Scope Firewall comparing a client message with the signed contract](public/assets/aistudio/image_da0e8e2f.png)

## The problem

Small retainer agencies lose margin in three quiet ways:

- **Scope creep:** "quick tweaks" arrive over WhatsApp, email, or Slack, and work starts before anyone checks the Statement of Work (SOW).
- **Hidden delays:** a board says "On Track" while the design files and commits show no activity.
- **Underpriced work:** without timesheets, founders can't see which clients or services actually make money.

## Features

| Feature | What it does | Route |
| :--- | :--- | :--- |
| **Scope Firewall** | Matches a client request to the relevant SOW clause, estimates hours and fee, and drafts a reply | `/firewall` |
| **Founder Brief** | Shows live margin figures and a five-point morning memo | `/demo` |
| **Delivery Audit** | Flags tasks whose claimed status contradicts the activity behind them | `/supervisor` |
| **Profit Guru** | Shows effective hourly rates and margins, with repricing advice | `/profit` |
| **Growth Gate** | Blocks outreach for services that are low-margin or over capacity | `/growth` |
| **Client Dossier** | Shows client economics and extracts clauses from pasted SOW text | `/clients/:id` |
| **Mobile Approvals** | Previews approving change orders from WhatsApp | `/mobile-wa` |

The landing page is at `/`, guided setup at `/onboarding`, and tool and threshold settings at `/integrations`.

Plumb is **draft-only** by design: the founder approves every quote and message.

## Quick start

**You need:** [Node.js](https://nodejs.org) 22.18 or newer, and npm. A Gemini API key is optional.

```bash
git clone https://github.com/DhanviND360/PLUMB_dhanvi.git
cd PLUMB_dhanvi
npm install
npm run dev
```

Open **http://localhost:3000**. No login is needed.

### Turn on live Gemini responses

Without a key, Plumb uses built-in rule-based responses, so you can still explore every screen. To use Gemini:

1. Get a key from [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to `.env`.
3. Set `GEMINI_API_KEY` in `.env`, then restart the server.

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | No | Enables live Gemini responses |
| `GEMINI_MODEL` | No | Overrides the default model, `gemini-2.5-flash` |
| `APP_URL` | No | Public URL of a deployed app |
| `PORT` | No | Server port, default `3000` |

### Other commands

| Command | Purpose |
| :--- | :--- |
| `npm run build` | Build the frontend into `dist/` |
| `npm start` | Start the server; set `NODE_ENV=production` to serve `dist/` |
| `npm run lint` | Run the TypeScript type check |

## Try the demo

The app opens with sample data for a fictional nine-person agency, Northstar Creative.

1. Open `/firewall` and select a Kestrel Labs request.
2. Compare the message with the quoted SOW clause.
3. Review the draft and click **Approve & Send Quote**.
4. Open `/demo` to see the effect on margin.
5. Use **Simulate WhatsApp Ask** to test your own message, or **Reset Demo** to start over.

## How Gemini is used

The Express server calls Gemini through `@google/genai` and requests structured JSON. Zod validates each response. If a call fails, times out, or returns invalid data, the built-in rules answer instead.

| Endpoint | Task |
| :--- | :--- |
| `POST /api/analyze-message` | Classify a request against SOW clauses and draft a reply |
| `POST /api/parse-sow` | Extract limits, exclusions, and clauses from SOW text |
| `POST /api/generate-guru-brief` | Write the founder's morning memo |
| `POST /api/resolve-checkin` | Assess a team member's reply to a delivery flag |
| `POST /api/generate-outreach` | Draft outreach, or return `409` if the margin gate blocks it |
| `GET /api/status` | Report whether AI is live or in fallback mode |

The API key stays on the server and is never sent to the browser.

## Architecture

```mermaid
flowchart LR
    UI[React app] -->|/api/*| API[Express server]
    UI <--> LS[(Browser localStorage)]
    API -->|Structured JSON request| G[Gemini API]
    G --> Z{Zod validation}
    Z -->|Valid| UI
    Z -->|Invalid| F[Rule-based fallback]
    API -->|No key, error, or timeout| F
    F --> UI
```

```text
server.ts            Express server and Gemini endpoints
src/views/           App screens
src/components/      Shared interface and landing page sections
src/store/           App state, routing, and browser persistence
src/lib/             Schemas, margin calculations, and fallback rules
src/data/            Sample agency data
design/              Original screen designs
```

## Prototype scope

This is a hackathon prototype. The WhatsApp, Gmail, Slack, Drive, Figma, and GitHub connections use sample data; approving a draft updates the demo and does not send a real message. Workspace data is stored in your browser.
