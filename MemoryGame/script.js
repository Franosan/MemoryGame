"use strict";

const easyBtn = document.querySelector(".btn-easy");
const mediumBtn = document.querySelector(".btn-medium");
const hardBtn = document.querySelector(".btn-hard");
const colorsList = document.querySelector(".easy");
const scoreEl = document.querySelector(".counter");

const state = {
  colors: [],
  colorsChecked: [],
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
};

getNewColors();
renderScreen();

easyBtn.addEventListener("click", function () {
  state.changeDifficulty("easy");
  editClasses();
  getNewColors();
  renderScreen();
});

mediumBtn.addEventListener("click", function () {
  state.changeDifficulty("medium");
  editClasses();
  getNewColors();
  renderScreen();
});

hardBtn.addEventListener("click", function () {
  state.changeDifficulty("hard");
  editClasses();
  getNewColors();
  renderScreen();
});

colorsList.addEventListener("click", (e) => {
  if (state.colorsChecked.includes(e.target.dataset.id)) {
    alert("You lose!");
    resetGame();
    renderScreen();
  } else {
    state.colorsChecked.push(e.target.dataset.id);
    state.increaseScore();
    shuffle(state.colors);
    renderScreen();
  }

  if (state.score === state.colors.length) {
    alert("Excellent! You win.");
    resetGame();
    getNewColors();
    renderScreen();
  }
});

function getNewColors() {
  for (let i = 0; i < 25; i++) {
    state.colors.pop();
  }

  if (state.getDifficulty() === "easy") {
    for (let i = 0; i < 9; i++) {
      const newColor = {
        color: getRandomColor(),
        id: crypto.randomUUID(),
      };
      state.colors.push(newColor);
    }
  } else if (state.getDifficulty() === "medium") {
    for (let i = 0; i < 16; i++) {
      const newColor = {
        color: getRandomColor(),
        id: crypto.randomUUID(),
      };
      state.colors.push(newColor);
    }
  } else if (state.getDifficulty() === "hard") {
    for (let i = 0; i < 25; i++) {
      const newColor = {
        color: getRandomColor(),
        id: crypto.randomUUID(),
      };
      state.colors.push(newColor);
    }
  }
}

function renderScreen() {
  colorsList.innerHTML = "";
  for (let i = 0; i < state.colors.length; i++) {
    const listItem = document.createElement("li");
    colorsList.append(listItem);
    listItem.style.backgroundColor = `${state.colors[i].color}`;
    listItem.dataset.id = `${state.colors[i].id}`;
  }

  scoreEl.textContent = `${state.score} / ${state.colors.length}`;
}

function editClasses() {
  if (state.getDifficulty() === "easy") {
    colorsList.classList.remove("medium");
    colorsList.classList.remove("hard");
    colorsList.classList.add("easy");

    easyBtn.classList.add("active");
    mediumBtn.classList.remove("active");
    hardBtn.classList.remove("active");
  } else if (state.getDifficulty() === "medium") {
    colorsList.classList.remove("easy");
    colorsList.classList.remove("hard");
    colorsList.classList.add("medium");

    easyBtn.classList.remove("active");
    mediumBtn.classList.add("active");
    hardBtn.classList.remove("active");
  } else if (state.getDifficulty() === "hard") {
    colorsList.classList.remove("medium");
    colorsList.classList.remove("easy");
    colorsList.classList.add("hard");

    easyBtn.classList.remove("active");
    mediumBtn.classList.remove("active");
    hardBtn.classList.add("active");
  }
}

function resetGame() {
  state.colorsChecked = [];
  state.score = 0;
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
