// Aplomb — logique de la page (langues, quiz, animations)
(() => {
  const C = window.APLOMB, $ = id => document.getElementById(id);

  // ---------- Verrou du lien de paiement ----------
  // Seul ce lien de paiement Whop est accepté. Si quelqu'un modifie config.js
  // pour rediriger vers un autre site, le bouton de paiement est désactivé.
  const PAY_OK = "https://whop.com/checkout/plan_1f9VA6xp4Wo5O";
  const PAY = C.lienPaiement === PAY_OK ? PAY_OK : null;
  if (!PAY) console.error("Aplomb : lien de paiement non autorisé, paiement bloqué.");
  const ROMAN = ["I", "II", "III", "IV", "V"];
  let L = i18n.get(), T = I18N[L], P = i18n.priceHTML(L);
  // Le texte est entouré d'un <span> pour qu'un bouton avec prix barré reste sur une seule ligne logique
  const f = s => { const t = i18n.fmt(s, { prix: P }); return t.includes("old-price") ? `<span>${t}</span>` : t; };

  // ---------- Rendu de la page dans la langue choisie ----------
  function render() {
    T = I18N[L]; P = i18n.priceHTML(L);
    document.documentElement.lang = L;
    document.title = T.meta_title;
    document.querySelector('meta[name="description"]').content = T.meta_desc;
    document.querySelectorAll("[data-i]").forEach(el => el.innerHTML = f(T[el.dataset.i]));
    document.querySelectorAll("[data-prix]").forEach(el => {
      const o = i18n.oldPrice(L);
      el.innerHTML = o ? `<span class="promo-tag">${T.promo_tag} · −${i18n.discount()} %</span><s class="old-price">${o}</s><span class="new-price">${i18n.price(L)}</span>` : i18n.price(L);
    });
    $("mockWeek").textContent = `${T.week} 1 · ${T.weeks[0]}`;
    $("mockDay").textContent = `${T.day} 03`;
    $("ticks").innerHTML = T.ticks.map(x => `<li>${x}</li>`).join("");
    $("pains").innerHTML = T.pains.map(x => `<div class="pain fade in">${x}</div>`).join("");
    $("weeks").innerHTML = T.weeks.map((w, i) => `<div class="week fade in"><div class="num">${ROMAN[i]}</div><p class="days">${T.w_days[i]}</p><h3>${w}</h3><p>${T.w_desc[i]}</p></div>`).join("");
    const ic = ['<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/>', '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'];
    $("feats").innerHTML = T.feats.map((x, i) => `<div class="feat fade in"><div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${ic[i]}</svg></div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("");
    $("offerLi").innerHTML = T.offer_li.map(x => `<li>${x}</li>`).join("");
    $("faq").innerHTML = T.faq.map(x => `<details class="fade in"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join("");
    document.querySelectorAll("[data-email]").forEach(el => { el.href = "mailto:" + C.emailContact; if (!el.textContent.trim()) el.textContent = C.emailContact; });
    document.querySelectorAll("[data-pay]").forEach(el => { el.href = "#commencer"; el.onclick = e => { e.preventDefault(); openQuiz(); }; });
    if (qzOpen) drawQuiz();
  }

  i18n.select($("lang"), l => { L = l; render(); });
  $("y").textContent = new Date().getFullYear();

  // ---------- Questionnaire ----------
  let qzOpen = false, step = -1, ans = [], checked = false;
  const N = 6, GOAL_WEEK = [2, 1, 3, 0]; // objectif -> semaine du programme

  function openQuiz() { qzOpen = true; step = -1; ans = []; checked = false; drawQuiz(); $("qz").classList.add("open"); document.body.style.overflow = "hidden"; }
  function closeQuiz() { qzOpen = false; $("qz").classList.remove("open"); document.body.style.overflow = ""; }
  $("qzX").onclick = closeQuiz;
  $("qz").addEventListener("click", e => { if (e.target.id === "qz") closeQuiz(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && qzOpen) closeQuiz(); });

  function drawQuiz() {
    const b = $("qzBody");
    $("qzX").setAttribute("aria-label", T.qz_close);
    if (step === -1) {
      b.innerHTML = `<div class="qz-anim"><p class="eyebrow">${T.qz_intro_eyebrow}</p><h3 style="margin-top:14px">${T.qz_intro_h}</h3><p class="t">${T.qz_intro_p}</p><button class="btn" id="qzGo">${T.qz_start}</button></div>`;
      $("qzGo").onclick = () => { step = 0; drawQuiz(); };
      return;
    }
    if (step < N) {
      const [q, opts] = T.qz[step];
      b.innerHTML = `<div class="qz-anim"><div class="qz-bar"><i style="width:${(step / N) * 100}%"></i></div>
        <p class="qz-step">${i18n.fmt(T.qz_step, { n: step + 1, t: N })}</p><h3>${q}</h3>
        <div class="qz-opts">${opts.map((o, i) => `<button class="qz-opt${ans[step] === i ? " sel" : ""}" data-o="${i}">${o}</button>`).join("")}</div>
        <button class="qz-back" id="qzBack">← ${T.qz_back}</button></div>`;
      requestAnimationFrame(() => { const bar = b.querySelector(".qz-bar i"); if (bar) bar.style.width = ((step + 1) / N) * 100 + "%"; });
      b.querySelectorAll(".qz-opt").forEach(o => o.onclick = () => {
        ans[step] = +o.dataset.o; o.classList.add("sel");
        setTimeout(() => { step++; drawQuiz(); }, 260);
      });
      $("qzBack").onclick = () => { step--; drawQuiz(); };
      return;
    }
    // Résultat
    const score = ans[0] + ans[1] + ans[2] + ans[3];
    const lvl = score >= 7 ? "hi" : score >= 3 ? "mid" : "lo";
    const g = ans[4], w = GOAL_WEEK[g];
    const goal = T.qz[4][1][g].charAt(0).toLowerCase() + T.qz[4][1][g].slice(1);
    const unsure = ans[5] === 1;
    b.innerHTML = `<div class="qz-anim qz-res"><p class="eyebrow">${T.qz_res_eyebrow}</p>
      <h3 style="margin-top:14px">${T["qz_" + lvl + "_h"]}</h3>
      <p>${T["qz_" + lvl + "_p"]}</p>
      <p class="goal">${i18n.fmt(T.qz_goal, { goal: L === "de" ? T.qz[4][1][g] : goal, r: ROMAN[w], w: T.weeks[w] })}</p>
      ${unsure ? `<p style="margin-top:16px">${T.qz_unsure}</p>` : ""}
      <label class="qz-check${checked ? " on" : ""}" id="qzCheck"><input type="checkbox"${checked ? " checked" : ""}><span class="box">${checked ? "✓" : ""}</span><span class="txt">${T.qz_confirm}</span></label>
      <p class="qz-hint">${T.qz_confirm_hint}</p>
      <a class="btn${checked && PAY ? "" : " off"}" id="qzPay" href="${PAY || "#"}" rel="noopener">${f(T.qz_pay)}</a>
      <button class="qz-later" id="qzLater">${T.qz_later}</button>
      <button class="qz-back" id="qzBack" style="display:block;margin:6px auto 0">← ${T.qz_back}</button></div>`;
    $("qzCheck").querySelector("input").onchange = e => {
      checked = e.target.checked;
      $("qzCheck").classList.toggle("on", checked);
      $("qzCheck").querySelector(".box").textContent = checked ? "✓" : "";
      $("qzPay").classList.toggle("off", !checked || !PAY);
    };
    $("qzPay").onclick = e => {
      if (checked && PAY) return;
      e.preventDefault();
      const c = $("qzCheck"); c.classList.remove("nudge"); void c.offsetWidth; c.classList.add("nudge");
    };
    $("qzLater").onclick = closeQuiz;
    $("qzBack").onclick = () => { step = N - 1; drawQuiz(); };
  }

  render();

  // Arrivée depuis le test de personnalité : ouvrir directement le questionnaire
  if (location.hash === "#test") setTimeout(openQuiz, 400);

  // ---------- Animations ----------
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".fade:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 5) * 90 + "ms"; io.observe(el); });

  const sticky = $("sticky"), offre = $("offre");
  addEventListener("scroll", () => {
    const r = offre.getBoundingClientRect();
    sticky.classList.toggle("show", scrollY > 600 && !(r.top < innerHeight && r.bottom > 0));
  }, { passive: true });
})();
