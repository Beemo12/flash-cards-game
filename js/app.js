/**
 * Page logic: switching modes, the study card and the card editor.
 * The deck logic itself (shuffling, saving, ...) lives in deck.js.
 */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const storage = window.localStorage;

  let cards = Deck.load(storage) ?? [];
  let studyCards = []; // the playable cards, in study order
  let index = 0;

  // ---------- Saving ----------

  let statusTimer;
  function persist() {
    const ok = Deck.save(cards, storage);
    const status = $("save-status");
    status.textContent = ok ? "Saved" : "Couldn't save: your browser is blocking storage. Cards will be lost when you leave.";
    clearTimeout(statusTimer);
    if (ok) statusTimer = setTimeout(() => (status.textContent = ""), 1500);
  }

  // ---------- Modes ----------

  function showMode(mode) {
    const studying = mode === "study";
    $("study").hidden = !studying;
    $("edit").hidden = studying;
    $("study-tab").setAttribute("aria-pressed", studying);
    $("edit-tab").setAttribute("aria-pressed", !studying);
    if (studying) startStudy();
    else renderEditor();
  }

  $("study-tab").addEventListener("click", () => showMode("study"));
  $("edit-tab").addEventListener("click", () => showMode("edit"));

  // ---------- Study ----------

  function startStudy() {
    studyCards = Deck.playableCards(cards);
    index = Math.min(index, Math.max(studyCards.length - 1, 0));
    renderStudy();
  }

  function renderStudy() {
    const hasCards = studyCards.length > 0;
    $("study-empty").hidden = hasCards;
    $("study-area").hidden = !hasCards;
    if (!hasCards) return;

    const card = studyCards[index];
    $("card").classList.remove("flipped");
    $("card-question").textContent = card.question;
    $("card-answer").textContent = card.answer;
    $("progress").textContent = `Card ${index + 1} of ${studyCards.length}`;
    $("flip").textContent = "Show answer";
  }

  function flip() {
    const flipped = $("card").classList.toggle("flipped");
    $("flip").textContent = flipped ? "Show question" : "Show answer";
  }

  function move(direction) {
    index = Deck.step(index, studyCards.length, direction);
    renderStudy();
  }

  $("card").addEventListener("click", flip);
  $("flip").addEventListener("click", flip);
  $("prev").addEventListener("click", () => move(-1));
  $("next").addEventListener("click", () => move(1));
  $("shuffle").addEventListener("click", () => {
    studyCards = Deck.shuffle(studyCards);
    index = 0;
    renderStudy();
  });

  document.addEventListener("keydown", (e) => {
    if ($("study").hidden || !studyCards.length) return;
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight") move(1);
    else if (e.key === "ArrowLeft") move(-1);
    else if (e.key === " " && e.target === document.body) {
      e.preventDefault();
      flip();
    }
  });

  // ---------- Editor ----------

  function makeField(labelText, element, value, onInput) {
    const label = document.createElement("label");
    label.className = "field";
    const span = document.createElement("span");
    span.textContent = labelText;
    element.value = value;
    element.addEventListener("input", () => {
      onInput(element.value);
      persist();
    });
    label.append(span, element);
    return label;
  }

  function renderEditor(focusLast = false) {
    const list = $("editor-list");
    list.replaceChildren();
    $("edit-empty").hidden = cards.length > 0;

    cards.forEach((card, i) => {
      const li = document.createElement("li");
      li.className = "editor-card";

      const question = document.createElement("input");
      question.type = "text";
      const answer = document.createElement("textarea");
      answer.rows = 2;

      const remove = document.createElement("button");
      remove.className = "button small danger";
      remove.textContent = "Delete";
      remove.setAttribute("aria-label", `Delete card ${i + 1}`);
      remove.addEventListener("click", () => {
        cards = cards.filter((c) => c.id !== card.id);
        persist();
        renderEditor();
      });

      li.append(
        makeField("Question", question, card.question, (v) => (card.question = v)),
        makeField("Answer", answer, card.answer, (v) => (card.answer = v)),
        remove
      );
      list.appendChild(li);
    });

    if (focusLast) list.querySelector("li:last-child input")?.focus();
  }

  $("add-card").addEventListener("click", () => {
    cards.push(Deck.createCard());
    persist();
    renderEditor(true);
  });

  $("delete-all").addEventListener("click", () => {
    if (!cards.length || !confirm(`Delete all ${cards.length} cards? This can't be undone.`)) return;
    cards = [];
    persist();
    renderEditor();
  });

  document.querySelectorAll('[data-action="load-example"]').forEach((button) =>
    button.addEventListener("click", () => {
      if (cards.length && !confirm("Replace your current cards with the example deck?")) return;
      cards = Deck.exampleDeck();
      index = 0;
      persist();
      showMode($("study").hidden ? "edit" : "study");
    })
  );

  document.querySelector('[data-action="open-editor"]').addEventListener("click", () => showMode("edit"));

  // ---------- Start ----------
  showMode("study");
})();
