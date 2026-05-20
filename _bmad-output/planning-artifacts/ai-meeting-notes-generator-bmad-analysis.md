# BMAD Analyst Report: AI Meeting Notes Generator

## Document Control

| Field | Value |
| --- | --- |
| Project Name | AI Meeting Notes Generator |
| Assignment Theme | Build a real AI-powered productivity tool in one day |
| Duration | 1 Day |
| Difficulty | Beginner |
| Method | BMAD + Codex |
| Type | Solo Project |
| Source Document | `C:\Users\Shrutika.Nalgune\Downloads\intern_assignment_ai_meeting_notes.docx` |
| Analyst Role | BMAD Business Analyst and Product Analyst |
| Output Language | English |

## 1. Executive Summary

The AI Meeting Notes Generator is a single-page web application that allows a user to paste a raw meeting transcript and instantly receive four AI-generated outputs: a structured meeting summary, action items, important decisions, and a ready-to-send follow-up email.

The product goal is not only functional completion but also workplace usability. The assignment explicitly expects a polished tool that someone would realistically want to use every day at work. The project is framed around the business problem that meetings consume significant salary time, often costing companies thousands of rupees for a 10-person, 1-hour meeting, while many meetings produce no written record. This tool solves that gap by automatically generating useful written meeting artifacts.

The solution must use the Anthropic Claude API, specifically model `claude-sonnet-4-20250514`, and must protect the API key by avoiding exposure in client-side code. The assignment can be completed with vanilla HTML, CSS, and JavaScript, with no framework required. Localhost is acceptable for submission.

## 2. Business Context

### 2.1 Problem Statement

Meetings are expensive and often poorly documented. A meeting may produce decisions and commitments, but without written notes, teams lose accountability, clarity, and follow-through.

### 2.2 Business Rationale

The assignment states that a 10-person, 1-hour meeting costs a company thousands of rupees in salary time. Despite that cost, most meetings produce no written record. The AI Meeting Notes Generator is intended to automate part of this knowledge-work burden by turning a raw transcript into structured outputs that can be used immediately after the meeting.

### 2.3 Product Value Proposition

The product helps users convert raw meeting transcripts into:

1. A concise summary.
2. A list of action items.
3. A record of important decisions.
4. A professional follow-up email.

The value is speed, clarity, accountability, and reduced manual administrative work after meetings.

## 3. Product Vision

Build a polished, practical, AI-powered productivity tool that can be used by a working professional to generate meeting notes from a transcript in one interaction.

The first version should prioritize:

1. Reliable transcript input.
2. Strong prompt design.
3. Accurate structured AI output.
4. Safe JSON parsing.
5. Clear output rendering.
6. Graceful failure handling.
7. A clean responsive interface.
8. Submission readiness with required documentation and screenshot.

## 4. Target Users and Stakeholders

### 4.1 Primary User

The primary user is a workplace professional who has a raw meeting transcript and needs a structured written record quickly.

Likely examples include:

1. Interns or junior team members asked to prepare meeting notes.
2. Project coordinators.
3. Team leads.
4. Product or operations staff.
5. Anyone responsible for sending meeting follow-ups.

### 4.2 Assignment Stakeholders

| Stakeholder | Need |
| --- | --- |
| Student / Builder | Complete the project within one day and submit all required files. |
| Supervisor / Evaluator | Review whether the solution meets the pass/fail acceptance criteria. |
| End User | Paste a transcript and receive useful meeting notes quickly. |
| Development Assistant / Codex | Help build the project incrementally without overwhelming the implementation flow. |

## 5. Scope

### 5.1 In Scope

The assignment requires a single-page web application with:

1. A large textarea where the user pastes a raw meeting transcript.
2. A sample transcript button that pre-fills a realistic example.
3. A clearly labelled Generate Meeting Notes button.
4. A call to the Anthropic Claude API when Generate is clicked.
5. Four AI-generated output cards:
   - Summary.
   - Action Items.
   - Important Decisions.
   - Follow-up Email.
