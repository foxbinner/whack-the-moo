const mud = document.querySelectorAll(".mud");
const moo = document.querySelectorAll(".moo");
const papanSkor = document.querySelector(".papan-skor");
const pop = document.querySelector("#pop");
const timerEl = document.getElementById("timer");
const startBtn = document.querySelector(".mulai");

let previousMud = null;
let selesai = true;
let skor = 0;
let countdown = null;
let gameTimeout = null;

function randomMud(items) {
  let idx;
  do {
    idx = Math.floor(Math.random() * items.length);
  } while (items[idx] === previousMud && items.length > 1);
  previousMud = items[idx];
  return items[idx];
}

function randomWaktu(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

function munculkanMoo() {
  const tRandom = randomMud(mud);
  const wRandom = randomWaktu(300, 900);
  tRandom.classList.add("muncul");
  setTimeout(() => {
    tRandom.classList.remove("muncul");
    if (!selesai) munculkanMoo();
  }, wRandom);
}

function startTimer(durationSec) {
  let s = durationSec;
  timerEl.textContent = s;
  countdown = setInterval(() => {
    s -= 1;
    timerEl.textContent = s;
    if (s <= 0) {
      clearInterval(countdown);
    }
  }, 1000);
}

function endGame() {
  selesai = true;
  clearInterval(countdown);
  clearTimeout(gameTimeout);
  startBtn.disabled = false;
  timerEl.textContent = "0";
}

function mulai() {
  if (!selesai) return;
  selesai = false;
  skor = 0;
  papanSkor.textContent = "0";
  startBtn.disabled = true;
  timerEl.textContent = "15";

  munculkanMoo();
  startTimer(15);

  gameTimeout = setTimeout(() => {
    endGame();
  }, 15000);
}

function pukul() {
  if (selesai) return;
  skor++;
  this.parentNode.classList.remove("muncul");
  try {
    pop.currentTime = 0;
    pop.play();
  } catch (e) {}
  papanSkor.textContent = String(skor);
}

moo.forEach((m) => m.addEventListener("click", pukul));

function endGame() {
  selesai = true;
  clearInterval(countdown);
  clearTimeout(gameTimeout);
  startBtn.disabled = false;
  timerEl.textContent = "0";

  const modal = document.getElementById("gameover-modal");
  const scoreMsg = modal.querySelector(".final-score");
  scoreMsg.textContent = `Your Score: ${skor}`;
  modal.classList.remove("hidden");
}

document.getElementById("restart-btn").addEventListener("click", () => {
  document.getElementById("gameover-modal").classList.add("hidden");
  mulai();
});
