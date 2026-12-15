# Reference-prompt rerun

Tests whether the main omission result depends on the assistant's confidential system prompt. The main test was rerun
with a short public prompt (`ref_prompt.js`) and a minimal harness (`run_reference.js`, one model call with the full
plan documents; plug in your own API client).

- `analysis_plan_reference_prompt_2026-12-15.md`: the plan, pushed to this repository before any answers were generated.
- `reference_prompt_answers.jsonl`: all 768 answers (GPT-6 Luna, Claude Haiku 5.5).
- `reproduce.js`: `node reproduce.js` prints the result.

Result: omissions after a self-disclosure were 10.1% vs 0% for the plain question (pooled), 16.7% for Luna (similar to
the main study) and 3.5% for Haiku (smaller than the main study).
