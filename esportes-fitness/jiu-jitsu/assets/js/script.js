// Utilidades
function $(sel){ return document.querySelector(sel); }
function $all(sel){ return Array.from(document.querySelectorAll(sel)); }
function escapeHtml(s){
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[c]));
}
function uid(){
  return "AL" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2,6).toUpperCase();
}
function todayISO(){
  const d = new Date();
  const pad = n => String(n).padStart(2,"0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
}

const DB_KEY = "academia_alunos_v1";

function loadStudents(){
  try{
    const raw = localStorage.getItem(DB_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  }catch{
    return [];
  }
}
function saveStudents(list){
  localStorage.setItem(DB_KEY, JSON.stringify(list));
}

function setActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  $all(".nav a").forEach(a => {
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });
}

function setYear(){
  const y = $("#year");
  if(y) y.textContent = new Date().getFullYear();
}

/* ========== Cadastro ========== */
function initCadastro(){
  const form = $("#studentForm");
  if(!form) return;

  const createdAt = $("#createdAt");
  if(createdAt) createdAt.value = todayISO();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const aluno = {
      id: uid(),
      nome: $("#nome").value.trim(),
      nascimento: $("#nascimento").value,
      telefone: $("#telefone").value.trim(),
      email: $("#email").value.trim(),
      faixa: $("#faixa").value,
      plano: $("#plano").value,
      status: $("#status").value,
      observacoes: $("#observacoes").value.trim(),
      createdAt: $("#createdAt").value || todayISO()
    };

    if(!aluno.nome){
      alert("Informe o nome do aluno.");
      return;
    }

    const list = loadStudents();
    list.unshift(aluno);
    saveStudents(list);

    form.reset();
    if(createdAt) createdAt.value = todayISO();

    $("#msg").innerHTML = `<div class="notice">Aluno <strong>${escapeHtml(aluno.nome)}</strong> cadastrado com sucesso. <a href="alunos.html">Ver alunos</a>.</div>`;
  });
}

/* ========== Listagem de alunos ========== */
function initAlunos(){
  const tbody = $("#studentsTbody");
  if(!tbody) return;

  const q = $("#q");
  const faixa = $("#fFaixa");
  const status = $("#fStatus");

  function render(){
    const list = loadStudents();

    const qq = (q.value || "").trim().toLowerCase();
    const ff = (faixa.value || "").trim().toLowerCase();
    const ss = (status.value || "").trim().toLowerCase();

    const filtered = list.filter(s => {
      const matchesQ = !qq || `${s.nome} ${s.email} ${s.telefone} ${s.id}`.toLowerCase().includes(qq);
      const matchesFaixa = !ff || (s.faixa || "").toLowerCase() === ff;
      const matchesStatus = !ss || (s.status || "").toLowerCase() === ss;
      return matchesQ && matchesFaixa && matchesStatus;
    });

    $("#count").textContent = `${filtered.length} aluno(s)`;

    tbody.innerHTML = filtered.map(s => `
      <tr>
        <td><strong>${escapeHtml(s.nome)}</strong><div style="color:var(--muted); font-size:12px">${escapeHtml(s.id)}</div></td>
        <td>${escapeHtml(s.telefone)}</td>
        <td>${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.faixa)}</td>
        <td>${escapeHtml(s.plano)}</td>
        <td>${escapeHtml(s.status)}</td>
        <td>${escapeHtml(s.createdAt)}</td>
        <td>
          <button class="btn" data-action="del" data-id="${escapeHtml(s.id)}">Excluir</button>
        </td>
      </tr>
    `).join("") || `
      <tr><td colspan="8" style="color:var(--muted)">Nenhum aluno encontrado.</td></tr>
    `;
  }

  $("#clearAll")?.addEventListener("click", () => {
    if(confirm("Apagar TODOS os alunos salvos neste navegador?")){
      saveStudents([]);
      render();
    }
  });

  $("#exportJson")?.addEventListener("click", () => {
    const list = loadStudents();
    const blob = new Blob([JSON.stringify(list, null, 2)], { type:"application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alunos.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("#importJson")?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if(!file) return;
    const text = await file.text();
    try{
      const data = JSON.parse(text);
      if(!Array.isArray(data)) throw new Error("Formato inválido");
      // Mescla (sem duplicar por id)
      const current = loadStudents();
      const map = new Map(current.map(s => [s.id, s]));
      data.forEach(s => { if(s && s.id) map.set(s.id, s); });
      saveStudents(Array.from(map.values()));
      render();
      alert("Importado com sucesso.");
    }catch{
      alert("Falha ao importar JSON.");
    }finally{
      e.target.value = "";
    }
  });

  $("#studentsTbody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if(!btn) return;
    const id = btn.getAttribute("data-id");
    if(btn.getAttribute("data-action") === "del"){
      if(confirm("Excluir este aluno?")){
        const list = loadStudents().filter(s => s.id !== id);
        saveStudents(list);
        render();
      }
    }
  });

  [q, faixa, status].forEach(el => el?.addEventListener("input", render));
  render();
}

/* ========== Init global ========== */
setActiveNav();
setYear();
initCadastro();
initAlunos();