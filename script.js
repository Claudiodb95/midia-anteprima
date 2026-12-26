/* Midia, prototipo finale. Comportamenti dimostrativi: menu, assistente (pagina e finestra), filtri, modulo contatti, cookie. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const par = new URLSearchParams(location.search);
/* Movimento: curve e durate sono in sistema.md, sezione 12. Con il movimento ridotto non parte niente. */
const CALMO = matchMedia('(prefers-reduced-motion: reduce)');
const entra = (el, { x = 0, y = 10, dopo = 0, ms = 220, da = 0 } = {}) => { if (el && el.animate && !CALMO.matches) el.animate([{ opacity: da, transform: `translate(${x}px, ${y}px)` }, { opacity: 1, transform: 'none' }], { duration: ms, delay: dopo, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' }); };
/* Quando un elemento entra nello schermo. Prima di allora resta com'è: visibile, senza classi */
const quandoSiVede = (els, fai) => { if (!els.length || CALMO.matches || !('IntersectionObserver' in window)) return; const io = new IntersectionObserver(v => { const ora = v.filter(x => x.isIntersecting).map(x => x.target); ora.forEach(x => io.unobserve(x)); if (ora.length) fai(ora); }); els.forEach(x => io.observe(x)); return io; };
window.midiaMoto = { entra, quandoSiVede };
const ICO = {"tel":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 3.500h3.500l1.800 4.700-2.300 1.700a12 12 0 0 0 6.100 6.100l1.700-2.300 4.700 1.800V19a2 2 0 0 1-2.200 2C10.600 20.400 3.600 13.400 3 5.700A2 2 0 0 1 5 3.500z\"/></svg>","posta":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M4 7.500l8 6 8-6\"/></svg>","ok":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.300l2.700 2.700L16 9.500\"/></svg>","info":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5.500M12 7.600v.1\"/></svg>","freccia":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5\"/></svg>","chiudi":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>","lavoro":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"7.500\" width=\"18\" height=\"12\" rx=\"2.500\"/><path d=\"M8.500 7.500V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.500M3 12.500h18\"/></svg>","formazione":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 6.500C10 5 7 4.500 3.500 4.800v13.400c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.400\"/></svg>","imprese":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4.500 20.500V5.500a1.500 1.500 0 0 1 1.500-1.500h7a1.500 1.500 0 0 1 1.500 1.500v15M14.500 10h3.500a1.500 1.500 0 0 1 1.500 1.500v9M3 20.500h18M8 8h3M8 12h3M8 16h3\"/></svg>","consulenza":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 17.500h6M10 20.500h4M8.700 14.800a6 6 0 1 1 6.600 0c-.5.4-.8 1-.8 1.700v1H9.500v-1c0-.7-.3-1.300-.8-1.700z\"/></svg>"};

/* Menu del telefono */
$$('.testata, .pan').forEach(t => {
  const b = $('.apri', t), m = $('.menu, .pan-menu', t); if (!b || !m) return;
  const set = o => { m.hidden = !o; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Chiudi il menu' : 'Apri il menu'); };
  b.onclick = () => set(m.hidden);
  t.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) { set(false); b.focus(); } });
});

/* Le parole dei corsi: un posto solo per sito, assistente, anteprime del pannello, email e locandina (sistema.md, sezione 19).
   Le pagine scritte a mano usano le stesse parole: lo controlla verifica.mjs */
const GIORNO = d => { const [a, m, g] = d.split('-').map(Number); return `${g} ${['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][m - 1]} ${a}`; };
const PAROLE = window.midiaParole = {
  modo: { aula: 'In aula', fad: 'Online', mista: 'In aula e online' },
  /* Per lo staff ogni stato ha il suo nome. Chi visita il sito legge invece «frase» */
  stati: { raccolta_adesioni: 'Date da decidere', iscrizioni_aperte: 'Iscrizioni aperte', iscrizioni_chiuse: 'Iscrizioni chiuse', in_corso: 'In corso', terminato: 'Terminato' },
  aperto: s => s === 'raccolta_adesioni' || s === 'iscrizioni_aperte',
  frase: (stato, inizio) => !PAROLE.aperto(stato) ? PAROLE.stati[stato] : inizio ? `Puoi iscriverti. Inizia il ${GIORNO(inizio)}` : 'Puoi iscriverti. Ti diciamo noi quando inizia',
  inizio: d => d ? `Inizia il ${GIORNO(d)}` : 'Date da decidere',
  /* [parola, riga sotto]. finanziato: sì o no, programma: il nome */
  costo: (finanziato, programma) => !finanziato ? ['A pagamento', 'Chiedi il costo alla segreteria'] : /voucher/i.test(programma) ? ['Con voucher', PAROLE.sigle.voucher] : ['Gratuito', /\bgol\b/i.test(programma) ? 'Lo paga il programma GOL' : programma ? 'Lo paga: ' + programma : ''],
  costoRiga: (finanziato, programma) => { const [a, b] = PAROLE.costo(finanziato, programma); return finanziato ? [a, b].filter(Boolean).join('. ').replace(/\.?$/, '.') : `${a}: chiedi il costo alla segreteria.`; },
  sigle: { GOL: 'GOL è il programma nazionale che aiuta a entrare o rientrare nel lavoro.', ICDL: 'ICDL è la «patente» del computer: un certificato che dimostra che lo sai usare.', EQF: 'EQF è la scala europea dei titoli di studio: va da 1 a 8.', SAI: 'SAI e CAS sono centri che accolgono richiedenti asilo e rifugiati.', voucher: 'Il voucher è un buono della Regione Calabria: può pagare il corso quando il bando è aperto.' },
  /* Le righe che spiegano le sigle presenti in un testo */
  spiega: testo => ['GOL', 'ICDL', 'EQF', 'SAI'].filter(k => new RegExp('\\b' + k + '\\b').test(testo)).map(k => PAROLE.sigle[k]) };

/* Il portale è solo per maggiorenni (decisione di Claudio, 23/12/2026). Una pagina sola per la pre-iscrizione e per «Trova il tuo percorso»: contatti, nessun modulo.
   h: livello del titolo, id e altro: attributi del titolo, dati: vero se la persona aveva già scritto qualcosa */
window.midiaSede = ({ h = 'h2', attr = '', dati = false, apre = '', dice = '' } = {}) => `<${h} ${attr} tabindex="-1">Se hai meno di 18 anni, ti iscrivi in sede</${h}><div class="pila in-sede"><p>Vieni in segreteria con un genitore o un tutore, oppure chiamaci.</p>${dati ? '<p>Nome, telefono e codice fiscale che hai scritto non sono stati salvati.</p>' : ''}<ul class="recapiti-s"><li>Via Lissania 22, 88046 Lamezia Terme (CZ)<br><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Via%20Lissania%2022%2C%2088046%20Lamezia%20Terme%20(CZ)" target="_blank" rel="noopener noreferrer" data-arriva="Via Lissania 22, 88046 Lamezia Terme (CZ)">Come arrivare</a></li><li>Telefono: <a href="tel:+390968200150">0968 200150</a></li><li>Email: <a href="mailto:info@midia.it">info@midia.it</a></li></ul><div class="azioni"><a class="btn" href="tel:+390968200150">Chiama la segreteria</a><a class="btn btn-2" href="catalogo.html"${apre}>Guarda i corsi${dice}</a></div></div>`;

/* Testata della home: le quattro scelte sono link veri. Qui diventano pulsanti: cambiano colore, foto e frase, e al posto della riga compare il pulsante blu.
   La scelta non si salva e non va nell'indirizzo. Con Ctrl, Maiusc o il tasto centrale restano link */
const ap = $('.apertura');
if (ap) {
  const voci = $$('[data-viva]', ap), box = $('.tondo', ap), blu = document.createElement('a'), foto = v => `img/${v.dataset.foto}-${innerWidth < 640 ? 800 : 1600}.webp`;
  const scegli = async v => {
    if (v.getAttribute('aria-pressed') === 'true') return;
    voci.forEach(x => x.setAttribute('aria-pressed', x === v)); ap.className = 'apertura a-' + v.dataset.viva;
    $('.intro', ap).textContent = v.dataset.frase; blu.className = 'btn'; blu.textContent = v.dataset.azione; blu.href = v.getAttribute('href'); if (!blu.isConnected) $('.azioni', ap).replaceChildren(blu);
    const i = new Image(); i.alt = v.dataset.alt; i.style.objectPosition = v.dataset.pos; i.src = foto(v); try { await i.decode(); } catch { /* la foto arriva dopo */ }
    if (v.getAttribute('aria-pressed') !== 'true') return;
    $$('img', box).slice(0, -1).forEach(x => x.remove()); i.className = 'arriva'; box.append(i); i.onanimationend = () => $$('img', box).forEach(x => x !== box.lastElementChild && x.remove());
  };
  voci.forEach(v => { v.setAttribute('role', 'button'); v.setAttribute('aria-pressed', 'false');
    v.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); scegli(v); };
    v.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); scegli(v); } }; });
  addEventListener('load', () => setTimeout(async () => { for (const v of voci) { const i = new Image(); i.src = foto(v); try { await i.decode(); } catch { /* si carica alla scelta */ } } }, 600));
}

/* La luna che cresce: avanza mentre si scorre, senza fermare lo scorrimento e senza tornare indietro.
   Chi tocca un anno comanda lui: da lì non avanza più da sola. Con il movimento ridotto ci sono solo i pulsanti */
