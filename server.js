const http = require("http");
const fs = require("fs");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    fs.readFile("index.html", (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws, req) => {
  const ip = req.socket.remoteAddress.replace("::ffff:", "");

  ws.on("message", (msg) => {
    const fullMsg = ip + " : " + msg;
   // publish msg to every body
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) client.send(fullMsg);
    });
  });

  ws.send("**welcome**");
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
