// Tema Editorial da loja (pages/vitrine.html e pages/vitrine-produto.html).
//
// 1. Desenha as peças em SVG enquanto o mockup não tem foto. Um quadro com data-foto="url" usa a foto e não é desenhado.
// 2. Monta os trilhos de produto a partir do catálogo de exemplo (o mesmo dado das outras telas do Arara).
// 3. Faz as interações: cabeçalho que muda sobre a foto, hero com troca automática, menu em tela cheia,
//    sacola em gaveta, adicionar rápido, aparecer ao rolar, cor e tamanho do produto.
// Não vai para o app: lá as fotos vêm da mídia da loja e o catálogo vem do banco.
(() => {
  const embed = new URLSearchParams(location.search).has("embed");
  if (embed) document.documentElement.classList.add("embed");
  if (new URLSearchParams(location.search).has("estatico")) document.documentElement.classList.add("estatico");

  // --- Peças em SVG (viewBox 400 × 500, a proporção 4:5 da foto de produto) -------------------------

  const FORMAS = {
    vestido: {
      corpo: (c) => `M176 112 Q200 ${c ? 122 : 142} 224 112 L231 172 C235 196 229 214 226 232 C250 330 268 400 288 462 Q200 474 112 462 C132 400 150 330 174 232 C171 214 165 196 169 172 Z`,
      extra: () => `<path d="M178 114 L171 54 M222 114 L229 54" stroke="var(--esc)" stroke-width="2.5" fill="none"/>`,
      dobras: ["M174 232 Q200 241 226 232", "M196 238 Q188 350 166 460", "M206 240 Q214 350 236 462", "M201 252 Q200 360 201 468", "M186 300 Q170 390 140 458"],
      detalhe: "128 40 144 180",
    },
    calca: {
      corpo: () => "M146 70 L254 70 L254 92 L266 168 L296 462 L212 462 L201 196 L199 196 L188 462 L104 462 L134 168 L146 92 Z",
      dobras: ["M146 92 L254 92", "M200 94 L200 178", "M151 98 Q160 130 140 152", "M249 98 Q240 130 260 152", "M150 196 L132 456", "M250 196 L268 456", "M166 70 L166 92 M234 70 L234 92"],
      detalhe: "130 56 140 175",
    },
    body: {
      corpo: (c) => `M168 122 Q200 ${c ? 132 : 152} 232 122 L240 150 Q246 170 246 200 L246 290 Q244 322 226 354 L212 394 L188 394 L174 354 Q156 322 154 290 L154 200 Q154 170 160 150 Z`,
      extra: () => `<path d="M170 124 L177 68 M230 124 L223 68" stroke="var(--esc)" stroke-width="2.5" fill="none"/>`,
      dobras: [...Array(14)].map((_, i) => `M${155 + i * 7} 120 L${155 + i * 7} 396`).concat(["M154 290 Q186 318 190 394", "M246 290 Q214 318 210 394"]),
      fino: true,
      detalhe: "140 60 120 150",
    },
    saia: {
      corpo: () => "M150 92 L250 92 L251 112 Q290 300 312 452 Q200 468 88 452 Q110 300 149 112 Z",
      dobras: ["M149 112 L251 112"].concat([...Array(8)].map((_, i) => `M${(149 + (i + 1) * 102 / 9).toFixed(1)} 114 L${(88 + (i + 1) * 224 / 9).toFixed(1)} 456`)),
      detalhe: "120 80 160 200",
    },
    blusa: {
      corpo: () => "M150 88 Q200 112 250 88 L312 120 Q330 140 340 300 L344 388 L308 394 L292 210 L290 404 Q200 414 110 404 L108 210 L92 394 L56 388 L60 300 Q70 140 88 120 Z",
      extra: () => `<path d="M150 88 Q200 124 250 88" stroke="var(--esc)" stroke-width="7" fill="none" opacity=".55"/>`,
      dobras: ["M110 390 Q200 400 290 390", "M58 372 L94 378", "M342 372 L306 378", "M108 210 L110 404", "M292 210 L290 404",
        "M176 130 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14",
        "M224 130 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14 l-6 14 l6 14"],
      detalhe: "130 70 140 175",
    },
    jaqueta: {
      corpo: () => "M150 84 L250 84 L318 116 Q334 136 340 300 L346 400 L310 404 L296 220 L296 420 L104 420 L104 220 L90 404 L54 400 L60 300 Q66 136 82 116 Z",
      extra: (c) => c ? "" : `<path d="M150 84 L174 84 L200 226 L166 150 Z M250 84 L226 84 L200 226 L234 150 Z" fill="var(--esc)" opacity=".35"/>
        <circle cx="207" cy="268" r="4" fill="var(--esc)"/><circle cx="207" cy="318" r="4" fill="var(--esc)"/><circle cx="207" cy="368" r="4" fill="var(--esc)"/>`,
      dobras: ["M200 226 L200 420", "M120 176 h50 v42 M230 176 h50 v42", "M104 220 L104 420", "M296 220 L296 420", "M60 380 L92 384", "M340 380 L308 384"],
      detalhe: "130 60 140 175",
    },
  };

  const escurecer = (hex, f) => {
    const n = parseInt(hex.slice(1), 16);
    const m = (v) => Math.round(v * f).toString(16).padStart(2, "0");
    return "#" + m(n >> 16) + m((n >> 8) & 255) + m(n & 255);
  };
  let uid = 0;

  function sandalia(cor, id) {
    const esc = escurecer(cor, .62);
    const pe = (tx, ty, r) => `<g transform="translate(${tx} ${ty}) rotate(${r}) scale(1.55)">
      <path d="M0 -96 C30 -96 39 -50 37 -10 C35 40 29 82 0 96 C-29 82 -35 40 -37 -10 C-39 -50 -30 -96 0 -96 Z" fill="${esc}"/>
      <path d="M0 -90 C26 -90 33 -50 31 -10 C29 38 24 76 0 89 C-24 76 -29 38 -31 -10 C-33 -50 -26 -90 0 -90 Z" fill="#E6D8C3"/>
      <path d="M-34 -38 Q0 -58 34 -38" stroke="${cor}" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M0 -74 L0 -50" stroke="${cor}" stroke-width="5" stroke-linecap="round"/>
      <path d="M-33 44 Q0 26 33 44" stroke="${cor}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-34 -38 Q0 -58 34 -38" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none" transform="translate(0 -3)"/></g>`;
    return `<defs><filter id="s${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
      <ellipse cx="200" cy="420" rx="120" ry="14" fill="#000" opacity=".12" filter="url(#s${id})"/>
      ${pe(150, 250, -9)}${pe(250, 262, 7)}`;
  }

  function pecaSVG(tipo, cor, vista = "frente") {
    const id = ++uid;
    const costas = vista === "costas";
    if (tipo === "sandalia") {
      const vb = vista === "detalhe" ? "70 90 180 225" : "0 0 400 500";
      return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sandalia(cor, id)}</svg>`;
    }
    const f = FORMAS[tipo];
    const d = f.corpo(costas);
    const esc = escurecer(cor, .55);
    const claro = parseInt(cor.slice(1), 16) > 0xB0B0B0;
    const vb = vista === "detalhe" ? f.detalhe : "0 0 400 500";
    const linha = claro ? "rgba(60,40,20,.16)" : "rgba(0,0,0,.35)";
    return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--esc:${esc}">
      <defs>
        <clipPath id="c${id}"><path d="${d}"/></clipPath>
        <linearGradient id="h${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".30"/><stop offset=".38" stop-color="#fff" stop-opacity=".10"/><stop offset=".55" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
        <linearGradient id="v${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
        <filter id="g${id}"><feTurbulence type="fractalNoise" baseFrequency="${f.fino ? 1.6 : 1.1}" numOctaves="2" seed="${id % 9}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/></filter>
        <filter id="s${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
      </defs>
      <ellipse cx="200" cy="${tipo === "body" ? 410 : tipo === "blusa" || tipo === "jaqueta" ? 440 : 478}" rx="110" ry="12" fill="#000" opacity=".13" filter="url(#s${id})"/>
      <g clip-path="url(#c${id})">
        <rect width="400" height="500" fill="${cor}"/>
        <rect width="400" height="500" fill="url(#h${id})"/>
        <rect width="400" height="500" fill="url(#v${id})"/>
        <rect width="400" height="500" filter="url(#g${id})" opacity="${claro ? .35 : .5}"/>
        <g stroke="${linha}" stroke-width="${f.fino ? 1 : 1.6}" fill="none" stroke-linecap="round">${f.dobras.map((p) => `<path d="${p}"/>`).join("")}</g>
      </g>
      ${f.extra ? f.extra(costas) : ""}
    </svg>`;
  }

  // Cena editorial: a peça grande, cortada, sobre um campo de cor com grão. É o lugar da foto de campanha.
  function cenaSVG(tipo, cor, fundo, lado = "dir") {
    const peca = pecaSVG(tipo, cor).replace('preserveAspectRatio="xMidYMid slice"', 'preserveAspectRatio="xMidYMid meet"');
    const pos = lado === "dir" ? "left:42%;width:62%" : lado === "esq" ? "left:-6%;width:62%" : "left:14%;width:72%";
    return `<div style="position:absolute;inset:0;background:${fundo}"></div>
      <div style="position:absolute;top:6%;bottom:-8%;${pos};transform:rotate(${lado === "esq" ? 3 : -3}deg)">${peca}</div>`;
  }

  function desenhar(raiz = document) {
    for (const q of raiz.querySelectorAll(".quadro[data-peca]")) {
      if (q.dataset.foto) { q.style.backgroundImage = `url(${q.dataset.foto})`; continue; }
      const { peca, cor, vista, fundo, lado } = q.dataset;
      q.innerHTML = fundo ? cenaSVG(peca, cor, fundo, lado) : pecaSVG(peca, cor, vista);
      if (fundo) q.classList.add("ed-grao");
    }
  }

  // --- Catálogo de exemplo (o mesmo do PDV e da grade) -----------------------------------------------

  const CORES = { Areia: "#D9C7A7", Preto: "#1F1D1C", Terracota: "#B4532F", "Off-white": "#E8E1D6", Oliva: "#6B6B3A", Chocolate: "#4A3328", Caramelo: "#A8672F", Cáqui: "#8A7B5E", Marfim: "#EADFCB" };
  const PRODUTOS = [
    { nome: "Vestido Midi Linho Alça Fina", preco: "289,90", peca: "vestido", cores: ["Areia", "Preto", "Terracota"], selo: "Novo", sem: ["M"] },
    { nome: "Calça Wide Leg Alfaiataria", preco: "239,90", peca: "calca", cores: ["Preto", "Off-white", "Oliva"], selo: "Novo", tams: ["36", "38", "40", "42", "44"], sem: ["44"] },
    { nome: "Blusa Tricô Fio Leve", preco: "159,90", peca: "blusa", cores: ["Marfim", "Oliva"] },
    { nome: "Body Canelado Alça", preco: "89,90", peca: "body", cores: ["Preto", "Off-white", "Chocolate"] },
    { nome: "Saia Midi Plissada", preco: "199,90", peca: "saia", cores: ["Oliva", "Areia"], selo: "Última peça", ultima: true, sem: ["PP", "M", "GG"] },
    { nome: "Jaqueta Sarja Oversized", preco: "349,90", peca: "jaqueta", cores: ["Cáqui", "Preto"] },
    { nome: "Sandália Rasteira Couro", preco: "129,90", peca: "sandalia", cores: ["Caramelo", "Preto"], tams: ["34", "35", "36", "37", "38"], sem: ["34"] },
  ];

  function card(p, i) {
    const c = CORES[p.cores[0]];
    const tams = p.tams || ["PP", "P", "M", "G", "GG"];
    return `<a class="card rev ${i % 4 ? "d" + (i % 4) : ""}" href="vitrine-produto.html">
      <div class="card-img">
        <div class="quadro" data-peca="${p.peca}" data-cor="${c}"></div>
        <div class="quadro alt" data-peca="${p.peca}" data-cor="${CORES[p.cores[1]] || c}" data-vista="${p.peca === "sandalia" ? "detalhe" : "costas"}"></div>
        ${p.selo ? `<span class="card-selo ${p.ultima ? "ultima" : ""}">${p.selo}</span>` : ""}
        <button class="card-fav" type="button" aria-label="Favoritar" data-fav><i data-ico="heart" data-tam="16"></i></button>
        <div class="card-tams"><small>Adicionar</small>${tams.map((t) => `<button type="button" class="${(p.sem || []).includes(t) ? "sem" : ""}" data-add="${p.nome}|${p.cores[0]}|${t}|${p.preco}|${p.peca}|${c}">${t}</button>`).join("")}</div>
      </div>
      <div class="card-info">
        <p class="card-nome">${p.nome}</p>
        <p class="card-preco preco">R$ ${p.preco}</p>
        <div class="card-cores">${p.cores.map((n) => `<i style="--c:${CORES[n]}" title="${n}"></i>`).join("")}</div>
      </div></a>`;
  }

  // --- Sacola --------------------------------------------------------------------------------------

  const sacola = [{ nome: "Body Canelado Alça", cor: "Preto", tam: "M", preco: "89,90", peca: "body", hex: CORES.Preto }];
  const reais = (s) => Number(s.replace(".", "").replace(",", "."));
  const fmt = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const FRETE_GRATIS = 399;

  function pintarSacola(abrir) {
    const n = document.querySelector("[data-sacola-n]");
    if (n) { n.innerHTML = `<span>${sacola.length}</span>`; n.classList.remove("pulsa"); void n.offsetWidth; n.classList.add("pulsa"); }
    const g = document.querySelector("#gaveta-sacola");
    if (!g) return;
    const total = sacola.reduce((s, i) => s + reais(i.preco), 0);
    const falta = FRETE_GRATIS - total;
    g.querySelector(".corpo").innerHTML = `
      <div class="ed-aviso">${falta > 0 ? `Faltam <b>R$ ${fmt(falta)}</b> para o frete grátis` : `<b>Frete grátis</b> liberado para BH e região`}</div>
      <div class="ed-barra-frete"><i style="width:${Math.min(100, total / FRETE_GRATIS * 100)}%"></i></div>
      ${sacola.map((i) => `<div class="linha-sacola"><div class="quadro" data-peca="${i.peca}" data-cor="${i.hex}"></div>
        <div>${i.nome}<small>${i.cor} · ${i.tam}</small><small style="margin-top:.75rem">Qtd. 1</small></div><span class="preco">R$ ${i.preco}</span></div>`).join("")}`;
    g.querySelector("[data-total]").textContent = "R$ " + fmt(total);
    g.querySelector("[data-titulo-sacola]").textContent = `Sacola (${sacola.length})`;
    desenhar(g);
    if (abrir) abrirGaveta("#gaveta-sacola");
  }
  function adicionar(item) { sacola.push(item); pintarSacola(true); }

  function abrirGaveta(sel) {
    document.querySelector(".ed-veu")?.classList.add("on");
    document.querySelector(sel)?.classList.add("on");
  }
  function fecharGavetas() {
    document.querySelectorAll(".ed-gaveta.on, .ed-veu.on").forEach((e) => e.classList.remove("on"));
  }

  // --- Interações ---------------------------------------------------------------------------------

  function cabecalho() {
    const topo = document.querySelector(".ed-topo");
    if (!topo) return;
    const hero = document.querySelector(".ed-hero");
    const barra = document.querySelector(".mk-barra");
    let ultimo = 0;
    const atualizar = () => {
      const y = scrollY;
      const off = barra && !embed ? Math.max(0, barra.offsetHeight - y) : 0;
      topo.style.top = off + "px";
      topo.classList.toggle("sobre", !!hero && y < hero.offsetHeight - topo.offsetHeight - off);
      // Rolando para baixo longe do topo, o cabeçalho sai; voltando, ele volta.
      topo.classList.toggle("escondido", y > 600 && y > ultimo && !document.querySelector(".ed-menu.aberto"));
      ultimo = y;
    };
    addEventListener("scroll", atualizar, { passive: true });
    atualizar();
  }

  function hero() {
    const h = document.querySelector(".ed-hero");
    if (!h) return;
    const slides = [...h.querySelectorAll(".ed-slide")];
    const botoes = [...h.querySelectorAll(".progresso button")];
    const num = h.querySelector(".progresso .cont");
    const DUR = 6500;
    h.style.setProperty("--dur", DUR + "ms");
    let atual = 0, timer;
    const ir = (i) => {
      atual = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("ativo", k === atual));
      botoes.forEach((b, k) => { b.classList.toggle("feito", k < atual); b.classList.remove("ativo"); });
      void h.offsetWidth;
      botoes[atual].classList.add("ativo");
      if (num) num.textContent = `0${atual + 1} / 0${slides.length}`;
      clearTimeout(timer);
      timer = setTimeout(() => ir(atual + 1), DUR);
    };
    botoes.forEach((b, k) => b.addEventListener("click", () => ir(k)));
    ir(0);
  }

  function trilhos() {
    for (const t of document.querySelectorAll("[data-trilho]")) {
      const lista = t.dataset.trilho === "look" ? PRODUTOS.slice(2).concat(PRODUTOS.slice(0, 2)) : PRODUTOS;
      t.innerHTML = lista.map(card).join("");
      const wrap = t.closest(".ed-sec");
      const barra = wrap?.querySelector(".ed-barra-trilho i");
      const passo = () => t.firstElementChild.getBoundingClientRect().width + 16;
      wrap?.querySelector("[data-ant]")?.addEventListener("click", () => t.scrollBy({ left: -passo() * 2, behavior: "smooth" }));
      wrap?.querySelector("[data-prox]")?.addEventListener("click", () => t.scrollBy({ left: passo() * 2, behavior: "smooth" }));
      const prog = () => {
        if (!barra) return;
        const max = t.scrollWidth - t.clientWidth;
        const w = Math.max(12, t.clientWidth / t.scrollWidth * 100);
        barra.style.width = w + "%";
        barra.style.left = (max ? t.scrollLeft / max : 0) * (100 - w) + "%";
      };
      t.addEventListener("scroll", prog, { passive: true });
      prog();
      // Arrastar com o mouse, como no celular.
      let x0 = null, s0 = 0, moveu = false;
      t.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.target.closest("button")) return; x0 = e.clientX; s0 = t.scrollLeft; moveu = false; });
      addEventListener("pointermove", (e) => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { moveu = true; t.classList.add("arrastando"); } t.scrollLeft = s0 - dx; });
      addEventListener("pointerup", () => { x0 = null; setTimeout(() => t.classList.remove("arrastando"), 0); });
      t.addEventListener("click", (e) => { if (moveu) { e.preventDefault(); moveu = false; } }, true);
    }
  }

  function revelar() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".rev").forEach((el) => io.observe(el));
  }

  function paralaxe() {
    const els = [...document.querySelectorAll("[data-paralaxe]")];
    if (!els.length) return;
    const f = () => els.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.transform = `translateY(${p * -6}%)`;
    });
    addEventListener("scroll", f, { passive: true }); f();
  }

  function cliques() {
    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) {
        e.preventDefault(); e.stopPropagation();
        const [nome, cor, tam, preco, peca, hex] = add.dataset.add.split("|");
        adicionar({ nome, cor, tam, preco, peca, hex });
        return;
      }
      if (e.target.closest("[data-add-look]")) {
        sacola.push({ nome: "Body Canelado Alça", cor: "Preto", tam: "M", preco: "89,90", peca: "body", hex: CORES.Preto },
          { nome: "Calça Wide Leg Alfaiataria", cor: "Off-white", tam: "38", preco: "239,90", peca: "calca", hex: CORES["Off-white"] });
        adicionar({ nome: "Sandália Rasteira Couro", cor: "Caramelo", tam: "36", preco: "129,90", peca: "sandalia", hex: CORES.Caramelo });
        return;
      }
      const fav = e.target.closest("[data-fav]");
      if (fav) { e.preventDefault(); fav.classList.toggle("on"); return; }
      if (e.target.closest("[data-abre-sacola]")) { e.preventDefault(); pintarSacola(false); abrirGaveta("#gaveta-sacola"); return; }
      const gav = e.target.closest("[data-abre]");
      if (gav) { e.preventDefault(); abrirGaveta(gav.dataset.abre); return; }
      if (e.target.closest("[data-fecha], .ed-veu")) { fecharGavetas(); return; }
      if (e.target.closest("[data-menu]")) { document.querySelector(".ed-menu")?.classList.add("aberto"); return; }
      if (e.target.closest("[data-menu-fecha]")) { document.querySelector(".ed-menu")?.classList.remove("aberto"); return; }
      const ponto = e.target.closest(".ponto");
      document.querySelectorAll(".ponto.on").forEach((p) => p !== ponto && p.classList.remove("on"));
      if (ponto) ponto.classList.toggle("on");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { fecharGavetas(); document.querySelector(".ed-menu")?.classList.remove("aberto"); }
    });
  }

  // --- Página do produto --------------------------------------------------------------------------

  // Grade do Vestido Midi Linho (a mesma de grades.html): PP 2 · P 8 · M 1 · G 9 · GG 4 = 24.
  const GRADE = {
    Areia: { PP: 1, P: 4, M: 1, G: 3, GG: 2 },
    Preto: { PP: 1, P: 3, M: 0, G: 4, GG: 1 },
    Terracota: { PP: 0, P: 1, M: 0, G: 2, GG: 1 },
  };
  // Quanto está na loja física (Savassi); o resto está no estoque do fundo e sai pelo online.
  const NA_LOJA = { Areia: { P: 2, M: 1, G: 1, GG: 1 }, Preto: { P: 1, G: 2 }, Terracota: { G: 1 } };

  function produto() {
    const pdp = document.querySelector(".pdp");
    if (!pdp) return;
    const galeria = pdp.querySelector(".pdp-galeria");
    const btnAdd = pdp.querySelector("[data-add-pdp]");
    const motivo = pdp.querySelector("[data-motivo]");
    const lojaHoje = pdp.querySelector("[data-loja-hoje]");
    const barraCel = document.querySelector(".pdp-celular-barra button");
    let cor = "Areia", tam = null;

    const pintar = () => {
      pdp.querySelector("[data-cor-nome]").textContent = cor;
      pdp.querySelectorAll("[data-cor]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cor === cor));
      pdp.querySelectorAll("[data-tam]").forEach((b) => {
        const q = GRADE[cor][b.dataset.tam];
        b.classList.toggle("esg", q === 0);
        b.classList.toggle("ult", q === 1);
        b.setAttribute("aria-pressed", b.dataset.tam === tam);
        b.title = q === 0 ? "Esgotado nesta cor · toque para ser avisada" : q === 1 ? "Última peça" : `${q} disponíveis`;
      });
      const q = tam ? GRADE[cor][tam] : null;
      const esgotado = q === 0;
      btnAdd.disabled = !tam || esgotado;
      btnAdd.innerHTML = esgotado ? "Avise-me quando chegar" : "Adicionar à sacola";
      if (esgotado) btnAdd.disabled = false;
      motivo.textContent = !tam ? "Escolha um tamanho para adicionar" : esgotado ? `${cor} · ${tam} esgotou. Avisamos pelo WhatsApp quando voltar.` : q === 1 ? "É a última peça neste tamanho" : "";
      const loja = tam ? (NA_LOJA[cor][tam] || 0) : null;
      lojaHoje.innerHTML = !tam
        ? `<span class="ok"></span><span><b>Retire hoje na Savassi</b><br>Escolha o tamanho para ver se tem na loja</span>`
        : loja
          ? `<span class="ok"></span><span><b>${loja === 1 ? "1 peça" : loja + " peças"} na loja Savassi</b><br>Reserve agora e retire a partir das 14h · Rua Pernambuco, 1.022</span>`
          : `<span class="ok nao"></span><span><b>Não tem na loja Savassi agora</b><br>${esgotado ? "Esgotado em todos os estoques" : "Sai do nosso estoque e chega em 1 dia útil em BH"}</span>`;
      if (barraCel) { barraCel.disabled = btnAdd.disabled; barraCel.textContent = tam ? (esgotado ? "Avise-me" : "Adicionar") : "Escolha o tamanho"; }
    };

    pdp.querySelectorAll("[data-cor]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.cor === cor) return;
      cor = b.dataset.cor;
      galeria.classList.add("troca");
      setTimeout(() => {
        galeria.querySelectorAll(".quadro[data-peca]").forEach((q) => { if (!q.dataset.fundo) q.dataset.cor = CORES[cor]; });
        desenhar(galeria);
        galeria.classList.remove("troca");
      }, 300);
      pintar();
    }));
    pdp.querySelectorAll("[data-tam]").forEach((b) => b.addEventListener("click", () => { tam = b.dataset.tam; pintar(); }));
    const somar = () => {
      if (!tam) return;
      if (GRADE[cor][tam] === 0) { btnAdd.textContent = "Pronto, avisamos você"; btnAdd.disabled = true; return; }
      adicionar({ nome: "Vestido Midi Linho Alça Fina", cor, tam, preco: "289,90", peca: "vestido", hex: CORES[cor] });
    };
    btnAdd.addEventListener("click", somar);
    barraCel?.addEventListener("click", somar);
    pintar();
  }

  function iniciar() {
    trilhos();
    desenhar();
    window.icones?.render();
    pintarSacola(false);
    cabecalho(); hero(); revelar(); paralaxe(); cliques(); produto();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