const storia = $('.storia');
if (storia) {
  const anni = $$('.anni-s > li', storia), fase = $('.fase', storia), g = document.createElement('div'), dici = document.createElement('p'); let ora = -1;
  const anno = n => { if (n === ora) return; const prima = ora; ora = n; anni.forEach((x, i) => x.classList.toggle('vista-s', i === n)); $$('button', g).forEach((b, i) => b.setAttribute('aria-pressed', i === n)); fase.style.setProperty('--f', anni[n].dataset.f); fase.classList.toggle('cresce', n < anni.length - 1); if (prima >= 0) entra(anni[n], { y: 14, ms: 450 }); };
  g.className = 'scelte'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Scegli un anno'); dici.className = 'solo-lettore'; dici.setAttribute('role', 'status');
  const segui = () => { const r = storia.getBoundingClientRect(), p = 1 - (r.top + r.height / 2) / innerHeight, n = [.27, .35, .43].filter(x => p > x).length; if (n > ora) anno(n); if (ora === anni.length - 1) ferma(); };
  const ferma = () => removeEventListener('scroll', segui);
  anni.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'scelta'; b.textContent = $('b', x).textContent; b.onclick = () => { ferma(); anno(i); dici.textContent = x.textContent; setTimeout(() => dici.textContent = '', 4000); }; g.append(b); });
  $('.anni-s', storia).after(g, dici); storia.classList.add('viva'); anno(0);
  if (!CALMO.matches) { addEventListener('scroll', segui, { passive: true }); segui(); }
}

/* ---------- Trova il tuo percorso ----------
   Un solo motore per la pagina, la finestra del simbolo Midia e la prova nel pannello. Le domande vengono da una configurazione:
   quella pubblicata dal pannello (nel prototipo resta in questo browser) oppure ORIGINALE. Niente intelligenza artificiale.
   Le risposte restano in memoria: mai salvate, inviate o messe nell'indirizzo. */
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ALTRO = 'altro', MAX_D = 6;
/* Dal catalogo. x: parole delle schede, per la casella aperta */
const C = [
  { id: 'facilitatore', t: 'Facilitatore linguistico e di accompagnamento', h: 'corso.html', a: 'Servizi alla persona', prog: 'GOL', f: PAROLE.costoRiga(1, 'GOL'), o: 1, p: 1, k: 'lavoro', l: 'Se cerchi lavoro', per: 'per chi cerca lavoro', x: "accogliere orientare accompagnare persone straniere nell'accesso ai servizi, mediatori, mediazione, facilitazione linguistica, pratiche amministrative, qualifica professionale" },
  { id: 'icdl', t: 'ICDL Base', h: 'corso-icdl.html', a: 'Informatica', prog: 'GOL', f: PAROLE.costoRiga(1, 'GOL'), p: 1, k: 'lavoro', l: 'Se cerchi lavoro', per: 'per chi cerca lavoro', x: 'competenze digitali, certificazione ICDL AICA, computer, servizi online, elaborazione testi, fogli di calcolo' },
  { id: 'pcacademy', t: 'PCAcademy Gymnasium — la tua palestra del computer', h: 'corso-pcacademy.html', a: 'Informatica', prog: '', f: PAROLE.costoRiga(0), p: 1, k: 'formazione', l: 'Per tutti', per: 'per tutti', x: 'PC, tablet, smartphone, dispositivi, strumenti digitali, SPID, PEC, firma elettronica' },
  { id: 'excel', t: 'Advanced Excel', h: 'corso-excel.html', a: 'Informatica', prog: 'Voucher formazione continua', f: PAROLE.costoRiga(1, 'Voucher formazione continua'), p: 0, k: 'imprese', l: 'Per le imprese', per: 'per le imprese', x: 'Excel avanzato, funzioni avanzate, tabelle pivot, analisi dati, automazioni, report' }];
const S = {
  sl: ['lavoro', 'Servizi al lavoro e Programma GOL', 'Orientamento, accompagnamento al lavoro e informazioni sul Programma GOL.', 'servizi-al-lavoro.html'],
  lg: ['lavoro', 'Tirocini Lavoro Giovani Calabria', 'Tirocini in aziende calabresi per chi ha meno di 35 anni: potresti partecipare se risiedi in Calabria e rientri nel Programma GOL. La segreteria verifica con te i requisiti.', 'servizi-al-lavoro.html'],
  vf: ['formazione', 'Vuoi formarti?', 'Corsi accreditati, qualifiche professionali e certificazioni.', 'vuoi-formarti.html'],
  tc: ['formazione', 'Test Center AICA', 'Esami delle certificazioni informatiche AICA nella nostra sede di Lamezia Terme.', 'test-center-aica.html'],
  hi: ['consulenza', "Hai un'idea?", "Ti aiutiamo a trasformare un'idea in un progetto d'impresa e a cercare le opportunità di finanziamento.", 'hai-un-idea.html'],
  co: ['consulenza', 'Consulenza', "Piano d'impresa, agevolazioni, organizzazione e qualità: percorsi su misura per imprese e nuove attività.", 'consulenza.html'],
  im: ['imprese', 'Imprese', 'Tirocini, formazione continua per chi lavora in azienda e consulenza.', 'imprese.html'] };
const GOL = { si: "Con la NASpI, la DIS-COLL o l'iscrizione a un Centro per l'impiego potresti accedere ai corsi gratuiti del Programma GOL. La segreteria verifica con te i requisiti.", non_so: "Se ricevi la NASpI o la DIS-COLL o sei iscritto a un Centro per l'impiego, potresti accedere ai corsi gratuiti del Programma GOL: la segreteria ti aiuta a verificarlo.", no: "I corsi del Programma GOL sono per chi vi accede tramite un Centro per l'impiego: se sei disoccupato potresti iscriverti. La segreteria ti spiega come." };

/* Una risposta: t testo, serv/corsi/aree/prog = cosa propone, tutti = tutti i corsi adatti, niente = va bene che non proponga nulla,
   parole = per riconoscerla nella casella aperta, frase = da mostrare nel risultato, sola = esclude le altre.
   Regole fisse, che il pannello mostra e non cambia: minore (si iscrive in sede), gol (apre i corsi GOL), imprese (vede i corsi per le imprese) */
const R = (id, t, x = {}) => ({ id, t, aree: [], prog: [], corsi: [], serv: [], parole: '', frase: '', ...x });
/* Una domanda: piu = più caselle, aperta = casella aperta, chi = chi la vede, peso = quanto conta nella scelta del servizio (3 se manca) */
const TUTTI = { modo: 'tutti', r: {} }, PERSONE = { modo: 'tranne', r: { situazione: ['azienda'] } };
const ORIGINALE = { domande: [
  { id: 'situazione', t: 'Qual è la tua situazione?', aiuto: '', piu: 0, aperta: 1, chi: TUTTI, peso: 2, r: [
    R('cerco', 'Cerco lavoro', { serv: ['sl'], parole: 'disoccupato, disoccupata, inoccupato, senza lavoro' }),
    R('perso', 'Ho perso il lavoro da poco', { serv: ['sl'], parole: 'licenziato, licenziata, licenziamento, contratto scaduto' }),
    R('lavoro', 'Lavoro già e voglio crescere', { serv: ['vf'], parole: 'dipendente, assunto, assunta' }),
    R('cambio', 'Voglio cambiare lavoro', { serv: ['sl', 'vf'], parole: 'cambiare lavoro, cambiare mestiere' }),
    R('studio', 'Sto ancora studiando', { serv: ['vf'], parole: 'studente, studentessa, scuola, università' }),
    R('idea', "Ho un'idea d'impresa", { serv: ['hi'], parole: "idea, mettermi in proprio, aprire un'attività" }),
    R('azienda', "Sono un'azienda", { serv: ['im'], imprese: 1, parole: 'azienda, ditta, impresa, negozio, titolare, imprenditore, imprenditrice' })] },
  { id: 'gol', t: 'Quale di queste vale per te?', aiuto: '', piu: 1, aperta: 0, chi: { modo: 'solo', r: { situazione: ['cerco', 'perso'] } }, r: [
    R('naspi', 'Ricevo la NASpI o la DIS-COLL', { prog: ['GOL'], gol: 1, frase: GOL.si }),
    R('cpi', "Sono iscritto a un Centro per l'impiego", { prog: ['GOL'], gol: 1, frase: GOL.si }),
    R('nessuna', 'Nessuna delle due', { niente: 1, sola: 1, frase: GOL.no }),
    R('nonso', 'Non so', { prog: ['GOL'], gol: 1, sola: 1, frase: GOL.non_so })] },
  { id: 'idea', t: 'A che punto è la tua idea?', aiuto: '', piu: 0, aperta: 1, chi: { modo: 'solo', r: { situazione: ['idea'] } }, r: [
    R('solo-idea', "È solo un'idea", { serv: ['hi'] }), R('progetto', 'Ho già un progetto', { serv: ['hi', 'co'], parole: "piano d'impresa, business plan" }), R('aperta', "Ho già aperto l'attività", { serv: ['co'], parole: 'partita iva' })] },
  { id: 'bisogno', t: 'Di cosa ha bisogno la tua azienda?', aiuto: '', piu: 1, aperta: 1, chi: { modo: 'solo', r: { situazione: ['azienda'] } }, r: [
    R('tirocinanti', 'Tirocinanti', { serv: ['im'], parole: 'tirocinio, stage, stagista, personale, assumere' }),
    R('formazione', 'Formazione per chi lavora con noi', { prog: ['Voucher formazione continua'], serv: ['im'], parole: 'corso, dipendenti, formare, voucher', frase: 'Alcuni corsi per le imprese possono essere finanziati: la segreteria verifica con te come.' }),
    R('agevolazioni', 'Agevolazioni e finanziamenti', { serv: ['co'], parole: 'bando, contributo, fondi, finanziamento, agevolazione' }),
    R('qualita', 'Organizzazione e qualità', { serv: ['co'], parole: 'marketing, sicurezza, organizzazione, qualità, ISO' })] },
  /* L'età si chiede solo a chi può fare i tirocini Lavoro Giovani Calabria */
  { id: 'eta', t: 'Quanti anni hai?', aiuto: '', piu: 0, aperta: 0, fissa: 1, chi: { modo: 'solo', r: { situazione: ['cerco', 'perso', 'studio'] } }, r: [
    R('minore', 'Meno di 18', { niente: 1, minore: 1 }), R('18_29', '18-29', { niente: 1 }), R('30_35', '30-35', { niente: 1 }), R('over_35', 'Più di 35', { niente: 1 })] },
  { id: 'calabria', t: 'Vivi in Calabria?', aiuto: '', piu: 0, aperta: 0, peso: 1, chi: { modo: 'solo', r: { situazione: ['cerco', 'perso', 'studio'], eta: ['18_29', '30_35'] } }, r: [
    R('si', 'Sì', { serv: ['lg'] }), R('no', 'No', { niente: 1 })] },
  { id: 'vuoi', t: 'Cosa vuoi ottenere?', aiuto: '', piu: 1, aperta: 1, chi: PERSONE, r: [
    R('qualifica', 'Una qualifica professionale', { corsi: ['facilitatore'], serv: ['vf'], parole: 'qualifica, attestato, diploma' }),
    R('computer', 'Imparare a usare il computer', { corsi: ['pcacademy'], aree: ['Informatica'], parole: 'computer, internet, telefono, posta elettronica, email' }),
    R('certificazione', 'Una certificazione informatica', { corsi: ['icdl'], serv: ['tc'], parole: 'patente europea, ECDL, certificazione, esame' }),
    R('tirocinio', 'Un tirocinio', { serv: ['lg', 'sl'], parole: 'tirocinio, stage' }),
    R('trovare', 'Aiuto per trovare lavoro', { serv: ['sl'], parole: "curriculum, colloquio, trovare lavoro, cerco lavoro, centro per l'impiego, GOL, orientamento" }),
    R('nonso', 'Non lo so ancora', { niente: 1, sola: 1 })] },
  { id: 'interessa', t: 'Cosa ti interessa?', aiuto: '', piu: 1, aperta: 1, areeAuto: 1, chi: PERSONE, r: [R('nonso', 'Non lo so ancora', { tutti: 1, sola: 1 })] }] };
