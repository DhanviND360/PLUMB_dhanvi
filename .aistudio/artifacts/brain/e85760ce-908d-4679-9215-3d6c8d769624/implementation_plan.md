# Plumb — Keynote Product Landing Page Redesign

Redesign Plumb's public landing page to an Apple × Spotify caliber editorial showcase built on alternating dark obsidian and light studio alabaster bands, pure interactive UI mockups, and razor-sharp typographic restraint. Visitors experience the core margin-recovery story immediately on `/` and step straight into the live Northstar Creative workspace at `/demo` with zero login wall.

## User Review & Critical Decisions

> [!IMPORTANT]
> All core routing, interaction, and visual direction choices were confirmed during clarification and will govern the implementation:

- **Confirmed Routing:** The new public landing page owns `/`. The existing full-stack interactive Northstar Creative sandbox moves cleanly to `/demo` while preserving direct links to `/firewall`, `/supervisor`, `/profit`, `/growth`, `/clients/:id`, `/integrations`, and `/mobile-wa`.
- **Confirmed Walkthrough Flow:** Clicking **Watch 90s Walkthrough** opens a calm, interactive multi-step modal walkthrough illustrating all five capabilities with keyboard navigation and direct jump-to-demo buttons.
- **Confirmed Access Model:** Both the navbar **Sign In** link and the Band 7 climax CTA enter the live Northstar Creative sandbox at `/demo` directly with zero login wall or waitlist friction.
- **Confirmed Visual Craft:** Every showcase slot—including the hero product stage, all asymmetric Bento cards, and the mobile WhatsApp frame—uses pure interactive UI mockups and crisp typography (zero external photography or stock imagery).

## 1. Overview & Core Concept

- **What It Does:** A seven-band public product launch page explaining how Plumb sits passively over WhatsApp, Gmail, Slack, Google Drive SOWs, Figma, and GitHub to catch unbilled scope creep, stalled deliverables, and underpriced retainers without workspace migration or timesheets.
- **Target Audience:** Founders, managing partners, and operations leads at 5–25 person creative, web, and performance agencies who run on thin net margins (~11%–13%).
- **Key Value:** Replaces generic SaaS clutter with verifiable Northstar Creative math (`11.4% → 21.7% → 27.7%` net margin), interactive proof right inside the page, and instant access to the working sandbox.

## 2. User Experience & Visual Design

### Alternating Band Pacing & Key Flows

