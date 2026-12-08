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

## Next build steps

1. Connect Superlinked SIE for retrieval, classification and reranking.
2. Add structured invoice field extraction and customer/conversation data persistence.
3. Replace demo actions with mock WhatsApp and payment APIs.
4. Add a short end-to-end demo script and evaluation evidence.

## Run locally

From this folder, serve the files with any static file server, for example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.
