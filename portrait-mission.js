// =====================================================
//  FORMULAIRE « Mission de vie » — questions ouvertes + synthèse (5 langues)
//  Les réponses écrites restent dans le navigateur : rien n'est envoyé.
// =====================================================
(function () {
 const M = {
  fr: {
   step2_eyebrow: "Partie 2 · Toi, avec tes mots",
   step2_h: "Maintenant, parle-moi de toi.",
   step2_p: "Quelques mots suffisent. Plus tu es sincère, plus ton portrait sera juste.",
   open: [
    ["Qu’est-ce qui te fait perdre la notion du temps ?", "ex. dessiner, aider un ami, coder, cuisiner…"],
    ["Qu’est-ce que les gens te demandent souvent ?", "ex. des conseils, d’organiser, d’écouter…"],
    ["Quelle injustice ou quel problème te touche le plus ?", "ex. la solitude des personnes âgées, le harcèlement…"],
    ["Si tu ne pouvais pas échouer, que tenterais-tu ?", "ex. ouvrir ma boutique, partir vivre au Japon…"]
   ],
   optional: "Facultatif",
   see: "Voir mon portrait",
   mission_eyebrow: "Ta mission de vie",
   verb: { L: "Inspirer et construire", D: "Relier et prendre soin", H: "Comprendre et transmettre", F: "Créer et ouvrir des chemins" },
   synth: "{verb}. Ton don, {gift}, mis au service de ce qui te touche : {cause}.",
   synth_g: "{verb}. Ton don, {gift}, est la clé de ta mission.",
   synth_c: "{verb}, pour agir sur ce qui te touche : {cause}.",
   synth_short: "{verb} — en suivant ce qui t’anime vraiment.",
   gift_def: "tes talents", cause_def: "ce qui compte pour toi",
   lbl_flow: "Ce qui t’anime", lbl_gift: "Ton don", lbl_cause: "Ta cause", lbl_dream: "Ton rêve",
   dream_line: "Ton rêve, « {dream} », n’est pas un caprice : c’est une boussole. Le premier pas est souvent plus petit qu’on ne le croit.",
   next_t: "Ton prochain pas (cette semaine)",
   next: {
    L: "Choisis UN projet et annonce à une personne de confiance ce que tu vas faire d’ici 7 jours. Le dire rend la chose réelle.",
    D: "Dis non une fois cette semaine, gentiment mais clairement, à une demande qui ne te convient pas. Observe : rien ne s’écroule.",
    H: "Fais une chose à 80 % au lieu de 100 % — envoie-la, publie-la, dis-la. L’action t’apprendra plus que la réflexion.",
    F: "Choisis UNE idée parmi toutes les tiennes et consacre-lui 20 minutes par jour pendant 7 jours. Sans te comparer à personne."
   },
   print: "Imprimer / garder mon portrait"
  },
  en: {
   step2_eyebrow: "Part 2 · You, in your own words",
   step2_h: "Now, tell me about you.",
   step2_p: "A few words are enough. The more honest you are, the truer your portrait will be.",
   open: [
    ["What makes you lose track of time?", "e.g. drawing, helping a friend, coding, cooking…"],
    ["What do people often ask you for?", "e.g. advice, organising, listening…"],
    ["Which injustice or problem moves you most?", "e.g. loneliness of older people, bullying…"],
    ["If you couldn’t fail, what would you try?", "e.g. opening my shop, moving to Japan…"]
   ],
   optional: "Optional",
   see: "See my portrait",
   mission_eyebrow: "Your life mission",
   verb: { L: "Inspire and build", D: "Connect and care", H: "Understand and pass it on", F: "Create and open new paths" },
   synth: "{verb}. Your gift, {gift}, put to work for what moves you: {cause}.",
   synth_g: "{verb}. Your gift, {gift}, is the key to your mission.",
   synth_c: "{verb}, to act on what moves you: {cause}.",
   synth_short: "{verb} — by following what truly drives you.",
   gift_def: "your talents", cause_def: "what matters to you",
   lbl_flow: "What drives you", lbl_gift: "Your gift", lbl_cause: "Your cause", lbl_dream: "Your dream",
   dream_line: "Your dream, “{dream}”, isn’t a whim: it’s a compass. The first step is often smaller than you think.",
   next_t: "Your next step (this week)",
   next: {
    L: "Choose ONE project and tell someone you trust what you’ll do within 7 days. Saying it makes it real.",
    D: "Say no once this week, kindly but clearly, to a request that doesn’t suit you. Notice: nothing falls apart.",
    H: "Do one thing at 80% instead of 100% — send it, post it, say it. Action will teach you more than thinking.",
    F: "Pick ONE of your many ideas and give it 20 minutes a day for 7 days. Without comparing yourself to anyone."
   },
   print: "Print / keep my portrait"
  },
  es: {
   step2_eyebrow: "Parte 2 · Tú, con tus palabras",
   step2_h: "Ahora, háblame de ti.",
   step2_p: "Bastan unas palabras. Cuanto más sincero/a seas, más fiel será tu retrato.",
   open: [
    ["¿Qué te hace perder la noción del tiempo?", "ej. dibujar, ayudar a un amigo, programar, cocinar…"],
    ["¿Qué te piden a menudo los demás?", "ej. consejos, que organices, que escuches…"],
    ["¿Qué injusticia o problema te toca más?", "ej. la soledad de los mayores, el acoso…"],
    ["Si no pudieras fracasar, ¿qué intentarías?", "ej. abrir mi tienda, irme a vivir a Japón…"]
   ],
   optional: "Opcional",
   see: "Ver mi retrato",
   mission_eyebrow: "Tu misión de vida",
   verb: { L: "Inspirar y construir", D: "Unir y cuidar", H: "Comprender y transmitir", F: "Crear y abrir caminos" },
   synth: "{verb}. Tu don, {gift}, al servicio de lo que te toca: {cause}.",
   synth_g: "{verb}. Tu don, {gift}, es la clave de tu misión.",
   synth_c: "{verb}, para actuar sobre lo que te toca: {cause}.",
   synth_short: "{verb} — siguiendo lo que de verdad te mueve.",
   gift_def: "tus talentos", cause_def: "lo que te importa",
   lbl_flow: "Lo que te mueve", lbl_gift: "Tu don", lbl_cause: "Tu causa", lbl_dream: "Tu sueño",
   dream_line: "Tu sueño, «{dream}», no es un capricho: es una brújula. El primer paso suele ser más pequeño de lo que crees.",
   next_t: "Tu próximo paso (esta semana)",
   next: {
    L: "Elige UN proyecto y cuéntale a alguien de confianza lo que harás en 7 días. Decirlo lo hace real.",
    D: "Di que no una vez esta semana, con amabilidad pero con claridad, a algo que no te convenga. Observa: nada se derrumba.",
    H: "Haz algo al 80 % en vez de al 100 % — envíalo, publícalo, dilo. La acción te enseñará más que la reflexión.",
    F: "Elige UNA de tus muchas ideas y dedícale 20 minutos al día durante 7 días. Sin compararte con nadie."
   },
   print: "Imprimir / guardar mi retrato"
  },
  it: {
   step2_eyebrow: "Parte 2 · Tu, con le tue parole",
   step2_h: "Ora parlami di te.",
   step2_p: "Bastano poche parole. Più sei sincero/a, più il tuo ritratto sarà fedele.",
   open: [
    ["Cosa ti fa perdere la cognizione del tempo?", "es. disegnare, aiutare un amico, programmare, cucinare…"],
    ["Cosa ti chiedono spesso gli altri?", "es. consigli, di organizzare, di ascoltare…"],
    ["Quale ingiustizia o problema ti tocca di più?", "es. la solitudine degli anziani, il bullismo…"],
    ["Se non potessi fallire, cosa tenteresti?", "es. aprire il mio negozio, trasferirmi in Giappone…"]
   ],
   optional: "Facoltativo",
   see: "Vedi il mio ritratto",
   mission_eyebrow: "La tua missione di vita",
   verb: { L: "Ispirare e costruire", D: "Unire e prendersi cura", H: "Capire e trasmettere", F: "Creare e aprire strade" },
   synth: "{verb}. Il tuo dono, {gift}, al servizio di ciò che ti tocca: {cause}.",
   synth_g: "{verb}. Il tuo dono, {gift}, è la chiave della tua missione.",
   synth_c: "{verb}, per agire su ciò che ti tocca: {cause}.",
   synth_short: "{verb} — seguendo ciò che ti anima davvero.",
   gift_def: "i tuoi talenti", cause_def: "ciò che conta per te",
   lbl_flow: "Ciò che ti anima", lbl_gift: "Il tuo dono", lbl_cause: "La tua causa", lbl_dream: "Il tuo sogno",
   dream_line: "Il tuo sogno, «{dream}», non è un capriccio: è una bussola. Il primo passo è spesso più piccolo di quanto pensi.",
   next_t: "Il tuo prossimo passo (questa settimana)",
   next: {
    L: "Scegli UN progetto e di’ a una persona di fiducia cosa farai entro 7 giorni. Dirlo lo rende reale.",
    D: "Di’ di no una volta questa settimana, con gentilezza ma chiaramente, a una richiesta che non ti va. Noterai: non crolla nulla.",
    H: "Fai una cosa all’80% invece che al 100% — inviala, pubblicala, dilla. L’azione ti insegnerà più della riflessione.",
    F: "Scegli UNA delle tue tante idee e dedicale 20 minuti al giorno per 7 giorni. Senza confrontarti con nessuno."
   },
   print: "Stampa / conserva il mio ritratto"
  },
  de: {
   step2_eyebrow: "Teil 2 · Du, in deinen Worten",
   step2_h: "Jetzt erzähl mir von dir.",
   step2_p: "Ein paar Worte reichen. Je ehrlicher du bist, desto treffender wird dein Porträt.",
   open: [
    ["Wobei vergisst du die Zeit?", "z. B. zeichnen, einem Freund helfen, programmieren, kochen…"],
    ["Worum bitten dich andere oft?", "z. B. um Rat, ums Organisieren, ums Zuhören…"],
    ["Welche Ungerechtigkeit oder welches Problem berührt dich am meisten?", "z. B. Einsamkeit älterer Menschen, Mobbing…"],
    ["Wenn du nicht scheitern könntest, was würdest du wagen?", "z. B. meinen Laden eröffnen, nach Japan ziehen…"]
   ],
   optional: "Optional",
   see: "Mein Porträt ansehen",
   mission_eyebrow: "Deine Lebensaufgabe",
   verb: { L: "Inspirieren und aufbauen", D: "Verbinden und füreinander da sein", H: "Verstehen und weitergeben", F: "Erschaffen und neue Wege öffnen" },
   synth: "{verb}. Deine Gabe, {gift}, im Dienst dessen, was dich berührt: {cause}.",
   synth_g: "{verb}. Deine Gabe, {gift}, ist der Schlüssel zu deiner Aufgabe.",
   synth_c: "{verb} — um etwas zu bewegen bei dem, was dich berührt: {cause}.",
   synth_short: "{verb} — indem du dem folgst, was dich wirklich antreibt.",
   gift_def: "deine Talente", cause_def: "dem, was dir wichtig ist",
   lbl_flow: "Was dich antreibt", lbl_gift: "Deine Gabe", lbl_cause: "Dein Anliegen", lbl_dream: "Dein Traum",
   dream_line: "Dein Traum, „{dream}“, ist keine Laune: Er ist ein Kompass. Der erste Schritt ist oft kleiner, als du denkst.",
   next_t: "Dein nächster Schritt (diese Woche)",
   next: {
    L: "Wähle EIN Projekt und sag einer Vertrauensperson, was du in 7 Tagen tun wirst. Es auszusprechen macht es real.",
    D: "Sag diese Woche einmal Nein — freundlich, aber klar — zu einer Bitte, die dir nicht passt. Du wirst sehen: Nichts bricht zusammen.",
    H: "Mach eine Sache zu 80 % statt zu 100 % — schick sie ab, veröffentliche sie, sprich sie aus. Handeln lehrt dich mehr als Grübeln.",
    F: "Wähle EINE deiner vielen Ideen und widme ihr 7 Tage lang 20 Minuten täglich. Ohne dich mit anderen zu vergleichen."
   },
   print: "Porträt drucken / behalten"
  }
 };
 for (const l in M) Object.assign(window.PORTRAIT[l], { m: M[l] });
})();
