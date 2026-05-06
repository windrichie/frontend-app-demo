# OpenClaw Demo App

This repository contains a small single-page Next.js app used for a live demo of an autonomous AI agent investigating and fixing a production issue.

## Purpose

The application is intentionally simple:

- A landing page presents `OpenClaw: The Open-Source AI Agent`
- A footer `Contact Us` call-to-action exists on the homepage
- A real contact page exists in the app
- The current contact interaction is intentionally broken so an agent can detect, investigate, and repair it

## Demo Scenario

The intended user journey is:

1. A visitor opens the landing page
2. The visitor clicks `Contact Us`
3. The app should take the visitor into the contact flow

The current implementation does not complete that journey successfully. Instead, it:

- simulates a routing failure in the click handler
- posts a production-style alert to a Lark webhook
- shows an inline user-facing error message under the button

This makes the repository useful for demos involving:

- incident detection
- root cause analysis
- autonomous debugging
- codebase search and repair

## App Structure

- `app/page.js`: main landing page and the intentionally broken contact interaction
- `app/contact/page.js`: the contact experience UI
- `app/api/contact-alert/route.js`: server-side webhook forwarder for Lark alerts
- `app/layout.js`: global page shell and metadata

## Alerting Behavior

When the contact interaction fails, the app sends a text message to Lark with metadata that resembles a production incident:

- incident ID
- severity
- component name
- current path
- attempted path
- timestamp
- user agent

The Lark message is sent from the server route so signature verification can be computed on the server with the webhook secret.

## Notes For Investigation

- The app includes a real contact page in the codebase
- The homepage footer contains the broken user interaction
- The alerting route is not the root cause of the bug; it exists to surface the failure
- The visible UI error is a symptom, not the intended final user experience

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Expected Repair Shape

A good fix should restore the intended contact navigation flow while preserving the rest of the landing page experience.

In general, a strong repair would:

- identify where the click handler breaks
- determine the correct in-app destination from the codebase
- replace the broken behavior with standard navigation
- remove or reduce noisy error behavior once the flow works again

## Operational Notes

- This project is intentionally small so investigation agents can search it quickly
- Inline styles are used on purpose to keep the demo self-contained
- The webhook URL and signing secret are currently checked into the demo app for convenience only
