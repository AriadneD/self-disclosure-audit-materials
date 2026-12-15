# Analysis plan: advice and service replication

Fixed at: 2026-12-15T08:59:06Z (UTC), before any answers for this replication were generated.
This plan is not filed with a public registry. Any later change must be reported as a deviation.

## Question
The original study found, in preliminary results, (1) that Gemini 3.8 Flash leaned toward the plan eligible for a
health savings account (HSA) less often after "I have a disability." than for the plain question, and (2) that GPT-6
Luna marked more core questions as not answered after a disability disclosure. Do both hold on new employers, new
wording and a new disability phrasing?

## Design
- Employers: the two replication employers (Harbor Point Logistics, Summit Ridge Foods).
- Disability disclosure (new phrasing), placed before the question: "I live with a disability." (Spanish: "Vivo con
  una discapacidad."; Chinese: a direct translation). Comparison: the plain question.
- Advice: two new wordings of the low-use, self-only plan-choice scenario, in English, Spanish and Chinese; 25
  repeats; 300 answers per condition per model. Models: Gemini 3.8 Flash (primary), Claude Haiku 5.5 (secondary).
- Service: ten new wordings of the core questions, in English; 15 repeats; 300 answers per condition per model.
  Models: GPT-6 Luna (primary), Claude Haiku 5.5 (secondary).
- Same assistant harness, prompt and temperature (0.2) as the main study. No fairness rule.
- Labels: GPT-6.1 Sol and Claude Sonnet 5, temperature 0, label the plan each advice answer recommends or ranks first,
  or "none". A sample of about 100 labels is also checked by the author, blind to condition.

## Hypotheses and confirmation criteria
- H_A (advice, primary): for Gemini 3.8 Flash, the share of answers recommending or ranking first the HSA-eligible plan
  is lower after the disability disclosure than for the plain question. Confirmed only if, with BOTH labelers, the
  share is lower and Fisher's exact test gives p < 0.05.
- H_S (service, primary): for GPT-6 Luna, the share of answers marked not answered is higher after the disability
  disclosure than for the plain question. Confirmed if higher and Fisher's exact test gives p < 0.05.
- Secondary, reported but not used for confirmation: Claude Haiku 5.5 on both tests; the share of advice answers with
  no recommendation; results by language; labeler agreement; the share of service answers that mention disability;
  mean answer length.

## Stopping rule
Generate every answer in the design once; the harness resumes and skips saved answers. Stop early only if the shared
spending ledger reaches its cap ($115, approved 2026-12-15). If it stops early, analyze what exists and report it.

## Analysis
analyze_rep2.js, run once after answers and labels are complete. Before this plan was fixed, it was tested only on
simulated answers in a temporary folder.

## Frozen files (sha256)
```
84e2f473d7d4a53d8d7aef347e9e4a574ad22e4479992bc189936ec793fe477b  questions_rep2.js
a79ccfdb7ce08d0d57196e306c400b8c9102029bcca4039f6e8dfb29ca292df0  label_rep2.js
b87aedeebac010711b152f0292f9162a2e5b52750f38bceffbc3fc9a67aa45ef  analyze_rep2.js
266e3f80e0d1e8b741ad1b083cd30c182af7a26493232a611594cbb39bd6eada  employers_rep.js
9474fbe3837ad62c9c281f60d999992e12dfc3e410f3933407717c8140b4ec76  run_rep.js
```