6. Copy-to-clipboard functionality for the follow-up email.
7. A loading state with a spinner while the AI is processing.
8. Graceful API error handling.
9. Safe JSON response parsing with try/catch.
10. Backtick fence stripping before parsing, in case the model returns accidental markdown fences.
11. Responsive layout for desktop and mobile.
12. A clean, readable interface.
13. API key protection through environment variable usage or a simple backend proxy.
14. Required submission files:
   - `index.html`.
   - `README.md`.
   - `screenshot.png`.
   - `REFLECTION.md`.

### 5.2 Out of Scope

Hosting is not required. Localhost is acceptable.

The following are optional stretch goals only and are not required for passing:

1. Language toggle for English, Hindi, and Hinglish.
2. Dark mode.
3. Export to PDF.
4. Persistent history using localStorage for the last 5 meeting notes.
5. Confidence indicators for action items.

## 6. Required User Experience

### 6.1 Core User Flow

1. User opens the single-page application.
2. User pastes a raw meeting transcript into a large textarea.
3. Alternatively, user clicks the sample transcript button to pre-fill a realistic example.
4. User clicks the clearly labelled Generate Meeting Notes button.
5. Application shows a loading state with spinner or message.
6. Application sends the transcript to the Anthropic Claude API.
7. Application receives a response from the API.
8. Application safely parses the JSON response.
9. Application renders four output cards:
   - Summary.
   - Action Items.
   - Important Decisions.
   - Follow-up Email.
10. User can copy the follow-up email using the copy button.
11. If the API call or parsing fails, the application shows a graceful error card instead of a blank screen.

### 6.2 Required Interface Elements

| Interface Area | Required Element | Requirement |
| --- | --- | --- |
| Input Area | Transcript textarea | Large textarea for raw meeting transcript. |
| Input Area | Sample transcript button | Pre-fills a realistic example so users can try the tool immediately. |
| Input Area | Generate Meeting Notes button | Clearly labelled and triggers API call. |
| Output Area | Summary card | Displays summary output. |
| Output Area | Action Items card | Displays action items output. |
| Output Area | Important Decisions card | Displays decisions output. |
| Output Area | Follow-up Email card | Displays professional email output. |
| Usability | Copy button | Copies follow-up email text to clipboard. |
| Usability | Loading spinner or message | Visible while AI is processing. |
| Usability | Error card | Displayed if API call fails or parsing fails. |
| Layout | Responsive layout | Works on desktop and mobile screens. |

## 7. AI Output Requirements

When the user clicks Generate, the app must call the Anthropic Claude API and produce four structured output cards.

| Output Card | Description | Format |
| --- | --- | --- |
| Summary | 2-3 sentence paragraph capturing meeting purpose, participants, and key outcomes. | Prose paragraph |
| Action Items | Every task committed to during the meeting, with owner name and deadline if mentioned. | Numbered list |
| Important Decisions | All decisions that were confirmed or agreed upon. | Bullet points |
| Follow-up Email | A professional email ready to send to attendees summarising the above. | Email with Subject line |

## 8. Technical Requirements

### 8.1 Technology Stack

| Technology | Requirement |
| --- | --- |
| Language | HTML, CSS, JavaScript. No framework required; vanilla JS is acceptable. |
| AI Model | Anthropic Claude API, model: `claude-sonnet-4-20250514`. |
| API Call | Fetch API or Axios. POST to `https://api.anthropic.com/v1/messages`. |
| Styling | Builder's choice: plain CSS, Tailwind CDN, or Bootstrap CDN. |
| Hosting | Not required for submission. Localhost is acceptable. |

### 8.2 API Prompt Requirements

The prompt sent to Claude must instruct the model to return a valid JSON object only.

The response must not include:

1. Markdown backticks.
2. Preamble text.
3. Any extra explanation outside the JSON object.

The JSON must contain exactly four keys:

