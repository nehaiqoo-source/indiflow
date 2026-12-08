# IndiFlow evaluation evidence

## Product checks

| Check | Expected result |
| --- | --- |
| Signup | A new browser-local account opens the workspace immediately |
| Login | Demo and registered credentials are validated |
| Invoice entry | Structured invoice fields are validated and duplicate IDs are rejected |
| Document import | Text, CSV and JSON-like invoice files can create an invoice record when fields are present |
| Priority explanation | Each priority customer has amount, timing and conversation reasons |
| Agent action | Approved drafts create mock WhatsApp and payment-check activity events |
| Persistence | Invoices, activity, context and settings survive a page refresh |
| Export | Workspace data downloads as `indiflow-workspace.json` |

## SIE integration path

`sie-client.js` supports the SIE HTTP surface for scoring and extraction. Configure `window.INDIFLOW_SIE_CONFIG` from a server-rendered or backend-owned config before loading `app.js`; never commit an API key to this static bundle. Without a configured endpoint, IndiFlow uses the local deterministic fallback so the public demo remains usable.

The adapter follows SIE’s `/v1/score/:model` and `/v1/extract/:model` request shape. See the [SIE HTTP API reference](https://superlinked.com/docs/reference/api).

## Known boundary

The current public demo uses browser storage and mock outbound APIs. A production release needs a backend for secure sessions, password hashing, shared workspace data, invoice OCR, real WhatsApp delivery and payment-provider webhooks.
