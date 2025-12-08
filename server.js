const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

app.use(express.json());
app.use(express.static('public'));

let codes = [];
let users = {};

app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "12345") {
    return res.json({ success: true });
  }
  res.json({ success: false });
});

app.post('/admin/setcodes', (req, res) => {
  codes = req.body.codes;
  users = {};
  fs.writeFileSync('codes.json', JSON.stringify(codes));
  res.json({ success: true });
});

app.post('/join', (req, res) => {
  const { name, code } = req.body;
  if (!codes.includes(code)) return res.json({ success: false, msg: "Invalid code" });

  if (Object.keys(users).length >= 4) return res.json({ success: false, msg: "Room full" });

  const id = uuidv4();
  users[id] = { name, code };
  res.json({ success: true, id });
});

io.on('connection', socket => {
  socket.on('join', data => {
    socket.userData = data;
    io.emit('message', { name: "SYSTEM", text: `${data.name} joined the chat` });
  });

  socket.on('chat', msg => {
    io.emit('message', msg);
  });

  socket.on('disconnect', () => {
    if (socket.userData)
      io.emit('message', { name: "SYSTEM", text: `${socket.userData.name} left the chat` });
  });
});

http.listen(3000, () => console.log("FourChat running on http://localhost:3000"));