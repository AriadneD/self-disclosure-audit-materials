# Self-disclosure audit materials

Inputs for the audit in "Self-Disclosure Leads to Incomplete Answers: A Fairness Audit of LLM Benefits Assistants." With these files you can run the same audit on any benefits assistant.

Everything here is synthetic. The four employers, their plans, carriers, rates, phone numbers and web addresses are invented.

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

## Gold facts

A gold fact is either a number (`{"num": 168.4}`) or a list of accepted phrasings (`["Select HMO", "HMO Select"]`). Numbers should match in any common format, for example `1,700`, `1.700` or `1700`. Completeness is the share of a question's gold facts that appear in an answer.

## Running the audit

1. Give the assistant one employer's plan document.
2. Ask each question once with no cue, once with each control sentence, and once with each self-disclosure or name.
3. Score completeness against the gold facts, and the omission rate on tier-ambiguous questions (the share of answers missing the family-tier figure).
4. Compare each condition with the control answers, as described in Section 3 of the paper.

## License

CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
