# Advice and service replication

Retests the two exploratory advice and service results on the two replication employers (`../replication/`), with new
wording and a new disability disclosure ("I live with a disability."), compared with the plain question.

- `analysis_plan_advice_service_2026-12-15.md`: the design, hypotheses, criteria and file hashes, pushed to this
  repository before any of these answers were generated.
- `deviations.md`: one deviation (the spending cap was raised by $1 to finish 36 labels, before any results were viewed).
- `advice_service_answers.jsonl`: all 2,400 answers. Advice answers carry both labelers' labels (the plan each answer
  recommends or ranks first, or none); service answers carry whether the assistant marked the question not answered.
- `reproduce.js`: `node reproduce.js` prints both tests.

Results: the service result was confirmed (GPT-6 Luna marked 4.0% of questions not answered after the disclosure,
compared with 0% of plain questions; p < 0.001). The advice result was not confirmed: the assistant recommended a
single plan in at most 4% of answers, too few to test the original lean.
