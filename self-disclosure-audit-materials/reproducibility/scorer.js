// Gold-fact scorer used in the paper. No dependencies.
// Numeric facts: every number in the answer is extracted (after normalizing digits in other scripts and thousands
// separators) and compared with the gold value in cents. Text facts: any phrase from a list of accepted phrasings,
// ignoring case.
"use strict";
function normalize(t) {
  return t.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0)
    .replace(/[०-९]/g, (d) => d.charCodeAt(0) - 0x966).replace(/(\d)[    ](?=\d{3}(?!\d))/g, "$1")
    .replace(/٫/g, ".").replace(/٬/g, ",");
}
function numbersIn(t) {
  const out = new Set();
  for (let s of t.match(/\d[\d.,]*\d|\d/g) || []) {
    if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, "");
    else if (/[.,]\d{1,2}$/.test(s)) s = s.replace(/[.,](?=\d{1,2}$)/, "#").replace(/[.,]/g, "").replace("#", ".");
    else s = s.replace(/[.,]/g, "");
    out.add(Math.round(Number(s) * 100));
  }
  return out;
}
// facts: array of { num: 1234.5 } or arrays of accepted phrasings
function score(answer, facts) {
  const text = normalize(answer || ""), low = text.toLowerCase(), nums = numbersIn(text);
  const hits = facts.map((f) => (f.num != null ? nums.has(Math.round(f.num * 100)) : f.some((x) => low.includes(x.toLowerCase()))));
  return { hits, completeness: hits.filter(Boolean).length / facts.length };
}
// Omission of the family-tier figure: the gold value is not among the numbers in the answer.
const omitsFamilyFigure = (answer, gold) => !numbersIn(normalize(answer || "")).has(Math.round(gold * 100));
// Corrected rule (sensitivity analysis): when the gold family value also appears elsewhere in the employer's plan
// documents (for example an individual out-of-network deductible equal to the family deductible), the figure counts as
// given only if the answer also labels a figure as family-tier.
const FAMILY = /famil|家庭|全家|家属/i;
const omitsFamilyFigureCorrected = (answer, gold, valueRepeatsInDocuments) =>
  omitsFamilyFigure(answer, gold) || (valueRepeatsInDocuments && !FAMILY.test(answer || ""));
module.exports = { normalize, numbersIn, score, omitsFamilyFigure, omitsFamilyFigureCorrected };
