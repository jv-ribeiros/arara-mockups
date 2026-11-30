// Esqueleto do painel e da Gestão, igual ao do Deliverus: barra escura em cima (seletor de área, loja, usuário)
// e lateral clara em seções. Uma lateral por área.
// Uso: <div class="shell"><nav class="lateral" data-shell="produtos" data-area="vendas|estoque|financeiro" data-papel="owner|manager|staff"></nav><main>…</main></div>
//
// Item com `herdado`: a tela é a do Deliverus, sem mudança de regra. O link abre o mockup de lá
// (../../../iJota/design/pages/…) para não redesenhar o que já está construído.
(() => {
  const DLV = "../../../iJota/design/pages/";
  const MENUS = {
    vendas: [
      // O PDV abre em tela cheia (pdv-shell.js); venda, troca, condicional e caixa são abas da barra dele.
      { id: "pdv", ico: "scan-barcode", nome: "Abrir o PDV", href: "pdv.html" },
      { id: "pedidos", ico: "package", nome: "Pedidos online", href: "pedidos-online.html", cont: 4 },
      { sec: "Catálogo" },
      { id: "produtos", ico: "shirt", nome: "Produtos", href: "produtos.html", admin: true },
      { id: "grades", ico: "ruler", nome: "Tamanhos e cores", href: "grades.html", admin: true },
      { id: "etiquetas", ico: "barcode", nome: "Etiquetas", href: "etiquetas.html" },
      { id: "promocoes", ico: "tag", nome: "Promoções e cupons", href: "promocoes.html", admin: true },
      { sec: "Clientes" },
      { id: "clientes", ico: "users", nome: "Clientes", href: "clientes.html" },
      { id: "vendedores", ico: "award", nome: "Vendedores e metas", href: "vendedores.html", admin: true },
      { sec: "Loja" },
      { id: "relatorios", ico: "bar-chart", nome: "Relatórios", href: "relatorios.html", admin: true },
      { id: "consultor", ico: "sparkles", nome: "Consultora", href: "consultor.html", admin: true },
      { id: "envio", ico: "truck", nome: "Entrega e frete", href: "envio.html", admin: true },
      { sec: "Suplementos" },
      { id: "atendimento", ico: "message-circle", nome: "WhatsApp", href: "atendimento.html", cont: 3 },
      { id: "integracoes", ico: "shopping-bag", nome: "Canais de venda", href: "integracoes.html", admin: true },
      { id: "nfce", ico: "receipt", nome: "Notas fiscais", href: DLV + "nfce.html", herdado: true },
    ],
    estoque: [
      { id: "estoque", ico: "warehouse", nome: "Posição de estoque", href: "estoque.html" },
      { id: "compras", ico: "shopping-cart", nome: "Compras e entradas", href: "compras.html", admin: true },
      { id: "inventario", ico: "list-checks", nome: "Inventário", href: "inventario.html" },
      { sec: "Fiscal" },
      { id: "fiscal", ico: "file-text", nome: "Notas de entrada", href: DLV + "estoque-fiscal.html", herdado: true },
      { id: "movimentos", ico: "history", nome: "Movimentos", href: DLV + "estoque-movimentos.html", herdado: true },
    ],
    financeiro: [
      { id: "crediario", ico: "book-open", nome: "Crediário", href: "crediario.html", cont: 7 },
      { sec: "Do Deliverus" },
      { id: "pagar", ico: "arrow-up-right", nome: "A pagar", href: DLV + "financeiro-pagar.html", herdado: true },
      { id: "receber", ico: "arrow-down-left", nome: "A receber", href: DLV + "financeiro-receber.html", herdado: true },
      { id: "fluxo", ico: "trending-up", nome: "Fluxo de caixa", href: DLV + "financeiro-f5.html", herdado: true },
      { id: "dre", ico: "bar-chart", nome: "DRE", href: DLV + "financeiro-dre.html", herdado: true },
    ],
  };
  const PE = [
    { id: "config", ico: "settings", nome: "Configurações", href: DLV + "configuracoes.html", admin: true, herdado: true },
    { id: "assinatura", ico: "credit-card", nome: "Assinatura", href: DLV + "assinatura.html", dono: true, herdado: true },
  ];
  const AREAS = {
    vendas: { ico: "shopping-bag", nome: "Vendas", resumo: "PDV, pedidos, catálogo, clientes", href: "produtos.html" },
    estoque: { ico: "warehouse", nome: "Estoque", resumo: "Grade, compras, inventário", href: "estoque.html" },
    financeiro: { ico: "wallet", nome: "Financeiro", resumo: "Crediário, pagar, receber, DRE", href: "crediario.html" },
  };
  const PAPEL = { owner: "Dono", manager: "Gerente", staff: "Vendedora" };
  const MARCA = `<svg viewBox="0 0 24 24" fill="none" stroke="#E0457F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a2.25 2.25 0 1 1 2.25-2.25c0 1-1 1.5-2.25 2.4V9"/><path d="M12 9 2.8 16.3A1.6 1.6 0 0 0 3.8 19h16.4a1.6 1.6 0 0 0 1-2.7Z"/></svg>`;
  window.ARARA_MARCA = MARCA;

  for (const nav of document.querySelectorAll("nav[data-shell]")) {
    const atual = nav.dataset.shell;
    const area = nav.dataset.area || "vendas";
    const papel = nav.dataset.papel || "owner";
    const staff = papel === "staff";

    const item = (it) => {
      const bloq = (staff && it.admin) || (papel !== "owner" && it.dono);
      const motivo = it.dono ? "Só o dono" : "Só dono ou gerente";
      // Restrito esmaece com o motivo no title, não some.
      return `<a class="nav" href="${it.href}"${it.id === atual ? ' aria-current="page"' : ""}${bloq ? ` style="opacity:.45" title="${motivo}"` : it.herdado ? ' title="Tela do Deliverus, sem mudança"' : ""}>
        <i data-ico="${it.ico}" data-tam="15"></i> ${it.nome}${it.cont ? `<span class="cont">${it.cont}</span>` : ""}${it.herdado ? '<span class="herdado">↗</span>' : ""}</a>`;
    };
    let html = "";
    for (const it of MENUS[area]) html += it.sec ? `<p class="nav-sec">${it.sec}</p>` : item(it);
    html += `<div class="pe">${PE.map(item).join("")}</div>`;
    nav.innerHTML = html;

    const shell = nav.closest(".shell");
    if (!shell || shell.querySelector(":scope > .gs-topo")) continue;
    const a = AREAS[area];
    const topo = document.createElement("header");
    topo.className = "gs-topo";
    topo.innerHTML = `
      <span class="gs-marca">${MARCA} Arara <small>${a.nome}</small></span>
      <div class="gs-area">
        <button aria-expanded="false"><i data-ico="${a.ico}" data-tam="14"></i> ${a.nome} <i data-ico="chevron-down" data-tam="12"></i></button>
        <nav class="gs-menu" hidden>
          ${Object.entries(AREAS).map(([k, x]) => `<a href="${x.href}"${k === area ? ' aria-current="page"' : ""}><span class="ic"><i data-ico="${x.ico}" data-tam="16"></i></span><span><strong>${x.nome}</strong><small>${x.resumo}</small></span><span></span></a>`).join("")}
          <div class="rod"><span>Trocar de área</span><span><kbd>Alt</kbd> + <kbd>1</kbd>…<kbd>9</kbd></span></div>
        </nav>
      </div>
      <span class="gs-cresce"></span>
      <span class="gs-chip"><i data-ico="store" data-tam="14"></i> Ateliê Lume · Savassi <i data-ico="chevron-down" data-tam="12"></i></span>
      <span class="gs-chip" title="${PAPEL[papel]}"><span class="avatar" style="width:1.5rem;height:1.5rem;font-size:.5625rem">${staff ? "BI" : "MC"}</span></span>`;
    shell.prepend(topo);
    const botao = topo.querySelector(".gs-area > button");
    const menu = topo.querySelector(".gs-menu");
    botao.addEventListener("click", () => {
      const abrir = menu.hidden;
      menu.hidden = !abrir;
      botao.setAttribute("aria-expanded", String(abrir));
    });
  }
})();
