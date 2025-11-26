# Upstack Identity Demo Dashboard

Small React + Vite demo that mimics a slice of **Upstack Data's identity / attribution UI** using mock data.

It focuses on three concepts that matter for identity & performance marketing:

1. **EMQ (Event Match Quality) score card** – a single KPI with trend and status.
2. **Session stitching table** – how anonymous sessions get resolved to real shoppers.
3. **Abandonment uplift chart** – recovered revenue before vs. after identity resolution & CAPI.

The goal is not full functionality but to show how I think about **data-heavy UI, clarity, TypeScript, testing, and modern FE practices**.

---

## Tech stack

- **React + TypeScript**
- **Vite** for fast dev/build
- **Tailwind CSS** (utility-first styling)
- **Recharts** for lightweight charts
- **Vitest + Testing Library + JSDOM** for unit tests

---

## Getting started

```bash
# clone
git clone https://github.com/yara-ghawadrah-23/upstack-demo.git
cd upstack-demo

# install deps
npm install

# start dev server
npm run dev
