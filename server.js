const express = require("express");
const http = require("http");
const path = require("path");

const app = express();
const server = http.createServer(app);

const { Server } = require("socket.io");
const io = new Server(server);

const PORT = 8000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

io.on("connection", function (socket) {
  console.log("a user connected");

  socket.on("message", function (data) {
    io.emit("message", {
      text: data.text,
      from: data.from,
      sentAt: new Date().toISOString()
    });
  });

  socket.on("disconnect", function () {
    console.log("user disconnected");
  });
});

server.listen(PORT, function () {
  console.log("server running on port " + PORT);
});
