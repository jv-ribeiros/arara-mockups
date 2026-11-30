// Barra superior do PDV, igual em todas as telas /pdv/*. Mesmo desenho do PDV do Deliverus; os modos mudam:
// sem salão e sem produção; entram troca e condicional.
// Uso: <header class="pdv-barra" data-pdv="venda|troca|condicional|caixa" data-operador="BI|MC" data-caixa="aberto|fechado"></header>
// Carregar antes de icones.js.
(() => {
  const MODOS = [
    { id: "venda", ico: "scan-barcode", nome: "Venda", href: "pdv.html" },
    { id: "troca", ico: "undo-2", nome: "Troca e devolução", href: "pdv-troca.html" },
    // Condicional: peças que saem para provar em casa. Conta = malas vencendo hoje ou atrasadas.
    { id: "condicional", ico: "briefcase", nome: "Condicional", href: "condicional.html", cont: 3 },
    { id: "pedidos", ico: "package", nome: "Separar online", href: "pedidos-online.html", cont: 4 },
    { id: "caixa", ico: "banknote", nome: "Caixa", href: "../../../iJota/design/pages/caixa.html" },
  ];
  const MARCA = `<svg viewBox="0 0 24 24" width="80%" fill="none" stroke="#E0457F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a2.25 2.25 0 1 1 2.25-2.25c0 1-1 1.5-2.25 2.4V9"/><path d="M12 9 2.8 16.3A1.6 1.6 0 0 0 3.8 19h16.4a1.6 1.6 0 0 0 1-2.7Z"/></svg>`;
  const OPERADORES = {
    BI: { nome: "Bianca", papel: "Vendedora" },
    MC: { nome: "Marina", papel: "Dona" },
  };
  for (const el of document.querySelectorAll("[data-pdv]")) {
    const atual = el.dataset.pdv;
    const ini = el.dataset.operador || "BI";
    const op = OPERADORES[ini];
    const fechado = el.dataset.caixa === "fechado";
    el.innerHTML = `
      <div class="marca-bandeja"><b>${MARCA}</b> PDV</div>
      <nav class="pdv-modos">
        ${MODOS.map((m) => `<a href="${m.href}"${m.id === atual ? ' aria-current="page"' : ""}>
          <i data-ico="${m.ico}" data-tam="16"></i> ${m.nome}${m.cont ? `<span class="cont">${m.cont}</span>` : ""}</a>`).join("")}
      </nav>
      <span class="cresce"></span>
      <!-- Caixa sempre visível: sem caixa aberto o terminal monta a venda, mas não recebe. -->
      <a class="pdv-chip" href="../../../iJota/design/pages/caixa.html" data-tom="${fechado ? "erro" : "ok"}" title="${fechado ? "Abra o caixa para receber" : "Aberto às 09:02 por Bianca"}">
        <span class="ponto"></span> ${fechado ? "Caixa fechado" : "Caixa 1 · aberto"}</a>
      <button class="pdv-chip" style="border:0;cursor:pointer" title="${op.nome} · ${op.papel}">
        <span class="avatar">${ini}</span> ${op.nome} <i data-ico="chevron-down" data-tam="14"></i></button>
      <span class="pdv-relogio">15:42</span>`;
  }
})();
