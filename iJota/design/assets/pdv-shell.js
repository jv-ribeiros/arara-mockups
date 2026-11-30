// Barra superior do PDV, igual em todas as telas /pdv/*.
// Uso: <header class="pdv-barra" data-pdv="salao|balcao|pedidos|producao|caixa" data-operador="RA|DI" data-caixa="aberto|fechado"></header>
// No app: componente <PdvTopBar>. Carregar antes de icones.js.
(() => {
  const MODOS = [
    { id: "salao", ico: "layout-grid", nome: "Salão", href: "pdv.html" },
    { id: "balcao", ico: "store", nome: "Balcão", href: "balcao.html" },
    // Quadro de pedidos (delivery, retirada e balcão). Fica no PDV porque é operado no mesmo terminal.
    { id: "pedidos", ico: "receipt", nome: "Pedidos", href: "pedidos.html", cont: 2 },
    { id: "producao", ico: "chef-hat", nome: "Produção", href: "producao.html", cont: 3 },
    { id: "caixa", ico: "banknote", nome: "Caixa", href: "caixa.html" },
  ];
  // Pesagem (balanca.html) só aparece em loja com produto vendido por quilo: data-pesagem no header.
  const PESAGEM = { id: "pesagem", ico: "scale", nome: "Pesagem", href: "balanca.html" };
  const OPERADORES = {
    RA: { nome: "Rafaela", papel: "Caixa" },
    DI: { nome: "Diego", papel: "Garçom" },
    JV: { nome: "João Vitor", papel: "Dono" },
  };
  for (const el of document.querySelectorAll("[data-pdv]")) {
    const atual = el.dataset.pdv;
    const op = OPERADORES[el.dataset.operador || "RA"];
    const ini = el.dataset.operador || "RA";
    const fechado = el.dataset.caixa === "fechado";
    el.innerHTML = `
      <div class="marca-bandeja"><b><svg viewBox="80 160 432 368" width="70%" fill="#FB4300"><path d="M161 168H330A176 176 0 0 1 330 520H138Q129 520 130 511L136 451Q137 442 146 442H318Q331 442 340 433L411 362Q421 350 411 338L340 267Q331 253 318 253H153Q145 253 146 244L152 177Q153 168 161 168Z"/><rect x="90" y="290" width="232" height="42" rx="21"/><rect x="172" y="367" width="150" height="43" rx="21.5"/></svg></b> PDV</div>
      <nav class="pdv-modos">
        ${("pesagem" in el.dataset ? [...MODOS.slice(0, 2), PESAGEM, ...MODOS.slice(2)] : MODOS).map((m) => `<a href="${m.href}"${m.id === atual ? ' aria-current="page"' : ""}>
          <i data-ico="${m.ico}" data-tam="16"></i> ${m.nome}${m.cont ? `<span class="cont">${m.cont}</span>` : ""}</a>`).join("")}
      </nav>
      <span class="cresce"></span>
      <!-- Caixa sempre visível: sem caixa aberto o terminal lança, mas não recebe (regras 8.9). -->
      <a class="pdv-chip" href="caixa.html" data-tom="${fechado ? "erro" : "ok"}" title="${fechado ? "Abra o caixa para receber" : "Aberto às 17:52 por Rafaela"}">
        <span class="ponto"></span> ${fechado ? "Caixa fechado" : "Caixa 1 · aberto"}</a>
      <!-- Operador num menu só: trocar operador (PIN), Gestão, trocar de loja, impressão, sair. Em tela menor
           (até 1180px) Pesagem, Produção e Caixa vão para um menu "Mais"; a barra não estica nem corta botão. -->
      <button class="pdv-chip" style="border:0;cursor:pointer" title="${op.nome} · ${op.papel}">
        <span class="avatar">${ini}</span> ${op.nome} <i data-ico="chevron-down" data-tam="14"></i></button>
      <span class="pdv-relogio">20:47</span>`;
  }
})();
