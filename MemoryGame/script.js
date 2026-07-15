"use strict";

const easyBtn = document.querySelector(".btn-easy");
const mediumBtn = document.querySelector(".btn-medium");
const hardBtn = document.querySelector(".btn-hard");
const easyBtnModal = document.querySelector(".modal-btn-easy");
const mediumBtnModal = document.querySelector(".modal-btn-medium");
const hardBtnModal = document.querySelector(".modal-btn-hard");
const retryBtn = document.querySelector(".btn-retry");
const colorsGrid = document.querySelector(".easy");
const scoreEl = document.querySelector(".counter");
const scoreElModal = document.querySelector(".modal-score");
const difficultyList = document.querySelector(".difficulty-list");
const difficultyListModal = document.querySelector(".modal-difficulty-list");
const overlayEl = document.querySelector(".overlay");
const modalEL = document.querySelector(".modal");
const modalHeadingEl = document.querySelector(".modal-heading");

const state = {
  colors: [],
  score: 0,
  difficulty: "easy",

  changeDifficulty(difficulty) {
    return (this.difficulty = difficulty);
  },
  getDifficulty() {
    return this.difficulty;
  },

  increaseScore() {
    this.score++;
  },

  changeIsClicked(id) {
    const colorToChangeClicked = this.colors.find((elem) => elem.id === id);
    colorToChangeClicked.isClicked = !colorToChangeClicked.isClicked;
  },

  checkIsClicked(id) {
    const colorToCheckClicked = this.colors.find((elem) => elem.id === id);
    return colorToCheckClicked.isClicked;
  },

  resetScore() {
    this.score = 0;
  },
};

getNewColors();
renderScreen();

difficultyList.addEventListener("click", function (e) {
  if (e.target.dataset.id === "easy") {
    state.changeDifficulty("easy");
  } else if (e.target.dataset.id === "medium") {
    state.changeDifficulty("medium");
  } else if (e.target.dataset.id === "hard") {
    state.changeDifficulty("hard");
  }

  editClasses();
  getNewColors();
  newGame();
  renderScreen();
});

difficultyListModal.addEventListener("click", function (e) {
  if (e.target.dataset.id === "easy") {
    state.changeDifficulty("easy");
  } else if (e.target.dataset.id === "medium") {
    state.changeDifficulty("medium");
  } else if (e.target.dataset.id === "hard") {
    state.changeDifficulty("hard");
  }

  editClasses();
  renderModal();
  getNewColors();
  newGame();
  renderScreen();
});

colorsGrid.addEventListener("click", (e) => {
  if (state.checkIsClicked(e.target.dataset.id)) {
    renderModal();
  } else {
    state.changeIsClicked(e.target.dataset.id);
    state.increaseScore();
    shuffle(state.colors);
    renderScreen();
  }

  if (state.score === state.colors.length) {
    renderModal();
  }
});

retryBtn.addEventListener("click", function () {
  newGame();
  renderModal();
  renderScreen();
});

function newGame() {
  for (let i = 0; i < state.colors.length; i++) {
    state.colors[i].isClicked = false;
  }
  state.resetScore();
}

function loopNewColors(number) {
  for (let i = 0; i < number; i++) {
    const newColor = {
      color: getRandomColor(),
      id: crypto.randomUUID(),
      isClicked: false,
    };
    state.colors.push(newColor);
  }
}

function getNewColors() {
  for (let i = 0; i < 25; i++) {
    state.colors.pop();
  }

  if (state.getDifficulty() === "easy") {
    loopNewColors(9);
  } else if (state.getDifficulty() === "medium") {
    loopNewColors(16);
  } else if (state.getDifficulty() === "hard") {
    loopNewColors(25);
  }
}

function renderScreen() {
  colorsGrid.innerHTML = "";
  for (let i = 0; i < state.colors.length; i++) {
    const listItem = document.createElement("li");
    colorsGrid.append(listItem);
    listItem.style.backgroundColor = `${state.colors[i].color}`;
    listItem.dataset.id = `${state.colors[i].id}`;
  }

  scoreEl.textContent = `${state.score} / ${state.colors.length}`;
}

function renderModal() {
  scoreElModal.textContent = `${state.score} / ${state.colors.length}`;
  if (modalEL.classList.contains("hidden")) {
    modalEL.classList.remove("hidden");
    overlayEl.classList.remove("hidden");
  } else {
    modalEL.classList.add("hidden");
    overlayEl.classList.add("hidden");
  }

  if (state.score === state.colors.length) {
    modalHeadingEl.textContent = "You win!";
  } else {
    modalHeadingEl.textContent = "You lose!";
  }
}

function editClasses() {
  if (state.getDifficulty() === "easy") {
    colorsGrid.classList.remove("medium");
    colorsGrid.classList.remove("hard");
    colorsGrid.classList.add("easy");

    easyBtn.classList.add("active");
    mediumBtn.classList.remove("active");
    hardBtn.classList.remove("active");

    easyBtnModal.classList.add("active");
    mediumBtnModal.classList.remove("active");
    hardBtnModal.classList.remove("active");
  } else if (state.getDifficulty() === "medium") {
    colorsGrid.classList.remove("easy");
    colorsGrid.classList.remove("hard");
    colorsGrid.classList.add("medium");

    easyBtn.classList.remove("active");
    mediumBtn.classList.add("active");
    hardBtn.classList.remove("active");

    easyBtnModal.classList.remove("active");
    mediumBtnModal.classList.add("active");
    hardBtnModal.classList.remove("active");
  } else if (state.getDifficulty() === "hard") {
    colorsGrid.classList.remove("medium");
    colorsGrid.classList.remove("easy");
    colorsGrid.classList.add("hard");

    easyBtn.classList.remove("active");
    mediumBtn.classList.remove("active");
    hardBtn.classList.add("active");

    easyBtnModal.classList.remove("active");
    mediumBtnModal.classList.remove("active");
    hardBtnModal.classList.add("active");
  }
}

function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {
    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
}

function getRandomColor() {
  let letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
