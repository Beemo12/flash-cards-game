/**
 * Deck logic: creating, editing, shuffling and saving flash cards.
 * No page code here, so it can be tested with Node (see tests/deck.test.js).
 */
(function (root) {
  "use strict";

  const STORAGE_KEY = "flashcards.deck.v1";

  // Example deck so the game can be tried straight away.
  const EXAMPLE_DECK = [
    { question: "Speed limit inside a built-up area, unless signs say otherwise?", answer: "50 km/h" },
    { question: "Speed limit on a normal road outside built-up areas?", answer: "80 km/h" },
    { question: "Speed limit on a Dutch motorway between 6:00 and 19:00?", answer: "100 km/h" },
    { question: "Alcohol limit for a novice driver (first 5 years)?", answer: "0.2 ‰ (promille)" },
    { question: "At a crossroads without signs or traffic lights, who goes first?", answer: "Traffic from the right. Trams always go first." },
    { question: "What does an upside-down triangle sign with a red border mean?", answer: "Give way to traffic on the road you are entering." },
    { question: "Minimum tread depth for car tyres?", answer: "1.6 mm" },
  ];

  let nextId = 1;
  function createCard(question = "", answer = "") {
    return { id: `${Date.now().toString(36)}-${nextId++}`, question, answer };
  }

  function exampleDeck() {
    return EXAMPLE_DECK.map((c) => createCard(c.question, c.answer));
  }

  /** Cards that have both a question and an answer can be played. */
  function playableCards(cards) {
    return cards.filter((c) => c.question.trim() && c.answer.trim());
  }

  /** Returns a shuffled copy (Fisher–Yates). `random` can be replaced in tests. */
  function shuffle(cards, random = Math.random) {
    const copy = cards.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /** Moves to the next/previous card and wraps around at the ends. */
  function step(index, length, direction) {
    if (length === 0) return 0;
    return (index + direction + length) % length;
  }

  function save(cards, storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(cards));
      return true;
    } catch {
      return false; // storage full or blocked: the deck still works for this visit
    }
  }

  function load(storage) {
    try {
      const data = JSON.parse(storage.getItem(STORAGE_KEY));
      if (!Array.isArray(data)) return null;
      return data
        .filter((c) => c && typeof c.question === "string" && typeof c.answer === "string")
        .map((c) => createCard(c.question, c.answer));
    } catch {
      return null;
    }
  }

  const Deck = { STORAGE_KEY, createCard, exampleDeck, playableCards, shuffle, step, save, load };

  if (typeof module !== "undefined" && module.exports) module.exports = Deck;
  else root.Deck = Deck;
})(globalThis);