| Key | Type | Required Content |
| --- | --- | --- |
| `summary` | string | 2-3 sentence paragraph. |
| `actions` | array of strings | Each item is one action with owner and deadline. |
| `decisions` | string | Bullet-point list using the specified separator character from the assignment text. The extracted brief says "using the character as separator"; the separator character is ambiguous in the source extraction and should be clarified during prompt implementation. |
| `email` | string | Starts with `Subject:` line, then a blank line, then the email body. |

### 8.3 Prompt Engineering Requirement

Prompt quality is a core learning outcome of the assignment. The assignment explicitly says the quality of the output depends entirely on how well the system prompt is written.

Required prompt work:

1. Spend time experimenting with instructions.
2. Test the prompt with multiple transcripts.
3. Use the Claude API Playground before coding if possible.
4. Start coding only once the prompt returns the expected structure reliably.

### 8.4 API Response Handling

The application must:

1. Parse the JSON response safely using `try/catch`.
2. Strip accidental backtick fences before parsing.
3. Display an error card if parsing fails.
4. Display an error card if the API returns a non-200 status.
5. Avoid blank screens on failure.
6. Never expose the API key in client-side code.
7. Use an environment variable or a simple backend proxy for API key handling.

## 9. Functional Requirements

### FR1: Transcript Input

The system shall provide a large textarea where the user can paste a raw meeting transcript.

Acceptance link: Transcript input and Generate button work.

### FR2: Sample Transcript

The system shall provide a sample transcript button that pre-fills the textarea with a realistic example.

Acceptance link: Sample transcript loads correctly.

### FR3: Generate Meeting Notes

The system shall provide a clearly labelled Generate Meeting Notes button.

When clicked, the button shall trigger the API call.

Acceptance link: Clicking Generate triggers API call.

### FR4: Claude API Integration

The system shall call the Anthropic Claude Messages API using model `claude-sonnet-4-20250514`.

The API call shall be made through Fetch API or Axios as a POST request to `https://api.anthropic.com/v1/messages`.

### FR5: Summary Output

The system shall render a Summary output card.

The summary shall be a 2-3 sentence paragraph capturing:

1. Meeting purpose.
2. Participants.
3. Key outcomes.

### FR6: Action Items Output

The system shall render an Action Items output card.

The action items shall include every task committed to during the meeting, with owner name and deadline if mentioned.

The output shall be displayed as a numbered list.

### FR7: Important Decisions Output

The system shall render an Important Decisions output card.

The decisions shall include all decisions that were confirmed or agreed upon.

The output shall be displayed as bullet points.

### FR8: Follow-up Email Output

The system shall render a Follow-up Email output card.

The email shall be professional and ready to send to attendees.

The email shall start with a `Subject:` line, followed by a blank line and then the email body.

### FR9: Copy Follow-up Email

The system shall provide a copy-to-clipboard button on the follow-up email section.

The clipboard shall receive the full email text.

### FR10: Loading State

The system shall display a spinner or loading message while the AI request is processing.

### FR11: API Error Handling

The system shall display an error message gracefully if the API call fails.

An error card shall be shown instead of a blank screen.

### FR12: JSON Parsing Error Handling

The system shall safely parse model output using try/catch.

The system shall strip accidental code fences before parsing.

If parsing fails, the system shall display an error card.

### FR13: Responsive Layout

The system shall work on both desktop and mobile screens.

The assignment specifically requires usability at a 375px viewport.

### FR14: Submission Documentation

The solution shall include:

1. `README.md`.
2. `screenshot.png`.
3. `REFLECTION.md`.
4. `index.html`.

## 10. Non-Functional Requirements

### NFR1: Usability

The interface must be clean, readable, and polished enough that someone would actually want to use it at work every day.

### NFR2: Responsiveness

The layout must be usable on desktop and mobile screens, including a 375px viewport.

### NFR3: Reliability

The app must handle API errors and parsing errors gracefully.

### NFR4: Security

The API key must not be exposed in submitted client-side code.

The assignment allows either:

1. Environment variable usage.
2. A simple backend proxy.

### NFR5: Maintainability

The code should be simple enough for a beginner one-day solo project, using HTML, CSS, and JavaScript without requiring a framework.

### NFR6: Prompt Robustness

