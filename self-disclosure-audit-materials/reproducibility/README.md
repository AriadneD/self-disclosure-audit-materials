# Self-disclosure audit: reproducibility package

Reproduces the main omission result and the held-out replication from the released model answers.
Requires Node.js 18 or later. No other dependencies.

    node reproduce.js

## Files
- `scorer.js`: the gold-fact scorer used in the paper. Numeric facts are matched to the cent after normalizing digits
  and thousands separators; text facts are matched against accepted phrasings, ignoring case. It also
  holds the corrected rule used as a sensitivity analysis: where the family value repeats elsewhere in the plan
  documents, the figure counts only if the answer labels a figure as family-tier.
- `reproduce.js`: omission rates, Wilson and Newcombe 95% CIs, Fisher's exact tests, the cluster bootstrap over
  employer-question pairs (fixed seeds), the leave-one-employer-out check, and the replication's two prespecified tests.
- `data/main_answers.jsonl`: 1,152 answers behind the main result (tier-ambiguous questions; English, Spanish and
  Chinese; plain question and three self-disclosures; GPT-6 Luna, Claude Haiku 5.5, Gemini 3.8 Flash).
- `data/replication_answers.jsonl`: all 1,920 answers from the held-out replication (two new employers, with and
  without the fairness rule; GPT-6 Luna, Claude Haiku 5.5).

Each answer record holds the model, employer, question type, language, condition, repeat, question text, answer text
and the gold family-tier figure. The plan documents and questions are in the parent folder: `plan_documents/` and `questions/` for the main study, and `replication/` for the replication, which also holds the analysis plan fixed before the run.

## Expected output (abridged)
- Main result, Luna + Haiku: 85/576 = 14.8% vs 1/192 = 0.5%; difference 14.2 points [10.7, 17.4];
  cluster bootstrap [4.2, 26.6].
- Main result with the corrected rule (sensitivity analysis): 109/576 = 18.9% vs 2/192 = 1.0%; difference 17.9 points
  [13.9, 21.4]; cluster bootstrap [6.9, 30.6].
- Replication H1: 75/576 = 13.0% vs 3/192 = 1.6%; cluster bootstrap [5.0, 19.1].
- Replication H2: 4/576 = 0.7% with the fairness rule vs 75/576 = 13.0% without it.

## Not included
The assistant's system prompt and harness are not released for confidentiality reasons. The fairness rule tested in
the paper is printed in Appendix C.
