firebase.initializeApp({
  apiKey: "AIzaSyCW5T5bC1nFEaEaRMV19qLdfHhXgd4gqzs",
  authDomain: "tabua-de-mare.firebaseapp.com",
  projectId: "tabua-de-mare"
});
const db = firebase.firestore();

const panels = [
  {title: "4 benefícios liberados para usar agora — clique e aproveite", color: "green", open: ()=>document.getElementById('modalBeneficios').showModal()},
  {title: "Consulte a Tábua da Maré", color: "blue", open: ()=>document.getElementById('modalMare').showModal()}
];

function renderPanels() {
  const g = document.getElementById('painel-grid');
  g.innerHTML = '';
  panels.forEach(p => {
    const e = document.createElement('article');
    e.className = `tile ${p.color}`;
    e.innerHTML = `<h3>${p.title}</h3>`;
    e.onclick = p.open;
    g.appendChild(e);
  });
}

function gerarPeixinhos(c) {
  for (let i = 0; i < 5; i++) {
    const peixe = document.createElement('div');
    peixe.className = 'peixe';
    peixe.style.top = Math.random() * 80 + '%';
    peixe.style.left = Math.random() * 80 + '%';
    c.appendChild(peixe);
    setTimeout(() => peixe.remove(), 5000);
  }
}

function respostaInteligente(a, h) {
  const hh = parseInt(h.split(':')[0]);
  const mm = parseInt(h.split(':')[1]);
  if (a <= 0.8 && (hh * 60 + mm) < 990)
    return "Encontrei o passeio perfeito para este dia com o melhor preço. Clique em “ver passeios” para saber mais";
  if (hh >= 15)
    return "Sem piscinas naturais. Passeio de orla com parada na famosa Praia da Bruna";
  return "Sem piscinas naturais. Passeio de orla";
}

async function consultaMare() {
  const d = document.getElementById('dataMare').value;
  const o = document.getElementById('resultadoMare');
  if (!d) {
    o.textContent = 'Escolha uma data.';
    return;
  }
  const s = await db.collection('tabuasdamare').doc(d).get();
  if (!s.exists) {
    o.textContent = 'Nenhum dado para esta data.';
    return;
  }
  const v = s.data();
  const r = respostaInteligente(v.altura, v.horario);
  o.innerHTML = `Altura: ${v.altura}<br>Horário: ${v.horario}<br><strong>${r}</strong>`;
  if (v.altura <= 0.8) gerarPeixinhos(o);
  if (r.includes('ver passeios')) {
    o.innerHTML += '<br><button id="btnPasseio" class="mare-button">Ver Passeios</button>';
    document.getElementById('btnPasseio').onclick = () => abrirModalPasseios(d);
  }
}

function abrirModalPasseios(data) {
  const m = document.createElement('dialog');
  m.className = 'modal';
  m.innerHTML = `<form method="dialog"><header class="modal-header"><h2>Passeio às Piscinas Naturais de Maragogi/AL</h2><button class="close" type="button">&times;</button></header><div class="modal-body"><div class="ticket"><div class="ticket-header">TICKET</div><div class="ticket-date">${data}</div><div class="ticket-barcode"></div></div><div><strong>Jangada</strong><br><button class="mare-button">Agendar agora</button><br><strong>Lancha</strong><br><button class="mare-button">Agendar agora</button></div></div></form>`;
  document.body.appendChild(m);
  m.querySelector('.close').onclick = () => m.close();
  m.showModal();
}

renderPanels();
document.getElementById('btnMare').onclick = consultaMare;
