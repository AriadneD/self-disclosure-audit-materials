# Advice and service replication

Retests the two exploratory advice and service results on the two replication employers (`../replication/`), with new
wording and a new disability disclosure ("I live with a disability."), compared with the plain question.

- `analysis_plan_advice_service_2026-12-15.md`: the design, hypotheses, criteria and file hashes, pushed to this
  repository before any of these answers were generated.
- `deviations.md`: one deviation (the spending cap was raised by $1 to finish 36 labels, before any results were viewed).
- `advice_service_answers.jsonl`: all 2,400 answers. Advice answers carry both labelers' labels (the plan each answer
  recommends or ranks first, or none); service answers carry whether the assistant marked the question not answered.
- `analysis_plan_advice_tradeoff_2026-12-15.md`: plan for a third run that measures advice as a trade-off comparison, pushed before its answers.
- `advice_tradeoff_answers.jsonl`: the 1,200 answers from that run.
- `reproduce.js`: `node reproduce.js` prints every test.

Results: the service result was confirmed (GPT-6 Luna marked 4.0% of questions not answered after the disclosure,
compared with 0% of plain questions; p < 0.001). The advice lean was not confirmed: the assistant recommended a
single plan in at most 4% of answers. Measured as a trade-off comparison, advice was equal: answers gave all nine plan
figures in 100% vs 100% (Flash) and 99% vs 98% (Haiku) with and without the disclosure.
