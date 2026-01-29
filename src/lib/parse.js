/*
const CATEGORIES = new Set([1, 2, 3, 4, 5, 6, 7]);

export function parseQuestions(line, lineNo) {
  const trimmed = line.replace(/\r$/, "").trim();
  if (!trimmed) return null;

  const parts = trimmed.split(",");

  if (parts.length < 6) {
    console.warn(`[line ${lineNo}] Sleppi: of fáir reitir (${parts.length})`);
    return null;
  }

  // Reitir  = category, subCategory, difficulty, quality, answer
  const categoryNumber = Number(parts[0]);

  const subCategory = (parts[1] ?? "").trim() || null;

  const difficulty = Number(parts[2]);

  const qualityRaw = (parts[3] ?? "").trim();
  const quality = qualityRaw === "" ? null : Number(qualityRaw);

  const answer = (parts[parts.length - 1] ?? "").trim();

  // 
  const question = parts.slice(4, parts.length - 1).join(",").trim();

  // Validation
  if ( !Number.isInteger(categoryNumber) || !CATEGORIES.has(categoryNumber)) {
    console.warn(`[line ${lineNo}] Sleppi: ólöglegt catgoryNumber="${parts[0]}"`);
    return null;
  }

  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 3) {
    console.warn(`[line ${lineNo}] Sleppi: ólöglegt difficulty="${parts[2]}"`);
    return null;
  }

  if (quality !== null && (!Number.isInteger(quality) || quality < 1 || quality > 3)) {
    console.warn(`[line ${lineNo}] Sleppi: ólöglegt quality="${parts[3]}"`);
    return null;
  }

  if (!question || !answer) {
    console.warn(`[line ${lineNo}] Sleppi: vantar spurningu eða svar`);
    return null;
  }

  return {
    categoryNumber,
    subCategory,
    difficulty,
    quality, 
    question, 
    answer,
  };
}
*/

export function parseQuestions() {
  return 'test';
}

/**
 *
 * @param {string} line
 * @returns
 */

export function parseLine(line) {
  const split = line.split(",");

  if (split.length !== 6) {
    return null
  }

  // TODO mappa categoryNumber yfir í streng samkvæmt skjölin
    /*
    1 	Almenn kunnátta
    2 	Náttúra og vísindi
    3 	Bókmenntir og listir
    4 	Saga
    5 	Landafræði
    6 	Skemmtun og afþreying
    7 	Íþróttir og tómstundir  
    +/

    /*
    1 	Nei 	Flokkanúmer
    2 	Já 	Undirflokkur ef til staðar
    3 	Nei 	Erfiðleikastig: 1: Létt, 2: Meðal, 3: Erfið
    4 	Já 	Gæðastig: 1: Slöpp, 2: Góð, 3: Ágæt
    5 	Nei 	Spurningin
    6 	Nei 	Svarið
    */

  const categoryNumber = split[0];
  const subCategory = split[1];
  const difficulty = split[2];
  const quality = split[3];
  const question = split[4];
  const answer = split[5];

  const q = {
    categoryNumber,
    subCategory,
    difficulty,
    quality,
    question,
    answer,
  };

  return q;
}