1. **Floating Minimal Navbar (`64px`, sticky):** Transitions smoothly via scroll-position intersection between dark-translucent obsidian and light-translucent alabaster with backdrop blur. Contains three clean zones: the geometric Plumb mark + wordmark on the left, four calm single-line links (`How It Works`, `Live Demo`, `ROI`, `Pricing`) in the center, and a subtle `Sign In` text link plus a compact monochrome pill `Launch Live Demo` on the right.
2. **Band 1 — Dark Cinema Hero (`#09090B`, `92vh` min-height):** Centered editorial headline (*"Stop donating your margin."*), quiet monospace kicker above, tight 2-line lead, primary pill **Try Interactive Demo** (`/demo`), secondary pill **Watch 90s Walkthrough** (opens modal), and a cropped wide matte `#131316` interactive **Scope-Creep Catch** preview rising from the fold. Visitors can toggle **Before Plumb / With Plumb** and click **Approve & Send** right in the hero to watch `Net Margin` jump live from `11.4%` to `16.3%`.
3. **Band 2 — Light Studio Proof Strip (`#F5F5F7`):** Single-row editorial stat band (`87%`, `19% → 12%`, `26.5%`, `$0`) separated by delicate vertical hairlines, followed by the zero-migration bridge copy and monochrome channel wordmarks (`WhatsApp · Gmail · Slack · Google Drive · Figma · GitHub`).
4. **Band 3 — Light Asymmetric Bento Showcase (`#F5F5F7`, `How It Works`):** Heading *"Five leaks. One calm overlay."* over a 12-column asymmetric grid (`28px` radius, `#FFFFFF` cards, single-level hairline borders):
   - *Row 1 (7-col + 5-col):* Interactive **Real-Time Scope Firewall** (highlights Maya Chen's out-of-scope ask linked to `Kestrel_Launch_SOW.pdf · §4.2` and `$1,600` change-order draft) paired with **Passive BS Detection** (`Claimed: In Review 80%` vs `Figma: 0 edits · 72h silent`).
   - *Row 2 (5-col + 7-col):* **Blunt Profit Guru Memo** (horizontal comparison bars showing Kestrel Labs `$53/hr (-4.8%)` vs Solis Roasters `$155/hr (64.6%)`) paired with **Capacity- & Margin-Gated Outreach** (split `GREENLIT: E-com CRO` vs locked `PAUSED: B2B Launch · 104% utilized`).
   - *Row 3 (12-col split):* **Mobile WhatsApp Founder Approvals** with editorial explanation on the left and a cropped, interactive phone frame on the right featuring working stacked buttons (`Approve $2,400 Draft`, `Absorb as Goodwill`, `Show SOW Clause`).
5. **Band 4 — Dark Interactive Story & Live Margin Simulator (`#09090B`, `ROI`):** Heading *"Watch what happens to an 11.4% agency."* with an interactive 3-step segmented switch (`Step 1: Baseline` · `Step 2: Recover Scope` · `Step 3: Greenlight CRO`). Large matte `#131316` stage smoothly transitions Revenue (`$49,000 → $55,400 → $64,400/mo`), Net Profit (`$5,610 → $12,010 → $17,820/mo`), Net Margin (`11.4% → 21.7% → 27.7%`), and a restrained emerald progress bar.
6. **Band 5 — Light Comparison & Trust Pillars (`#F5F5F7`):** Calm 3-column editorial matrix comparing `Traditional Agency Suites`, `AI Employee Wrappers`, and `Plumb Overlay` (highlighted solely by a crisp top border accent, subtle dot status, zero garish check/X icon soup). Below sit three quiet trust pillars: **Draft-Only Guardrails**, **Zero Timesheets**, and **Read-First Privacy**.
7. **Band 6 — Light Minimal Pricing (`#FFFFFF` / `#F5F5F7`, `Pricing`):** Single centerpiece keynote card: `FLAT OVERLAY PLAN`, **`$299` `/month`**, unlimited team members and rotating contractors, 6 concise inclusions in a clean two-column grid, primary pill **Launch Interactive Sandbox** (`/demo`), and quiet ROI anchor caption (*"Pays for itself the first time it catches a single $1,500 out-of-scope ask."*).
8. **Band 7 — Dark Keynote Climax CTA & Quiet Footer (`#09090B`):** Centered finale (*"Know every dollar before the invoice goes out."*) with supporting line inviting founders straight into the seeded Northstar Creative sandbox, primary pill **Launch Live Demo** (`/demo`), secondary pill **Watch 90s Walkthrough**, and a minimal footer mirroring the site links, zero-telemetry restraint, and copyright.

### Visual Identity & Tokens

- **Color Architecture:** Strict alternating bands—Dark Cinema (`#09090B` canvas, `#131316` matte surface, `rgba(255,255,255,0.09)` hairlines, `#F5F5F7` primary / `#A1A1AA` secondary ink) and Light Daylight (`#F5F5F7` canvas, `#FFFFFF` cards, `rgba(0,0,0,0.07)` hairlines, `#0A0A0B` primary / `#52525B` secondary ink). Signal accents are reserved strictly for live proof data (`#22C55E` on dark, `#15803D` on light, `#D97706` watch, `#DC2626` out-of-scope).
- **Typography:** `Plus Jakarta Sans` (500–700) for display and section headings with tight tracking and `text-wrap: balance`, `Inter` (400–600) for body prose with bold Apple-style lead-ins, and `JetBrains Mono` (400–500) with `tabular-nums` for every dollar amount, percentage, hourly rate, section label, and timestamp.
- **Motion & Accessibility:** Compositor-only transitions (`transform`, `opacity`) under 200ms with crisp settling easing, full keyboard navigation inside the walkthrough modal and hero toggles, `prefers-reduced-motion` respect, WCAG AA contrast across both themes, and single-line `whitespace-nowrap` controls. Sticky navbar stays strictly `64px` (well under the 15% mobile viewport cap).

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Isolated Landing Theme Tokens:**
  - *Chosen Approach:* Introduce dedicated landing-page tokens (dark obsidian / light alabaster, `Plus Jakarta Sans` display font) alongside the existing workspace theme tokens rather than overwriting the `/demo` dashboard styling.
  - *Why:* Preserves the crisp Swiss-grid light aesthetic already verified inside the `/demo` console while giving the public marketing page true Apple × Spotify alternating cinema pacing.
  - *Alternatives Considered:* Re-theming the entire workspace to dark mode (rejected because the dashboard is explicitly designed as a light editorial Swiss grid).
- **Decision 2 — Pure Interactive UI Mockups Over Photography:**
  - *Chosen Approach:* Build tactile, stateful React mockups inside the hero stage, Bento cards, and mobile WhatsApp preview instead of static screenshots or generated photos.
  - *Why:* Matches confirmed user preference, loads instantaneously with razor-sharp vector clarity at any resolution, and lets visitors click toggles and buttons directly on `/` before opening `/demo`.
- **Decision 3 — Interactive 90s Walkthrough Modal:**
  - *Chosen Approach:* Build a lightweight 5-chapter stepped modal walkthrough (Scope Firewall, Passive Delivery Audit, Profit Guru Brief, Margin-Gated Outreach, Mobile WhatsApp Approvals) with step progress bar, prev/next controls, Escape dismissal, and a direct **Open in Live Demo** button targeting the matching route.
  - *Why:* Gives judges and founders a concise 90-second guided narrative right from the hero or finale without depending on external video embeds that can break in sandboxed environments.

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌────────────────────────────────────────────────────────────────────┐
│  URL Router (history.pushState + popstate)                         │
│                                                                    │
│   "/"  ────────────────────────►  Public Landing Page              │
│                                   ├── Sticky Adaptive Navbar       │
│                                   │   (dark/light band observer)   │
│                                   ├── Band 1: Dark Cinema Hero     │
│                                   │   (interactive Scope Catch)    │
│                                   ├── Band 2: Light Proof Strip    │
│                                   ├── Band 3: Light Bento Grid     │
│                                   │   (interactive WA phone card)  │
│                                   ├── Band 4: Dark Margin Sim      │
│                                   │   (3-step Northstar math)      │
│                                   ├── Band 5: Light Comparison     │
│                                   ├── Band 6: Light $299 Pricing   │
│                                   ├── Band 7: Dark Climax + Footer │
│                                   └── 90s Walkthrough Modal        │
│                                                                    │
│   "/demo"  ────────────────────►  Northstar Creative Workspace     │
│   "/firewall" | "/supervisor"     ├── Sidebar (with ← Home link)   │
│   "/profit"   | "/growth"         ├── All Existing Interactive     │
│   "/clients/:id" | "/integrations"│   Views & AI API Actions       │
│   "/mobile-wa"                    └── LocalStorage + Express API   │
└────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State:** The landing page pulls no destructive side effects into the workspace store—its mini interactive hero catch, mobile WA preview card, 3-step margin simulator, and walkthrough modal use self-contained local state seeded with the exact verified Northstar Creative math (`$49,000 → $55,400 → $64,400`, `11.4% → 21.7% → 27.7%`). Clicking any primary demo CTA navigates cleanly via `history.pushState` into `/demo` (or directly into the specific feature view from the walkthrough modal).
- **Interactive Component & State Mapping:**
  - *Adaptive Navbar:* Tracks scroll position over dark vs. light band section markers using `IntersectionObserver` to switch translucent surface fill, ink color, hairline border, and plumb-line logo color smoothly; smooth-scrolls to `#how-it-works`, `#roi`, and `#pricing`, or routes to `/demo`.
  - *Hero Stage:* Local toggle (`before` / `with`) switches the Kestrel Labs message view between unbilled risk and matched SOW clause; clicking `Approve & Send` flips approval state, updates the live corner margin readout (`11.4% → 16.3%`), and offers a reset button.
  - *Bento Mobile WA Card:* Clicking `Approve $2,400 Draft`, `Absorb as Goodwill`, or `Show SOW Clause` renders immediate inline confirmation/clause expansion inside the phone frame with a quiet reset control.
  - *Band 4 Margin Simulator:* Controlled by a 3-stop segmented selector (`0 | 1 | 2`) mirroring Baseline, Recover Scope (`+$6,400`), and Greenlight CRO (`+$9,000 / 58 hrs`); updates displayed Revenue, Net Profit, Net Margin, Labor Cost, Overhead, and bar scale via smooth compositor transforms.
  - *90s Walkthrough Modal:* Manages `open` boolean and `stepIndex` (`0..4`) with keyboard left/right/escape support, auto-progress indicator bar (pausable), and deep-link navigation straight into the matching `/demo` workspace route.
- **No Backend Changes:** Existing Express routes, Zod validation, `@google/genai` server proxy, and deterministic fallback logic remain completely untouched and continue powering `/demo`.