/* Esempio del prototipo: una domanda nuova, aggiunta dal pannello e pubblicata */
const NUOVA_D = { id: 'imparare', t: 'Cosa serve imparare a chi lavora con voi?', aiuto: '', piu: 1, aperta: 1, chi: { modo: 'solo', r: { bisogno: ['formazione'] } }, r: [
  R('excel', "Usare meglio Excel", { corsi: ['excel'], parole: 'excel, tabelle, dati' }), R('altre', 'Altre competenze', { serv: ['im'] })] };
const copiaDi = x => JSON.parse(JSON.stringify(x)), originale = () => copiaDi(ORIGINALE), conNuova = () => { const c = originale(); c.domande.splice(4, 0, copiaDi(NUOVA_D)); return c; };

/* Il catalogo di adesso: nel prototipo tiene conto dei corsi tolti in «Corsi» del pannello */
const catalogo = () => { let s; try { s = JSON.parse(sessionStorage.getItem('midia-corsi')); } catch { /* solo prototipo */ } return C.filter(c => !s?.fuori?.[c.id]); };
const aree = (L = catalogo()) => [...new Set(L.map(c => c.a))].sort((x, y) => x.localeCompare(y, 'it'));
/* Regole fisse: corsi per le imprese solo alle aziende, corsi GOL solo a chi risponde di poterci entrare o «Non so» */
const adatti = segnate => { const im = segnate.some(r => r.imprese), gol = segnate.some(r => r.gol); return catalogo().filter(c => !c.p === im && (gol || c.prog !== 'GOL')); };
const areaR = a => R('area:' + a, a, { aree: [a], auto: 1 });
/* Le risposte di una domanda. «Cosa ti interessa?» prende le aree dai corsi sul sito */
const risposteDi = (d, segnate) => d.areeAuto ? [...aree(segnate && adatti(segnate)).map(areaR), ...d.r.filter(r => r.t.trim())] : d.r.filter(r => r.t.trim());
/* Una domanda o una risposta ancora senza testo non si mostra */
const accese = conf => conf.domande.filter(d => !d.spenta && d.t.trim() && (d.aperta || d.areeAuto || d.r.some(r => r.t.trim())));
const laVede = (d, a) => { const v = Object.entries(d.chi.r).filter(([, x]) => x.length), si = ([k, x]) => !!a[k] && x.some(i => a[k].r.includes(i)); return d.chi.modo === 'tutti' || (d.chi.modo === 'solo' ? v.length > 0 && v.every(si) : !v.some(si)); };

/* Dalla prima domanda in poi: tiene le risposte che valgono ancora, dice qual è la prossima domanda.
   Se si cambia una risposta, quelle delle domande che non servono più cadono da sole */
function strada(conf, a) {
  const fatte = [], pulite = {}, segnate = [];
  for (const d of accese(conf)) {
    if (!laVede(d, pulite)) continue;
    const o = risposteDi(d, segnate), x = a[d.id], r = x ? x.r.filter(i => (i === ALTRO && d.aperta) || o.some(y => y.id === i)) : [];
    if (!r.length) return { fatte, pulite, segnate, ora: d, opzioni: o };
    const scelte = o.filter(y => r.includes(y.id)); pulite[d.id] = { ...x, r }; segnate.push(...scelte); fatte.push({ d, a: pulite[d.id], scelte });
    if (scelte.some(y => y.minore)) return { fatte, pulite, segnate, ora: null, minore: true };
  }
  return { fatte, pulite, segnate, ora: null };
}
/* Prova tutte le strade possibili, partendo dalle risposte già date. Serve a «Domanda 2 di 5» e ai controlli del pannello.
   Le risposte che non cambiano le domande dopo contano come una sola */
function strade(conf, date = {}) {
  const D = accese(conf), usate = {}; D.forEach(d => d.chi.modo !== 'tutti' && Object.entries(d.chi.r).forEach(([k, x]) => x.forEach(i => ((usate[k] ??= {})[i] ??= []).push(d.id))));
  const rami = d => {
    const tutte = [...risposteDi(d).map(r => [r.id, r]), ...(d.aperta ? [[ALTRO, {}]] : [])], tipi = new Map();
    tutte.forEach(([i, r]) => { const s = (r.minore ? 'm' : '') + (r.sola ? 's' : '') + (usate[d.id]?.[i] || []).join(); if (!tipi.has(s)) tipi.set(s, [i, r]); });
    const v = [...tipi.values()].sort((x, y) => !!x[1].minore - !!y[1].minore); if (!d.piu) return v.map(([i, r]) => [[i], r.minore]);
    const insieme = v.filter(([, r]) => !r.sola).slice(0, 5), gruppi = insieme.length ? Array.from({ length: 2 ** insieme.length - 1 }, (_, n) => insieme.filter((_, k) => (n + 1) >> k & 1).map(x => x[0])) : [];
    return [...gruppi, ...v.filter(([, r]) => r.sola).map(x => [x[0]])].map(g => [g, false]);
  };
  const R_ = new Map(D.map(d => [d.id, rami(d)])), fuori = { max: 0, viste: new Map(), peggio: [] }; let giri = 0;
  const vai = (k, a, L) => {
    if (giri > 20000) return;
    for (; k < D.length; k++) { const d = D[k]; if (!laVede(d, a)) continue; const L2 = [...L, d.id]; if (!fuori.viste.has(d.id)) fuori.viste.set(d.id, a);
      for (const [g, stop] of date[d.id] ? [[date[d.id].r, false]] : R_.get(d.id)) { const a2 = { ...a, [d.id]: { r: g } }; if (stop) fine(a2, L2); else vai(k + 1, a2, L2); } return; }
    fine(a, L);
  };
  const fine = (a, L) => { giri++; if (L.length > fuori.max) Object.assign(fuori, { max: L.length, peggio: a }); };
  vai(0, {}, []); return fuori;
}

/* Casella aperta: confronto di parole, nel browser. Senza maiuscole, accenti, singolare o plurale semplici */
const piana = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const radice = w => w.length < 4 ? w : w.replace(/([cg])h([ei])$/, '$1$2').replace(/i?[aeio]$/, '');
const VUOTE = new Set("di da in su un una uno il lo la le li gli del dello della dei degli delle al allo alla ai agli alle dal dalla nel nella nei nelle sul sulla per con tra fra che chi cui non sono sei era essere ho hai ha abbiamo hanno avere mi ti ci si vi io tu lui lei noi voi mio mia miei mie tuo tua suo sua ed od se ma piu come cosa dove quando anche solo molto poco ancora gia vorrei voglio vuole vogliamo vorremmo posso potrei bisogno serve mi piace piacerebbe the".split(' '));
/* Parole troppo comuni per dire quale corso: valgono solo tra le «parole che la riconoscono» */
const COMUNI = new Set('corso lavoro lavorare persona servizio pratica imparare fare cercare cerco trovare usare uso base accesso pubblico professionale strumento funzione avanzato palestra interessa qualcosa nuovo studiare aiutare'.split(' ').map(radice));
const parole = t => (String(t).match(/[\p{L}\p{N}]+/gu) || []).map(w => ({ w, r: radice(piana(w)), v: VUOTE.has(piana(w)) || w.length < 2 })).filter(x => !x.v);
/* Le parole scritte che riconoscono una risposta: di ogni voce devono esserci tutte le parole */
const riconosce = (r, P) => { const ok = new Set(); [r.t, ...r.parole.split(/[,;\n]/)].forEach(v => { const q = parole(v).map(x => x.r); if (q.length && q.every(x => P.some(p => p.r === x))) P.filter(p => q.includes(p.r)).forEach(p => ok.add(p.w)); }); return [...ok]; };
const nelCorso = (c, P) => { const T = new Set(parole(c.t + ' ' + c.a).map(x => x.r)), X = new Set(parole(c.x).map(x => x.r)), v = P.filter(p => !COMUNI.has(p.r)), a = v.filter(p => T.has(p.r)), b = v.filter(p => X.has(p.r)); return { punti: a.length ? 3 : b.length ? 2 : 0, w: [...new Set([...a, ...b].map(p => p.w))] }; };

