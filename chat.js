const socket = io();
let user = JSON.parse(localStorage.getItem('user'));

socket.emit('join', { name: user.name });

socket.on('message', m => {
  let box = document.getElementById('messages');
  box.innerHTML += `<div><b>${m.name}:</b> ${m.text}</div>`;
  box.scrollTop = box.scrollHeight;
});

function sendMsg() {
  let text = document.getElementById('msg').value;
  socket.emit('chat', { name:user.name, text });
  document.getElementById('msg').value="";
}