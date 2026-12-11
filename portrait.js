// Aplomb — formulaire de personnalité & mission de vie (tout se passe dans le navigateur)
(() => {
  const $ = id => document.getElementById(id);
  const P = window.PORTRAIT;
  const KEYS = ["L", "D", "H", "F"];
  const EMOJI = { L: "🦁", D: "🐬", H: "🦉", F: "🦅" };
  const WEEK = { L: 0, D: 3, H: 2, F: 4 };           // semaine d'Aplomb la plus utile
  const ROMAN = ["I", "II", "III", "IV", "V"];
  const Q = { fr: ["« ", " »"], es: ["«", "»"], it: ["«", "»"], en: ["“", "”"], de: ["„", "“"] };
  // Même verrou que la page d'accueil : seul le lien de paiement Whop officiel est accepté
  const PAY_OK = "https://whop.com/checkout/plan_1f9VA6xp4Wo5O";
  const PAY = window.APLOMB && window.APLOMB.lienPaiement === PAY_OK ? PAY_OK : null;
  const fmt = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  let L = i18n.get(), T = P[L];
  let step = -1, ans = [], open = ["", "", "", ""];
  const N = () => T.q.length;

  function setTexts() {
    T = P[L];
    document.documentElement.lang = L;
    document.title = T.ui.title;
    document.querySelector('meta[name="description"]').content = T.ui.desc;
    document.querySelectorAll("[data-p]").forEach(el => { el.innerHTML = T.ui[el.dataset.p]; });
  }

  // ---------- Étapes ----------
  function draw() {
    const box = $("pt");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (step === -1) { box.innerHTML = ""; $("intro").hidden = false; return; }
    $("intro").hidden = true;

    if (step < N()) {                                   // questions à choix
      const [q, opts] = T.q[step];
      const rot = step % 4;                             // l'ordre des réponses varie d'une question à l'autre
      const order = opts.slice(rot).concat(opts.slice(0, rot));
      box.innerHTML = `<div class="pt-card pt-anim">
        <div class="pt-bar"><i style="width:${(step / (N() + 1)) * 100}%"></i></div>
        <p class="eyebrow">${fmt(T.ui.q_of, { n: step + 1, t: N() })}</p>
        <h2 class="pt-q">${q}</h2>
        <div class="pt-opts">${order.map(([txt, k]) =>
          `<button class="pt-opt${ans[step] === k ? " on" : ""}" data-k="${k}">${step === 0 ? `<span class="em">${EMOJI[k]}</span>` : ""}${txt}</button>`).join("")}</div>
        <button class="pt-back" id="ptBack">← ${T.ui.back}</button></div>`;
      box.querySelectorAll(".pt-opt").forEach(b => b.onclick = () => {
        ans[step] = b.dataset.k; b.classList.add("on");
        setTimeout(() => { step++; draw(); }, 260);
      });
      $("ptBack").onclick = () => { step--; draw(); };
      return;
    }

    if (step === N()) {                                 // questions ouvertes
      const m = T.m;
      box.innerHTML = `<div class="pt-card pt-anim">
        <div class="pt-bar"><i style="width:${(N() / (N() + 1)) * 100}%"></i></div>
        <p class="eyebrow">${m.step2_eyebrow}</p>
        <h2 class="pt-q">${m.step2_h}</h2>
        <p class="pt-sub">${m.step2_p}</p>
        ${m.open.map(([lab, ph], i) => `<label class="pt-field"><span>${lab}</span>
          <textarea id="o${i}" rows="2" maxlength="140" placeholder="${ph}"></textarea></label>`).join("")}
        <button class="btn" id="ptSee">${m.see}</button>
        <button class="pt-back" id="ptBack">← ${T.ui.back}</button></div>`;
      open.forEach((v, i) => { $("o" + i).value = v; });
      const save = () => { open = open.map((_, i) => $("o" + i).value.trim().slice(0, 140)); };
      $("ptSee").onclick = () => { save(); step++; draw(); };
      $("ptBack").onclick = () => { save(); step--; draw(); };
      return;
    }

    result(box);
  }

  // ---------- Portrait final ----------
  function result(box) {
    const m = T.m, q = Q[L] || Q.fr;
    const score = { L: 0, D: 0, H: 0, F: 0 };
    ans.forEach(k => score[k]++);
    const rank = KEYS.slice().sort((a, b) => score[b] - score[a] || KEYS.indexOf(a) - KEYS.indexOf(b));
    const top = rank[0], sec = rank[1], A = T.a[top];
    const pairKey = KEYS.filter(k => k === top || k === sec).join("");
    const thread = score[top] >= 6 ? T.pure : T.pair[pairKey];
    const [flow, gift, cause, dream] = open;

    // Phrase de mission : les mots de la personne sont insérés en texte brut (jamais en HTML)
    const synthTpl = gift && cause ? m.synth : gift ? m.synth_g : cause ? m.synth_c : m.synth_short;
    const synthHTML = fmt(synthTpl, {
      verb: `<span class="gold-text">${m.verb[top]}</span>`,
      gift: gift ? `<span data-u="gift"></span>` : m.gift_def,
      cause: cause ? `<span data-u="cause"></span>` : m.cause_def
    });
    const W = I18N[L].weeks;

    box.innerHTML = `<div class="pt-res pt-anim" id="ptRes">
      <div class="pt-card pt-hero">
        <p class="eyebrow">${T.ui.res_eyebrow}</p>
        <div class="pt-emoji">${EMOJI[top]}</div>
        <h2>${A.role}</h2>
        <p class="pt-animal">${cap(A.name)}</p>
        <p class="pt-tag">${A.tag}</p>
        <p class="pt-desc">${A.desc}</p>
      </div>

      <div class="pt-card">
        <p class="eyebrow">${T.ui.mix}</p>
        <div class="pt-mix">${rank.map(k => `<div class="pt-row"><span>${EMOJI[k]} ${T.a[k].role}</span>
          <div class="pt-track"><i style="width:${Math.round(score[k] / N() * 100)}%"></i></div><b>${Math.round(score[k] / N() * 100)}%</b></div>`).join("")}</div>
        <p class="pt-h">${T.ui.thread_t}</p>
        <p>${thread}</p>
      </div>

      <div class="pt-card pt-mission">
        <p class="eyebrow">${m.mission_eyebrow}</p>
        <p class="pt-synth">${synthHTML}</p>
        <dl class="pt-words">
          ${flow ? `<div><dt>${m.lbl_flow}</dt><dd data-u="flow"></dd></div>` : ""}
          ${gift ? `<div><dt>${m.lbl_gift}</dt><dd data-u="gift"></dd></div>` : ""}
          ${cause ? `<div><dt>${m.lbl_cause}</dt><dd data-u="cause"></dd></div>` : ""}
          ${dream ? `<div><dt>${m.lbl_dream}</dt><dd data-u="dream"></dd></div>` : ""}
        </dl>
        ${dream ? `<p class="pt-dream" id="ptDream"></p>` : ""}
      </div>

      <div class="pt-grid">
        <div class="pt-card"><p class="pt-h">${T.ui.strength_t}</p><p>${A.strength}</p></div>
        <div class="pt-card"><p class="pt-h">${T.ui.brake_t}</p><p>${A.brake}</p></div>
      </div>

      <div class="pt-card pt-next">
        <p class="pt-h">${m.next_t}</p>
        <p>${m.next[top]}</p>
      </div>

      <div class="pt-card pt-cta">
        <p>${fmt(T.ui.week, { r: ROMAN[WEEK[top]], w: W[WEEK[top]] })}</p>
        <label class="pt-confirm" id="ptCheck"><input type="checkbox"><span class="box"></span><span>${I18N[L].qz_confirm}</span></label>
        <a class="btn off" id="ptPay" href="${PAY || "#"}" rel="noopener"><span>${fmt(I18N[L].qz_pay, { prix: i18n.priceHTML(L) })}</span></a>
        <p class="pt-small" style="margin-top:8px">${I18N[L].once || ""}</p>
        <a class="pt-more" href="index.html">${T.ui.cta} →</a>
        <div class="pt-actions">
          <button class="btn btn-ghost btn-sm" id="ptPrint">${m.print}</button>
          <button class="btn btn-ghost btn-sm" id="ptShare">${T.ui.share}</button>
          <button class="pt-back" id="ptAgain">↺ ${T.ui.again}</button>
        </div>
        <p class="pt-small">${T.ui.privacy}<br>${T.ui.care}</p>
      </div>
    </div>`;

    const words = { flow, gift, cause, dream };
    box.querySelectorAll("[data-u]").forEach(el => { el.textContent = q[0] + words[el.dataset.u] + q[1]; });
    if (dream) $("ptDream").textContent = m.dream_line.replace("{dream}", dream);

    let ok = false;
    $("ptCheck").querySelector("input").onchange = e => {
      ok = e.target.checked; $("ptCheck").classList.toggle("on", ok);
      $("ptCheck").querySelector(".box").textContent = ok ? "✓" : "";
      $("ptPay").classList.toggle("off", !ok || !PAY);
    };
    $("ptPay").onclick = e => {
      if (ok && PAY) return;
      e.preventDefault();
      const c = $("ptCheck"); c.classList.remove("nudge"); void c.offsetWidth; c.classList.add("nudge");
    };
    $("ptPrint").onclick = () => window.print();
    $("ptAgain").onclick = () => { ans = []; open = ["", "", "", ""]; step = -1; draw(); };
    $("ptShare").onclick = async () => {
      const url = location.href.split("#")[0].split("?")[0];
      const text = fmt(T.ui.share_txt, { a: A.name }) + " " + url;
      try {
        if (navigator.share) { await navigator.share({ title: "Aplomb", text: fmt(T.ui.share_txt, { a: A.name }), url }); return; }
        await navigator.clipboard.writeText(text);
        $("ptShare").textContent = T.ui.copied;
      } catch (e) {}
    };
  }

  // ---------- Démarrage ----------
  setTexts();
  i18n.select($("lang"), l => { L = l; setTexts(); draw(); });
  $("ptStart").onclick = () => { step = 0; draw(); };
  $("y").textContent = new Date().getFullYear();
})();
