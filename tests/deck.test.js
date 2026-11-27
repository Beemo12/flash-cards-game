// Run with: npm test   (or: node --test)
const { test } = require("node:test");
const assert = require("node:assert");
const Deck = require("../js/deck.js");

function memoryStorage() {
  const data = {};
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => (data[k] = String(v)) };
}

test("saving and loading keeps the questions and answers", () => {
  const storage = memoryStorage();
  Deck.save([Deck.createCard("2 + 2?", "4")], storage);
  const loaded = Deck.load(storage);
  assert.strictEqual(loaded.length, 1);
  assert.strictEqual(loaded[0].question, "2 + 2?");
  assert.strictEqual(loaded[0].answer, "4");
});

test("loading returns null when nothing or something broken is saved", () => {
  const storage = memoryStorage();
  assert.strictEqual(Deck.load(storage), null);
  storage.setItem(Deck.STORAGE_KEY, "not json");
  assert.strictEqual(Deck.load(storage), null);
});

test("only cards with a question and an answer can be studied", () => {
  const cards = [Deck.createCard("Q", "A"), Deck.createCard("Q only", ""), Deck.createCard("  ", "A only")];
  assert.strictEqual(Deck.playableCards(cards).length, 1);
});

test("shuffle keeps every card and doesn't change the original", () => {
  const cards = Deck.exampleDeck();
  const order = cards.map((c) => c.id);
  const shuffled = Deck.shuffle(cards, () => 0.3);
  assert.deepStrictEqual(cards.map((c) => c.id), order);
  assert.deepStrictEqual(shuffled.map((c) => c.id).sort(), [...order].sort());
});

test("moving past the last or first card wraps around", () => {
  assert.strictEqual(Deck.step(4, 5, 1), 0);
  assert.strictEqual(Deck.step(0, 5, -1), 4);
  assert.strictEqual(Deck.step(0, 0, 1), 0);
});

test("every card gets its own id", () => {
  const ids = Deck.exampleDeck().map((c) => c.id);
  assert.strictEqual(new Set(ids).size, ids.length);
});
