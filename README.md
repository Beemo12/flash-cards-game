# Flash Cards

A flash card web app I first made to study for my driving theory exam. Make your own deck, flip through the cards, and pick up where you left off: your cards are saved in your browser.

P.S I passed

**[Try it live](https://beemo12.github.io/flash-cards-game/)**, and click "Load the example deck" to try it straight away.

<img width="723" height="877" alt="Flash cards game" src="https://github.com/user-attachments/assets/48c5ae67-9945-42c8-9b80-fd28ecafc3b7" />

## Features

- Create, edit and delete cards; changes are saved automatically
- Study mode with a card that flips over to show the answer
- Previous, next and shuffle
- Keyboard controls: Space to flip, arrow keys to move
- Example deck with Dutch driving theory questions
- Works on phone and desktop

## How to use it

1. Open **Edit cards** and click **Add a card**, or load the example deck.
2. Fill in a question and an answer. Only cards with both are used in study mode.
3. Go to **Study**, click the card to see the answer, and move on with **Next**.

## Project structure

```
├── index.html          Page layout
├── css/style.css       Styling, including the index-card design
├── js/deck.js          Deck logic: creating, shuffling, saving and loading cards (no browser code, so it's testable)
├── js/app.js           Page logic: study mode, the editor and keyboard controls
└── tests/deck.test.js  Unit tests for deck.js
```

## Built with

- HTML, CSS and plain JavaScript (no frameworks, no build step)
- localStorage to keep your cards between visits
- Node's built-in test runner for the unit tests

## Run it locally

Download the project and open `index.html` in your browser.

To run the tests (needs [Node.js](https://nodejs.org) 18 or newer):

```
npm test
```

## What I learned

- Building interface elements safely with DOM methods instead of `innerHTML`, so text with quotes or HTML in it can't break the page
- Saving data in the browser with localStorage, and handling it when storage is blocked
- Shuffling fairly with the Fisher–Yates algorithm
- Making a 3D card flip with CSS, and turning it off for people who prefer reduced motion
- Keyboard accessibility
- That you can lose your license for doing wheelies :)
