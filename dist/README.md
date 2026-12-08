# IndiFlow

Track 1 — Agentic Businesses in India

Live demo: https://indiflow-credit-agent.palefort512.chatgpt.site

IndiFlow is an AI-powered credit and customer follow-up agent for Indian businesses. It understands invoices, credit terms and multilingual WhatsApp conversations to decide which customers need attention, what message to send, and why.

## Current MVP

- Receivables overview with amount, timing and follow-up signals
- Signup and demo login flow with browser-persisted sessions
- Invoice workspace with search, status filters, add invoice and mark paid
- Customer priority queue
- Explainable agent insight panel
- Hindi follow-up draft with human approval
- Ask IndiFlow interaction for cash-flow questions
- Real local document import with invoice detection and persistent activity history
- Approved follow-ups are persisted in the workspace activity stream
- Responsive dashboard UI for the hackathon demo
- Account settings, export, validation and accessible keyboard navigation
- Structured invoice extraction from text, CSV and JSON-like imports
- Mock WhatsApp and payment events for an end-to-end collection workflow

## Integration boundary

The SIE adapter is in `sie-client.js`. It is ready for a backend-owned endpoint and short-lived credentials. The public demo uses deterministic local ranking and extraction until those credentials are available. See [DEMO_SCRIPT.md](DEMO_SCRIPT.md) and [EVALUATION.md](EVALUATION.md) for the walkthrough and evidence checklist.

## Run locally

From this folder, serve the files with any static file server, for example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.
