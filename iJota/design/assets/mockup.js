// Barra de apresentação dos mockups: lê a ficha <meta name="mockup"> e mostra estado,
// rota, link para o índice e troca de tema. Não vai para o app.
(() => {
  const ROTULO = { rascunho: "Rascunho", revisao: "Em revisão", aprovado: "Aprovada", construido: "Construída" };
  const meta = document.querySelector('meta[name="mockup"]');
  if (!meta) return;
  const { nome, estado, rota, indice, app } = meta.dataset;

  const barra = document.createElement("div");
  barra.className = "mk-barra";
  barra.innerHTML = `
    <a href="${indice || "../index.html"}">← Design</a>
    <strong>${nome}</strong>
    <span style="opacity:.7">${app ? app + " · " : ""}${rota || ""}</span>
    <span class="mk-esp"></span>
    <span>${ROTULO[estado] || estado}</span>
    <button type="button" data-mk-tema>Tema</button>`;
  document.body.prepend(barra);

  const html = document.documentElement;
  try { const t = localStorage.getItem("bandeja-mk-tema"); if (t) html.dataset.tema = t; } catch {}
  barra.querySelector("[data-mk-tema]").addEventListener("click", () => {
    html.dataset.tema = html.dataset.tema === "escuro" ? "claro" : "escuro";
    try { localStorage.setItem("bandeja-mk-tema", html.dataset.tema); } catch {}
  });
})();
