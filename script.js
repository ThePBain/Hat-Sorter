document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("sortingForm");
  if (form) {
    form.addEventListener("submit", processQuiz);
  }

  const muteBtn = document.getElementById("muteBtn");
  if (muteBtn) {
    muteBtn.textContent = "🔇 Music";
    muteBtn.addEventListener("click", toggleMusic);
  }

  const hatSound = document.getElementById("hatSound");
  if (hatSound) hatSound.play();
});

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const btn = document.getElementById("muteBtn");

  if (music.paused) {
    music.play();
    btn.textContent = "🔊 Music";
  } else {
    music.pause();
    btn.textContent = "🔇 Music";
  }
}

function processQuiz(event) {
  event.preventDefault();

  let scores = {
    gryffindor: 0,
    ravenclaw: 0,
    hufflepuff: 0,
    slytherin: 0
  };

  const formData = new FormData(event.target);
  for (let value of formData.values()) {
    scores[value]++;
  }

  const high = Math.max(...Object.values(scores));
  const tied = Object.keys(scores).filter(h => scores[h] === high);

  const winner = tied[Math.floor(Math.random()*tied.length)];
  localStorage.setItem("hogwartsHouse", winner);

  window.location.href = "result.html";
}

window.addEventListener("load", () => {
  const house = localStorage.getItem("hogwartsHouse");
  if (!house) return;

  const body = document.getElementById("resultBody");
  body.classList.add(`${house}-bg`);

  document.getElementById("houseImage").src = `images/${house}.jpeg`;
  document.getElementById("houseName").textContent =
    house.charAt(0).toUpperCase() + house.slice(1);

  const descriptions = {
    gryffindor: "You belong to Gryffindor where dwell the brave at heart!",
    ravenclaw: "Wit beyond measure is man’s greatest treasure.",
    hufflepuff: "Those patient Hufflepuffs are true and unafraid of toil.",
    slytherin: "Slytherins use any means to achieve their ends."
  };

  document.getElementById("houseDesc").textContent = descriptions[house];
});