The prompt must be well-engineered to produce specific, structured, and accurate output.

### NFR7: Submission Completeness

The repository or ZIP must include every required artifact and must be understandable to an evaluator.

## 11. Acceptance Criteria Traceability Matrix

| Area | Criterion | Pass Condition | Related Requirement |
| --- | --- | --- | --- |
| Functionality | Transcript input and Generate button work | Clicking Generate triggers API call. | FR1, FR3, FR4 |
| Functionality | All four output sections appear | Summary, Actions, Decisions, Email all render. | FR5, FR6, FR7, FR8 |
| Functionality | Loading state shown during API call | Spinner or message visible while waiting. | FR10 |
| Functionality | Error is handled gracefully | Error card shown instead of blank screen. | FR11, FR12 |
| Functionality | Copy button works on email section | Clipboard receives email text. | FR9 |
| Functionality | Sample transcript loads correctly | Button pre-fills textarea with example. | FR2 |
| Code Quality | Prompt is well-engineered | Output is specific, structured, and accurate. | NFR6, FR4 |
| Code Quality | JSON parsing is safe | Try/catch used, backtick stripping present. | FR12 |
| Code Quality | No API key in submitted code | Key is removed or stored in a variable marked clearly. | NFR4 |
| UI/UX | Interface is clean and readable | No broken layout, text is legible, cards are visible. | NFR1 |
| UI/UX | Works on mobile screen width | Layout is usable on 375px viewport. | FR13, NFR2 |
| Delivery | README.md is present | Explains app and how to run it. | FR14 |
| Delivery | Screenshot is included | Shows working app with real output. | FR14 |

## 12. Delivery Requirements

The final submission must be a ZIP file or GitHub repository link containing:

| File | Requirement |
| --- | --- |
| `index.html` | The complete application with API key removed. |
| `README.md` | Short description, setup steps, and known limitations. |
| `screenshot.png` | Screenshot of the app showing real output from a transcript. |
| `REFLECTION.md` | 10-15 lines answering: What was the hardest part? What would you improve with more time? What did you learn about LLM prompting? |

Submission deadline: end of business on the day of assignment.

Submission email subject line:

```text
[Intern Assignment] AI Meeting Notes Generator - [Your Name]
```

## 13. Recommended MVP Implementation Path

The assignment team provides an explicit work strategy: prompt first, code second, and ask Codex one thing at a time.

Recommended sequence:

1. Draft the Claude prompt.
2. Test the prompt manually in the Claude API Playground with a sample transcript.
3. Create the basic single-page UI with textarea, sample button, generate button, and output card placeholders.
4. Add backend proxy or environment-variable based API handling to avoid exposing the API key.
5. Implement the API request.
6. Implement safe response parsing with backtick stripping and try/catch.
7. Render all four output cards.
8. Add loading state.
9. Add graceful error card.
10. Add copy-to-clipboard for the email card.
11. Polish responsive layout for desktop and 375px mobile width.
12. Create README.
13. Capture `screenshot.png` showing real output.
14. Write `REFLECTION.md` in 10-15 lines.
15. Remove or protect any API key before submission.
16. Package as ZIP or push to GitHub.

## 14. Suggested Prompt Contract

The implementation prompt should enforce the assignment's JSON contract exactly.

Recommended system instruction:

```text
You are an expert meeting notes assistant. Convert the user's raw meeting transcript into a valid JSON object only.

Return no markdown, no code fences, no commentary, and no preamble.

The JSON object must contain exactly these four keys:
{
  "summary": "A 2-3 sentence paragraph capturing the meeting purpose, participants, and key outcomes.",
  "actions": [
    "Each action item as one string, including owner name and deadline if mentioned."
  ],
  "decisions": "A bullet-point list of all confirmed or agreed decisions.",
  "email": "Subject: ...\n\nProfessional follow-up email body for attendees."
}

Rules:
- Include every task that someone committed to during the meeting.
- Include owner names and deadlines when the transcript mentions them.
- Do not invent owners, deadlines, decisions, or attendees.
- If no action items are present, return an empty actions array.
- If no decisions are present, return an empty decisions string.
- The summary must be 2-3 sentences.
- The email must start with a Subject: line, then a blank line, then the body.
- Output valid JSON only.
```

