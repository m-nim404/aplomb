// Aplomb — carnet quotidien (application web installable)
// Le contenu des 30 jours est chiffré dans content.js : il ne s'ouvre qu'avec le code d'accès reçu après l'achat.
(() => {
  const $ = id => document.getElementById(id);
  const ROMAN = ["I", "II", "III", "IV", "V"];
  const pad = n => String(n).padStart(2, "0");
  const norm = s => (s || "").replace(/\s+/g, "").toUpperCase();
  const fmt = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));

  // Textes propres au carnet (le reste vient de i18n.js)
  const X = {
    fr: { share: "Partager Aplomb", share_after: "Ce jour t’a aidé ? Partage Aplomb à quelqu’un", share_txt: "Je fais Aplomb, 5 minutes par jour pour reprendre confiance en soi. Fais le test gratuit :", copied: "Lien copié !", wk: "Semaine", day: "Jour", min: "minutes", rem_eyebrow: "Rappel", rem_h: "Ton rendez-vous quotidien", rem_p: "Choisis l’heure qui te convient : on ajoute un rappel dans l’agenda de ton téléphone pendant 30 jours.", rem_btn: "Ajouter à mon agenda", rem_ok: "Ouvre le fichier téléchargé pour ajouter le rappel à ton agenda.", rem_title: "Aplomb — ton exercice du jour (5 min)", rem_desc: "Ouvre ton carnet Aplomb : {url}", bad: "Ce code ne semble pas correct. Vérifie l’orthographe." },
    en: { share: "Share Aplomb", share_after: "Did today help? Share Aplomb with someone", share_txt: "I’m doing Aplomb, 5 minutes a day to rebuild self-confidence. Take the free test:", copied: "Link copied!", wk: "Week", day: "Day", min: "minutes", rem_eyebrow: "Reminder", rem_h: "Your daily appointment", rem_p: "Pick the time that suits you: we’ll add a reminder to your phone’s calendar for 30 days.", rem_btn: "Add to my calendar", rem_ok: "Open the downloaded file to add the reminder to your calendar.", rem_title: "Aplomb — today’s exercise (5 min)", rem_desc: "Open your Aplomb journal: {url}", bad: "This code doesn’t seem right. Check the spelling." },
    es: { share: "Compartir Aplomb", share_after: "¿Te ha ayudado hoy? Comparte Aplomb con alguien", share_txt: "Estoy haciendo Aplomb, 5 minutos al día para recuperar la confianza. Haz el test gratis:", copied: "¡Enlace copiado!", wk: "Semana", day: "Día", min: "minutos", rem_eyebrow: "Recordatorio", rem_h: "Tu cita diaria", rem_p: "Elige la hora que te venga bien: añadimos un recordatorio en el calendario de tu móvil durante 30 días.", rem_btn: "Añadir a mi calendario", rem_ok: "Abre el archivo descargado para añadir el recordatorio a tu calendario.", rem_title: "Aplomb — tu ejercicio del día (5 min)", rem_desc: "Abre tu cuaderno Aplomb: {url}", bad: "Este código no parece correcto. Revisa la ortografía." },
    it: { share: "Condividi Aplomb", share_after: "Oggi ti è stato utile? Condividi Aplomb con qualcuno", share_txt: "Sto facendo Aplomb, 5 minuti al giorno per ritrovare la fiducia in sé. Fai il test gratuito:", copied: "Link copiato!", wk: "Settimana", day: "Giorno", min: "minuti", rem_eyebrow: "Promemoria", rem_h: "Il tuo appuntamento quotidiano", rem_p: "Scegli l’orario che preferisci: aggiungiamo un promemoria al calendario del telefono per 30 giorni.", rem_btn: "Aggiungi al mio calendario", rem_ok: "Apri il file scaricato per aggiungere il promemoria al calendario.", rem_title: "Aplomb — il tuo esercizio del giorno (5 min)", rem_desc: "Apri il tuo quaderno Aplomb: {url}", bad: "Questo codice non sembra corretto. Controlla l’ortografia." },
    de: { share: "Aplomb teilen", share_after: "Hat dir der Tag geholfen? Teile Aplomb mit jemandem", share_txt: "Ich mache Aplomb — 5 Minuten am Tag für mehr Selbstvertrauen. Mach den kostenlosen Test:", copied: "Link kopiert!", wk: "Woche", day: "Tag", min: "Minuten", rem_eyebrow: "Erinnerung", rem_h: "Dein täglicher Termin", rem_p: "Wähle die passende Uhrzeit: Wir fügen 30 Tage lang eine Erinnerung in den Kalender deines Handys ein.", rem_btn: "Zu meinem Kalender hinzufügen", rem_ok: "Öffne die heruntergeladene Datei, um die Erinnerung zu deinem Kalender hinzuzufügen.", rem_title: "Aplomb — deine Übung des Tages (5 Min.)", rem_desc: "Öffne dein Aplomb-Tagebuch: {url}", bad: "Dieser Code scheint nicht zu stimmen. Prüfe die Schreibweise." }
  };

  // ---- Stockage local ----
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem("aplomb_c_" + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem("aplomb_c_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  // ---- Déchiffrement ----
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function unlock(code) {
    const E = window.APLOMB_ENC;
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(norm(code)), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(E.s), iterations: 250000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(E.i) }, key, b64(E.c));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  let L = i18n.get(), T = I18N[L], XT = X[L], ALL = null, D = null, N = 30, CODE = "";
  let done = store.get("done", []), notes = store.get("notes", {}), dates = store.get("dates", {}), openDay = null, firstVisit = false;

  const weekOf = i => i <= 7 ? 0 : i <= 14 ? 1 : i <= 21 ? 2 : i <= 28 ? 3 : 4;
  const isDone = i => done.includes(i);
  const unlocked = i => i === 1 || isDone(i - 1);
  const current = () => { for (let i = 1; i <= N; i++) if (!isDone(i)) return i; return N; };
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  function streak() {
    const set = new Set(Object.values(dates)); let s = 0; const d = new Date();
    if (!set.has(iso(d))) d.setDate(d.getDate() - 1);
    while (set.has(iso(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }

  function setLang(l) {
    L = l; T = I18N[L]; XT = X[L]; D = ALL ? ALL[L] : null;
    document.documentElement.lang = L;
    document.title = T.app_title;
    document.querySelectorAll("[data-t]").forEach(el => { el.innerHTML = T[el.dataset.t]; });
    document.querySelectorAll("[data-x]").forEach(el => { el.textContent = XT[el.dataset.x]; });
    $("code").placeholder = T.gate_ph;
    $("dNote").placeholder = T.ph_note;
  }

  // ---- Accès ----
  async function tryCode(code, silent) {
    try {
      ALL = await unlock(code);
      CODE = norm(code); store.set("code", CODE);
      if (location.hash) history.replaceState(null, "", location.pathname + location.search); // le code ne reste pas dans l’adresse
      D = ALL[L];
      $("gate").hidden = true; $("app").hidden = false;
      render();
      if (firstVisit) toast(fmt(T.welcome, { code: CODE }) + `<br><button class="btn btn-sm" id="okT">${T.ok}</button>`, 0, () => { $("okT").onclick = () => $("toast").classList.remove("show"); });
      return true;
    } catch (e) {
      if (!silent) $("err").textContent = XT.bad;
      return false;
    }
  }

  async function boot() {
    setLang(L);
    i18n.select($("lang"), l => { setLang(l); if (ALL) { render(); if (openDay) openSheet(openDay); } });
    const fromHash = decodeURIComponent(location.hash.slice(1));
    const saved = store.get("code", "");
    if (fromHash && norm(fromHash) !== saved) firstVisit = true;
    if ((fromHash && await tryCode(fromHash, true)) || (saved && await tryCode(saved, true))) return;
    $("gate").hidden = false;
  }
  $("gateForm").addEventListener("submit", e => { e.preventDefault(); firstVisit = true; tryCode($("code").value); });

  // ---- Rendu ----
  function render() {
    const n = done.length, cur = current(), all = n >= N, W = T.weeks;
    const h = new Date().getHours();
    $("hi").textContent = T.greet[h < 5 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3];
    $("hello").innerHTML = all ? T.hello_all : n === 0 ? T.hello_new : T.hello_back;
    $("sub").textContent = all ? T.sub_all : n === 0 ? T.sub_new : n === 1 ? T.sub_back1 : fmt(T.sub_backN, { n });
    $("ringFg").style.strokeDashoffset = 157.08 * (1 - n / N);
    $("ringTxt").textContent = n + "/" + N;
    $("sDone").textContent = n; $("sStreak").textContent = streak(); $("sLeft").textContent = N - n;

    const d = D[cur - 1];
    $("today").innerHTML = `
      <p class="eyebrow">${all ? T.finished_prog : T.today} · ${XT.wk} ${ROMAN[weekOf(cur)]} · ${W[weekOf(cur)]}</p>
      <div class="big gold-text">${XT.day} ${pad(cur)}</div>
      <h2></h2>
      <p class="meta">${d.m} ${XT.min}</p>
      <span class="btn">${all ? T.b_reread : isDone(cur) ? T.b_review : notes[cur] ? T.b_resume : T.b_start}</span>`;
    $("today").querySelector("h2").textContent = d.t;
    $("today").onclick = () => openSheet(cur);
    $("today").onkeydown = e => { if (e.key === "Enter") openSheet(cur); };

    let html = "";
    W.forEach((name, w) => {
      const days = []; for (let i = 1; i <= N; i++) if (weekOf(i) === w) days.push(i);
      const k = days.filter(isDone).length;
      html += `<div class="wk"><div class="wk-h"><span class="r">${ROMAN[w]}</span><h3>${name}</h3><small>${k}/${days.length}</small></div><div class="tiles">`;
      days.forEach(i => {
        const cls = isDone(i) ? "done" : !unlocked(i) ? "lock" : i === cur ? "cur" : "";
        html += `<button class="tile ${cls}" data-d="${i}" aria-label="${XT.day} ${i}">${i}</button>`;
      });
      html += `</div></div>`;
    });
    $("weeks").innerHTML = html;
    document.querySelectorAll(".tile").forEach(t => t.onclick = () => {
      const i = +t.dataset.d;
      if (unlocked(i)) openSheet(i); else toast(fmt(T.locked, { n: i - 1 }), 2600);
    });
  }

  // ---- Fiche du jour ----
  function openSheet(i) {
    openDay = i; const d = D[i - 1];
    $("dWeek").textContent = `${XT.wk} ${ROMAN[weekOf(i)]} · ${T.weeks[weekOf(i)]}`;
    $("dNum").textContent = XT.day + " " + pad(i);
    $("dTitle").textContent = d.t;
    $("dMin").textContent = d.m + " " + XT.min;
    $("dLesson").textContent = d.l;
    $("dExo").textContent = d.e;
    $("dQ").textContent = d.q;
    $("dNote").value = notes[i] || "";
    $("saved").textContent = "";
    $("prev").disabled = i === 1; $("prev").style.opacity = i === 1 ? .3 : 1;
    const canNext = i < N && unlocked(i + 1);
    $("nxt").disabled = !canNext; $("nxt").style.opacity = canNext ? 1 : .3;
    paintFinish();
    $("sheet").classList.add("open"); $("sheet").scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() { $("sheet").classList.remove("open"); document.body.style.overflow = ""; openDay = null; render(); }
  function paintFinish() {
    const i = openDay, f = $("finish"), g = $("goNext");
    if (isDone(i)) { f.textContent = T.finished; f.classList.add("is-done"); }
    else { f.textContent = T.finish; f.classList.remove("is-done"); }
    if (isDone(i) && i < N) { g.style.display = "flex"; g.textContent = fmt(T.go_next, { n: i + 1 }); } else g.style.display = "none";
    $("shareAfter").style.display = isDone(i) ? "flex" : "none";
  }

  $("close").onclick = closeSheet;
  $("prev").onclick = () => openDay > 1 && openSheet(openDay - 1);
  $("nxt").onclick = () => openDay < N && unlocked(openDay + 1) && openSheet(openDay + 1);
  $("goNext").onclick = () => openSheet(openDay + 1);
  addEventListener("keydown", e => { if (e.key === "Escape" && openDay) closeSheet(); });

  let tSave;
  $("dNote").addEventListener("input", e => {
    clearTimeout(tSave);
    tSave = setTimeout(() => { notes[openDay] = e.target.value; store.set("notes", notes); $("saved").textContent = T.saved; }, 400);
  });

  $("finish").onclick = e => {
    const i = openDay;
    notes[i] = $("dNote").value; store.set("notes", notes);
    if (isDone(i)) return;
    done.push(i); done.sort((a, b) => a - b); store.set("done", done);
    dates[i] = iso(new Date()); store.set("dates", dates);
    burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
    celebrate(i === N ? T.cheer_end : i % 7 === 0 ? T.cheer_week : T.cheers[i % T.cheers.length]);
    paintFinish();
    const canNext = i < N; $("nxt").disabled = !canNext; $("nxt").style.opacity = canNext ? 1 : .3;
  };

  // ---- Rappel quotidien (fichier agenda .ics, 30 jours) ----
  $("remBtn").onclick = () => {
    const [hh, mm] = ($("remTime").value || "20:00").split(":").map(Number);
    const t0 = new Date(); t0.setDate(t0.getDate() + 1); t0.setHours(hh, mm, 0, 0);
    const t1 = new Date(t0.getTime() + 10 * 60000);
    const loc = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
    const now = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const url = location.href.split("#")[0];
    const esc = s => s.replace(/\\/g, "\\\\").replace(/[,;]/g, m => "\\" + m);
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Aplomb//Carnet//FR", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      "UID:aplomb-" + Date.now() + "@aplomb", "DTSTAMP:" + now,
      "DTSTART:" + loc(t0), "DTEND:" + loc(t1),
      "RRULE:FREQ=DAILY;COUNT=30", "SUMMARY:" + esc(XT.rem_title), "DESCRIPTION:" + esc(fmt(XT.rem_desc, { url })), "URL:" + url,
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(XT.rem_title), "TRIGGER:PT0M", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "aplomb-rappel.ics"; document.body.appendChild(a); a.click(); a.remove();
    $("remOk").textContent = XT.rem_ok;
  };

  // ---- Effets ----
  function burst(x, y) {
    for (let k = 0; k < 34; k++) {
      const p = document.createElement("i"); p.className = "p";
      const a = Math.random() * Math.PI * 2, r = 70 + Math.random() * 150;
      p.style.left = x + "px"; p.style.top = y + "px";
      p.style.setProperty("--dx", Math.cos(a) * r + "px"); p.style.setProperty("--dy", Math.sin(a) * r - 40 + "px");
      if (k % 3 === 0) p.style.background = "#C9A86A"; if (k % 4 === 0) { p.style.width = p.style.height = "4px"; }
      document.body.appendChild(p); setTimeout(() => p.remove(), 1200);
    }
  }
  function celebrate(t) {
    $("celebrateTxt").innerHTML = `<span class="gold-text"></span>`; $("celebrateTxt").firstChild.textContent = t;
    $("celebrate").classList.add("show"); setTimeout(() => $("celebrate").classList.remove("show"), 1500);
  }
  let tToast;
  function toast(html, ms, after) {
    clearTimeout(tToast); $("toast").innerHTML = html; $("toast").classList.add("show");
    if (after) after();
    if (ms) tToast = setTimeout(() => $("toast").classList.remove("show"), ms);
  }

  // ---- Outils ----
  $("dl").onclick = () => {
    let txt = T.j_title + "\n\n";
    D.forEach((d, k) => { const i = k + 1; if (notes[i]) txt += `${XT.day.toUpperCase()} ${i} — ${d.t}\n${d.q}\n\n${notes[i]}\n\n————————\n\n`; });
    if (txt.length < 40) return toast(T.j_empty, 2600);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    a.download = T.j_file; document.body.appendChild(a); a.click(); a.remove();
  };
  // ---- Partage : toujours la page de vente publique, jamais le lien privé du carnet ----
  const SITE = new URL("../", location.href).href;
  async function shareSite(btn) {
    const text = XT.share_txt;
    try {
      if (navigator.share) { await navigator.share({ title: "Aplomb", text, url: SITE }); return; }
      await navigator.clipboard.writeText(text + " " + SITE);
      toast(XT.copied, 2000);
    } catch (e) {}
  }
  $("share").onclick = () => shareSite();
  $("shareAfter").onclick = () => shareSite();

  $("install").onclick = () => toast(/iphone|ipad|ipod/i.test(navigator.userAgent) ? T.inst_ios : T.inst_other, 6000);

  // Hors connexion
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

  boot();
})();
