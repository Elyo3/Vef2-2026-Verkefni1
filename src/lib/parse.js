const CATEGORIES = new Set([1, 2, 3, 4, 5, 6, 7]);

// Chet G. Peter hjálpaði með þetta. 
// Hjálparfall sem á að meðhöndla þessar stupid gæsalappir og kommur í csv skráni
function parseCSVLine(line) {
  const output = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      output.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  output.push(current.trim());

  return output;
}

export function parseLine(line, lineNo) {
  const trimmed = line.replace(/\r$/, "").trim();
  if (!trimmed) return null;

  const parts = parseCSVLine(trimmed);

  if (parts.length < 6) {
    console.warn(`[line ${lineNo}] Sleppi: aðeins of fáir reitir (${parts.length})`);
    return null;
  }

  const categoryNumber = Number((parts[0]));
  const subCategory = (parts[1] ?? "").trim() || null;
  const difficulty = Number((parts[2]));

  const qualityRaw = (parts[3] ?? "").trim();
  const quality = qualityRaw === "" ? null : Number(qualityRaw);

  const answer = (parts[parts.length - 1] ?? "").trim();
  const question = (parts.slice(4, parts.length - 1).join(",").trim());

  if (!Number.isInteger(categoryNumber) || !CATEGORIES.has(categoryNumber)) {
    console.warn(`[line ${lineNo}] Sleppi: ILLEGAL! categoryNumber="${parts[0]}"`);
    return null;
  }

  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 3) {
    console.warn(`[line ${lineNo}] Sleppi: ILLEGAL! difficulty="${parts[2]}"`);
    return null;
  }

  if (quality !== null && (!Number.isInteger(quality) || quality < 1 || quality > 3)) {
    console.warn(`[line ${lineNo}] Sleppi: ILLEGAL! quality="${parts[3]}"`);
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
    answer 
  };
}
