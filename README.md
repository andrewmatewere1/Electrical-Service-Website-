# Willz Electrical Service — Static Site

Files created:

- `index.html` — main site
- `css/styles.css` — styles and responsive rules
- `js/main.js` — small form handler

How to view:

1. Open `index.html` in a browser (double-click or serve from a static server).
2. On mobile, the layout adapts; "Call Now" uses `tel:` to initiate calls.

Notes:


- Request Service form shows a local confirmation (no backend included).

Server (optional) — receive form requests and email the business:

1. Copy `server/.env.example` to `server/.env` and fill SMTP values and `TO_EMAIL`.
2. From `server` run:

```powershell
npm install
npm start
```

3. Open `http://localhost:3000` and submit the form. The server will POST `/api/request` and send an email.

If you prefer a hosted form service instead of running a server, I can wire the form to Formspree or Netlify Forms.

Formspree instructions (hosted email service):

1. Create a Formspree account and get your form endpoint (example: `https://formspree.io/f/yourFormId`).
2. Edit `index.html` and add the attribute `data-formspree="https://formspree.io/f/yourFormId"` to the `<form id="request-form">` element.
3. The frontend will detect `data-formspree` and send the request there (no server required).

Example: `<form id="request-form" data-formspree="https://formspree.io/f/abcd1234">`.

New pages:

- `sell-buy.html` — separate page that contains both Sell With Us and Buy From Us.

Update the nav: the main site links to `sell-buy.html` for Sell/Buy.
# Electrical-Service-Website-
**last update 2025**

##last update 2025
