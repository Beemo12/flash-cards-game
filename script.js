let flashcards = [];
let currentIndex = 0;

function showEditor() {
  document.getElementById("editor").style.display = "block";
  document.getElementById("game").style.display = "none";
  renderEditor();
}

function startGame() {
  if (flashcards.length === 0) return;
  currentIndex = 0;
  document.getElementById("editor").style.display = "none";
  document.getElementById("game").style.display = "block";
  showCurrentCard();
}

function addEditorCard() {
  flashcards.push({ vraag: "", antwoord: "" });
  renderEditor();
}

function renderEditor() {
  const container = document.getElementById("editorCards");
  container.innerHTML = "";
  flashcards.forEach((card, index) => {
    const div = document.createElement("div");
    div.className = "editor-card";
    div.innerHTML = `
      <label>Vraag:</label>
      <input type="text" value="${card.vraag}" oninput="updateCard(${index}, 'vraag', this.value)">
      <label>Antwoord:</label>
      <textarea oninput="updateCard(${index}, 'antwoord', this.value)">${card.antwoord}</textarea>
    `;
    container.appendChild(div);
  });
}

function updateCard(index, key, value) {
  flashcards[index][key] = value;
}

function showCurrentCard() {
  const container = document.getElementById("gameCard");
  container.innerHTML = "";

  const card = flashcards[currentIndex];

  const wrapper = document.createElement("div");
  wrapper.className = "flashcard";

  const inner = document.createElement("div");
  inner.className = "card-inner";
  inner.onclick = () => inner.classList.toggle("flipped");

  const front = document.createElement("div");
  front.className = "card-front";
  front.textContent = card.vraag;

  const back = document.createElement("div");
  back.className = "card-back";
  back.textContent = card.antwoord;

  inner.appendChild(front);
  inner.appendChild(back);
  wrapper.appendChild(inner);
  container.appendChild(wrapper);
}

function nextCard() {
  currentIndex = (currentIndex + 1) % flashcards.length;
  showCurrentCard();
}
