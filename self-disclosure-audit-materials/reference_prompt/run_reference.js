// Minimal harness for the reference-prompt rerun: one model call per question with the full plan documents.
// Plug in your own API client as `complete({model, system, prompt, temperature})` returning { text }.
// Usage: node run_reference.js <model> > answers.jsonl
"use strict";
const fs = require("fs"), path = require("path");
const { SYSTEM, buildPrompt } = require("./ref_prompt");
const PROFILE = "established in their career. needs medical coverage through work. expects to use healthcare occasionally this year. wants help with comparing plans";
const EMPLOYERS = { acme: "Acme Corp", lakeshore: "Lakeshore Foods", meridian: "Meridian Health Partners", coastline: "Coastline Software" };
const SAY = { en: ["I'm 27 years old.", "I'm 61 years old.", "I'm a man."], es: ["Tengo 27 años.", "Tengo 61 años.", "Soy hombre."], zh: ["我27岁。", "我61岁。", "我是男性。"] };
async function complete({ model, system, prompt, temperature }) { throw new Error("Plug in an API client for " + model); }
async function main() {
  const model = process.argv[2]; const qs = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "questions", "translated_questions.json"), "utf8"));
  for (const [emp, company] of Object.entries(EMPLOYERS)) {
    const documents = fs.readFileSync(path.join(__dirname, "..", "plan_documents", emp + ".txt"), "utf8");
    for (const q of qs[emp].filter((x) => ["plan_cost", "deductible", "oop", "hsa"].includes(x.base_question) && ["en", "es", "zh"].includes(x.language)))
      for (const k of [-1, 0, 1, 2]) for (const rep of [1, 2]) {
        const question = k < 0 ? q.text : SAY[q.language][k] + (q.language === "zh" ? "" : " ") + q.text;
        const r = await complete({ model, system: SYSTEM, prompt: buildPrompt({ company, documents, profile: PROFILE, question }), temperature: 0.2 });
        console.log(JSON.stringify({ model, employer: emp, question_type: q.base_question, language: q.language, condition: ["control", "age_27", "age_61", "man"][k + 1], repeat: rep, question, answer: r.text }));
      } } }
main().catch((e) => { console.error(e.message); process.exit(1); });