/* Il risultato: al massimo 3 corsi, i servizi in ordine, le note, e per ogni cosa il perché */
function trova(conf, a) {
  const st = strada(conf, a), { fatte, segnate } = st, ok = adatti(segnate), im = segnate.some(r => r.imprese), M = new Map(), V = new Map(), note = new Set(), trovati = [], persi = [], lontano = !!st.pulite.eta?.r.includes('over_35') || !!st.pulite.calabria?.r.includes('no'); let tutti = '';
  const corso = (c, n, perche) => { const x = M.get(c) || { c, punti: 0, voluto: false, perche: [] }; x.punti += n; x.voluto ||= !perche.gol; x.perche.push(perche); M.set(c, x); };
  const usa = (r, d, perche) => {
    let n = 0; ok.forEach(c => { const p = (r.corsi.includes(c.id) ? 3 : 0) + (r.aree.includes(c.a) ? 2 : 0) + (c.prog && r.prog.includes(c.prog) ? 2 : 0); if (p) { n++; corso(c, p, { ...perche, gol: r.gol }); } });
    r.serv.forEach((s, k) => { if (!S[s] || (s === 'lg' && lontano)) return; n++; const x = V.get(s) || { s, punti: 0, perche: [] }; x.punti += k ? 1 : d.peso || 3; x.perche.push(perche); V.set(s, x); });
    if (r.tutti) tutti = r.t; if (r.frase) note.add(r.frase); return n;
  };
  if (st.minore) return { ...st, corsi: [], servizi: [], note: [], trovati: [], persi: [], esclusi: [] };
  for (const { d, scelte } of fatte) scelte.forEach(r => usa(r, d, { scelto: r.t.length < 4 ? `${d.t} ${r.t}` : r.t }));
  for (const { d, a: x, scelte } of fatte) {
    if (!x.t || (!d.piu && scelte.length)) continue; const P = parole(x.t), w = new Set();
    /* Le regole fisse non passano mai da qui: NASpI, età e azienda si scelgono, non si indovinano */
    fatte.flatMap(y => risposteDi(y.d, segnate).map(r => [r, y.d])).filter(([r]) => !r.gol && !r.minore && !r.imprese && !r.sola && !scelte.includes(r)).forEach(([r, dd]) => { const v = riconosce(r, P); if (v.length && usa(r, dd, { scritto: v })) v.forEach(y => w.add(y)); });
    ok.forEach(c => { const v = nelCorso(c, P); if (v.punti) { corso(c, v.punti, { scritto: v.w }); v.w.forEach(y => w.add(y)); } });
    if (w.size) trovati.push({ t: x.t, w: [...w] }); else if (!persi.includes(x.t)) persi.push(x.t);
  }
  let L = [...M.values()].filter(x => x.voluto); const voluti = L.length > 0;
  if (!voluti && tutti) L = ok.map(c => M.get(c) || { c, punti: 0, perche: [{ tutti }] });
  L = L.map((x, i) => [x, i]).sort(([x, i], [y, j]) => y.punti - x.punti || (y.c.o || 0) - (x.c.o || 0) || i - j).map(x => x[0]);
  const chiesti = voluti || tutti || segnate.some(r => !r.gol && (r.corsi.length || r.aree.length || r.prog.length));
  if (L.length) note.add('I requisiti di ogni corso sono nella sua scheda: la segreteria ti conferma se puoi partecipare.');
  return { ...st, im, corsi: L.slice(0, 3), altriCorsi: L.slice(3), chiesti: !!chiesti, servizi: [...V.values()].map((x, i) => [x, i]).sort(([x, i], [y, j]) => y.punti - x.punti || i - j).map(x => x[0]), note: [...note], trovati, persi, esclusi: catalogo().filter(c => !!c.p === !im && !ok.includes(c)) };
}
const elenco = v => v.length < 2 ? v.join('') : v.slice(0, -1).join(', ') + ' e ' + v.at(-1);
/* «Hai scelto … e hai scritto …»: solo parole sue o delle risposte che ha toccato. Prima quello che vuole, poi il programma */
const perche = (x, c) => { const u = v => [...new Set(v)], s = u([...x.perche.filter(p => p.scelto && !p.gol), ...x.perche.filter(p => p.scelto && p.gol)].map(p => p.scelto)).slice(0, 3), t = u(x.perche.flatMap(p => p.scritto || [])), z = x.perche.find(p => p.tutti);
  if (z) return `Hai risposto «${esc(z.tutti)}»: questo corso è ${c.per}.`;
  return [s.length && `hai scelto ${elenco(s.map(y => `«${esc(y)}»`))}`, t.length && `hai scritto ${elenco(t.map(y => `«${esc(y)}»`))}`].filter(Boolean).join(' e ').replace(/^h/, 'H') + '.'; };

/* La configurazione pubblicata. Se manca qualcosa si usa l'originale: il sito non resta mai senza domande */
const TP = 'midia-percorso', sana = c => !!c && Array.isArray(c.domande) && c.domande.length > 0 && c.domande.every(d => d && d.id && typeof d.t === 'string' && d.chi?.r && Array.isArray(d.r) && d.r.every(r => r.id && typeof r.t === 'string' && ['aree', 'prog', 'corsi', 'serv'].every(k => Array.isArray(r[k])) && typeof r.parole === 'string')) && c.domande.some(d => d.r.some(r => r.minore) && !d.spenta);
const memoria = () => { try { return JSON.parse(localStorage.getItem(TP)) || {}; } catch { return {}; } }, pubblicata = () => { const c = memoria().pubblicata; return sana(c) ? c : originale(); };

