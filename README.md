# AI Meeting Notes Generator

A single-page AI productivity tool that turns a raw meeting transcript into a structured summary, action items, important decisions, and a ready-to-send follow-up email.

The app uses a small Node.js backend proxy so the Anthropic API key stays out of browser code.

## Features

- Large transcript input area.
- Realistic sample transcript button.
- Generate Meeting Notes button.
- Anthropic Claude integration using `claude-sonnet-4-20250514`.
- Four output sections:
  - Summary.
  - Action Items.
  - Important Decisions.
  - Follow-up Email.
- Copy-to-clipboard button for the follow-up email.
- Loading spinner while the AI request is processing.
- Graceful error card for API or parsing failures.
- Safe JSON parsing with try/catch and accidental backtick fence stripping.
- Responsive layout for desktop and mobile, including 375px width.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Node.js backend proxy
- Anthropic Claude Messages API

## Setup

1. Install Node.js if it is not already installed.
2. Copy `.env.example` to `.env`.
3. Add your Anthropic API key:

```text
ANTHROPIC_API_KEY=your_real_key_here
ANTHROPIC_MODEL=claude-sonnet-4-20250514
ANTHROPIC_FALLBACK_MODEL=claude-3-haiku-20240307
PORT=3000
```

4. Start the app:

```bash
npm start
```

5. Open:

```text
http://localhost:3000
```

## How It Works

The browser sends the transcript to `/api/generate`. The local Node server reads `ANTHROPIC_API_KEY` and `ANTHROPIC_MODEL` from the environment, sends the request to `https://api.anthropic.com/v1/messages`, and returns Claude's raw JSON text to the browser.

The assignment model is `claude-sonnet-4-20250514`. If that model is unavailable for the current Anthropic account, the server automatically retries once with `ANTHROPIC_FALLBACK_MODEL`, defaulting to `claude-3-haiku-20240307`. If both configured models are unavailable, the server checks `GET /v1/models` and uses the first model available to the current API key so the app can keep working during local development.

## Anthropic Diagnostics

To verify whether the current API key can see Anthropic models, start the server and open:

```text
http://localhost:3000/api/diagnostics/models
```

This route calls `GET https://api.anthropic.com/v1/models` with the same server-side API key, logs the available model IDs, and returns clearer categories for invalid keys, workspace restrictions, model access issues, billing or activation problems, and rate limits.

The frontend strips accidental markdown code fences, parses the JSON inside a try/catch block, validates the required keys, and renders the four output cards.

## Required API Output Format

Claude is prompted to return valid JSON only:

```json
{
  "summary": "2-3 sentence paragraph",
  "actions": ["Action with owner and deadline if mentioned"],
  "decisions": "Bullet-point decisions as a string",
  "email": "Subject: ...\n\nEmail body"
}
```

## Known Limitations

- A real Anthropic API key is required for live generation.
- Localhost is used for submission; hosted deployment is not included.
- Optional stretch goals such as dark mode, PDF export, history, language toggle, and confidence indicators are not included in the MVP.

## Submission Files

- `index.html` - complete frontend application.
- `server.js` - local backend proxy for the Claude API.
- `styles.css` - responsive UI styling.
- `README.md` - setup and usage instructions.
- `screenshot.png` - app screenshot artifact.
- `REFLECTION.md` - assignment reflection.
