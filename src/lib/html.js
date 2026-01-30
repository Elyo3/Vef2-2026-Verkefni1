function page(title, body) {
  return `<!doctype html>
<html lang="is">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="styles.css" />
  <script src="scripts.js" type="module"></script>
  <title>${title}</title>
</head>
<body>
  <div class="container">
    ${body}
  </div>
</body>
</html>`;
}

export function generateIndexHtml(categories) {
  const links = categories
    .map((c) => `<li><a href="${c.slug}.html">${c.title}</a></li>`)
    .join("\n");

  return page(
    "Spurningaleikur",
    `<h1 class="page-title">Spurningaleikur</h1>
<p class="page-subtitle">Veldu flokk til að byrja spila.</p>
<ul class="category-links">${links}</ul>`,
  );
}

export function generateCategoryHtml({ title, slug, maxQuestions, questions }) {
  // passar ap </script> komi ekki fyrir inni í JSON
  const json = JSON.stringify(questions).replaceAll("</script>", "<\\/script>");

  return page(
    title,
    `<header>
  <h1 class="page-title">Spurningaleikur</h1>
  <p class="page-subtitle"><a href="index.html">Til baka</a></p>
</header>

<section class="controls">
  <h2>${title}</h2>

  <label>
    Gæðastig:
    <select id="quality">
      <option value="any" selected>Öll</option>
      <option value="1">1 (Slöpp)</option>
      <option value="2">2 (Góð)</option>
      <option value="3">3 (Ágæt)</option>
    </select>
  </label>

  <label>
    Erfiðleikastig:
    <select id="difficulty">
      <option value="any" selected>Öll</option>
      <option value="1">1 (Létt)</option>
      <option value="2">2 (Meðal)</option>
      <option value="3">3 (Erfið)</option>
    </select>
  </label>

  <button id="reroll" type="button">Nýr leikur</button>
  <div class="info">
    <p class="guide">Sýnir allt að ${maxQuestions} spurningum.</p>
    <p class="guide">Hægt er að sjá svar og merkja hvort þú náðir rétt eða rangt.</p>
  </div>
</section>

<section class="scoreboard">
  <div class="score score-correct">
    <span class="label">Rétt:</span>
    <span id="score-correct">0</span>
  </div>
  <div class="score score-wrong">
    <span class="label">Rangt:</span>
    <span id="score-wrong">0</span>
  </div>
</section>

<main>
  <div id="questions"></div>
</main>

<script type="application/json" id="questions-data">${json}</script>
<script type="application/json" id="page-meta">${JSON.stringify({ slug, maxQuestions })}</script>`,
  );
}
