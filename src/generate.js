import fs from "node:fs/promises";
import path from "node:path";
import { parseLine } from "./lib/parse.js";
import { generateCategoryHtml, generateIndexHtml } from "./lib/html.js";

const MAX_QUESTIONS_PER_PAGE = 50;

const CATEGORIES = [
  { number: 1, slug: "almenn-kunnatta", title: "Almenn kunnátta" },
  { number: 2, slug: "nattura-og-visindi", title: "Náttúra og vísindi" },
  { number: 3, slug: "bokmenntir-og-listir", title: "Bókmenntir og listir" },
  { number: 4, slug: "saga", title: "Saga" },
  { number: 5, slug: "landafraedi", title: "Landafræði" },
  { number: 6, slug: "skemmtun-og-afthreying", title: "Skemmtun og afþreying" },
  { number: 7, slug: "ithrottir-og-tomstundir", title: "Íþróttir og tómstundir" }
];

async function main() {
  const distDir = "./dist";
  await fs.mkdir(distDir, { recursive: true });

  await fs.copyFile("./public/scripts.js", "./dist/scripts.js");
  await fs.copyFile("./public/styles.css", "./dist/styles.css");

  const content = await fs.readFile("./questions.csv", "utf-8");
  const lines = content.split("\n");

  const questions = [];
  for (let i = 0; i < lines.length; i++) {
    const q = parseLine(lines[i], i + 1);
    if (q) questions.push(q);
  }

  const byCategory = new Map();
  for (const q of questions) {
    const arr = byCategory.get(q.categoryNumber) ?? [];
    arr.push(q);
    byCategory.set(q.categoryNumber, arr);
  }

  const indexHtml = generateIndexHtml(
    CATEGORIES.map(({ slug, title }) => ({ slug, title })),
  );
  await fs.writeFile("./dist/index.html", indexHtml, "utf-8");

  for (const category of CATEGORIES) {
    const qs = byCategory.get(category.number) ?? [];
    const html = generateCategoryHtml({
      title: category.title,
      slug: category.slug,
      maxQuestions: MAX_QUESTIONS_PER_PAGE,
      questions: qs,
    });

    await fs.writeFile(
      path.join(distDir, `${category.slug}.html`),
      html,
      "utf-8",
    );
  }
  // Spurningar munu ekki birtast á html skrá þegar skoðað er gegnum "open/_.html", virkar þegar keyrt er "npm run dev" útaf script.js
}

main().catch((error) => {
  console.error("error generating", error);
});