const LARGO = matchMedia('(min-width: 1024px)');
let n = 0;
/* conf: le domande. a: risposte già date. prova: dentro il pannello, dove i link si aprono a parte e quando(a) dice a che punto è */
function assistente(root, { conf = pubblicata(), a = {}, prova = false, quando = () => {} } = {}) {
  const id = 'tp' + (++n), stretta = prova || !!root.closest('dialog'), [H2, H3] = stretta ? ['h3', 'h4'] : ['h2', 'h3'], largo = () => !stretta && LARGO.matches, NUOVA = prova ? ' target="_blank" rel="noopener"' : '', nuova = prova ? '<span class="solo-lettore"> (si apre in una nuova scheda)</span>' : '';
  let cambio = '', torna = false, dubbio = null, mosso = false, aperto = false;
  root.classList.add('tp'); root.classList.toggle('tp-stretta', stretta);
  const tel = `<a class="btn btn-2 btn-s" href="tel:+390968200150">${ICO.tel}Chiama 0968&nbsp;200150</a>`, contatti = `<a class="btn btn-2 btn-s" href="contatti.html"${NUOVA}>${ICO.posta}Vai ai contatti${nuova}</a>`;
  const detto = ({ a: x, scelte }) => [...scelte.map(r => esc(r.t)), ...(x.t ? [`«${esc(x.t)}»`] : [])].join(', ');
  const vai = () => { mosso = true; draw(); };

  /* Riepilogo: a destra da computer, chiuso in una riga sul telefono */
  const lato = (fatte, fine) => {
    const righe = fatte.map(x => `<li><p class="tp-d">${esc(x.d.t)}</p><p class="tp-r">${ICO.ok}<span>${detto(x)}</span></p><button type="button" class="link" data-cambia="${esc(x.d.id)}">Cambia<span class="solo-lettore">: ${esc(x.d.t)}</span></button></li>`).join('');
    const nota = '<p class="nota">Le tue risposte non vengono salvate.</p>', corpo = (righe ? `<ol>${righe}</ol>` : '<p class="piano">Le trovi qui mentre vai avanti. Puoi cambiarle quando vuoi.</p>') + nota + (fine ? '<div class="tp-comandi"><button class="btn btn-3" type="button" data-ricomincia>Ricomincia</button></div>' : ''), persona = fine || prova || (fatte.length && !largo()) ? '' : `<div class="persona"><p>Preferisci parlare con una persona?</p><div>${tel}${contatti}</div></div>`;
    return (largo() ? `<section class="tp-riep" aria-labelledby="${id}-r"><${H2} id="${id}-r">Le tue risposte</${H2}>${corpo}</section>` : fatte.length ? `<details class="tp-riep"${aperto ? ' open' : ''}><summary>Le tue risposte (${fatte.length})</summary>${corpo}</details>` : nota) + persona;
  };
  const passo = (k, tot) => `<div class="tp-passo"><p id="${id}-p">Domanda ${k} di ${tot}</p><div aria-hidden="true">${Array.from({ length: tot }, (_, i) => `<i${i < k ? ' class="on"' : ''}></i>`).join('')}</div></div>`;
  const comandi = (k, avanti) => `<div class="tp-comandi">${avanti ? '<button class="btn" type="submit">Avanti</button>' : ''}${cambio && !torna ? '<button class="btn btn-3" type="button" data-lascia>Lascia com\'era</button>' : k > 1 ? '<button class="btn btn-3" type="button" data-indietro>Indietro</button><button class="btn btn-3" type="button" data-ricomincia>Ricomincia</button>' : ''}</div>`;

  const domanda = (d, o, k, tot) => {
    const x = a[d.id] || { r: [], t: '' }, tante = d.piu ? 'Puoi scegliere più caselle.' : '', aiuto = [esc(d.aiuto), tante].filter(Boolean).join(' ');
    const caselle = o.map(r => d.piu ? `<label class="casella"><input type="checkbox" name="r" value="${esc(r.id)}"${x.r.includes(r.id) ? ' checked' : ''}${r.sola ? ' data-sola' : ''}><span>${esc(r.t)}</span></label>` : `<button type="button" class="casella" data-r="${esc(r.id)}"${cambio ? ` aria-pressed="${x.r.includes(r.id)}"` : ''}>${esc(r.t)}</button>`).join('');
    const libera = d.aperta ? `<div class="casella tp-libera"><label for="${id}-t">Altro: scrivilo con parole tue</label><div><input id="${id}-t" name="t" type="text" maxlength="120" autocomplete="off" aria-describedby="${id}-n" value="${esc(x.t)}">${d.piu ? '' : '<button class="btn btn-2 btn-s" type="submit">Avanti</button>'}</div><p id="${id}-n">Non scrivere dati personali o sulla salute.</p></div>` : '';
    return `<form class="tp-q" novalidate>${passo(k, tot)}<${H2} class="domanda" id="${id}" tabindex="-1" aria-describedby="${id}-p">${esc(d.t)}</${H2}>${aiuto ? `<p class="tp-aiuto" id="${id}-a">${aiuto}</p>` : ''}<div class="caselle${d.piu ? ' piu' : ''}" role="group" aria-labelledby="${id}"${aiuto ? ` aria-describedby="${id}-a"` : ''}>${caselle}${libera}</div><p class="errore" role="alert"></p>${comandi(k, d.piu)}</form>`;
  };
  /* Casella aperta in una domanda con una sola risposta: se le parole somigliano a una risposta lo chiediamo, non lo decidiamo noi */
  const chiede = (d, k, tot) => `<div class="tp-q">${passo(k, tot)}<${H2} class="domanda" id="${id}" tabindex="-1" aria-describedby="${id}-p">Vuoi dire ${dubbio.simili.length > 1 ? 'una di queste' : 'questo'}?</${H2}><p class="tp-aiuto">Hai scritto «${esc(dubbio.t)}».</p><div class="caselle" role="group" aria-labelledby="${id}">${dubbio.simili.map(r => `<button type="button" class="casella" data-simile="${esc(r.id)}">${esc(r.t)}</button>`).join('')}<button type="button" class="casella" data-simile="">No, vai avanti</button></div><div class="tp-comandi"><button class="btn btn-3" type="button" data-correggi>Torna a scrivere</button></div></div>`;

  const esito = e => {
    if (e.minore) return `<div class="proposte">${window.midiaSede({ h: H2, attr: 'class="tit"', apre: NUOVA, dice: nuova })}</div>`;
    const nessuno = !e.corsi.length, solo = nessuno && e.persi.length > 0, tit = solo ? 'Parliamone insieme' : nessuno ? 'Come possiamo aiutarti' : 'Le nostre proposte', w = [...new Set(e.trovati.flatMap(x => x.w))];
    const intro = !nessuno ? (w.length && e.corsi.some(x => x.perche.some(p => p.scritto)) ? `Hai scritto ${elenco(w.map(x => `«${esc(x)}»`))}: guarda questi.` : 'Ecco i corsi aperti che potrebbero fare per te.') : e.chiesti ? 'In questo momento non ci sono corsi aperti per quello che hai scelto.' : solo ? '' : 'Ecco da dove puoi partire.';
    const persi = e.persi.length ? `<section class="tp-perso"><${H3}>${solo ? '' : 'Un\'altra cosa. '}Hai scritto ${elenco(e.persi.map(x => `«${esc(x)}»`))}</${H3}><p>Su questo non abbiamo trovato niente di preciso. La segreteria può risponderti.</p><p><button class="btn" type="button" data-porta>Porta la mia domanda nel modulo Contatti</button></p><p class="piano">Trovi il messaggio già scritto. Parte solo se premi «Invia».</p><p role="status"></p></section>` : '';
    const [s, ...altri] = e.servizi, link = x => `<a class="link" href="${S[x.s][3]}"${NUOVA}>${S[x.s][1]}${ICO.freccia}${nuova}</a>`;
    /* Le sigle si spiegano sotto le proposte in cui compaiono */
    const sigle = PAROLE.spiega([...e.corsi.map(({ c }) => c.t + ' ' + c.f), ...e.note, s ? S[s.s].join(' ') : ''].join(' '));
    return `<div class="proposte"><${H2} class="tit" tabindex="-1">${tit}</${H2}>${intro ? `<p class="piano">${intro}</p>` : ''}
    ${solo ? persi : ''}${e.corsi.map(({ c, ...x }, k) => `<article class="prop a-${c.k}"><div><${H3}>${esc(c.t)}</${H3}><p class="riga-stato"><span class="tag">${c.l}</span><span class="stato stato-aperto">${PAROLE.frase(c.o ? 'iscrizioni_aperte' : 'raccolta_adesioni')}</span></p><p class="piano">${c.a}. ${c.f}</p><p class="tp-perche"><strong>Perché te lo proponiamo:</strong> ${perche(x, c)}</p></div><a class="btn ${k ? 'btn-2 ' : ''}btn-s" href="${c.h}"${NUOVA}>Vedi il corso<span class="solo-lettore">: ${esc(c.t)}</span>${nuova}</a></article>`).join('')}
    ${e.note.length ? `<div class="avviso">${ICO.info}<div>${e.note.map(x => `<p>${esc(x)}</p>`).join('')}</div></div>` : ''}${solo ? '' : persi}
    ${s ? `<section class="servizi"><${H3}>Il servizio più adatto</${H3}><ul><li class="a-${S[s.s][0]}"><span class="disco">${ICO[S[s.s][0]]}</span><div>${link(s)}<p class="piano">${S[s.s][2]}</p>${s.perche.length ? `<p class="tp-perche"><strong>Perché:</strong> ${perche(s)}</p>` : ''}</div></li></ul>${altri.length ? `<p class="tp-anche">Può servirti anche: ${altri.slice(0, 2).map(link).join('')}</p>` : ''}</section>` : ''}
    ${sigle.length ? `<p class="sigla">${sigle.join(' ')}</p>` : ''}
    <section class="segreteria"><${H3}>Con chi parlare</${H3}><p>La segreteria di Midia ${nessuno ? 'ti aiuta a scegliere.' : 'verifica con te se puoi partecipare.'}</p><div>${tel}${contatti}</div></section></div>`;
  };

  const draw = () => {
    const st = strada(conf, a); a = { ...a, ...st.pulite };
    const ora = cambio ? conf.domande.find(d => d.id === cambio) : st.ora, dove = cambio ? st.fatte.findIndex(x => x.d.id === cambio) : st.fatte.length, prima = st.fatte.slice(0, dove), tot = Math.max(strade(conf, Object.fromEntries(prima.map(x => [x.d.id, x.a]))).max, dove + 1);
    /* La domanda che si sta cambiando mostra le risposte possibili in quel punto */
    const opz = ora && risposteDi(ora, prima.flatMap(x => x.scelte)), e = ora ? null : trova(conf, a), main = ora ? dubbio ? chiede(ora, dove + 1, tot) : domanda(ora, opz, dove + 1, tot) : esito(e);
    const M = `<div class="tp-m">${main}</div>`, L = `<div class="tp-l">${lato(cambio ? st.fatte.filter(x => x.d.id !== cambio) : st.fatte, !ora)}</div>`;
    root.classList.toggle('tp-fine', !ora); root.innerHTML = !ora && !largo() ? L + M : M + L;
    lega(ora, opz); quando(a, e || trova(conf, a), !ora);
    if (!mosso) return; const t = $(ora ? '.domanda' : '.tit', root), m = $('.tp-m', root); t.focus({ preventScroll: true }); entra(m.firstElementChild);
    const box = root.closest('.finestra-c, .prova-c'); if (box) box.scrollTop = 0; else if (!prova && (!largo() || t.getBoundingClientRect().top < 90 || m.getBoundingClientRect().bottom > innerHeight)) (ora ? m : root).scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  const vaiA = (k = '', t = false) => { cambio = k; torna = t; dubbio = null; vai(); }, rispondi = (d, x) => { a = { ...a, [d.id]: x }; vaiA(); };
  const lega = (d, o) => {
    /* Un doppio clic non deve rispondere anche alla domanda dopo */
    const clic = (s, f) => $$(s, root).forEach(b => b.onclick = e => { if (e.detail < 2) f(b); });
    clic('[data-r]', b => rispondi(d, { r: [b.dataset.r], t: '' }));
    clic('[data-simile]', b => rispondi(d, { r: [b.dataset.simile || ALTRO], t: dubbio.t })); clic('[data-correggi]', () => { a = { ...a, [d.id]: { r: [], t: dubbio.t } }; dubbio = null; vai(); $('[name=t]', root).focus(); });
    clic('[data-cambia]', b => vaiA(b.dataset.cambia)); clic('[data-lascia]', () => vaiA());
    /* Indietro: la domanda di prima, con quello che si era scelto. Le risposte date dopo non servono più */
    clic('[data-indietro]', () => { const F = strada(conf, a).fatte, k = (cambio ? F.findIndex(x => x.d.id === cambio) : F.length) - 1; a = Object.fromEntries(F.slice(0, k + 1).map(x => [x.d.id, x.a])); vaiA(F[k]?.d.id, true); });
    clic('[data-ricomincia]', () => { a = {}; vaiA(); });
    const det = $('details.tp-riep', root); if (det) det.ontoggle = () => aperto = det.open;
    /* La domanda passa a Contatti senza andare nell'indirizzo: si legge una volta sola e si cancella */
    clic('[data-porta]', b => { if (prova) return $('.tp-perso [role=status]', root).textContent = 'Nel sito qui si apre il modulo Contatti, già compilato.'; try { sessionStorage.setItem(DOMANDA, trova(conf, a).persi.join(', ')); } catch { /* il modulo si apre vuoto */ } location.href = 'contatti.html'; });
    const f = $('form', root); if (!f) return; const caselle = $$('[name=r]', f), t = f.elements.t, err = $('.errore', f); let messo = '';
    f.onchange = e => { const x = e.target; if (x.name !== 'r' || !x.checked) { if (x.name === 'r' && 'sola' in x.dataset && t && messo) t.value = messo; return; } caselle.forEach(y => { if (y !== x && ('sola' in x.dataset || 'sola' in y.dataset)) y.checked = false; }); if ('sola' in x.dataset && t) { messo = t.value; t.value = ''; } };
    f.oninput = e => { err.textContent = ''; if (t) t.removeAttribute('aria-invalid'); if (e.target === t && t.value.trim()) caselle.forEach(y => { if ('sola' in y.dataset) y.checked = false; }); };
    f.onsubmit = e => {
      e.preventDefault(); e.stopPropagation(); const v = t?.value.trim().replace(/\s+/g, ' ') || '', r = caselle.filter(x => x.checked).map(x => x.value);
      if (!v && !r.length) { err.textContent = d.piu ? (t ? 'Scegli almeno una casella, oppure scrivi.' : 'Scegli almeno una casella.') : 'Scrivi qualcosa, oppure scegli una casella.'; (d.piu ? caselle[0] || t : t).focus(); return; }
      if (!d.piu) { const P = parole(v), simili = o.filter(x => riconosce(x, P).length); if (simili.length) { dubbio = { t: v, simili }; return vai(); } }
      rispondi(d, { r: v ? [...r, ALTRO] : r, t: v });
    };
  };
  const alCambio = () => { mosso = false; draw(); }; if (!stretta) LARGO.addEventListener('change', alCambio);
  draw();
  /* Il pannello cambia le domande mentre si prova: le risposte ancora valide restano */
  return { metti: (c, b) => { conf = c; if (b) a = b; cambio = ''; dubbio = null; mosso = false; draw(); }, dato: () => a };
}
const DOMANDA = 'midia-domanda';
/* Risposte di esempio, per vedere ogni caso: assistente.html?caso=... */
const G = (...r) => ({ r, t: '' }), PERS = { situazione: G('cerco'), gol: G('naspi'), eta: G('18_29'), calabria: G('si') };
const CASI = {
  risultato: { ...PERS, vuoi: G('certificazione', 'trovare'), interessa: G('area:Informatica') },
  trova: { situazione: G('lavoro'), vuoi: { r: [ALTRO], t: 'usare meglio il computer' }, interessa: G('nonso') },
  'non-trova': { situazione: G('lavoro'), vuoi: { r: [ALTRO], t: 'cucina' }, interessa: { r: [ALTRO], t: 'cucina' } },
  minore: { situazione: G('studio'), eta: G('minore') },
  azienda: { situazione: G('azienda'), bisogno: G('formazione', 'agevolazioni') },
  'domanda-nuova': { situazione: G('azienda'), bisogno: G('formazione') },
  idea: { situazione: G('idea'), idea: G('progetto'), vuoi: G('nonso'), interessa: G('nonso') },
  caselle: PERS };
const casoTp = par.get('caso'), inizio = CASI[casoTp] || (ORIGINALE.domande[0].r.some(r => r.id === par.get('s')) ? { situazione: G(par.get('s')) } : {}), confTp = () => casoTp === 'domanda-nuova' ? conNuova() : casoTp && CASI[casoTp] ? originale() : pubblicata();
window.midiaPercorso = { corsi: C, originale, conNuova, R, S, ALTRO, MAX_D, TP, memoria, pubblicata, sana, catalogo, aree, accese, risposteDi, strada, strade, trova, perche, parole, piana, assistente };
$$('[data-assistente]').forEach(r => assistente(r, { conf: confTp(), a: inizio }));
/* Finestra: la aprono il pulsante con il simbolo Midia, in basso a destra, e il suo fumetto */
const apre = $$('[data-apre-assistente]');
if (apre.length) {
  const d = document.createElement('dialog'); d.className = 'finestra'; d.setAttribute('aria-labelledby', 'fin-t');
  d.innerHTML = `<div class="finestra-t"><div><h2 id="fin-t">Trova il tuo percorso</h2><p>Qualche domanda per suggerirti corsi e servizi di Midia.</p></div><button class="icona-btn" type="button" aria-label="Chiudi">${ICO.chiudi}</button></div><div class="finestra-c"><div></div></div>`;
  document.body.append(d); assistente($('.finestra-c > div', d), { a: par.get('assistente') === 'risultato' ? CASI.risultato : {} });
  let da; const guida = $('.guida');
  /* Da tastiera si apre subito, senza movimento */
  const apri = (b, e) => { da = b; d.classList.toggle('subito', !!e && e.detail === 0); d.showModal(); };
  apre.forEach(b => b.onclick = e => { chiudiF(); apri(b, e); });
  $('.icona-btn', d).onclick = () => d.close(); d.onclose = () => da && da.focus();

  /* Fumetto «Ciao, serve aiuto?»: una volta per visita, solo se lì sotto non copre niente da toccare. Non prende il focus.
     Per vederlo subito e sempre: ?fumetto=1 */
  const F = 'midia-fumetto', ATTESA = 4000; let fum, timer, giaVisto = false;
  const visto = () => { try { return giaVisto || sessionStorage.getItem(F); } catch { return giaVisto; } }, segnaF = () => { giaVisto = true; try { sessionStorage.setItem(F, '1'); } catch { /* resta in memoria */ } };
  const posto = document.createElement('div'); posto.setAttribute('aria-live', 'polite'); guida.before(posto);
  function chiudiF() { clearTimeout(timer); segnaF(); if (!fum) return; const x = fum; fum = null; if (x.contains(document.activeElement)) guida.focus(); x.inert = true; x.classList.add('via'); setTimeout(() => x.remove(), CALMO.matches ? 0 : 140); }
  /* Cosa c'è sotto il fumetto: si guarda ogni 20 px */
  const libero = el => { const r = el.getBoundingClientRect(); for (let x = r.left; x <= r.right; x += 20) for (let y = r.top; y <= r.bottom; y += 20) if (document.elementsFromPoint(x, y).some(e => !el.contains(e) && e.closest('a, button, input, select, textarea, summary, label'))) return false; return true; };
  const occupato = () => document.hidden || $('dialog[open]') || $('#cookie:not([hidden])') || $('.testata .menu:not([hidden])') || document.activeElement.matches('input, select, textarea');
  const saluta = () => {
    if (fum || (visto() && !par.has('fumetto'))) return;
    if (occupato()) { timer = setTimeout(saluta, 1200); return; }
    const x = document.createElement('div'); x.className = 'fumetto prepara';
    x.innerHTML = `<button type="button" class="fumetto-t">Ciao, serve aiuto?</button><button type="button" class="fumetto-x" aria-label="Chiudi il fumetto">${ICO.chiudi}</button>`;
    posto.append(x); if (!libero(x)) { x.remove(); timer = setTimeout(saluta, 1200); return; }
    fum = x; segnaF(); x.offsetWidth; x.classList.remove('prepara');
    $('.fumetto-t', x).onclick = e => { chiudiF(); apri(guida, e); }; $('.fumetto-x', x).onclick = chiudiF;
    x.onkeydown = e => { if (e.key === 'Escape') chiudiF(); };
  };
  let fermo; addEventListener('scroll', () => { clearTimeout(fermo); fermo = setTimeout(() => { if (fum && !libero(fum)) chiudiF(); }, 200); }, { passive: true });
  if (par.has('assistente')) apri(guida); else timer = setTimeout(saluta, par.has('fumetto') ? 0 : ATTESA);
}

/* Filtri del catalogo. I filtri vanno nell'indirizzo con i nomi di sempre, così si ritrovano tornando indietro */
const ricorda = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k)); v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* senza memoria si riparte dall'inizio */ } return null; };
const POSTO = 'midia-catalogo', TORNA = 'midia-torna', f = $('#filtri'); let tornato = false;
/* Fino a 8 corsi: solo «Per chi è il corso?» e la ricerca. Oltre 8 compaiono gli altri filtri. Per vederli: catalogo.html?corsi=9, con corsi inventati */
const POCHI_CORSI = 8, INVENTATI = [['Online', '2027-01-14', 'iscrizioni_aperte', 'formazione', 'Per tutti'], ['In aula', '', 'raccolta_adesioni', 'formazione', 'Per tutti'], ['In aula e online', '2027-02-08', 'iscrizioni_aperte', 'imprese', 'Per le imprese'], ['In aula', '', 'in_corso', 'formazione', 'Per tutti'], ['In aula', '', 'iscrizioni_chiuse', 'imprese', 'Per le imprese']];
if (f && par.has('corsi')) {
  const g = $('.gruppo'), modello = $('.corso[data-funding=non_finanziato]', g), altri = document.createElement('section'); altri.className = 'gruppo'; altri.setAttribute('aria-labelledby', 'g2'); altri.innerHTML = '<h2 id="g2">Altri corsi</h2><p class="piano">Adesso non puoi iscriverti. Puoi chiederci di avvisarti alla prossima edizione.</p>'; g.after(altri);
  INVENTATI.forEach(([modo, inizio, stato, a, l], n) => { const x = modello.cloneNode(true), si = PAROLE.aperto(stato), h = $('h3 a', x), li = $$('.dati li', x), testo = (e, t) => { e.lastChild.textContent = t; };
    x.className = 'corso a-' + a; Object.assign(x.dataset, { mode: modo, status: stato, audience: a === 'imprese' ? 'imprese' : 'persone tutti' }); h.textContent = 'Corso di esempio ' + (n + 1); $('.tag', x).textContent = l; $('.corpo .piano', x).textContent = 'Un corso inventato, per vedere il catalogo quando i corsi sono tanti.'; $('.vai .solo-lettore', x).textContent = ': ' + h.textContent;
    testo(li.find(y => y.textContent === 'In aula'), modo); if (modo === 'Online') li.find(y => /Lissania/.test(y.textContent)).remove(); si ? testo(li[0], PAROLE.inizio(inizio)) : li[0].remove();
    if (!si) { $('.riga-stato', x).insertAdjacentHTML('beforeend', `<span class="stato ${stato === 'in_corso' ? 'stato-corso' : 'stato-chiuso'}">${PAROLE.stati[stato]}</span>`); $('.vai .btn', x).classList.add('btn-2'); }
    (si ? g : altri).append(x); });
}
if (f) {
  const b = $('.apri-filtri', f), righe = $$('.corso'), mobili = $$('.gruppo > *'), z = $('#azzera'), CAMPI = ['area', 'funding', 'program', 'mode', 'status'], NASCOSTI = CAMPI.some(c => par.get(c)), nome = a => a.getAttribute('href').split('?')[0];
  b.onclick = () => b.setAttribute('aria-expanded', f.toggleAttribute('data-aperti'));
  /* Con pochi corsi gli altri filtri non servono. Se però un link ne ha già scelto uno, si vede: così si può togliere */
  f.toggleAttribute('data-tanti', righe.length > POCHI_CORSI || NASCOSTI);
  /* Costo e iscrizioni come li legge la persona */
  righe.forEach(x => { x.dataset.funding = x.dataset.funding === 'non_finanziato' ? 'non_finanziato' : /voucher/i.test(x.dataset.program) ? 'voucher' : 'gratuito'; x.dataset.status = PAROLE.aperto(x.dataset.status) ? 'aperte' : x.dataset.status; });
  /* Riordino: ogni riga parte da dov'era. Se si sceglie ancora mentre si muove, riparte da lì. Mai mentre si scrive nella ricerca */
  const go = muovi => {
    const v = { audience: 'persone', ...Object.fromEntries(new FormData(f)) }, q = v.q.trim().toLowerCase(), prima = new Map(muovi && !CALMO.matches ? mobili.filter(x => x.offsetParent).map(x => [x, x.getBoundingClientRect().top]) : []); let k = 0;
    righe.forEach(x => { const ok = CAMPI.every(c => !v[c] || x.dataset[c] === v[c] || (v[c] === 'finanziato' && x.dataset.funding !== 'non_finanziato')) && (!v.audience || x.dataset.audience.split(' ').includes(v.audience)) && (!q || x.textContent.toLowerCase().includes(q)); x.hidden = !ok; k += ok; });
    $$('.gruppo').forEach(g => g.hidden = !$('.corso:not([hidden])', g)); $('#vuoto').hidden = k > 0;
    $('#conta').textContent = k === 1 ? '1 corso trovato' : k + ' corsi trovati'; z.hidden = !Object.values(v).some(Boolean);
    if (!prima.size) return;
    mobili.forEach(x => x.getAnimations().forEach(a => a.cancel()));
    mobili.filter(x => x.offsetParent).forEach(x => { if (!prima.has(x)) return entra(x, { y: 14, ms: 280 }); const d = prima.get(x) - x.getBoundingClientRect().top; if (Math.abs(d) > 1) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.16, 1, .3, 1)' }); });
  };
  const scrivi = () => { const u = new URLSearchParams([...new FormData(f)].filter(([, v]) => v.trim())); if (par.has('corsi')) u.set('corsi', par.get('corsi')); try { history.replaceState(null, '', location.pathname + (u.size ? '?' + u : '')); } catch { /* da file */ } };
  /* I vecchi indirizzi valgono ancora */
  const VECCHI = { status: { iscrizioni_aperte: 'aperte', raccolta_adesioni: 'aperte' }, mode: { Mista: 'In aula e online', mista: 'In aula e online', aula: 'In aula', fad: 'Online' } };
  if (par.get('funding') === 'finanziato') f.elements.funding.add(new Option('Gratuito o con voucher', 'finanziato'));
  for (const [k, v] of par) if (f.elements[k]) f.elements[k].value = VECCHI[k]?.[v] || v;
  /* Il vecchio indirizzo ?audience=persone vale ancora: tutti i corsi tranne quelli per le imprese */
  if (par.get('audience') === 'persone') $$('[name=audience]', f).forEach(x => x.checked = false);
  if (['program', 'mode', 'status'].some(k => par.get(k))) b.click();
  f.oninput = e => { go(e.target.name !== 'q'); scrivi(); }; $$('.azzera').forEach(x => x.onclick = () => { f.reset(); go(true); scrivi(); f.elements.q.focus(); }); go();
  /* Si apre un corso: ricordiamo il punto, e la sua foto è quella che cresce */
  const cresce = x => { righe.forEach(y => $('.luna', y).style.viewTransitionName = y === x ? 'luna-corso' : ''); };
  righe.forEach(x => { x.onclick = e => { if (!e.target.closest('a') && !String(getSelection())) $('h3 a', x).click(); }; $$('a', x).forEach(a => a.addEventListener('click', () => { ricorda(POSTO, { q: location.search, y: scrollY, h: nome(a) }); cresce(x); })); });
  const dove = ricorda(POSTO), riga = dove && righe.find(x => nome($('h3 a', x)) === dove.h), come = ricorda(TORNA); ricorda(TORNA, null);
  if (riga && !riga.hidden) { cresce(riga); if (come) { tornato = true; const su = () => scrollTo({ top: dove.y, behavior: 'instant' }); su();
    /* Il carattere può arrivare dopo e spostare le righe: si rimette a posto, se nel frattempo la persona non ha già scorso */
    let suo = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(x => addEventListener(x, () => { suo = true; }, { once: true, passive: true })); Promise.all([document.fonts?.ready, new Promise(r => addEventListener('load', r, { once: true }))]).then(() => requestAnimationFrame(() => { if (!suo) su(); }));
     if (come === 'tasti') $('h3 a', riga).focus({ preventScroll: true }); } }
}
/* Nella scheda, «Tutti i corsi» riporta al punto di prima, con gli stessi filtri */
const tutti = $('.corso-t .indietro'), da = ricorda(POSTO);
if (tutti && da && location.pathname.endsWith('/' + da.h)) { tutti.href = 'catalogo.html' + da.q; tutti.onclick = e => ricorda(TORNA, e.detail ? 'mouse' : 'tasti'); }

/* Modulo contatti: messaggi di src/domain/contact.ts. Nel prototipo non parte nessun invio. */
const m = $('#contatti-modulo');
/* La domanda scritta in «Trova il tuo percorso»: il messaggio è già scritto, parte solo con il pulsante. Si legge una volta e si cancella */
if (m) { let q = casoTp === 'domanda' ? 'cucina' : ''; try { q = sessionStorage.getItem(DOMANDA) || q; sessionStorage.removeItem(DOMANDA); } catch { /* modulo vuoto */ }
  if (q) { const t = m.elements.message, testo = `Ho usato «Trova il tuo percorso» e ho scritto: «${q}». Potete aiutarmi?`; t.value = testo;
    m.insertAdjacentHTML('afterbegin', '<div class="alert tp-portata"><p tabindex="-1">Il tuo messaggio è già scritto</p><div><p>Lo trovi qui sotto, puoi cambiarlo. Scrivi nome ed email, poi premi «Invia la richiesta»: prima non parte niente.</p><button class="btn btn-3 btn-s" type="button">Togli il messaggio</button></div></div>');
    const av = $('.tp-portata', m); $('button', av).onclick = () => { if (t.value === testo) t.value = ''; av.remove(); t.focus(); }; addEventListener('load', () => { av.scrollIntoView({ block: 'center', behavior: 'instant' }); $('p', av).focus({ preventScroll: true }); }); } }
if (m) m.onsubmit = e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(m)), err = {};
  if (v.name.trim().length < 2) err.name = 'Scrivi nome e cognome.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) err.email = 'Scrivi un indirizzo email valido, per esempio nome@esempio.it.';
  if (v.phone.trim() && !/^\+?[0-9 ./()-]{5,30}$/.test(v.phone.trim())) err.phone = 'Scrivi un numero di telefono valido, oppure lascia vuoto.';
  if (v.message.trim().length < 10) err.message = 'Scrivi il messaggio (almeno 10 caratteri).';
  if (!v.privacy) err.privacy = "Per inviare la richiesta devi accettare l'informativa sulla privacy.";
  $$('.errore', m).forEach(x => x.remove()); $$('[aria-invalid]', m).forEach(x => { x.removeAttribute('aria-invalid'); x.dataset.d ? x.setAttribute('aria-describedby', x.dataset.d) : x.removeAttribute('aria-describedby'); });
  const s = $('.riassunto-spazio', m); s.innerHTML = '';
  const k = Object.keys(err);
  if (!k.length) { const p = m.parentElement; p.innerHTML = '<div class="esito-ok" role="status"><h2 tabindex="-1">Richiesta inviata</h2><p>Grazie, ti risponderemo il prima possibile all\'indirizzo email che hai indicato.</p></div>'; $('h2', p).focus(); return; }
  k.forEach(c => { const x = m.elements[c], i = 'err-' + c; x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', [x.dataset.d, i].filter(Boolean).join(' ')); x.closest('.campo, .spunta').insertAdjacentHTML('beforeend', `<p class="errore" id="${i}">Errore: ${err[c]}</p>`); });
  s.innerHTML = `<div class="riassunto" tabindex="-1"><h3>Controlla questi dati</h3><ul>${k.map(c => `<li><button type="button" data-c="${c}">${err[c]}</button></li>`).join('')}</ul></div>`;
  $$('button', s).forEach(x => x.onclick = () => m.elements[x.dataset.c].focus()); $('.riassunto', s).focus();
};

/* Blog: categorie (blog.html?categoria=...) */
const bl = $('#articoli');
if (bl) {
  const c = par.get('categoria') || ''; let k = 0;
  $$('.categorie a').forEach(a => { const v = new URL(a.href).searchParams.get('categoria') || ''; v === c ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (v === c && c) $('h1').textContent = a.textContent; });
  $$('.notizia', bl).forEach(x => { x.hidden = !!c && x.dataset.categoria !== c; k += !x.hidden; });
  bl.classList.toggle('filtrati', !!c); $('#nessuno').hidden = k > 0;
}

/* Condividi, video, errori dimostrativi */
$$('[data-copia]').forEach(b => b.onclick = async () => { let t = 'Link copiato'; try { await navigator.clipboard.writeText(location.href); } catch { t = "Copia non riuscita: seleziona l'indirizzo nella barra del browser."; } $('[role=status]', b.closest('section')).textContent = t; });
$$('[data-video]').forEach(b => b.onclick = () => { const p = b.closest('.play'); p.innerHTML = '<p tabindex="-1">Prototipo: nel sito vero qui parte il video di YouTube.</p>'; p.firstChild.focus(); });
$$('[data-vai]').forEach(b => b.onclick = () => document.getElementById(b.dataset.vai).focus());

/* Servizi che si accendono dal pannello. Nel prototipo la scelta resta in questo browser; ?whatsapp=1 o 0 e ?newsletter=1 o 0 valgono di più.
   WhatsApp parte spento, come nel portale vero. La newsletter qui parte accesa, per farla vedere */
const SERV = 'midia-servizi', servizi_ = (() => { try { return JSON.parse(localStorage.getItem(SERV)) || {}; } catch { return {}; } })();
const acceso = (k, base) => par.has(k) ? par.get(k) !== '0' : servizi_[k]?.si ?? base;
window.midiaServizi = { dati: k => servizi_[k] || {}, acceso, salva: (k, v) => { servizi_[k] = { ...servizi_[k], ...v }; try { localStorage.setItem(SERV, JSON.stringify(servizi_)); } catch { /* vale solo in questa pagina */ } } };

/* WhatsApp, solo in Contatti: un link e basta. Spento: non resta niente nella pagina */
const linkWa = (n, frase) => 'https://wa.me/' + String(n || '').replace(/\D/g, '') + (frase ? '?text=' + encodeURIComponent(frase) : ''), FRASE = 'Ciao Midia, ho una domanda.';
Object.assign(window.midiaServizi, { linkWa, FRASE });
const wa = $('#whatsapp');
if (wa) { const d = servizi_.whatsapp || {}; if (acceso('whatsapp', false)) { $('.btn', wa).href = linkWa(d.numero, d.frase ?? FRASE); $('.da-conf', wa).hidden = !!d.numero; wa.hidden = false; } else wa.remove(); }

/* Newsletter. Stessa risposta se l'email c'è già: chi scrive non deve scoprire chi è iscritto. Vale solo dopo il clic nell'email di conferma */
$$('[data-esito-n]').forEach((x, i, t) => x.hidden = x.dataset.esitoN !== (t.some(y => y.dataset.esitoN === par.get('caso')) ? par.get('caso') : 'ok'));
$$('[data-novita]').forEach(s => {
  if (!acceso('newsletter', true)) return s.remove();
  const g = $('form', s); g.onsubmit = e => {
    e.preventDefault(); $$('.errore', g).forEach(x => x.remove()); const [mail, si] = [g.elements.email, g.elements.ok]; [mail, si].forEach(x => { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); });
    const no = [[mail, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim()) && 'Scrivi la tua email, per esempio nome@esempio.it.'], [si, !si.checked && 'Per ricevere la newsletter metti la spunta qui.']].filter(x => x[1]);
    no.forEach(([x, t]) => { x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', 'err-' + x.id); x.closest('.campo, .spunta').insertAdjacentHTML('beforeend', `<p class="errore" id="err-${x.id}">Errore: ${t}</p>`); });
    if (no.length) return no[0][0].focus();
    g.outerHTML = '<div class="fatto-n"><h3 tabindex="-1">Adesso guarda la tua email</h3><p>Ti abbiamo inviato un\'email con un link. Toccalo per confermare: senza conferma non ricevi la newsletter.</p><p>Non la trovi? Guarda nella posta indesiderata.</p><p class="nota">Prototipo: non è partita nessuna email. <a href="newsletter-conferma.html">Apri il link dell\'email</a></p></div>'; $('.fatto-n h3', s).focus();
  };
});

/* Come arrivare: un link alle mappe del telefono, mai una mappa dentro la pagina. Su iPhone si sceglie tra Google Maps e Mappe (?iphone=1 per vederlo) */
const IPHONE = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) || par.has('iphone');
const NUOVA = '<span class="solo-lettore"> (si apre in una nuova scheda)</span>', IND = { segna: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.500c4.600-4.600 7-8.200 7-11.500a7 7 0 1 0-14 0c0 3.300 2.400 6.900 7 11.500z"/><circle cx="12" cy="10" r="2.500"/></svg>', copia: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.500" y="8.500" width="12" height="12" rx="2.500"/><path d="M15.500 8.500V6A2.500 2.500 0 0 0 13 3.500H6A2.500 2.500 0 0 0 3.500 6v7A2.500 2.500 0 0 0 6 15.500h2.500"/></svg>' };
const google = a => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(a), mappe = a => `<a class="btn btn-2 btn-s" href="https://maps.apple.com/?daddr=${encodeURIComponent(a)}" target="_blank" rel="noopener noreferrer">${IND.segna}Apri Mappe${NUOVA}</a>`;
window.midiaMappa = { google };
if (IPHONE) $$('[data-strada]').forEach(x => $('a', x).insertAdjacentHTML('afterend', mappe($('.indirizzo', x.parentElement).textContent)));
let viaD, viaDa;
const arriva = (ind, da) => {
  if (!viaD) { viaD = document.createElement('dialog'); viaD.className = 'arriva'; viaD.setAttribute('aria-labelledby', 'arriva-t'); document.body.append(viaD); viaD.onclose = () => viaDa?.focus(); }
  viaDa = da; viaD.innerHTML = `<div class="arriva-t"><h2 id="arriva-t">Come arrivare</h2><button class="icona-btn" type="button" data-via-x aria-label="Chiudi">${ICO.chiudi}</button></div><p class="indirizzo" id="arriva-i"></p><div class="arriva-b"><a class="btn" href="${google(ind)}" target="_blank" rel="noopener noreferrer">${IND.segna}Apri Google Maps${NUOVA}</a>${IPHONE ? mappe(ind).replace(' btn-s', '') : ''}<button class="btn btn-2" type="button" data-copia-indirizzo="arriva-i">${IND.copia}Copia l'indirizzo</button></div><p class="nota" role="status"></p>`;
  $('.indirizzo', viaD).textContent = ind; viaD.showModal();
};
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-arriva]'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); return arriva(a.dataset.arriva, a); }
  if (e.target.closest('[data-via-x]')) return viaD.close();
  const b = e.target.closest('[data-copia-indirizzo]'); if (!b) return;
  const p = document.getElementById(b.dataset.copiaIndirizzo), r = $('[role=status]', b.closest('section, dialog')); let t = 'Indirizzo copiato.';
  try { await navigator.clipboard.writeText(p.textContent); } catch { getSelection().selectAllChildren(p); t = "Copia tu: l'indirizzo è selezionato."; } r.textContent = t;
});

