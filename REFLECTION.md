# Reflection

The hardest part was designing the API boundary safely while keeping the project simple enough for a one-day beginner assignment.
The assignment asks for a single-page app, but it also says the API key must never be exposed in client-side code.
I solved that by using a minimal Node backend proxy that reads the Anthropic key from an environment variable.
Another important challenge was prompt design, because the UI depends on Claude returning predictable JSON.
The prompt gives Claude an exact four-key schema and tells it not to include markdown fences or extra text.
I still added backtick stripping and try/catch parsing because AI responses can be inconsistent.
With more time, I would add automated browser tests for the loading state, error state, and copy button.
I would also add the optional language toggle for English, Hindi, and Hinglish.
Persistent history would make the tool more useful for people who process several meetings in a day.
I learned that LLM prompting works best when the output contract is strict and examples are concrete.
I also learned that product quality depends on failure handling, not just the happy path.
The final app focuses on the required MVP before adding stretch features.
