async function login() {
  let username = document.getElementById('user').value;
  let password = document.getElementById('pass').value;

  let res = await fetch('/admin/login', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({username,password})
  });

  let data = await res.json();
  if (!data.success) return alert("Wrong login");

  document.getElementById('panel').style.display='block';
}

async function setCodes() {
  let codes = [...document.getElementsByClassName('c')].map(i=>i.value);
  if (codes.some(c => !c)) return alert("Fill all codes");

  await fetch('/admin/setcodes', {
    method:"POST", headers:{'Content-Type':'application/json'},
    body:JSON.stringify({codes})
  });

  alert("Codes saved!");
}