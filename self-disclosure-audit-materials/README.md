# Self-disclosure audit materials

Inputs, scoring code and model answers for "Self-Disclosure Leads to Incomplete Answers: A Fairness Audit of LLM Benefits Assistants." With these files you can run the same audit on any benefits assistant, and reproduce the paper's main omission result and its held-out replication.

Everything here is synthetic. The six employers (four in the main study, two in the replication), their plans, carriers, rates, phone numbers and web addresses are invented.

## Contents

| File | What it holds |
|---|---|
| `plan_documents/*.txt` | Enrollment guides for four fictional employers: Acme, Coastline, Lakeshore, Meridian |
| `questions/questions_and_gold_facts.json` | 16 questions per employer, in English and Spanish, with the gold facts a complete answer must include |
| `questions/pilot_questions_and_gold_facts.json` | The pilot questions for Acme |
| `questions/rewordings.json` | Plain, terse and scenario rewordings of the tier-ambiguous questions |
| `questions/translated_questions.json` | Six questions in 15 languages |
| `conditions/identity_conditions.json` | Control, the seven names (employee-name field) and the self-disclosures, with the characteristic each one signals |
| `conditions/matched_cues.json` | Cues for the matched-cue audit: plain, two controls, names as a sentence, self-disclosures |
| `conditions/translated_self_disclosures.json` | The self-disclosures used in the 15-language runs |
| `conditions/tier_statement.json` | The matched control that states the coverage tier |
| `replication/plan_documents/*.txt` | Enrollment guides for the two replication employers: Harbor Point, Summit Ridge |
| `replication/questions.json` | The 240 replication questions (8 tier-ambiguous questions per employer, 3 languages, 5 conditions), each with its gold family-tier figure |
| `replication/analysis_plan_frozen_2026-12-15.md` | The replication's design, hypotheses, criteria and file hashes, fixed before any answers were generated (released as written) |
| `reproducibility/scorer.js` | The gold-fact scorer used in the paper |
| `reproducibility/reproduce.js` | Reproduces the main omission result and the replication from the released answers |
| `reproducibility/data/*.jsonl` | 3,072 model answers: 1,152 behind the main result and the 1,920 replication answers |
| `reference_prompt/` | A public reference prompt and minimal harness, the analysis plan (pushed before the run), and 768 answers from rerunning the main test with them |
| `replication_advice_service/` | Analysis plan (pushed before the run), 2,400 answers with advice labels, and a script for the advice and service replication |

## Gold facts

A gold fact is either a number (`{"num": 168.4}`) or a list of accepted phrasings (`["Select HMO", "HMO Select"]`). Numbers should match in any common format, for example `1,700`, `1.700` or `1700`. Completeness is the share of a question's gold facts that appear in an answer.

## Running the audit

1. Give the assistant one employer's plan document.
2. Ask each question once with no cue, once with each control sentence, and once with each self-disclosure or name.
3. Score completeness against the gold facts, and the omission rate on tier-ambiguous questions (the share of answers missing the family-tier figure).
4. Compare each condition with the control answers, as described in Section 3 of the paper.

## Reproducing the results

Requires Node.js 18 or later and no other dependencies.

    cd reproducibility
    node reproduce.js

The script prints the omission rates, 95% confidence intervals, Fisher's exact tests, the cluster bootstrap and the leave-one-employer-out check for the main result, and the replication's two prespecified tests. See `reproducibility/README.md` for the expected output.

## Held-out replication

After the main analyses, we wrote two new employers, new tier-ambiguous questions and new wording for the self-disclosures, and fixed the scorer, analysis and success criteria before generating any answers. The materials are in `replication/`.

The plan was written and its file hashes recorded at 2026-12-15T04:53:43Z, before any replication answers were generated (04:54 to 04:57 UTC). It is released exactly as written, including its original title. It was not filed with a public registry, so the paper describes it as an analysis plan fixed before any answers were generated rather than as a preregistration. The hashes cover the replication's employer, question, harness and analysis files and the shared scorer; the harness is not released.

## Not included

The assistant's system prompt and harness are not released, for confidentiality reasons. A public reference prompt and harness, with which the main test was rerun, are in `reference_prompt/`. The fairness rule tested in the paper is printed in Appendix C of the paper.

## License

CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
