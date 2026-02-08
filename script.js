let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;
let lapNumber = 0;

function formatTime() {
  const h = hours < 10 ? "0" + hours : hours;
  const m = minutes < 10 ? "0" + minutes : minutes;
  const s = seconds < 10 ? "0" + seconds : seconds;
  const ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

  return `${h} : ${m} : ${s} : ${ms}`;
}

function updateDisplay() {
  document.getElementById("time").innerText = formatTime();
}

function start() {
  if (timer !== null) return;

  timer = setInterval(() => {
    milliseconds++;

    if (milliseconds === 100) {
      milliseconds = 0;
      seconds++;
    }
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }

    updateDisplay();
  }, 10); // 10ms = 1/100 second
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  pause();
  hours = minutes = seconds = milliseconds = 0;
  lapNumber = 0;
  document.getElementById("laps").innerHTML = "";
  updateDisplay();
}

function lap() {
  if (timer === null) return;

  lapNumber++;
  const li = document.createElement("li");
  li.innerText = `Lap ${lapNumber} : ${formatTime()}`;
  document.getElementById("laps").appendChild(li);
}
