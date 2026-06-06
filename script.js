let players = [
  { name: "Neo", score: 50 },
  { name: "Viper", score: 60 },
  { name: "Blaze", score: 70 }
];

let selectedPlayerIndex = null;
let interval = null;

/* SORT */
function sortPlayers() {
  players.sort((a, b) => b.score - a.score);
}

/* RENDER */
function render() {
  sortPlayers();

  const board = document.getElementById("board");
  board.innerHTML = "";

  players.forEach((p, i) => {
    const div = document.createElement("div");

    let className = "card";
    if (i === selectedPlayerIndex) className += " selected";

    div.className = className;

    div.onclick = () => {
      selectedPlayerIndex = i;
      render();
    };

    div.innerHTML = `
      <div class="rank">#${i + 1}</div>
      <div class="name">${p.name}</div>
      <div class="score">${p.score}</div>
    `;

    board.appendChild(div);
  });

  renderPodium();
}

/* PODIUM */
function renderPodium() {
  const podium = document.getElementById("podium");
  podium.innerHTML = "";

  const top = players.slice(0, 3);
  const cls = ["gold", "silver", "bronze"];

  top.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = `pod ${cls[i]}`;

    div.innerHTML = `
      🏆<br>${p.name}<br>⭐ ${p.score}
    `;

    podium.appendChild(div);
  });
}

/* USER ACTION: ADD PLAYER */
function addRandom() {
  const names = ["Axel", "Nova", "Draco", "Zen", "Storm", "Kira"];

  players.push({
    name: names[Math.floor(Math.random() * names.length)],
    score: Math.floor(Math.random() * 100)
  });

  render();
}

/* REAL-TIME SIMULATION */
function liveUpdate() {
  const i = Math.floor(Math.random() * players.length);
  const gain = Math.floor(Math.random() * 10);

  players[i].score += gain;

  showStatus(`${players[i].name} +${gain} XP ⚡`);
  render();
}

/* STATUS FEED */
function showStatus(msg) {
  document.getElementById("status").innerText = msg;
}

/* START / STOP */
function startSimulation() {
  if (interval) return;

  interval = setInterval(liveUpdate, 1200);
  showStatus("🔥 Live Match Started");
}

function stopSimulation() {
  clearInterval(interval);
  interval = null;
  showStatus("⛔ Match Stopped");
}

/* KEYBOARD INTERACTION */
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    if (selectedPlayerIndex !== null) {
      players[selectedPlayerIndex].score += 5;
      showStatus(`⚡ ${players[selectedPlayerIndex].name} Boosted +5`);
      render();
    }
  }
});

render();