var socket = io();
var logA = document.getElementById("logA");
var logB = document.getElementById("logB");
var inputA = document.getElementById("inputA");
var inputB = document.getElementById("inputB");
var statusEl = document.getElementById("status");

socket.on("connect", function () {
  statusEl.textContent = "Connected";
});

socket.on("disconnect", function () {
  statusEl.textContent = "Disconnected";
});

function addBubble(log, self, from, text, time) {
  var bubble = document.createElement("div");

  if (from === self) {
    bubble.className = "bubble sent";
  } else {
    bubble.className = "bubble received";
  }

  var t = document.createElement("div");
  t.textContent = text;

  var m = document.createElement("div");
  m.className = "meta";
  m.textContent = from + " · " + time;

  bubble.appendChild(t);
  bubble.appendChild(m);

  log.appendChild(bubble);

  log.scrollTop = log.scrollHeight;
}

socket.on("message", function (m) {
  var time = new Date(m.sentAt).toLocaleTimeString();
  addBubble(logA, "A", m.from, m.text, time);
  addBubble(logB, "B", m.from, m.text, time);
});

function sendA() {
  var text = inputA.value.trim();
  if (text === "") {
    return;
  }
  socket.emit("message", { text: text, from: "A" });
  inputA.value = "";
}

function sendB() {
  var text = inputB.value.trim();
  if (text === "") {
    return;
  }
  socket.emit("message", { text: text, from: "B" });
  inputB.value = "";
}

document.getElementById("sendA").addEventListener("click", sendA);
document.getElementById("sendB").addEventListener("click", sendB);

inputA.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    sendA();
  }
});

inputB.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    sendB();
  }
});
