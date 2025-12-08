async function joinChat() {
  let name = document.getElementById('name').value;
  let code = document.getElementById('code').value;

  let res = await fetch('/join', {
    method:"POST", headers:{'Content-Type':'application/json'},
    body:JSON.stringify({name, code})
  });

  let data = await res.json();
  if (!data.success) return alert(data.msg);

  localStorage.setItem('user', JSON.stringify({id:data.id, name}));
  window.location='chat.html';
}