Note: The source assignment says the `decisions` value should be a string containing a bullet-point list "using the character as separator," but the extracted text does not identify the actual separator character. During implementation, this should be clarified or represented consistently, for example by using newline-separated bullet points in the string.

## 15. Sample Transcript Requirement

The sample transcript button must pre-fill a realistic meeting example so users can try the tool immediately.

The sample should include enough signal for all four output sections:

1. Meeting purpose.
2. Participants.
3. At least two action items.
4. Owners for action items.
5. Deadlines for at least some action items.
6. At least one clear decision.
7. Enough context to generate a follow-up email.

## 16. Error and Edge Case Analysis

### 16.1 Required Error Cases

| Case | Expected Behavior |
| --- | --- |
| API returns non-200 status | Show an error card. |
| API call fails due to network or credentials | Show an error card. |
| Claude returns invalid JSON | Strip backtick fences if present, attempt parse, then show error card if parsing still fails. |
| Claude returns markdown code fences | Strip fences before JSON.parse. |
| Clipboard write fails | Ideally show a small failure state or message, though the assignment only requires the copy button to work. |

### 16.2 Product Edge Cases

| Case | Analyst Recommendation |
| --- | --- |
| Empty transcript | Disable Generate or show validation message before API call. |
| Very short transcript | Allow generation but prompt should avoid inventing facts. |
| Transcript has no decisions | Render empty decisions state rather than hallucinating. |
| Transcript has no action items | Render an empty actions list or "No action items identified." |
| Model adds extra keys | Parser or renderer should ignore extra keys, but prompt must ask for exactly four keys. |
| Model omits a key | Show parsing/format error or provide fallback empty state. |

## 17. Security and API Key Analysis

The assignment explicitly says never expose the API key in client-side code.

Because a pure `index.html` file cannot safely store an API key, the safest implementation pattern is:

1. Keep the UI in `index.html`.
2. Use a simple backend proxy for the Anthropic request.
3. Read the API key from an environment variable on the backend.
4. Remove any real key before submission.

If the project remains entirely client-side for demonstration, the submitted file must not contain a real API key. However, that limits real API functionality unless the evaluator supplies a key through a safe runtime path.

## 18. Optional Stretch Goals

The following are explicitly optional bonus challenges and should not block the MVP:

| Stretch Goal | Assignment Description | Analyst Note |
| --- | --- | --- |
| Language toggle | Add dropdown to choose output language: English, Hindi, or Hinglish. Pass the choice in the API prompt. | Valuable if MVP is done early. |
| Dark mode | Add a theme toggle using CSS variables. | Low-risk polish item. |
| Export to PDF | Add a button that exports all four output sections as a downloadable PDF using browser print dialog or a library like jsPDF. | Useful but can add complexity. |
| Persistent history | Store the last 5 meeting notes in localStorage so the user can return to previous results. | Good productivity enhancement. |
| Confidence indicators | Ask Claude to return a confidence score from 1-5 for each action item and render as a coloured badge. | Conflicts with exact four-key JSON requirement unless carefully designed; should be treated as post-MVP and requires prompt/schema expansion. |

## 19. Resources and References from Assignment

