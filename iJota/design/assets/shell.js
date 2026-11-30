// Esqueleto do painel de vendas, igual em todas as telas do manager: o mesmo da Gestão (gestao-shell.html), com a
// barra escura em cima (seletor de área, loja, usuário) e a lateral clara em seções.
// Uso: <div class="shell"><nav class="lateral" data-shell="produtos" data-papel="owner|manager|staff"></nav><main>…</main></div>
// A barra entra como primeiro filho do .shell. No app isso é o <Lateral> (features/gestao/lateral.tsx).
(() => {
  const ITENS = [
    // Um item só: o PDV abre em tela cheia (pdv-shell.js) e pedidos, salão, balcão, produção e caixa
    // são abas da barra dele. Repetir cada aba aqui era menu duplicado.
    { id: "pdv", ico: "layout-grid", nome: "Abrir o PDV", href: "pedidos.html", cont: 2 },
    { id: "historico", ico: "history", nome: "Histórico de pedidos", href: "historico-pedidos.html" },
    { sec: "Cardápio" },
    { id: "produtos", ico: "utensils", nome: "Produtos", href: "produtos.html", admin: true },
    { id: "complementos", ico: "layers", nome: "Complementos", href: "complementos.html", admin: true },
    { id: "ofertas", ico: "tag", nome: "Ofertas e banners", href: "ofertas-banners.html", admin: true },
    { id: "galeria", ico: "image", nome: "Galeria", href: "galeria.html", admin: true },
    { sec: "Clientes" },
    { id: "clientes", ico: "users", nome: "Clientes", href: "clientes.html", admin: true },
    { id: "cupons", ico: "ticket", nome: "Cupons", href: "cupons.html", admin: true },
    { id: "fidelidade", ico: "coins", nome: "Fidelidade", href: "fidelidade.html", admin: true },
    { sec: "Loja" },
    { id: "relatorios", ico: "bar-chart", nome: "Relatórios", href: "relatorios.html", admin: true },
    { id: "entregadores", ico: "bike", nome: "Entregadores", href: "entregadores.html", admin: true },
    { id: "entrega", ico: "map-pin", nome: "Entrega e horários", href: "entrega-horarios.html", admin: true },
    { id: "salao", ico: "users", nome: "Salão e equipe", href: "salao-config.html", admin: true },
    // Suplementos: o que se liga à parte (WhatsApp, pixel, agente de impressão). Seção própria para o
    // núcleo do painel não crescer a cada integração. Atendimento é usado pelo caixa, por isso não é admin.
    { sec: "Suplementos" },
    { id: "atendimento", ico: "message-circle", nome: "WhatsApp", href: "atendimento.html", cont: 3 },
    { id: "nfce", ico: "receipt", nome: "Notas fiscais", href: "nfce.html" },
    { id: "integracoes", ico: "shopping-bag", nome: "Integrações", href: "integracoes.html", admin: true },
    { id: "suplementos", ico: "zap", nome: "Todos os suplementos", href: "suplementos.html", admin: true },
  ];
  // No pé da lateral, como o "Configurar" da Gestão. Assinatura é só do dono (regras §16.3).
  const PE = [
    { id: "config", ico: "settings", nome: "Configurações", href: "configuracoes.html", admin: true },
    { id: "assinatura", ico: "credit-card", nome: "Assinatura", href: "assinatura.html", dono: true },
  ];
  // O seletor é o mesmo nos dois apps (regras §21.0): Vendas aqui, Financeiro e Estoque abrem a Gestão.
  const AREAS = [
    { ico: "shopping-bag", nome: "Vendas", resumo: "PDV, pedidos, cardápio, clientes", atual: true },
    { ico: "wallet", nome: "Financeiro", resumo: "Pagar, receber, conciliar, DRE", href: "financeiro-f5.html" },
    { ico: "package", nome: "Estoque", resumo: "Produtos, fichas, compras, fiscal", href: "estoque.html" },
  ];
  const PAPEL = { owner: "Dono", manager: "Gerente", staff: "Caixa", waiter: "Garçom" };
  const MARCA = `<svg viewBox="80 160 432 368" fill="#FB4300"><path d="M161 168H330A176 176 0 0 1 330 520H138Q129 520 130 511L136 451Q137 442 146 442H318Q331 442 340 433L411 362Q421 350 411 338L340 267Q331 253 318 253H153Q145 253 146 244L152 177Q153 168 161 168Z"/><rect x="90" y="290" width="232" height="42" rx="21"/><rect x="172" y="367" width="150" height="43" rx="21.5"/></svg>`;

  for (const nav of document.querySelectorAll("nav[data-shell]")) {
    const atual = nav.dataset.shell;
    const papel = nav.dataset.papel || "owner";
    const staff = papel === "staff";
    const pessoa = staff ? "RA" : "JV";

    const item = (it) => {
      const bloq = (staff && it.admin) || (papel !== "owner" && it.dono);
      const motivo = it.dono ? "Só o dono" : "Só dono ou gerente";
      // Restrito esmaece com o motivo no title, não some.
      return `<a class="nav" href="${it.href}"${it.id === atual ? ' aria-current="page"' : ""}${bloq ? ` style="opacity:.45" title="${motivo}"` : ""}>
        <i data-ico="${it.ico}" data-tam="15"></i> ${it.nome}${it.cont ? `<span class="cont">${it.cont}</span>` : ""}</a>`;
    };
    let html = "";
    for (const it of ITENS) html += it.sec ? `<p class="nav-sec">${it.sec}</p>` : item(it);
    html += `<div class="pe">${PE.map(item).join("")}</div>`;
    nav.innerHTML = html;

    const shell = nav.closest(".shell");
    if (!shell || shell.querySelector(":scope > .gs-topo")) continue;
    const topo = document.createElement("header");
    topo.className = "gs-topo";
    topo.innerHTML = `
      <span class="gs-marca">${MARCA} Deliverus <small>Vendas</small></span>
      <div class="gs-area">
        <button aria-expanded="false"><i data-ico="shopping-bag" data-tam="14"></i> Vendas <i data-ico="chevron-down" data-tam="12"></i></button>
        <nav class="gs-menu" hidden>
          ${AREAS.map((a) => `<a href="${a.href || "#"}"${a.atual ? ' aria-current="page"' : ""}><span class="ic"><i data-ico="${a.ico}" data-tam="16"></i></span><span><strong>${a.nome}</strong><small>${a.resumo}</small></span><span></span></a>`).join("")}
          <div class="rod"><span>Trocar de área</span><span><kbd>Alt</kbd> + <kbd>1</kbd>…<kbd>9</kbd></span></div>
        </nav>
      </div>
      <span class="gs-cresce"></span>
      <span class="gs-chip"><i data-ico="store" data-tam="14"></i> Pizzaria Demo <i data-ico="chevron-down" data-tam="12"></i></span>
      <span class="gs-chip" title="${PAPEL[papel]}"><span class="avatar" style="width:1.5rem;height:1.5rem;font-size:.5625rem">${pessoa}</span></span>`;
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