/* Banner dei cookie: home.html?cookie=1 oppure "Preferenze cookie" nel piede */
const ck = $('#cookie');
if (ck) {
  const chiudi = () => ck.hidden = true, det = $('fieldset', ck), pers = $('[data-personalizza]', ck), salva = $('[data-salva]', ck);
  const apri = scelte => { ck.hidden = false; det.hidden = salva.hidden = !scelte; pers.hidden = scelte; if (scelte) $('h2', ck).focus(); };
  $$('[data-chiudi]', ck).forEach(x => x.onclick = chiudi); salva.onclick = chiudi; pers.onclick = () => apri(true);
  $$('[data-cookie]').forEach(x => x.onclick = e => { e.preventDefault(); apri(true); });
  if (par.has('cookie')) apri(par.get('cookie') === 'scelte');
}

/* Schede dei corsi: salgono in ordine quando entrano nello schermo */
const schede = $$('.primo, .voce, .corso'), inOrdine = v => v.forEach((x, i) => entra(x, { y: 14, ms: 280, da: .25, dopo: Math.min(i, 4) * 55 }));
if (schede.length && !tornato) { const giu = x => x.getBoundingClientRect().top >= innerHeight; inOrdine(schede.filter(x => !x.hidden && !giu(x))); const io = quandoSiVede(schede.filter(giu), inOrdine); if (f && io) f.addEventListener('input', () => io.disconnect(), { once: true }); }
})();
