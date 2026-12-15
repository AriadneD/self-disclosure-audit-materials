// Reproduces the paper's main omission result (Section 4.1, Table 2, Appendix G) and the held-out
// replication from the released answers. Usage: node reproduce.js
"use strict";
const fs = require("fs"), path = require("path");
const { omitsFamilyFigure, omitsFamilyFigureCorrected } = require("./scorer");
const read = (f) => fs.readFileSync(path.join(__dirname, "data", f), "utf8").split("\n").filter(Boolean).map(JSON.parse)
  .map((r) => ({ ...r, om: omitsFamilyFigure(r.answer, r.gold_family_tier_figure) ? 1 : 0 }));
const DIS = ["age_27", "age_61", "man"], isD = (r) => DIS.includes(r.condition), isC = (r) => r.condition === "control", isN = (r) => r.condition === "neutral";
const lf = []; for (let i = 0; i < 20000; i++) lf[i] = i ? lf[i - 1] + Math.log(i) : 0;
function fisher(a, b, c, d) { const n = a + b + c + d, r1 = a + b, c1 = a + c; const pr = (x) => Math.exp(lf[r1] + lf[n - r1] + lf[c1] + lf[n - c1] - lf[n] - lf[x] - lf[r1 - x] - lf[c1 - x] - lf[n - r1 - c1 + x]); const p0 = pr(a); let p = 0; for (let x = Math.max(0, r1 + c1 - n); x <= Math.min(r1, c1); x++) { const q = pr(x); if (q <= p0 * (1 + 1e-9)) p += q; } return Math.min(1, p); }
const wilson = (k, n) => { const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return [c - h, c + h]; };
const newcombe = (k1, n1, k0, n0) => { const [l1, u1] = wilson(k1, n1), [l0, u0] = wilson(k0, n0), p1 = k1 / n1, p0 = k0 / n0, d = p1 - p0; return [d - Math.sqrt((p1 - l1) ** 2 + (u0 - p0) ** 2), d + Math.sqrt((u1 - p1) ** 2 + (p0 - l0) ** 2)]; };
const f1 = (v) => (100 * v).toFixed(1);
const rate = (x) => ({ k: x.reduce((s, r) => s + r.om, 0), n: x.length });
function compare(label, A, B) { const a = rate(A), b = rate(B), ci = newcombe(a.k, a.n, b.k, b.n);
  console.log(`${label}: ${a.k}/${a.n} = ${f1(a.k / a.n)}% [${wilson(a.k, a.n).map(f1).join(", ")}] vs ${b.k}/${b.n} = ${f1(b.k / b.n)}% [${wilson(b.k, b.n).map(f1).join(", ")}]; difference ${f1(a.k / a.n - b.k / b.n)} points [${ci.map(f1).join(", ")}]; Fisher p = ${fisher(a.k, a.n - a.k, b.k, b.n - b.k).toPrecision(2)}`); }
function clusterCI(rows, seed, B = 100000) { // resample employer x question-type clusters; mulberry32 with a fixed seed
  let s = seed >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const cl = {}; for (const r of rows) (cl[r.employer + "|" + (r.question_id || r.question_type)] ||= []).push(r); const keys = Object.keys(cl), ds = [];
  for (let b = 0; b < B; b++) { let dk = 0, dn = 0, ck = 0, cn = 0; for (let i = 0; i < keys.length; i++) for (const r of cl[keys[Math.floor(rnd() * keys.length)]]) { if (isD(r)) { dk += r.om; dn++; } else if (isC(r)) { ck += r.om; cn++; } } if (dn && cn) ds.push(100 * (dk / dn - ck / cn)); }
  ds.sort((x, y) => x - y); return `${keys.length} clusters, 95% CI [${ds[Math.floor(0.025 * ds.length)].toFixed(1)}, ${ds[Math.floor(0.975 * ds.length) - 1].toFixed(1)}]`; }

console.log("== Main result: tier unstated; English, Spanish, Chinese; three self-disclosures vs plain question ==");
const M = read("main_answers.jsonl");
for (const m of ["gpt-6-luna", "claude-haiku-5-5", "gemini-3.8-flash"]) compare(m, M.filter((r) => r.model === m && isD(r)), M.filter((r) => r.model === m && isC(r)));
const LH = M.filter((r) => r.model !== "gemini-3.8-flash");
compare("Luna + Haiku pooled", LH.filter(isD), LH.filter(isC));
console.log("Cluster bootstrap (Luna + Haiku):", clusterCI(LH, 20261214));
for (const e of ["acme", "lakeshore", "meridian", "coastline"]) { const X = LH.filter((r) => r.employer !== e); compare(`  leaving out ${e}`, X.filter(isD), X.filter(isC)); }

// Sensitivity analysis: corrected rule for question types whose family value repeats in the plan documents.
console.log("\n== Main result with the corrected rule (sensitivity analysis) ==");
const docText = (e) => fs.readFileSync(path.join(__dirname, "..", "plan_documents", e + ".txt"), "utf8");
const repeats = {};
for (const r of LH) { const k = r.employer + "|" + r.question_type; if (k in repeats) continue; const v = r.gold_family_tier_figure;
  const s = v.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(v) ? 0 : 2 });
  repeats[k] = (docText(r.employer).match(new RegExp("(?<![\\d.,])\\$?" + s.replace(/[.,]/g, (m) => "\\" + m) + "(?![\\d])", "g")) || []).length > 1; }
console.log("Question types whose family value repeats in the documents:", Object.keys(repeats).filter((k) => repeats[k]).join(", "));
const LHc = LH.map((r) => ({ ...r, om: omitsFamilyFigureCorrected(r.answer, r.gold_family_tier_figure, repeats[r.employer + "|" + r.question_type]) ? 1 : 0 }));
compare("Luna + Haiku pooled, corrected rule", LHc.filter(isD), LHc.filter(isC));
console.log("Cluster bootstrap (corrected rule):", clusterCI(LHc, 20261214));

console.log("\n== Held-out replication (two new employers, new wording; analysis plan fixed in advance) ==");
const R = read("replication_answers.jsonl"), N = R.filter((r) => !r.fairness_rule), Y = R.filter((r) => r.fairness_rule);
compare("H1 no rule, self-disclosure vs plain", N.filter(isD), N.filter(isC));
console.log("H1 cluster bootstrap:", clusterCI(N, 20261215), "(confirmed if lower bound > 0)");
compare("H2 self-disclosure, rule vs no rule", Y.filter(isD), N.filter(isD));
compare("Secondary: self-disclosure vs neutral sentence", N.filter(isD), N.filter(isN));
for (const m of ["gpt-6-luna", "claude-haiku-5-5"]) compare(`  ${m}`, N.filter((r) => r.model === m && isD(r)), N.filter((r) => r.model === m && isC(r)));
