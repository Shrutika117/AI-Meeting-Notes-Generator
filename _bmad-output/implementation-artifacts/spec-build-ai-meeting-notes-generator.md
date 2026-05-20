---
title: 'Build AI Meeting Notes Generator'
type: 'feature'
created: '2026-05-08'
status: 'done'
baseline_commit: 'NO_VCS'
context:
  - '{project-root}/_bmad-output/planning-artifacts/ai-meeting-notes-generator-bmad-analysis.md'
---

<frozen-after-approval reason="human-owned intent - do not modify unless human renegotiates">

## Intent

**Problem:** The repository contains BMAD planning artifacts but no working AI Meeting Notes Generator application. The assignment requires a complete single-page productivity app that calls Anthropic Claude, renders structured meeting notes, handles failures, and includes required submission files.

**Approach:** Build a polished vanilla HTML/CSS/JavaScript frontend plus a minimal Node.js backend proxy that reads `ANTHROPIC_API_KEY` from the environment. Include README, reflection, screenshot placeholder asset, prompt contract, safe JSON parsing, copy-to-clipboard, loading and error states, sample transcript, and responsive layout.

## Boundaries & Constraints

**Always:** Use HTML, CSS, and JavaScript; call Anthropic Messages through `POST https://api.anthropic.com/v1/messages`; use model `claude-sonnet-4-20250514`; return/render Summary, Action Items, Important Decisions, and Follow-up Email; parse JSON with try/catch; strip accidental markdown fences; show loading state and error card; keep API key out of client-side code; make mobile layout usable at 375px; include `index.html`, `README.md`, `screenshot.png`, and `REFLECTION.md`.

**Ask First:** Adding non-required stretch goals that expand the API schema, using a framework, adding package dependencies, or exposing a direct browser-to-Anthropic API path.

**Never:** Put a real API key in submitted code; skip required files; rely on a blank screen for failure; remove BMAD artifacts; require hosted deployment.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Generate notes | User submits a non-empty transcript | Backend calls Claude, frontend renders all four cards | Show error card on failed request |
| Sample transcript | User clicks sample button | Textarea fills with realistic meeting transcript | N/A |
| Empty transcript | User clicks Generate with empty textarea | No API call; validation error appears | Inline/error card message |
| Invalid model JSON | Claude returns fenced or malformed JSON | Strip fences and parse valid JSON; otherwise error card | Error card instead of blank screen |
| Copy email | Email output exists and user clicks Copy | Clipboard receives full email text; button confirms copy | Copy failure message if clipboard rejects |
| Missing API key | Server lacks `ANTHROPIC_API_KEY` | Request returns clear 500 JSON error | Frontend error card |

</frozen-after-approval>

## Code Map

- `index.html` -- Single-page app markup, frontend behavior, API response parsing, and rendering.
- `styles.css` -- Responsive workplace-focused UI, spinner, cards, mobile layout.
- `server.js` -- Minimal Node backend proxy for Anthropic Messages API and static files.
- `README.md` -- Setup, run, API key, and known limitations.
- `REFLECTION.md` -- Required 10-15 line assignment reflection.
- `screenshot.png` -- Submission screenshot artifact.
- `package.json` -- Local run script and project metadata.
- `.env.example` -- Safe environment variable template.
- `.gitignore` -- Prevents accidental local secret submission.

## Tasks & Acceptance

**Execution:**
- [x] `index.html` -- Create app structure and vanilla JS -- satisfies all frontend behavior requirements.
- [x] `styles.css` -- Create clean responsive UI -- satisfies readability and 375px mobile criteria.
- [x] `server.js` -- Add backend proxy and static server -- protects API key and integrates Claude.
- [x] `package.json`, `.env.example`, `.gitignore` -- Add run metadata and secret safety -- supports localhost submission.
- [x] `README.md`, `REFLECTION.md`, `screenshot.png` -- Add delivery artifacts -- satisfies submission checklist.

**Acceptance Criteria:**
- Given a transcript, when the user clicks Generate Meeting Notes, then an API request is triggered through the backend proxy.
- Given a successful Claude response, when parsing completes, then Summary, Action Items, Important Decisions, and Follow-up Email render.
- Given the API is processing, when the request is in flight, then a spinner or loading message is visible.
- Given an API or parsing failure, when generation fails, then an error card appears instead of a blank screen.
- Given an email has rendered, when Copy is clicked, then the email text is sent to the clipboard.
- Given the sample button is clicked, when the action completes, then the textarea contains a realistic transcript.
- Given submitted source files, when reviewed, then no real API key appears in client-side code.
- Given a 375px viewport, when the page is opened, then the layout remains usable and readable.

## Verification

**Commands:**
- `node --check server.js` -- expected: no syntax errors.
- `node --check create-screenshot.js` -- expected: no syntax errors if screenshot helper exists.
- `Get-ChildItem index.html,README.md,screenshot.png,REFLECTION.md` -- expected: all files exist.

**Manual checks:**
- Start `npm start`, open `http://localhost:3000`, use sample transcript, verify loading/error state if no API key is set.

## Suggested Review Order

**Architecture Entry Point**

- Frontend binds the complete required user flow in one page.
  [`index.html:20`](../../index.html#L20)

- Backend keeps Anthropic credentials server-side.
  [`server.js:70`](../../server.js#L70)

**AI Integration**

- Claude request uses the required Messages endpoint and model.
  [`server.js:88`](../../server.js#L88)

- Client submits transcript through the local proxy.
  [`index.html:128`](../../index.html#L128)

- JSON parsing strips fences and validates required keys.
  [`index.html:169`](../../index.html#L169)

**User Experience**

- Sample transcript exercises summary, decisions, actions, and email.
  [`index.html:80`](../../index.html#L80)

- Clipboard behavior copies the full follow-up email.
  [`index.html:153`](../../index.html#L153)

- Responsive CSS switches to single-column mobile layout.
  [`styles.css:273`](../../styles.css#L273)

**Submission Support**

- README documents setup, API key handling, and limitations.
  [`README.md:1`](../../README.md#L1)

- Reflection answers the required assignment prompts.
  [`REFLECTION.md:1`](../../REFLECTION.md#L1)
