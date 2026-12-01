// Tema Editorial da loja (pages/vitrine.html e pages/vitrine-produto.html).
//
// Fotos: Unsplash (licença Unsplash), carregadas direto do images.unsplash.com só para o mockup.
// No app as fotos vêm da mídia da loja (R2) e o catálogo vem do banco.
//
// <img data-f="nome"> recebe a foto do mapa F, no tamanho de data-w (padrão 900 px).
// ?embed esconde as notas (prévia do celular); ?estatico mostra tudo sem animação (captura de tela).
(() => {
  const qs = new URLSearchParams(location.search);
  const embed = qs.has("embed");
  if (embed) document.documentElement.classList.add("embed");
  if (qs.has("estatico")) document.documentElement.classList.add("estatico");

  const F = {
    terra1: "1677537946795-e5558b7f4601", terra2: "1677537946961-7b1ffd75d959", terra3: "1677537946959-9038a59d5da5",
    terra4: "1677537947200-c0c34db22a95", terraRocha: "1682723840177-8c0dcd71f4a7",
    casaco: "1668952135120-7d997b1b3778", terninho: "1751399566412-ad1194241c5c", mostarda: "1597196526281-fe4861daa915",
    flor: "1571513800374-df1bbe650e56", linho: "1747396206869-75ea57b325ce", chemise: "1789110853872-f416085557fa",
    branco: "1789110520302-3df8ce0410f0", verde: "1789110853844-d1a86b2c5b9b", alfaiataria: "1571513722275-4b41940f54b8",
    look: "1653875842174-429c1b467548", trico: "1574201635302-388dd92a4c3f", tricoPilha: "1602706294170-1fed8eecd9f9",
    sandTiras: "1677922336239-d6978d0d2af2", sandCaramelo: "1732708862549-714f7478ca31", sandBege: "1603487742131-4160ec999306",
    sandPe: "1628375385879-1af64230c2e1", camisaJeans: "1669059921524-327a4c52cff3", casacoClaro: "1603152699084-5bd05dfe8ca9",
    camisaBranca: "1605084198811-7a358b91dc15", praia1: "1623421536531-44b051d7e0fd", praia2: "1623421536321-f4036ba3fe6b",
    praiaBege: "1789145508216-ade0a26d518a", rua: "1627130697816-4d71dbfe6a5b", estudio: "1700150624576-c6c0641e54fe",
    tecido1: "1666112514265-a432cd607ce1", tecido2: "1666112514180-193096c14938", regata: "1589713680561-1d0b6945a582",
  };
  const url = (nome, w = 900) => `https://images.unsplash.com/photo-${F[nome] || nome}?w=${w}&q=80&auto=format&fit=crop`;

  function fotos(raiz = document) {
    for (const img of raiz.querySelectorAll("img[data-f]")) {
      const w = Number(img.dataset.w || 900);
      img.src = url(img.dataset.f, w);
      img.srcset = `${url(img.dataset.f, Math.round(w / 2))} ${Math.round(w / 2)}w, ${url(img.dataset.f, w)} ${w}w, ${url(img.dataset.f, w * 2)} ${w * 2}w`;
      img.sizes = img.dataset.sizes || "(max-width: 600px) 100vw, 50vw";
      if (!img.closest(".ed-hero") && !qs.has("estatico")) img.loading = "lazy";
      img.decoding = "async";
    }
  }

  // --- Catálogo de exemplo -------------------------------------------------------------------------

  const PRODUTOS = [
    { nome: "Vestido Midi Linho Alça Fina", preco: "289,90", a: "terra1", b: "terra2", cores: "3 cores", selo: "Novo", sem: ["M"] },
    { nome: "Chemise Linho Terracota", preco: "249,90", a: "chemise", b: "branco", cores: "2 cores", selo: "Novo" },
    { nome: "Blazer Alfaiataria Off-white", preco: "459,90", a: "alfaiataria", b: "casacoClaro", cores: "2 cores", tams: ["36", "38", "40", "42", "44"], sem: ["44"] },
    { nome: "Vestido Linho Reto", preco: "239,90", a: "linho", b: "praiaBege", cores: "Areia" },
    { nome: "Blusa Tricô Fio Leve", preco: "159,90", a: "trico", b: "tricoPilha", cores: "4 cores" },
    { nome: "Camisa Linho Oversized", preco: "199,90", a: "camisaBranca", b: "camisaJeans", cores: "Branco" },
    { nome: "Sandália Rasteira Tiras", preco: "149,90", a: "sandTiras", b: "sandPe", cores: "Nude", selo: "Última peça", ultima: true, tams: ["34", "35", "36", "37", "38"], sem: ["34", "35", "38"] },
    { nome: "Sandália Couro Caramelo", preco: "129,90", a: "sandCaramelo", b: "sandBege", cores: "2 cores", tams: ["34", "35", "36", "37", "38"] },
  ];

  function card(p, i) {
    const tams = p.tams || ["PP", "P", "M", "G", "GG"];
    return `<a class="card rev" href="vitrine-produto.html" style="transition-delay:${(i % 4) * 70}ms">
      <div class="foto">
        <img class="a" data-f="${p.a}" data-w="800" data-sizes="(max-width: 960px) 50vw, 25vw" alt="${p.nome}">
        <img class="b" data-f="${p.b}" data-w="800" data-sizes="(max-width: 960px) 50vw, 25vw" alt="">
        ${p.selo ? `<span class="card-selo cx-s ${p.ultima ? "ultima" : ""}">${p.selo}</span>` : ""}
        <button class="card-fav" type="button" aria-label="Favoritar" data-fav><i data-ico="heart" data-tam="15"></i></button>
        <div class="card-tams cx-s"><small>Adicionar</small>${tams.map((t) => `<button type="button" class="${(p.sem || []).includes(t) ? "sem" : ""}" data-add="${p.nome}|${t}|${p.preco}|${p.a}">${t}</button>`).join("")}</div>
      </div>
      <div class="card-info"><span class="nome"><span>${p.nome}</span><span class="cores">${p.cores}</span></span><span class="preco">R$ ${p.preco}</span></div>
    </a>`;
  }

  // --- Sacola --------------------------------------------------------------------------------------

  const sacola = [{ nome: "Blusa Tricô Fio Leve", det: "Off-white · M", preco: "159,90", f: "trico" }];
  const reais = (s) => Number(s.replace(".", "").replace(",", "."));
  const fmt = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const FRETE_GRATIS = 399;

  function pintarSacola(abrir) {
    document.querySelectorAll("[data-sacola-n]").forEach((n) => (n.textContent = `(${sacola.length})`));
    const g = document.querySelector("#gaveta-sacola");
    if (!g) return;
    const total = sacola.reduce((s, i) => s + reais(i.preco), 0);
    const falta = FRETE_GRATIS - total;
    g.querySelector(".corpo").innerHTML = `
      <p class="apoio">${falta > 0 ? `Faltam R$ ${fmt(falta)} para o frete grátis em BH` : "Frete grátis liberado para BH e região"}</p>
      <div class="ed-barra-frete"><i style="width:${Math.min(100, (total / FRETE_GRATIS) * 100)}%"></i></div>
      ${sacola.map((i) => `<div class="linha-sacola"><div class="foto"><img data-f="${i.f}" data-w="200" data-sizes="80px" alt=""></div>
        <div>${i.nome}<small>${i.det}</small><small style="margin-top:.75rem">Qtd. 1</small></div><span class="preco">R$ ${i.preco}</span></div>`).join("")}`;
    g.querySelector("[data-total]").textContent = "R$ " + fmt(total);
    g.querySelector("[data-titulo-sacola]").textContent = `Sacola (${sacola.length})`;
    fotos(g);
    if (abrir) abrirGaveta("#gaveta-sacola");
  }
  const adicionar = (...itens) => { sacola.push(...itens); pintarSacola(true); };
  const abrirGaveta = (sel) => { document.querySelector(".ed-veu")?.classList.add("on"); document.querySelector(sel)?.classList.add("on"); };
  const fecharGavetas = () => document.querySelectorAll(".ed-gaveta.on, .ed-veu.on").forEach((e) => e.classList.remove("on"));

  // --- Interações ---------------------------------------------------------------------------------

  function cabecalho() {
    const topo = document.querySelector(".ed-topo");
    if (!topo) return;
    const hero = document.querySelector(".ed-hero");
    const barra = document.querySelector(".mk-barra");
    let ultimo = 0;
    const f = () => {
      const y = scrollY;
      const off = barra && !embed ? Math.max(0, barra.offsetHeight - y) : 0;
      topo.style.top = off + "px";
      topo.classList.toggle("sobre", !!hero && y < hero.offsetHeight - topo.offsetHeight - off);
      topo.classList.toggle("escondido", y > 700 && y > ultimo && !document.querySelector(".ed-menu.aberto"));
      ultimo = y;
    };
    addEventListener("scroll", f, { passive: true });
    f();
  }

  function hero() {
    const h = document.querySelector(".ed-hero");
    if (!h) return;
    const slides = [...h.querySelectorAll(".ed-slide")];
    const bts = [...h.querySelectorAll(".slides button")];
    const titulo = h.querySelector(".ed-legenda [data-titulo]");
    const DUR = 6000;
    h.style.setProperty("--dur", DUR + "ms");
    let atual = 0, t;
    const ir = (i) => {
      atual = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("ativo", k === atual));
      bts.forEach((b, k) => { b.classList.toggle("feito", k < atual); b.classList.remove("ativo"); });
      void h.offsetWidth;
      bts[atual]?.classList.add("ativo");
      if (titulo) titulo.textContent = slides[atual].dataset.titulo;
      clearTimeout(t);
      t = setTimeout(() => ir(atual + 1), DUR);
    };
    bts.forEach((b, k) => b.addEventListener("click", () => ir(k)));
    ir(0);
  }

  function grades() {
    for (const g of document.querySelectorAll("[data-grade]")) {
      const lista = g.dataset.grade === "look" ? [PRODUTOS[5], PRODUTOS[6], PRODUTOS[4], PRODUTOS[2]] : PRODUTOS;
      g.innerHTML = lista.map(card).join("");
    }
  }

  function revelar() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".rev").forEach((el) => io.observe(el));
  }

  function cliques() {
    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) {
        e.preventDefault(); e.stopPropagation();
        const [nome, tam, preco, f] = add.dataset.add.split("|");
        adicionar({ nome, det: tam, preco, f });
        return;
      }
      if (e.target.closest("[data-add-look]")) {
        adicionar(
          { nome: "Trench Linho Areia", det: "Areia · M", preco: "529,90", f: "casaco" },
          { nome: "Regata Canelada", det: "Branco · M", preco: "89,90", f: "regata" },
          { nome: "Calça Pantalona Linho", det: "Bege · 38", preco: "239,90", f: "rua" },
        );
        return;
      }
      const fav = e.target.closest("[data-fav]");
      if (fav) { e.preventDefault(); fav.classList.toggle("on"); return; }
      if (e.target.closest("[data-abre-sacola]")) { e.preventDefault(); abrirGaveta("#gaveta-sacola"); return; }
      const gav = e.target.closest("[data-abre]");
      if (gav) { e.preventDefault(); abrirGaveta(gav.dataset.abre); return; }
      if (e.target.closest("[data-fecha], .ed-veu")) { fecharGavetas(); return; }
      if (e.target.closest("[data-menu]")) { document.querySelector(".ed-menu")?.classList.add("aberto"); return; }
      if (e.target.closest("[data-menu-fecha]")) { document.querySelector(".ed-menu")?.classList.remove("aberto"); return; }
      const aba = e.target.closest("[data-aba]");
      if (aba) aba.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === aba));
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
    Terracota: { PP: 1, P: 4, M: 1, G: 3, GG: 2 },
    Areia: { PP: 1, P: 3, M: 0, G: 4, GG: 1 },
    Oliva: { PP: 0, P: 1, M: 0, G: 2, GG: 1 },
  };
  const NA_LOJA = { Terracota: { P: 2, M: 1, G: 1, GG: 1 }, Areia: { P: 1, G: 2 }, Oliva: { G: 1 } };
  const GALERIA = {
    Terracota: ["terra1", "terra2", "terra3", "terraRocha", "terra4"],
    Areia: ["linho", "praiaBege", "branco", "praia2", "tecido1"],
    Oliva: ["verde", "tecido2", "verde", "estudio", "tecido2"],
  };

  function produto() {
    const pdp = document.querySelector(".pdp");
    if (!pdp) return;
    const gal = pdp.querySelector(".pdp-galeria");
    const btn = pdp.querySelector("[data-add-pdp]");
    const motivo = pdp.querySelector("[data-motivo]");
    const loja = pdp.querySelector("[data-loja-hoje]");
    const cel = document.querySelector(".pdp-celular-barra button");
    let cor = "Terracota", tam = null, avisado = false;

    const pintar = () => {
      pdp.querySelector("[data-cor-nome]").textContent = cor;
      pdp.querySelectorAll("[data-cor]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cor === cor));
      pdp.querySelectorAll("[data-tam]").forEach((b) => {
        const q = GRADE[cor][b.dataset.tam];
        b.classList.toggle("esg", q === 0);
        b.classList.toggle("ult", q === 1);
        b.setAttribute("aria-pressed", b.dataset.tam === tam);
        b.title = q === 0 ? "Esgotado nesta cor" : q === 1 ? "Última peça" : `${q} disponíveis`;
      });
      const q = tam ? GRADE[cor][tam] : null;
      const esg = q === 0;
      btn.disabled = !tam || avisado;
      btn.textContent = avisado ? "Pronto, avisamos você" : esg ? "Avise-me quando chegar" : "Adicionar à sacola";
      motivo.textContent = !tam ? "Escolha um tamanho" : esg ? `${cor} ${tam} esgotou. Avisamos pelo WhatsApp quando voltar.` : q === 1 ? "Última peça neste tamanho" : "";
      const n = tam ? NA_LOJA[cor][tam] || 0 : null;
      loja.innerHTML = !tam
        ? `<span class="ok"></span><span>Retire hoje na loja Savassi<br><span class="apoio">Escolha o tamanho para ver a disponibilidade</span></span>`
        : n
          ? `<span class="ok"></span><span>${n === 1 ? "1 peça" : n + " peças"} na loja Savassi<br><span class="apoio">Reserve e retire a partir das 14h · Rua Pernambuco, 1.022</span></span>`
          : `<span class="ok nao"></span><span>Indisponível na loja Savassi<br><span class="apoio">${esg ? "Esgotado em todos os estoques" : "Enviamos do estoque: 1 dia útil em BH"}</span></span>`;
      if (cel) { cel.disabled = btn.disabled; cel.textContent = !tam ? "Escolha o tamanho" : esg ? "Avise-me" : "Adicionar"; }
    };

    pdp.querySelectorAll("[data-cor]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.cor === cor) return;
      cor = b.dataset.cor; avisado = false;
      gal.classList.add("troca");
      setTimeout(() => {
        gal.querySelectorAll("img[data-f]").forEach((img, i) => { img.dataset.f = GALERIA[cor][i]; });
        fotos(gal);
        gal.classList.remove("troca");
      }, 350);
      pintar();
    }));
    pdp.querySelectorAll("[data-tam]").forEach((b) => b.addEventListener("click", () => { tam = b.dataset.tam; avisado = false; pintar(); }));
    const somar = () => {
      if (!tam) return;
      if (GRADE[cor][tam] === 0) { avisado = true; pintar(); return; }
      adicionar({ nome: "Vestido Midi Linho Alça Fina", det: `${cor} · ${tam}`, preco: "289,90", f: GALERIA[cor][0] });
    };
    btn.addEventListener("click", somar);
    cel?.addEventListener("click", somar);
    pintar();
  }

  function iniciar() {
    grades();
    fotos();
    window.icones?.render();
    pintarSacola(false);
    cabecalho(); hero(); revelar(); cliques(); produto();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
