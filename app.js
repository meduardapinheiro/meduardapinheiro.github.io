{
  const P = window.PROJETOS, C = window.CATEGORIAS;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nomeCat = (id) => (C.find((c) => c.id === id) || {}).nome || id;
  const rota = (p) => "#trabalho-" + p.id;

  /* ---------- Menu ---------- */
  const menuBtn = $(".menu-btn"), menu = $("#menu");
  menuBtn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto);
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("aberto"); menuBtn.setAttribute("aria-expanded", "false"); } });

  /* ---------- Capas ---------- */
  const capa = (p, lazy = true) => p.capa
    ? `<img src="${esc(p.capa)}" alt="" ${lazy ? 'loading="lazy"' : ""} decoding="async">`
    : `<div class="capa-tipo c-${esc(p.cor)}"><svg class="c1" aria-hidden="true"><use href="#estrela"/></svg><svg class="c2" aria-hidden="true"><use href="#raio"/></svg><strong>${esc(p.capaTexto || p.titulo)}</strong></div>`;

  /* ---------- Destaques ---------- */
  $("#cartazes").innerHTML = P.filter((p) => p.destaque).map((p) => `
    <a class="cartaz" href="${rota(p)}">
      ${capa(p, false)}
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.subtitulo)}</p>
    </a>`).join("");

  /* ---------- Filtros + grade ---------- */
  let filtro = "todos";
  try { filtro = sessionStorage.getItem("filtro") || "todos"; } catch (e) {}
  const usadas = C.filter((c) => P.some((p) => p.categorias.includes(c.id)));
  const filtros = $("#filtros");
  filtros.innerHTML = [{ id: "todos", nome: "Todos" }, ...usadas]
    .map((c) => `<button type="button" class="filtro" data-f="${c.id}" aria-pressed="false">${esc(c.nome)}</button>`).join("");

  const grade = $("#grade"), contagem = $("#contagem");
  const desenhaGrade = () => {
    const lista = filtro === "todos" ? P : P.filter((p) => p.categorias.includes(filtro));
    filtros.querySelectorAll(".filtro").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === filtro));
    contagem.textContent = lista.length === 1 ? "1 trabalho" : lista.length + " trabalhos";
    grade.innerHTML = lista.length ? lista.map((p, i) => `
      <li class="card c-${esc(p.cor)}" style="animation-delay:${i * 50}ms">
        <a href="${p.linkExterno ? esc(p.linkExterno) + '" target="_blank" rel="noopener' : rota(p)}">
          <div class="card-capa">${capa(p)}</div>
          <div class="card-txt">
            <h3>${esc(p.titulo)}</h3>
            <p class="emp">${esc(p.empresa)}</p>
            ${p.linkExterno ? '<p class="externo">Assistir no YouTube ↗</p>' : ""}
            <ul class="tags">${p.categorias.map((c) => `<li>${esc(nomeCat(c))}</li>`).join("")}</ul>
          </div>
        </a>
      </li>`).join("") : `<li class="vazio">Nada por aqui ainda.</li>`;
  };
  filtros.addEventListener("click", (e) => {
    const b = e.target.closest(".filtro"); if (!b) return;
    filtro = b.dataset.f;
    try { sessionStorage.setItem("filtro", filtro); } catch (e) {}
    desenhaGrade();
  });
  if (!usadas.some((c) => c.id === filtro)) filtro = "todos";
  desenhaGrade();

  /* ---------- Trajetória ---------- */
  $("#linha").innerHTML = window.TRAJETORIA.map((t) => {
    const [ini, fim] = t.periodo.split("–").map((s) => s.trim());
    const ano = ini.slice(-4);
    return `<li class="marco c-${esc(t.cor)}">
      <p class="marco-ano">${esc(ano)}<small>${esc(t.periodo)}</small></p>
      <div class="marco-card">
        <h3>${esc(t.cargo)}</h3>
        <p class="lugar">${esc(t.lugar)}</p>
        <ul>${t.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
    </li>`;
  }).join("");

  /* ---------- Ferramentas ---------- */
  $("#letreiro").innerHTML = window.FERRAMENTAS.map((f) => `<li>${esc(f)}</li>`).join("");

  /* ---------- Estudo de caso ---------- */
  const caso = $("#caso");
  let ultimoFoco = null, galeriaAtual = [], idx = 0;

  const secao = (titulo, html) => html ? `<section><h3>${titulo}</h3>${html}</section>` : "";
  const pontos = (arr) => arr && arr.length ? `<ul class="pontos">${arr.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "";

  const montaCaso = (p) => {
    const N = P.filter((x) => !x.linkExterno), i = N.indexOf(p), ant = N[(i - 1 + N.length) % N.length], prox = N[(i + 1) % N.length];
    let g = 0;
    const galerias = (p.galerias || []).map((gal, gi) => `
      <section class="galeria" aria-label="${esc(gal.titulo)}">
        <h3>${esc(gal.titulo)}</h3>
        <div class="trilho-wrap">
          <div class="trilho" id="trilho-${gi}" tabindex="0">
            ${gal.itens.map((it) => `<button type="button" data-g="${g++}" aria-label="Ampliar: ${esc(it.alt)}"><img src="${esc(it.src)}" alt="${esc(it.alt)}" loading="lazy" decoding="async"></button>`).join("")}
          </div>
          <div class="trilho-ctrl"><button type="button" data-t="${gi}" data-d="-1" aria-label="Voltar">‹</button><button type="button" data-t="${gi}" data-d="1" aria-label="Avançar">›</button></div>
        </div>
      </section>`).join("");
    galeriaAtual = (p.galerias || []).flatMap((gal) => gal.itens);

    const reels = p.reels ? `<div class="reels">${p.reels.map((r) => `
      <article class="reel">
        <div class="celular"><video controls playsinline preload="none" poster="${esc(r.poster)}" aria-label="Reel: ${esc(r.tema)}"><source src="${esc(r.video)}" type="video/mp4"></video></div>
        <dl>
          ${r.tema ? `<dt>Tema</dt><dd>${esc(r.tema)}</dd>` : ""}
          ${r.briefing ? `<dt>Briefing</dt><dd>${esc(r.briefing)}</dd>` : ""}
          ${r.objetivo ? `<dt>Objetivo</dt><dd>${esc(r.objetivo)}</dd>` : ""}
        </dl>
        ${r.metricas ? `<ul class="metricas" aria-label="Resultados do reel">
          <li><strong>${esc(r.metricas.views)}</strong>visualizações</li>
          <li><strong>${esc(r.metricas.curtidas)}</strong>curtidas</li>
          <li><strong>${esc(r.metricas.comentarios)}</strong>comentários</li></ul>` : ""}
      </article>`).join("")}</div>` : "";

    caso.className = "caso c-" + p.cor;
    caso.innerHTML = `
      <div class="caso-barra">
        <button type="button" class="fechar">← Todos os trabalhos</button>
        <div class="navs"><a href="${rota(ant)}" aria-label="Trabalho anterior: ${esc(ant.titulo)}">‹</a><a href="${rota(prox)}" aria-label="Próximo trabalho: ${esc(prox.titulo)}">›</a></div>
      </div>
      <header class="caso-topo">
        <svg class="dec e1" aria-hidden="true"><use href="#estrela"/></svg>
        <svg class="dec e2" aria-hidden="true"><use href="#folha"/></svg>
        <div class="caso-topo-in">
          <p class="cat">${esc(p.categorias.map(nomeCat).join(" · "))}</p>
          <h2 id="caso-titulo" tabindex="-1">${esc(p.titulo)}</h2>
          <p class="sub">${esc(p.subtitulo)}</p>
        </div>
      </header>
      <div class="caso-corpo">
        <aside>
          <dl class="ficha">
            <dt>Empresa / instituição</dt><dd>${esc(p.empresa)}</dd>
            ${p.periodo ? `<dt>Período</dt><dd>${esc(p.periodo)}</dd>` : ""}
            ${p.papel ? `<dt>Meu papel</dt><dd>${esc(p.papel)}</dd>` : ""}
            <dt>Áreas</dt><dd><ul class="tags">${p.categorias.map((c) => `<li>${esc(nomeCat(c))}</li>`).join("")}</ul></dd>
          </dl>
        </aside>
        <div class="caso-txt">
          ${secao("Contexto", p.contexto ? `<p>${esc(p.contexto)}</p>` : "")}
          ${secao("Objetivo", p.objetivo ? `<p>${esc(p.objetivo)}</p>` : "")}
          ${secao("Minha participação", pontos(p.participacao))}
          ${secao("Processo", p.processo ? `<ol class="etapas">${p.processo.map((e) => `<li>${esc(e)}</li>`).join("")}</ol>` : "")}
          ${secao("Entregas", pontos(p.entregas))}
          ${secao("Resultados", p.resultados ? `<ul class="numeros">${p.resultados.map((r) => `<li><strong>${esc(r.valor)}</strong>${esc(r.rotulo)}</li>`).join("")}</ul>` : "")}
          ${p.links ? `<section class="links-caso">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)} ↗</a>`).join(" ")}</section>` : ""}
        </div>
        ${reels}
        ${galerias}
        <nav class="caso-pe" aria-label="Outros trabalhos">
          <a href="${rota(ant)}"><span>Anterior</span>${esc(ant.titulo)}</a>
          <a href="${rota(prox)}" style="text-align:right"><span>Próximo</span>${esc(prox.titulo)}</a>
        </nav>
      </div>`;
  };

  const abreCaso = (p) => {
    if (caso.hidden) ultimoFoco = document.activeElement;
    montaCaso(p);
    caso.hidden = false;
    caso.scrollTop = 0;
    document.body.classList.add("travado");
    document.title = p.titulo + " · Maria Eduarda";
    $("#caso-titulo").focus({ preventScroll: true });
  };
  const fechaCaso = () => {
    if (caso.hidden) return;
    caso.querySelectorAll("video").forEach((v) => v.pause());
    caso.hidden = true; caso.innerHTML = "";
    document.body.classList.remove("travado");
    document.title = "Maria Eduarda · Portfólio";
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
  };
  const sair = () => {
    if (location.hash.startsWith("#trabalho-")) {
      try { history.replaceState(null, "", "#trabalhos"); } catch (e) { location.hash = "trabalhos"; }
    }
    fechaCaso();
    const t = $("#trabalhos"); if (t) t.scrollIntoView({ block: "start" });
  };

  caso.addEventListener("click", (e) => {
    if (e.target.closest(".fechar")) return sair();
    const t = e.target.closest("[data-t]");
    if (t) { const tr = $("#trilho-" + t.dataset.t, caso); tr.scrollBy({ left: tr.clientWidth * 0.8 * Number(t.dataset.d), behavior: "smooth" }); return; }
    const g = e.target.closest("[data-g]");
    if (g) abreLupa(Number(g.dataset.g));
  });
  caso.addEventListener("play", (e) => {
    caso.querySelectorAll("video").forEach((v) => { if (v !== e.target) v.pause(); });
  }, true);

  /* ---------- Lupa ---------- */
  const lupa = $("#lupa"), lImg = $("img", lupa), lCap = $("figcaption", lupa);
  let focoLupa = null;
  const mostra = () => { const it = galeriaAtual[idx]; lImg.src = it.src; lImg.alt = it.alt; lCap.textContent = it.alt + "  (" + (idx + 1) + "/" + galeriaAtual.length + ")"; };
  const abreLupa = (i) => { focoLupa = document.activeElement; idx = i; mostra(); lupa.hidden = false; $(".lupa-x", lupa).focus(); };
  const fechaLupa = () => { lupa.hidden = true; lImg.removeAttribute("src"); if (focoLupa) focoLupa.focus(); };
  const passa = (d) => { idx = (idx + d + galeriaAtual.length) % galeriaAtual.length; mostra(); };
  $(".lupa-x", lupa).addEventListener("click", fechaLupa);
  $(".ant", lupa).addEventListener("click", () => passa(-1));
  $(".prox", lupa).addEventListener("click", () => passa(1));
  lupa.addEventListener("click", (e) => { if (e.target === lupa) fechaLupa(); });

  document.addEventListener("keydown", (e) => {
    if (!lupa.hidden) {
      if (e.key === "Escape") fechaLupa();
      if (e.key === "ArrowLeft") passa(-1);
      if (e.key === "ArrowRight") passa(1);
      return;
    }
    if (!caso.hidden && e.key === "Escape") sair();
  });

  /* ---------- Rotas (#trabalho-...) ---------- */
  const roteia = () => {
    const h = location.hash;
    if (h.startsWith("#trabalho-")) {
      const p = P.find((x) => "#trabalho-" + x.id === h && !x.linkExterno);
      if (p) return abreCaso(p);
    }
    fechaCaso();
  };
  window.addEventListener("hashchange", roteia);
  roteia();
}
