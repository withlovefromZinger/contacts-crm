document.getElementById('load').addEventListener('click', async () => {
  const res = await fetch('contacts.json');
  const list = await res.json();
  const active = list.filter(x => x.status === 'активный');
  const tbody = document.querySelector('#tbl tbody');
  tbody.innerHTML = '';
  active.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${c.name}</td><td>${c.email}</td><td>${c.phone}</td><td>${c.status}</td>`;
    tbody.appendChild(tr);
  });
  document.getElementById('tbl').style.display = '';
});
