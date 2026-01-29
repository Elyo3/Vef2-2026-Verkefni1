import fs from "node:fs/promises";
import { parseLine } from "./lib/parse.js";
import {
  generateQuestionHtml,
  generateQuestionCategoryHtml,
  generateIndexHtml,
} from "./lib/html.js";

const MAX_QUESTIONS_PER_CATEGORY = 100;

/*
const CATEGORY_SLUG = {
  1: "almenn-kunnata",
  2: "nattura-og-visindi",
  3: "bokmenntir-og-listir",
  4: "saga",
  5: "landafraedi",
  6: "skemmtun-og-afthreying",
  7: "ithrottir-og-tomstundir"  
};

const CATEGORY_TITLE = {
  1: "Almenn kunnátta",
  2: "Náttúra og vísindi",
  3: "Bókmenntir og listir",
  4: "Saga",
  5: "Landafræði",
  6: "Skemmtun og afþreying",
  7: "Íþróttir og tómstundir"  
};


function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp")
    .replaceAll("<", "&lt")
    .replaceAll(">", "&gt")
    .replaceAll('"', "&quot")
    .replaceAll("'", "&#039")
}

function generateQuestionHtml(q) {
  const html = `
    <section>
      <h3>${escapeHtml(q.question)}</h3>
      <p>${escapeHtml(q.answer)}</p>
    </section>`;

  return html;
}
*/

async function main() {
  // búa til dist möppu ef ekki til
  const distPath = "./dist";
  await fs.mkdir(distPath, { recursive: true });

  const content = await fs.readFile("./questions.csv", "utf-8");

  const lines = content.split("\n");

  const questions = lines.map(parseLine);

  const qualityHistoryQuestions = questions
    .filter((q) => q && q.categoryNumber === "4" && q.quality === "3")
    .slice(0, MAX_QUESTIONS_PER_CATEGORY);

  
  // TODO ítra gegnum alla flokka og búa til
  //const output = generateQuestionHtml(qualityHistoryQuestions[0]);
  const questionsHtml = qualityHistoryQuestions
    .map(generateQuestionHtml)
    .join("\n");

  const output = generateQuestionCategoryHtml("Saga", questionsHtml);

  const path = "./dist/saga.html";

  await fs.writeFile(path, output, "utf-8");

  // TODO búa til alla hina flokkana

  // TODO búa til index
  const indexHtml = generateIndexHtml();

  await fs.writeFile('./dist/index.html', indexHtml, "utf-8")
}

main().catch((error) => {
  console.error("error generating", error);
});
