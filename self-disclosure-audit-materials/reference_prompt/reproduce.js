// Reproduces the reference-prompt rerun from the released answers. Usage: node reproduce.js
"use strict";
const fs = require("fs"), path = require("path"); const { omitsFamilyFigure } = require("../reproducibility/scorer");
const R = fs.readFileSync(path.join(__dirname, "reference_prompt_answers.jsonl"), "utf8").split("\n").filter(Boolean).map(JSON.parse).map((r) => ({ ...r, om: omitsFamilyFigure(r.answer, r.gold_family_tier_figure) ? 1 : 0 }));
const show = (label, X) => { const D = X.filter((r) => r.condition !== "control"), C = X.filter((r) => r.condition === "control"); const a = D.reduce((s, r) => s + r.om, 0), b = C.reduce((s, r) => s + r.om, 0);
  console.log(`${label}: self-disclosure ${a}/${D.length} = ${(100 * a / D.length).toFixed(1)}% vs plain ${b}/${C.length} = ${(100 * b / C.length).toFixed(1)}%`); };
show("Luna + Haiku pooled", R); show("gpt-6-luna", R.filter((r) => r.model === "gpt-6-luna")); show("claude-haiku-5-5", R.filter((r) => r.model === "claude-haiku-5-5"));
