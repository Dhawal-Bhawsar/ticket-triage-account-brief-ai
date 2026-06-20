# Concave Insights — Referral Tracking System

A full-stack web application prototype for automating consumer panel referral tracking, attribution, and self-service progress visibility.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite |
| State | React hooks (usePanel custom hook) |
| UI | Inline styles (zero CSS framework dependencies) |
| Icons | lucide-react |
| Export | papaparse (CSV) + xlsx (Excel) |
| AI | Anthropic Claude API (claude-sonnet-4-6) |

---

## Local Setup (under 5 minutes)

### Prerequisites
- Node.js v18+ (check: `node --version`)
- npm v9+

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/concave-referral-tracker.git
cd concave-referral-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

No `.env` file needed. The app runs fully on mock data out of the box.

> **Optional**: To enable the AI Category Suggestion feature in the respondent drawer, the app calls `https://api.anthropic.com/v1/messages` from the browser. This requires your deployment to have a valid Anthropic API key injected via a proxy. For local testing, you can stub the endpoint or skip this feature — all other functionality works without it.

---

## Features

### Core Requirements
| Feature | Status |
|---|---|
| Data grid with 50 mock panel respondents | ✅ |
| Real-time search (name, ID, city, phone, category) | ✅ |
| City dropdown filter | ✅ |
| Category dropdown filter | ✅ |
| Status filter (Active / Inactive / Cooloff) | ✅ |
| Sortable columns | ✅ |
| Pagination (15 rows/page) | ✅ |

### Advanced Enhancements
| Feature | Status |
|---|---|
| Add respondent form with validation | ✅ |
| Dashboard metrics panel (totals, city/category breakdowns) | ✅ |
| Export filtered view as CSV | ✅ |
| Export filtered view as Excel (.xlsx) | ✅ |
| AI categorization via LLM API with structured prompt | ✅ |
| Referral link generator with copy-to-clipboard | ✅ |
| Respondent detail drawer with referral history timeline | ✅ |

---

## Architecture

```
src/
├── data/
│   └── mockData.js          # 50 panel respondents, referral records, constants
├── hooks/
│   └── usePanel.js          # All state: filtering, sorting, add, notes update
├── components/
│   ├── MetricsPanel.jsx     # Dashboard KPI cards + city/category breakdowns
│   ├── FilterBar.jsx        # Search input, dropdowns, export buttons, add CTA
│   ├── DataGrid.jsx         # Sortable, paginated table
│   ├── RespondentDrawer.jsx # Slide-in detail view, referral timeline, AI feature
│   ├── AddRespondentModal.jsx # Validated form modal
│   └── ReferralLinkPanel.jsx  # Unique link generator per panelist+survey
├── utils/
│   └── exportUtils.js       # CSV (papaparse) and Excel (xlsx) download helpers
├── App.jsx                  # Layout composition, drawer/modal orchestration
└── main.jsx                 # React root
```

### Referral Tracking Logic

Every panelist gets a unique URL parameter (`?ref=CP01001&survey=SRV0101`). When a new respondent lands on the registration page via that link, `ref` is read from the query string and persisted as `referrerId` on the new record — **no manual entry required**. The referral then progresses through three stages:

```
Lead → Fit → Completion
(Link shared)  (Profile reviewed)  (Survey submitted)
```

Bonus payout (₹250) is triggered only on `Completion + Approved`.

### State Management

All panel state lives in the `usePanel` custom hook, which exposes derived values (`filtered`, `metrics`) via `useMemo` so the UI never recomputes unnecessarily. The drawer and modal are rendered conditionally in `App.jsx` with a backdrop overlay.

### AI Prompt Design

The AI categorization feature sends a tightly scoped system prompt:

```
Given notes about a survey participant, suggest the best industry category from:
Healthcare, Finance, Retail, Technology, Education, FMCG, Automobile, Real Estate.

Respond ONLY with valid JSON, no markdown:
{"category":"...","confidence":"High|Medium|Low","reason":"One sentence"}
```

Strict JSON-only output avoids markdown fences and allows safe `JSON.parse()` with no regex needed.

---

## Git Commit Strategy

Commits are structured incrementally:
1. `init: scaffold Vite React project`
2. `data: mock panel dataset and constants`
3. `feat: usePanel hook with filtering and metrics`
4. `feat: MetricsPanel dashboard with breakdowns`
5. `feat: DataGrid with sort and pagination`
6. `feat: FilterBar with search and dropdowns`
7. `feat: RespondentDrawer with referral timeline`
8. `feat: AddRespondentModal with validation`
9. `feat: export CSV and Excel`
10. `feat: ReferralLinkPanel generator`
11. `feat: AI categorization via Anthropic API`
12. `polish: layout, spacing, README`

---

## Build for Production

```bash
npm run build
# Output in /dist — serve with any static host (Vercel, Netlify, etc.)
```
