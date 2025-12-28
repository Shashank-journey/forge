let duration = 25 * 60;
let time = duration;
let interval = null;

let done = Number(localStorage.getItem("done")) || 0;
let goal = Number(localStorage.getItem("goal")) || 3;
let dark = true;
let totalSessions = Number(localStorage.getItem("totalSessions")) || 0;

document.getElementById("done").textContent = done;
document.getElementById("goal").textContent = goal;

function updateTimer() {
  let m = Math.floor(time / 60);
  let s = time % 60;
  document.getElementById("timer").textContent =
    `${m}:${s < 10 ? "0" : ""}${s}`;
}

function startTimer() {
  if (interval) return;
  interval = setInterval(() => {
    time--;
    updateTimer();
    if (time <= 0) {
      clearInterval(interval);
      interval = null;
      time = duration;
      done++;
      localStorage.setItem("done", done);
      document.getElementById("done").textContent = done;
      achievement();
      alert("Session completed");
      totalSessions++;
localStorage.setItem("totalSessions", totalSessions);

    }
  }, 1000);
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = duration;
  updateTimer();
}

function setSession() {
  let min = Number(document.getElementById("sessionInput").value);
  if (min > 0) {
    duration = min * 60;
    time = duration;
    updateTimer();
  }
}

function setGoal() {
  let g = Number(document.getElementById("goalInput").value);
  if (g > 0) {
    goal = g;
    localStorage.setItem("goal", goal);
    document.getElementById("goal").textContent = goal;
  }
}

function addBlock() {
  let input = document.getElementById("blockInput");
  let li = document.createElement("li");
  li.textContent = input.value;
  document.getElementById("blockList").appendChild(li);
  input.value = "";
}

const quotes = [
  "Discipline beats motivation.",
  "Small focus sessions build big futures.",
  "Do it tired. Do it scared.",
  "Results respect consistency.",
  "Focus now. Flex later."
];

let qi = 0;
document.getElementById("quote").textContent = quotes[0];

function nextQuote() {
  qi = (qi + 1) % quotes.length;
  document.getElementById("quote").textContent = quotes[qi];
}

function achievement() {
  let a = document.getElementById("achievement");
  if (done === 1) a.textContent = "First session completed";
  else if (done === goal) a.textContent = "Daily goal achieved";
  else if (done % 3 === 0) a.textContent = "Focus streak growing";
}

function toggleMode() {
  dark = !dark;
  document.body.style.background = dark ? "#0f172a" : "#f3f4f6";
  document.body.style.color = dark ? "#e5e7eb" : "#111827";
}

function exportData() {
  let text = `Sessions today: ${done}\nDaily goal: ${goal}`;
  let blob = new Blob([text], { type: "text/plain" });
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "focusforge_progress.txt";
  a.click();
}

updateTimer();
const reflectionBox = document.getElementById("reflection");
reflectionBox.value = localStorage.getItem("reflection") || "";

function saveReflection() {
  localStorage.setItem("reflection", reflectionBox.value);
  alert("Reflection saved");
}
function toggleParentView() {
    const pv = document.getElementById("parentView");
    if (pv.style.display === "none") {
      document.getElementById("pDone").textContent = done;
      document.getElementById("pGoal").textContent = goal;
      document.getElementById("pTotal").textContent = totalSessions;
      document.getElementById("pReflection").textContent =
        localStorage.getItem("reflection") || "No reflection added.";
      pv.style.display = "block";
    } else {
      pv.style.display = "none";
    }
  }
  