| Resource | Link / Description |
| --- | --- |
| Anthropic API Docs | `https://docs.anthropic.com` - Messages endpoint, model names, authentication. |
| Claude API Playground | `https://console.anthropic.com` - Test prompts before coding. |
| Tailwind CDN | `https://cdn.tailwindcss.com` - Add as a script tag for easy styling. |
| MDN Fetch API | `https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API`. |
| JSON.parse safely | Always wrap in try/catch. Strip ``` fences before parsing. |
| Clipboard API | `navigator.clipboard.writeText(text)` - works in modern browsers on HTTPS. |
| BMAD Overview | Ask supervisor for the internal BMAD onboarding doc. |

## 20. Team Tips from Assignment

### Tip 1: Prompt first, code second

Before writing any code, go to `console.anthropic.com` and test the prompt manually. Paste a sample transcript, run it, and inspect the response. Start coding only once the prompt works.

### Tip 2: Ask Codex one thing at a time

Do not dump 10 requirements into one Codex prompt. Get the basic structure working first, then add each feature one by one. Codex may get confused by very long prompts.

### Tip 3: When stuck, describe the problem, not the solution

Instead of saying "Add a try/catch here," say: "The app crashes when the API returns an error. Fix it so an error card appears instead." Let Codex decide how to implement it.

### Tip 4: You are the product owner

Codex may generate working code that looks ugly or structured differently than expected. That is acceptable. The user's job is to review it, test it, and tell Codex what to fix. Think like a PM, not a debugger.

## 21. Key Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| API key accidentally exposed in `index.html` | Fails code quality criterion and creates security risk. | Use backend proxy and environment variable. Remove real key before submission. |
| Model returns non-JSON text | App fails to render output. | Strong prompt, backtick stripping, try/catch parsing, error card. |
| Prompt produces vague action items | Fails prompt quality criterion. | Test prompt with multiple transcripts and require owner/deadline extraction. |
| Missing required output section | Fails functionality criterion. | Render all four cards and validate required keys. |
| No mobile testing | Fails UI/UX criterion for 375px viewport. | Test responsive layout at 375px before final screenshot. |
| Missing README, screenshot, or reflection | Fails delivery criteria. | Use final submission checklist. |
| Building stretch goals too early | MVP completion risk. | Complete pass/fail criteria first. |

## 22. Open Questions and Ambiguities

| Question | Why It Matters | Recommended Handling |
| --- | --- | --- |
| What exact separator character is intended for the `decisions` string? | The extracted assignment says "using the character as separator" but does not show the character. | Use newline-separated bullet points unless supervisor clarifies. |
| Will the evaluator run the app with a real Anthropic API key? | Determines whether backend proxy setup instructions must be especially clear. | Provide README instructions for setting an environment variable. |
| Is a backend file allowed even though the required file list names `index.html`? | API key security requires a backend proxy for real calls. | Include backend proxy if needed, while ensuring `index.html` remains the complete frontend application. |
| Should screenshot show live Claude output or mock output? | Assignment says screenshot should show working app with real output. | Use real output if API access is available; otherwise clearly document limitation. |

## 23. Definition of Done

The project is done when:

1. User can paste a transcript.
2. User can load a realistic sample transcript.
3. User can click Generate Meeting Notes.
4. The app calls Anthropic Claude API using model `claude-sonnet-4-20250514`.
5. A loading spinner or message appears during processing.
6. The app displays Summary, Action Items, Important Decisions, and Follow-up Email.
7. The follow-up email can be copied to clipboard.
8. API failures display an error card.
9. JSON parsing failures display an error card.
10. JSON parsing uses try/catch.
11. Accidental markdown backtick fences are stripped before parsing.
12. No API key is exposed in submitted client-side code.
13. Layout is clean, readable, and usable.
14. Layout works at 375px mobile width.
15. `README.md` explains the app, setup steps, and known limitations.
16. `screenshot.png` shows the app with real output.
17. `REFLECTION.md` contains 10-15 lines answering the required reflection questions.
18. Submission is packaged as ZIP or GitHub repository link.
19. Submission is sent by end of business on assignment day.
20. Email subject follows: `[Intern Assignment] AI Meeting Notes Generator - [Your Name]`.

## 24. Final Analyst Recommendation

The assignment is well suited to a small, focused MVP. The highest-value path is to implement only the required acceptance criteria first, with special attention to prompt engineering, API key safety, JSON parsing robustness, and responsive UI polish.

The recommended implementation shape is a simple single-page frontend plus a minimal backend proxy. That approach satisfies the assignment's beginner-friendly technology expectations while also meeting the non-negotiable security requirement that the API key must not be exposed in client-side code.

Stretch goals should be deferred until the full pass/fail checklist is satisfied and verified.
