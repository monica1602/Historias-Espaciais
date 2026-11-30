/* Space Legacy — navegação e renderização (site estático, sem dependências). */
(function () {
  "use strict";
  const SL = window.SL;
  const $ = (s, r = document) => r.querySelector(s);
  const main = $("#conteudo");
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DESTINOS = { lua: "Lua", marte: "Marte", espaco: "Espaço profundo" };

  /* ---------- progresso salvo no navegador ---------- */
  const ler = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch (_) { return {}; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* armazenamento bloqueado */ } };
  const CHAVE = "spacelegacy-progresso";
  const prog = Object.assign({ vistos: [], historias: [], quiz: null, linha: false, assoc: false, nome: "" }, ler(CHAVE));
  const salvar = () => gravar(CHAVE, prog);
  window.addEventListener("storage", (ev) => { if (ev.key === CHAVE) Object.assign(prog, ler(CHAVE)); });
  const marcar = (lista, id) => { if (!prog[lista].includes(id)) { prog[lista].push(id); salvar(); } };
  const avisar = (t) => { const a = $("#aviso"); a.textContent = ""; setTimeout(() => (a.textContent = t), 50); };

  /* ---------- acessibilidade ---------- */
  const pref = Object.assign({ escala: 1, contraste: false, mov: false }, ler("spacelegacy-pref"));
  function aplicarPref() {
    document.documentElement.style.setProperty("--escala", pref.escala);
    document.body.classList.toggle("contraste", pref.contraste);
    document.body.classList.toggle("sem-mov", pref.mov);
    $("#contraste").setAttribute("aria-pressed", pref.contraste);
    $("#movimento").setAttribute("aria-pressed", pref.mov);
    gravar("spacelegacy-pref", pref);
  }
  $("#txt-mais").onclick = () => { pref.escala = Math.min(1.5, +(pref.escala + 0.1).toFixed(1)); aplicarPref(); avisar("Texto aumentado"); };
  $("#txt-menos").onclick = () => { pref.escala = Math.max(0.8, +(pref.escala - 0.1).toFixed(1)); aplicarPref(); avisar("Texto diminuído"); };
  $("#contraste").onclick = () => { pref.contraste = !pref.contraste; aplicarPref(); };
  $("#movimento").onclick = () => { pref.mov = !pref.mov; aplicarPref(); };
  $(".pular").onclick = (ev) => { ev.preventDefault(); main.focus(); main.scrollIntoView(); };
  $(".menu-btn").onclick = (e) => { const n = $("#nav-principal"); const ab = n.classList.toggle("aberto"); e.target.setAttribute("aria-expanded", ab); };
  document.querySelectorAll(".verif").forEach((s) => (s.textContent = SL.VERIFICADO_EM));

  /* ---------- narração (Web Speech API) ---------- */
  const podeFalar = "speechSynthesis" in window;
  function falar(texto, btn) {
    if (!podeFalar) return;
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); if (btn) btn.textContent = "Ouvir"; return; }
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "pt-BR"; u.rate = 0.95;
    const voz = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("pt"));
    if (voz) u.voice = voz;
    u.onend = () => btn && (btn.textContent = "Ouvir");
    if (btn) btn.textContent = "Parar";
    speechSynthesis.speak(u);
  }

  /* ---------- componentes ---------- */
  const ano = (d) => (d.match(/\d{4}/) || [""])[0];
  const selo = (st) => `<span class="selo st-${st}" title="${esc(SL.STATUS[st].desc)}">${esc(SL.STATUS[st].rotulo)}</span>`;
  const imgEq = (e, cls = "") => `<img class="${cls}" src="img/${e.img.arq}" alt="${esc(e.img.alt)}" loading="lazy">`;
  const cartaoEq = (e) => `<a class="cartao link" href="#/equipamento/${e.id}">${imgEq(e)}<h3>${esc(e.nome)}</h3>
      <span class="nota">${esc(e.tipo)} · ${DESTINOS[e.destino]} · ${ano(e.lancamento)}</span>${selo(e.status)}<span class="mais">Ver ficha →</span></a>`;
  const fmtCoord = (l) => `${Math.abs(l.lat).toLocaleString("pt-BR")}° ${l.lat >= 0 ? "N" : "S"}, ${Math.abs(l.lon).toLocaleString("pt-BR")}° ${l.lon >= 0 ? "L" : "O"}`;

  /* ---------- páginas ---------- */
  function inicio() {
    const contagem = (d) => SL.EQUIPAMENTOS.filter((e) => e.destino === d).length;
    main.innerHTML = `
    <section class="heroi">
      <div>
        <p class="trilha">NASA Space Apps Challenge 2026 · Abandonados, mas não esquecidos</p>
        <h1>Space <span>Legacy</span>: Exploradores que Fizeram História</h1>
        <p class="lead">Módulos lunares, jipes, rovers e sondas continuam na Lua, em Marte e no espaço profundo. Alguns ainda trabalham. Outros ficaram em silêncio. Descubra onde estão, o que fizeram e o que nos ensinaram.</p>
        <div class="acoes">
          <a class="btn" href="#/explorar">Explorar o mapa</a>
          <a class="btn sec" href="#/historias">Ler uma história</a>
          <a class="btn sec" href="#/desafios">Fazer um desafio</a>
        </div>
      </div>
      <div class="fotos">
        <img src="img/apollo15.jpg" alt="${esc(SL.porId("apollo15").img.alt)}">
        <img src="img/curiosity.jpg" alt="${esc(SL.porId("curiosity").img.alt)}">
        <img src="img/voyager1.jpg" alt="${esc(SL.porId("voyager1").img.alt)}">
      </div>
    </section>
    <h2>Escolha seu destino</h2>
    <div class="grade">
      ${["lua", "marte", "espaco"].map((d) => `<a class="cartao link" href="#/explorar/${d}"><span class="icone-area" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 40 40">${{ lua: '<circle cx="20" cy="20" r="17" fill="#d9dde8"/><circle cx="14" cy="15" r="4" fill="#aab2c5"/><circle cx="25" cy="26" r="3" fill="#aab2c5"/>', marte: '<circle cx="20" cy="20" r="17" fill="#d1603d"/><circle cx="13" cy="24" r="4" fill="#a8452a"/><path d="M8 11 Q20 6 32 11" stroke="#fff" stroke-width="3" fill="none"/>', espaco: '<circle cx="20" cy="20" r="3" fill="#fff"/><circle cx="8" cy="9" r="2" fill="#ffd166"/><circle cx="32" cy="12" r="1.5" fill="#fff"/><circle cx="30" cy="31" r="2.5" fill="#5cb8ff"/><circle cx="9" cy="30" r="1.5" fill="#fff"/>' }[d]}</svg></span><h3>${DESTINOS[d]}</h3><span>${contagem(d)} equipamentos</span><span class="mais">Explorar →</span></a>`).join("")}
    </div>
    <div class="bloco">
      <h2>Fato, dramatização ou desconhecido?</h2>
      <p>Neste site, cada informação tem um rótulo:</p>
      <div class="fato"><span class="tag">Fato documentado</span>Informação confirmada por fontes oficiais da NASA, com link para conferir.</div>
      <p></p>
      <div class="drama"><span class="tag">Dramatização</span>Falas imaginadas dos equipamentos, criadas para contar a história. Os robôs não falam de verdade!</div>
      <p class="nota">Quando um dado não é conhecido com exatidão, como a posição de um jipe lunar ou o lugar onde um rover parou, mostramos que ele é aproximado.</p>
    </div>
    <div class="bloco">
      <h2>O que significa cada situação</h2>
      <ul>${Object.entries(SL.STATUS).map(([k, s]) => `<li>${selo(k)} ${esc(s.desc)}</li>`).join("")}</ul>
    </div>`;
  }

  let destinoAtual = "lua";
  function explorar(dest) {
    destinoAtual = dest || destinoAtual;
    main.innerHTML = `
      <h1>Explorar</h1>
      <p>Escolha um destino e clique nos pontos do mapa para conhecer cada equipamento.</p>
      <div class="abas" role="tablist" aria-label="Destino">
        ${Object.entries(DESTINOS).map(([k, v]) => `<button role="tab" id="aba-${k}" aria-selected="${k === destinoAtual}" aria-controls="painel-mapa" tabindex="${k === destinoAtual ? 0 : -1}" data-d="${k}">${v}</button>`).join("")}
      </div>
      <div class="filtros">
        <label>Tipo <select id="f-tipo"><option value="">Todos</option></select></label>
        <label>Situação <select id="f-status"><option value="">Todas</option>${Object.entries(SL.STATUS).map(([k, s]) => `<option value="${k}">${s.rotulo}</option>`).join("")}</select></label>
      </div>
      <section id="painel-mapa" role="tabpanel" aria-labelledby="aba-${destinoAtual}"></section>
      <h2 id="titulo-lista">Equipamentos</h2>
      <div class="grade" id="lista"></div>`;
    const tipos = [...new Set(SL.EQUIPAMENTOS.filter((e) => e.destino === destinoAtual).map((e) => e.tipo))];
    $("#f-tipo").insertAdjacentHTML("beforeend", tipos.map((t) => `<option>${esc(t)}</option>`).join(""));
    const abas = [...document.querySelectorAll("[role=tab]")];
    abas.forEach((b, i) => {
      b.onclick = () => (location.hash = "#/explorar/" + b.dataset.d);
      b.onkeydown = (ev) => {
        const d = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
        if (d) { const n = abas[(i + d + abas.length) % abas.length]; location.hash = "#/explorar/" + n.dataset.d; }
      };
    });
    $("#f-tipo").onchange = $("#f-status").onchange = desenharExplorar;
    desenharExplorar();
    if (dest) document.getElementById("aba-" + destinoAtual).focus();
  }

  function desenharExplorar() {
    const tipo = $("#f-tipo").value, st = $("#f-status").value;
    const itens = SL.EQUIPAMENTOS.filter((e) => e.destino === destinoAtual && (!tipo || e.tipo === tipo) && (!st || e.status === st));
    const painel = $("#painel-mapa");
    if (destinoAtual === "espaco") painel.innerHTML = mapaEspaco(itens);
    else {
      const arq = destinoAtual === "lua" ? "mapa-lua.jpg" : "mapa-marte.jpg";
      const cred = destinoAtual === "lua" ? "Mapa: NASA/GSFC/Arizona State University (LRO/LROC), via NASA Scientific Visualization Studio" : "Mapa: NASA/JPL/Malin Space Science Systems (Mars Global Surveyor, PIA03467)";
      painel.innerHTML = `
        <div class="mapa" id="mapa">
          <img src="img/${arq}" alt="Mapa global de ${DESTINOS[destinoAtual]} em projeção retangular, com longitude 0° no centro.">
          ${itens.map((e) => `<button class="ponto ${e.local.precisao} ${ROTULO_POS[e.id] || ""} ${e.status === "operacional" ? "op" : ""}" style="left:${((e.local.lon + 180) / 360) * 100}%;top:${((90 - e.local.lat) / 180) * 100}%" data-id="${e.id}" aria-label="${esc(e.nome)}: ${esc(e.local.nome)}, ${SL.PRECISAO[e.local.precisao].toLowerCase()}"><span class="rot" aria-hidden="true">${esc(rotuloCurto(e))}</span></button>`).join("")}
        </div>
        <div class="legenda"><span><i class="lg-conf"></i>Posição publicada pela NASA</span><span><i class="lg-aprox"></i>Posição aproximada</span><span><i class="lg-op"></i>Ainda operacional</span></div>
        <p class="nota">${cred}. ${destinoAtual === "lua" ? "Apollo 12 e Surveyor 3 estão a cerca de 180 m uma da outra, por isso os pontos aparecem quase juntos." : "Perseverance e Ingenuity estão na mesma cratera, por isso os pontos aparecem próximos."}</p>`;
      painel.querySelectorAll(".ponto").forEach((p) => (p.onclick = () => abrirPopup(p)));
    }
    $("#lista").innerHTML = itens.length ? itens.map(cartaoEq).join("") : "<p>Nenhum equipamento com esses filtros.</p>";
    $("#titulo-lista").textContent = `Equipamentos (${itens.length})`;
  }

  const ROTULO_POS = { spirit: "esq", viking1: "esq", apollo12: "esq", ingenuity: "acima", surveyor3: "pequeno" };
  const rotuloCurto = (e) => e.nome.startsWith("Veículo Lunar") ? "Jipe " + e.missao : e.nome.split(" (")[0].replace(/^Módulo Lunar /, "");

  function abrirPopup(p) {
    const mapa = $("#mapa"); const ant = $(".popup", mapa); if (ant) ant.remove();
    const e = SL.porId(p.dataset.id);
    const esquerda = parseFloat(p.style.left) > 60;
    const pop = document.createElement("div");
    pop.className = "popup"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", e.nome);
    pop.style.top = `max(4px, min(calc(${p.style.top} + 14px), calc(100% - 190px)))`;
    pop.style[esquerda ? "right" : "left"] = esquerda ? `calc(${100 - parseFloat(p.style.left)}% + 14px)` : `calc(${p.style.left} + 14px)`;
    pop.innerHTML = `<button class="fechar" aria-label="Fechar">×</button><h3>${esc(e.nome)}</h3>${selo(e.status)}
      <p class="nota">${esc(e.local.nome)} · ${fmtCoord(e.local)}<br>${SL.PRECISAO[e.local.precisao]}</p>
      <a class="btn" href="#/equipamento/${e.id}">Abrir ficha</a>`;
    mapa.appendChild(pop);
    const fechar = () => { pop.remove(); p.focus(); };
    $(".fechar", pop).onclick = fechar;
    pop.onkeydown = (ev) => ev.key === "Escape" && fechar();
    $("a", pop).focus();
  }

  function mapaEspaco(itens) {
    const pos = { voyager1: [880, 70, "≈ 26 bilhões de km (1 dia-luz)"], voyager2: [790, 260, "Espaço interestelar desde 2018"], pioneer10: [700, 120, "Sem contato desde 2003"], pioneer11: [640, 290, "Sem contato desde 1995"], newhorizons: [540, 200, "Cinturão de Kuiper"] };
    return `<div class="espaco">
      <svg viewBox="0 0 960 340" role="img" aria-labelledby="esp-t esp-d">
        <title id="esp-t">Esquema do Sistema Solar e das sondas no espaço profundo</title>
        <desc id="esp-d">Esquema fora de escala. O Sol fica à esquerda, seguido pelos planetas. À direita, depois da heliopausa, estão as Voyager no espaço interestelar.</desc>
        <circle cx="0" cy="170" r="60" fill="#ffcf5c"/>
        ${[[90, 4, "#9ab"], [115, 6, "#4aa3ff"], [140, 5, "#e2603a"], [200, 14, "#d9a066"], [265, 12, "#e8d39b"], [320, 9, "#9fe3f0"], [370, 9, "#5b7cff"]].map(([x, r, c]) => `<circle cx="${x}" cy="170" r="${r}" fill="${c}"/>`).join("")}
        <text x="115" y="200" fill="#cfe" font-size="13" text-anchor="middle">Terra</text>
        <text x="200" y="200" fill="#cfe" font-size="13" text-anchor="middle">Júpiter</text>
        <text x="265" y="200" fill="#cfe" font-size="13" text-anchor="middle">Saturno</text>
        <text x="370" y="200" fill="#cfe" font-size="13" text-anchor="middle">Netuno</text>
        <circle cx="420" cy="140" r="4" fill="#ccc"/><text x="420" y="128" fill="#ddd" font-size="12" text-anchor="middle">Plutão</text>
        <path d="M720 0 Q 600 170 720 340" fill="none" stroke="#5cb8ff" stroke-width="3" stroke-dasharray="8 6"/>
        <text x="728" y="330" fill="#9fd6ff" font-size="13">Heliopausa: limite da bolha do Sol</text>
      </svg>
      <div class="grade" style="margin-top:.6rem">
        ${itens.map((e) => `<a class="cartao link" href="#/equipamento/${e.id}"><h3>${esc(e.nome)}</h3>${selo(e.status)}<span class="nota">${esc(e.local.nome)}${pos[e.id] ? " · " + pos[e.id][2] : ""}</span></a>`).join("")}
      </div>
      <p class="nota">Esquema fora de escala. Sondas em trajetória não têm posição fixa: elas se afastam do Sol a cada segundo.</p>
    </div>`;
  }

  function ficha(id) {
    const e = SL.porId(id);
    if (!e) return naoEncontrado();
    marcar("vistos", id);
    const lst = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const hist = SL.HISTORIAS.find((h) => h.equipamento === id);
    const local = e.local.precisao === "trajetoria" ? esc(e.local.nome) : `${esc(e.local.nome)} — ${fmtCoord(e.local)}`;
    main.innerHTML = `
      <p class="trilha"><a href="#/explorar/${e.destino}">Explorar ${DESTINOS[e.destino]}</a> › ${esc(e.nome)}</p>
      <div class="ficha">
        <figure>${imgEq(e)}<figcaption>Crédito: ${esc(e.img.credito)} · ID NASA: <a href="https://images.nasa.gov/details/${encodeURIComponent(e.img.nasaId)}" target="_blank" rel="noopener">${esc(e.img.nasaId)}</a></figcaption></figure>
        <div>
          <h1>${esc(e.nome)}</h1>
          ${selo(e.status)} <span class="nota">${esc(SL.STATUS[e.status].desc)}</span>
          <dl class="dados" style="margin-top:1rem">
            <dt>Tipo</dt><dd>${esc(e.tipo)}</dd>
            <dt>Missão</dt><dd>${esc(e.missao)}</dd>
            <dt>Agência</dt><dd>${esc(e.agencia)}</dd>
            <dt>Lançamento</dt><dd>${esc(e.lancamento)}</dd>
            ${e.pouso ? `<dt>Pouso</dt><dd>${esc(e.pouso)}</dd>` : ""}
            <dt>Duração</dt><dd>${esc(e.duracao)}</dd>
            <dt>Localização</dt><dd>${local}<br><span class="nota">${SL.PRECISAO[e.local.precisao]}${e.local.nota ? ". " + esc(e.local.nota) : ""}</span></dd>
          </dl>
          <div class="acoes">${podeFalar ? `<button class="btn sec" id="ouvir">Ouvir</button>` : ""}${hist ? `<a class="btn" href="#/historia/${hist.id}">Ler a história</a>` : ""}</div>
        </div>
      </div>
      <div class="bloco"><h2>Objetivo</h2><p>${esc(e.objetivo)}</p></div>
      <div class="grade">
        <div class="bloco"><h2>Instrumentos</h2>${lst(e.instrumentos)}</div>
        <div class="bloco"><h2>Descobertas</h2>${lst(e.descobertas)}</div>
        <div class="bloco"><h2>Curiosidades</h2>${lst(e.curiosidades)}</div>
      </div>
      <div class="bloco"><h2>Missões relacionadas</h2><div class="grade">${e.relacoes.map(SL.porId).filter(Boolean).map(cartaoEq).join("")}</div></div>
      <div class="bloco fontes"><h2>Fontes</h2><ul>${e.fontes.map((f) => `<li><a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.t)}</a></li>`).join("")}</ul>
      <p class="nota">Situação verificada em ${SL.VERIFICADO_EM}. Missões ativas podem mudar: confira as fontes.</p></div>`;
    const b = $("#ouvir");
    if (b) b.onclick = () => falar(`${e.nome}. ${SL.STATUS[e.status].rotulo}. ${e.objetivo} Descobertas: ${e.descobertas.join(" ")}`, b);
  }

  function historias() {
    main.innerHTML = `<h1>Histórias</h1>
      <p>Três equipamentos reais contam suas aventuras. Você escolhe o caminho, mas os fatos não mudam: as falas dos robôs são <strong>dramatizações</strong>, e os quadros azuis são <strong>fatos documentados</strong>.</p>
      <div class="grade">${SL.HISTORIAS.map((h) => { const e = SL.porId(h.equipamento); return `<a class="cartao link" href="#/historia/${h.id}">${imgEq(e)}<h3>${esc(h.titulo)}</h3><span class="nota">${DESTINOS[h.destino]} · ${h.faixa}</span><p>${esc(h.resumo)}</p>${prog.historias.includes(h.id) ? `<span class="selo st-operacional">Concluída</span>` : ""}<span class="mais">Começar →</span></a>`; }).join("")}</div>`;
  }

  const estHist = {};
  function historia(id) {
    const h = SL.HISTORIAS.find((x) => x.id === id);
    if (!h) return naoEncontrado();
    const s = (estHist[id] = estHist[id] || { passo: 0, escolha: null, faixa: "7-10" });
    const ordem = SL.ORDEM_BASE.flatMap((c) => c !== "ESCOLHA" ? [c] : s.escolha ? (s.escolha === "descobertas" ? ["descobertas", "desafios"] : ["desafios", "descobertas"]) : ["ESCOLHA"]);
    const total = SL.ORDEM_BASE.length + 1;
    const chave = ordem[s.passo];
    const e = SL.porId(h.equipamento);
    let corpo;
    if (chave === "ESCOLHA") {
      corpo = `<div class="bloco"><h2>Você decide</h2><p>${esc(h.escolha.pergunta)}</p>
        <div class="opcoes"><button data-c="${h.escolha.a.cap}">${esc(h.escolha.a.rotulo)}</button><button data-c="${h.escolha.b.cap}">${esc(h.escolha.b.rotulo)}</button></div>
        <p class="nota">Os dois caminhos mostram os mesmos fatos, só em ordem diferente.</p></div>`;
    } else if (chave) {
      const c = h.capitulos[chave];
      corpo = `<div class="bloco"><h2>${esc(c.titulo)}</h2>
        <div class="drama"><span class="tag">Dramatização</span>${esc(c.drama)}</div><p></p>
        <div class="fato"><span class="tag">Fato documentado</span><ul>${c.fatos.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>
        ${s.faixa === "11-15" ? `<p></p><div class="aprof"><span class="tag">Para saber mais (11–15 anos)</span>${esc(c.mais)}</div>` : ""}
        ${podeFalar ? `<p><button class="btn sec" id="ouvir">Ouvir</button></p>` : ""}</div>`;
    } else {
      corpo = atividadeHist(h);
    }
    const passo = Math.min(s.passo, ordem.length);
    main.innerHTML = `<p class="trilha"><a href="#/historias">Histórias</a> › ${esc(h.titulo)}</p>
      <div style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap"><img src="img/${e.img.arq}" alt="" width="90" style="border-radius:10px;aspect-ratio:1;object-fit:cover"><div><h1 style="margin:0">${esc(h.titulo)}</h1>${selo(e.status)}</div></div>
      ${chave ? `<p>Versão: <span class="faixa" role="group" aria-label="Faixa etária"><button data-f="7-10" aria-pressed="${s.faixa === "7-10"}">7 a 10 anos</button><button data-f="11-15" aria-pressed="${s.faixa === "11-15"}">11 a 15 anos</button></span></p>` : ""}
      <div class="progresso" role="progressbar" aria-label="Progresso da história" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${passo}"><span style="width:${(passo / total) * 100}%"></span></div>
      ${corpo}
      <div class="acoes nao-imprimir">
        <button class="btn sec" id="voltar" ${s.passo === 0 ? "disabled" : ""}>← Anterior</button>
        ${chave && chave !== "ESCOLHA" ? `<button class="btn" id="avancar">Próximo →</button>` : ""}
      </div>`;
    main.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { s.faixa = b.dataset.f; historia(id); }));
    main.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { s.escolha = b.dataset.c; historia(id); main.focus({ preventScroll: true }); window.scrollTo(0, 0); }));
    const av = $("#avancar"); if (av) av.onclick = () => { s.passo++; historia(id); main.focus({ preventScroll: true }); window.scrollTo(0, 0); };
    $("#voltar").onclick = () => { s.passo = Math.max(0, s.passo - 1); if (ordem[s.passo] === "ESCOLHA" || (s.escolha && s.passo < SL.ORDEM_BASE.indexOf("ESCOLHA"))) s.escolha = null; historia(id); main.focus({ preventScroll: true }); window.scrollTo(0, 0); };
    const ou = $("#ouvir");
    if (ou) { const c = h.capitulos[chave]; ou.onclick = () => falar(`${c.titulo}. ${c.drama} Fatos: ${c.fatos.join(" ")}${s.faixa === "11-15" ? " " + c.mais : ""}`, ou); }
    if (!chave) ligarQuiz(main, h.atividade, (acertos) => { marcar("historias", h.id); avisar(`Atividade concluída: ${acertos} de ${h.atividade.length}`); });
  }

  function atividadeHist(h) {
    return `<div class="bloco"><h2>Atividade final</h2><p>Responda para concluir a história.</p><div id="quiz"></div>
      <p class="nota">Fontes: ${h.fontes.map((id) => `<a href="#/equipamento/${id}">ficha de ${esc(SL.porId(id).nome)}</a>`).join(", ")}.</p>
      <div class="acoes"><a class="btn sec" href="#/historias">Outras histórias</a><a class="btn sec" href="#/desafios">Ir aos desafios</a></div></div>`;
  }

  /* Quiz genérico: mostra uma pergunta por vez com explicação. */
  function ligarQuiz(raiz, perguntas, fim) {
    const alvo = $("#quiz", raiz); let i = 0, acertos = 0;
    function mostrar() {
      if (i >= perguntas.length) {
        alvo.innerHTML = `<div class="feedback ok" tabindex="-1"><strong>Você acertou ${acertos} de ${perguntas.length}!</strong> ${acertos === perguntas.length ? "Missão cumprida, exploradora ou explorador!" : "Releia as fichas e tente de novo quando quiser."}</div><button class="btn sec" id="refazer">Refazer</button>`;
        $(".feedback", alvo).focus(); $("#refazer", alvo).onclick = () => { i = 0; acertos = 0; mostrar(); };
        fim && fim(acertos); return;
      }
      const q = perguntas[i];
      alvo.innerHTML = `<p class="nota">Pergunta ${i + 1} de ${perguntas.length}</p><h3 id="q-t" tabindex="-1">${esc(q.p)}</h3>
        <div class="opcoes" role="group" aria-labelledby="q-t">${q.o.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="fb" aria-live="polite"></div>`;
      if (i > 0) $("#q-t", alvo).focus();
      alvo.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => {
        const k = +b.dataset.k, ok = k === q.c; if (ok) acertos++;
        alvo.querySelectorAll("[data-k]").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.c) x.classList.add("certa"); });
        if (!ok) b.classList.add("errada");
        $("#fb", alvo).innerHTML = `<div class="feedback ${ok ? "ok" : "nao"}"><strong>${ok ? "Certo!" : "Não foi dessa vez."}</strong> ${esc(q.e)}${q.eq ? ` <a href="#/equipamento/${q.eq}">Ver ficha</a>` : ""}</div><button class="btn" id="prox">${i + 1 < perguntas.length ? "Próxima" : "Ver resultado"}</button>`;
        $("#prox", alvo).focus();
        $("#prox", alvo).onclick = () => { i++; mostrar(); };
      }));
    }
    mostrar();
  }

  function desafios() {
    main.innerHTML = `<h1>Desafios</h1>
      <p>Teste o que você aprendeu. Seu progresso fica salvo só neste navegador.</p>
      <section class="bloco" aria-labelledby="d1"><h2 id="d1">1. Quiz das missões</h2><div id="quiz"></div></section>
      <section class="bloco" aria-labelledby="d2"><h2 id="d2">2. Linha do tempo</h2><p>Coloque os acontecimentos em ordem, do mais antigo ao mais recente, usando os botões ↑ e ↓.</p><ol class="lista-ordem" id="linha"></ol><div class="acoes"><button class="btn" id="conf-linha">Conferir ordem</button></div><div id="fb-linha" aria-live="polite"></div></section>
      <section class="bloco" aria-labelledby="d3"><h2 id="d3">3. Instrumento e descoberta</h2><p>Ligue cada instrumento à descoberta que ele ajudou a fazer.</p><div class="assoc" id="assoc"></div><div class="acoes"><button class="btn" id="conf-assoc">Conferir</button></div><div id="fb-assoc" aria-live="polite"></div></section>
      <section class="bloco" aria-labelledby="d4"><h2 id="d4">4. Certificado de exploração</h2><div id="cert"></div></section>`;
    const sec = $("#d1").parentElement;
    ligarQuiz(sec, SL.QUIZ, (a) => { prog.quiz = Math.max(prog.quiz || 0, a); salvar(); certificado(); });

    let ordem = [...SL.LINHA_TEMPO].sort(() => Math.random() - 0.5);
    if (ordem.every((x, k) => x === SL.LINHA_TEMPO[k])) ordem.reverse();
    const ol = $("#linha");
    function desenharLinha(foco) {
      ol.innerHTML = ordem.map((x, k) => `<li><span>${esc(x.rotulo)}</span><button data-m="${k}" data-d="-1" aria-label="Subir ${esc(x.rotulo)}" ${k === 0 ? "disabled" : ""}>↑</button><button data-m="${k}" data-d="1" aria-label="Descer ${esc(x.rotulo)}" ${k === ordem.length - 1 ? "disabled" : ""}>↓</button></li>`).join("");
      ol.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => {
        const k = +b.dataset.m, d = +b.dataset.d; [ordem[k], ordem[k + d]] = [ordem[k + d], ordem[k]];
        desenharLinha(`[data-m="${k + d}"][data-d="${d}"]`); avisar(`${ordem[k + d].rotulo} agora na posição ${k + d + 1}`);
      }));
      if (foco) { const f = $(foco, ol); (f && !f.disabled ? f : $("button:not(:disabled)", ol.children[0])).focus(); }
    }
    desenharLinha();
    $("#conf-linha").onclick = () => {
      let certos = 0;
      [...ol.children].forEach((li, k) => { const ok = ordem[k].ano === SL.LINHA_TEMPO[k].ano; li.className = ok ? "certo" : "errado"; if (ok) certos++; });
      const tudo = certos === ordem.length;
      if (tudo) { prog.linha = true; salvar(); certificado(); }
      $("#fb-linha").innerHTML = `<div class="feedback ${tudo ? "ok" : "nao"}">${tudo ? "Ordem perfeita! " : `${certos} de ${ordem.length} na posição certa. `}${SL.LINHA_TEMPO.map((x) => `${x.ano}: ${esc(x.rotulo)}`).join(" · ")}</div>`;
    };

    const descs = [...SL.ASSOCIACAO].map((a) => a.descoberta).sort();
    $("#assoc").innerHTML = SL.ASSOCIACAO.map((a, k) => `<label for="as-${k}">${esc(a.instrumento)}</label><select id="as-${k}"><option value="">Escolha…</option>${descs.map((d) => `<option>${esc(d)}</option>`).join("")}</select>`).join("");
    $("#conf-assoc").onclick = () => {
      let certos = 0;
      SL.ASSOCIACAO.forEach((a, k) => { const s = $("#as-" + k); const ok = s.value === a.descoberta; s.style.borderColor = ok ? "var(--verde)" : "var(--erro)"; if (ok) certos++; });
      const tudo = certos === SL.ASSOCIACAO.length;
      if (tudo) { prog.assoc = true; salvar(); certificado(); }
      $("#fb-assoc").innerHTML = `<div class="feedback ${tudo ? "ok" : "nao"}">${tudo ? "Tudo certo!" : `${certos} de ${SL.ASSOCIACAO.length} corretas. Dica: abra as fichas do InSight, Phoenix, Voyager 1, Opportunity e New Horizons.`}</div>`;
    };
    certificado();
  }

  function certificado() {
    const alvo = $("#cert"); if (!alvo) return;
    const metas = [
      [prog.vistos.length >= 3, `Abrir 3 fichas de equipamentos (${Math.min(prog.vistos.length, 3)}/3)`],
      [prog.historias.length >= 1, "Concluir 1 história"],
      [(prog.quiz || 0) >= 8, `Acertar 8 perguntas do quiz (melhor: ${prog.quiz || 0})`],
      [prog.linha, "Acertar a linha do tempo"]
    ];
    const ok = metas.every((m) => m[0]);
    alvo.innerHTML = `<ul>${metas.map(([v, t]) => `<li>${v ? "✅" : "⬜"} ${esc(t)}</li>`).join("")}</ul>
      ${ok ? `<label>Seu nome: <input type="text" id="nome" value="${esc(prog.nome)}" maxlength="40"></label>
      <div class="certificado" style="margin-top:1rem"><p>Space Legacy certifica que</p><p class="nome" id="nome-cert">${esc(prog.nome || "Exploradora ou explorador")}</p>
      <h2>Exploradora/Explorador da História Espacial</h2><p>visitou equipamentos da NASA na Lua, em Marte e no espaço profundo e aprendeu a separar fatos de dramatizações.</p>
      <p class="nota">${new Date().toLocaleDateString("pt-BR")} · Certificado simbólico, sem valor oficial.</p></div>
      <div class="acoes nao-imprimir"><button class="btn" id="imprimir">Imprimir ou salvar em PDF</button></div>`
      : `<p class="nota">Complete as metas acima para liberar seu certificado simbólico.</p>`}`;
    if (ok) {
      $("#nome").oninput = (ev) => { prog.nome = ev.target.value; salvar(); $("#nome-cert").textContent = prog.nome || "Exploradora ou explorador"; };
      $("#imprimir").onclick = () => window.print();
    }
  }

  function professores() {
    main.innerHTML = `<h1>Área para professores</h1>
      <p>Sugestões para usar o Space Legacy em aulas de Ciências, História e Geografia (Ensino Fundamental). Todo o conteúdo é gratuito e funciona no navegador, sem login.</p>
      <div class="bloco"><h2>Plano de aula (50 minutos)</h2><ol>
        <li><strong>Pergunta inicial (5 min):</strong> “O que acontece com uma nave espacial quando a missão acaba?”</li>
        <li><strong>Exploração em duplas (15 min):</strong> cada dupla escolhe um destino na página Explorar e preenche a ficha de observação abaixo.</li>
        <li><strong>História (15 min):</strong> leitura de uma história, com a turma votando no caminho a seguir.</li>
        <li><strong>Discussão (10 min):</strong> o que é fato e o que é dramatização? Como sabemos que uma informação é confiável?</li>
        <li><strong>Desafio (5 min):</strong> quiz ou linha do tempo.</li></ol></div>
      <div class="bloco"><h2>Ficha de observação</h2><ul>
        <li>Nome do equipamento e destino.</li><li>Qual era o objetivo da missão?</li><li>Qual foi uma descoberta importante?</li>
        <li>Qual é a situação dele hoje? A localização é confirmada ou aproximada?</li><li>Qual fonte oficial confirma essas informações?</li></ul></div>
      <div class="bloco"><h2>Habilidades da BNCC relacionadas</h2>
        <ul><li><strong>Ciências — Terra e Universo:</strong> observação do céu, características dos planetas e corpos do Sistema Solar, exploração espacial.</li>
        <li><strong>Leitura e pensamento crítico:</strong> diferenciar fato, opinião e ficção; consultar e citar fontes.</li></ul>
        <p class="nota">Confira os códigos exatos das habilidades para o ano da sua turma no documento oficial da BNCC.</p></div>
      <div class="bloco"><h2>Comparação rápida</h2><div class="tabela"><table><thead><tr><th>Equipamento</th><th>Destino</th><th>Lançamento</th><th>Situação</th><th>Localização</th></tr></thead><tbody>
        ${SL.EQUIPAMENTOS.map((e) => `<tr><td><a href="#/equipamento/${e.id}">${esc(e.nome)}</a></td><td>${DESTINOS[e.destino]}</td><td>${ano(e.lancamento)}</td><td>${esc(SL.STATUS[e.status].rotulo)}</td><td>${esc(SL.PRECISAO[e.local.precisao])}</td></tr>`).join("")}
      </tbody></table></div></div>`;
  }

  function sobre() {
    const todas = new Map();
    SL.EQUIPAMENTOS.forEach((e) => e.fontes.forEach((f) => todas.set(f.u, f.t)));
    main.innerHTML = `<h1>Sobre e fontes</h1>
      <div class="bloco"><h2>O projeto</h2><p>O Space Legacy foi criado para o desafio <em>Abandonados, mas Não Esquecidos</em> do NASA Space Apps Challenge 2026. O objetivo é contar, de forma divertida e verificável, a história dos equipamentos que a NASA enviou para a Lua, Marte e o espaço profundo.</p>
      <p>Este é um projeto educativo independente e não é um site oficial da NASA.</p></div>
      <div class="bloco"><h2>Como verificamos os dados</h2><ul>
        <li>Datas, coordenadas e descobertas vêm do catálogo NSSDCA da NASA e das páginas oficiais das missões.</li>
        <li>A situação de cada missão foi verificada em ${SL.VERIFICADO_EM}. Missões ativas podem mudar depois dessa data.</li>
        <li>Quando a posição exata não é publicada, o mapa mostra um ponto tracejado e a ficha explica o porquê.</li>
        <li>Falas dos equipamentos são dramatizações e sempre aparecem com esse rótulo.</li></ul></div>
      <div class="bloco"><h2>Ainda não disponível</h2><ul><li>Versão em inglês.</li><li>Modelos 3D dos equipamentos.</li></ul></div>
      <div class="bloco fontes"><h2>Fontes oficiais (${todas.size})</h2><ul>
        <li><a href="https://images.nasa.gov" target="_blank" rel="noopener">NASA Image and Video Library</a> (fotos)</li>
        <li><a href="https://svs.gsfc.nasa.gov/4720" target="_blank" rel="noopener">NASA SVS — CGI Moon Kit</a> (mapa da Lua)</li>
        <li><a href="https://images.nasa.gov/details/PIA03467" target="_blank" rel="noopener">NASA PIA03467 — Mapa global de Marte (MGS/MOC)</a></li>
        ${[...todas].map(([u, t]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul></div>`;
  }

  function naoEncontrado() { main.innerHTML = `<h1>Página não encontrada</h1><p><a href="#/">Voltar ao início</a></p>`; }

  /* ---------- roteador ---------- */
  const TITULOS = { "": "Início", explorar: "Explorar", equipamento: "Equipamento", historias: "Histórias", historia: "História", desafios: "Desafios", professores: "Professores", sobre: "Sobre e fontes" };
  function rota() {
    if (podeFalar) speechSynthesis.cancel();
    const [, pag = "", arg] = location.hash.replace(/^#/, "").split("/");
    const mudouPagina = rota.ultima !== pag + (pag === "explorar" ? "" : arg);
    rota.ultima = pag + (pag === "explorar" ? "" : arg);
    ({ "": inicio, explorar: () => explorar(DESTINOS[arg] ? arg : null), equipamento: () => ficha(arg), historias, historia: () => historia(arg), desafios, professores, sobre }[pag] || naoEncontrado)();
    document.querySelectorAll("#nav-principal a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#/" + pag || (pag === "historia" && a.getAttribute("href") === "#/historias") || (pag === "equipamento" && a.getAttribute("href") === "#/explorar")));
    document.querySelectorAll("#nav-principal a[aria-current]").forEach((a) => a.setAttribute("aria-current", "page"));
    const h1 = $("h1", main);
    document.title = `${h1 ? h1.textContent : TITULOS[pag] || ""} · Space Legacy`;
    $("#nav-principal").classList.remove("aberto"); $(".menu-btn").setAttribute("aria-expanded", "false");
    if (mudouPagina) { window.scrollTo(0, 0); if (pag) main.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", rota);
  aplicarPref();
  rota();
})();
