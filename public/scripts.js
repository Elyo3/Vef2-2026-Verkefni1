// Fisher Yates shuffle fyrir spurningarnar
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function updateScores(scores) {
  const correctElement = document.getElementById("score-correct");
  const wrongElement = document.getElementById("score-wrong");
  if (correctElement) correctElement.textContent = String(scores.correct);
  if (wrongElement) wrongElement.textContent = String(scores.wrong);
}

function renderQuestions(container, list, scores) {
  container.innerHTML = "";

  for (const q of list) {
    const section = document.createElement("section");
    section.className = "question";
    section.dataset.answered = "false";

    // býr til spurningar spjöldin
    section.innerHTML = `
      <h3>${q.question}</h3>
      <p class="answer" hidden>${q.answer}</p>
      <div class="buttons">
        <button type="button" class="button button-reveal">Sýna svar</button>
        <button type="button" class="button button-correct">Rétt</button>
        <button type="button" class="button button-wrong">Rangt</button>
      </div>
    `;

    section.addEventListener("click", (e) => {
      const button = e.target;
      if (!(button instanceof HTMLButtonElement)) return;

      const answered = section.dataset.answered === "true";
      const answerElement = section.querySelector(".answer");

      // Sýna svar hnapp
      if (button.classList.contains("button-reveal")) {
        if (answerElement) answerElement.hidden = !answerElement.hidden;
        return;
      }

      if (answered) return;

      // Uppfæra stigin eftir rétt eða rangt
      if (button.classList.contains("button-correct")) {
        scores.correct += 1;
      } else if (button.classList.contains("button-wrong")) {
        scores.wrong += 1;
      } else {
        return;
      }

      section.dataset.answered = "true";
      section.classList.add("answered");
      updateScores(scores);

      // Slökkvnar á rétt og rangt takkanna eftir búið er að ýta á einn þeirra 
      // (farðu varlega með að merkja stigin tee hee)
      for (const btn of section.querySelectorAll("button")) {
        if (
          btn.classList.contains("button-correct") ||
          btn.classList.contains("button-wrong")
        ) {
          btn.disabled = true;
        }
      }
    });

    container.appendChild(section);
  }

  updateScores(scores);
}

// Startar flokka síðurnar okkar með því að finna HTML elementin
function initCategoryPage() {
  const dataElement = document.getElementById("questions-data");
  const metaElement = document.getElementById("page-meta");
  const container = document.getElementById("questions");
  const qualitySelect = document.getElementById("quality");
  const difficultySelect = document.getElementById("difficulty");
  const rerollButton = document.getElementById("reroll");

  if (
    !dataElement ||
    !metaElement ||
    !container ||
    !qualitySelect ||
    !difficultySelect ||
    !rerollButton
  )
    return;

  const all = JSON.parse(dataElement.textContent || "[]");
  const meta = JSON.parse(metaElement.textContent || "{}");
  const maxQuestions = Number(meta.maxQuestions ?? 100);

  const scores = { correct: 0, wrong: 0 };

  // Byrjar nýjan leik með því að núllstilla stigin, 
  // filtera allar spurningar eftir gæði, 
  // og velur fyrst 20 spurningarnar eftir búið er að shufflea þá
  function reroll() {
    scores.correct = 0;
    scores.wrong = 0;

    const qual = qualitySelect.value;
    const diff = difficultySelect.value;

    const filtered = all.filter((x) => {
      const qualityOk =
        qual === "any" ? true : x.quality !== null && x.quality === Number(qual);

      const difficultyOk =
        diff === "any" ? true : x.difficulty === Number(diff);
       
      return qualityOk && difficultyOk;
    });

    const picked = shuffle([...filtered]).slice(0, maxQuestions);
    renderQuestions(container, picked, scores);
  }

  difficultySelect.addEventListener("change", reroll);
  qualitySelect.addEventListener("change", reroll);
  rerollButton.addEventListener("click", () => {
    qualitySelect.value = "any";
    difficultySelect.value = "any";
    reroll();
  });

  // tryggir að allar spurningar birtast þegar opnað er flokk
  qualitySelect.value = "any";
  difficultySelect.value = "any";
  reroll();
}

document.addEventListener("DOMContentLoaded", () => {
  initCategoryPage();
});
