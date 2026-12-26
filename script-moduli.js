/* Midia, prototipo finale: moduli, Area Iscritti e pannello. Solo dimostrativo: nessun dato viene inviato o salvato. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const par = new URLSearchParams(location.search), pagina = document.body.dataset.pagina;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const NIENTE = 'Prototipo: non è stato salvato né inviato nulla.';
const mostra = (el, si) => { if (el) el.hidden = !si; };
const { entra, quandoSiVede } = window.midiaMoto, PAROLE = window.midiaParole;
const fuoco = el => { if (!el) return; el.scrollIntoView({ block: 'nearest' }); el.focus({ preventScroll: true }); };

/* ---------- Dati di esempio ---------- */
const GOL = 'Sei iscritto al Programma GOL?', OBB = "Hai assolto l'obbligo scolastico o ne sei prosciolto?";
const SEDE = 'Midia Agenzia di Formazione, Via Lissania 22, Lamezia Terme (CZ)';
const CORSI = {
  facilitatore: { title: 'Facilitatore linguistico e di accompagnamento', href: 'corso.html', a: 'lavoro', l: 'Se cerchi lavoro', foto: ['socio-sanitari', '60% 62%'], req: [GOL, OBB], area: 'Servizi alla persona', funding: 'finanziato', program: 'GOL', audience: 'persone', hours: '600', stageHours: '150', mode: 'mista', location: SEDE, status: 'iscrizioni_aperte', schedule: 'Lezioni teorico-pratiche in aula e online; stage presso cooperative sociali, centri di accoglienza (SAI/CAS), servizi per il lavoro ed enti del Terzo Settore.', summary: "Percorso di qualifica del Programma GOL per accogliere, orientare e accompagnare persone straniere nell'accesso ai servizi.", objectives: 'Accogliere e orientare gli utenti; facilitare la comunicazione tra utenti e operatori; assistere nelle pratiche amministrative e nella compilazione di moduli semplici; supportare mediatori e tecnici senza sostituirsi alla mediazione specialistica.', contents: "Supporto all'accoglienza e all'orientamento di base; facilitazione linguistica di base; supporto all'accesso e all'uso dei servizi pubblici.", recipients: "Persone iscritte al Programma GOL che hanno assolto o sono prosciolte dall'obbligo scolastico. Per i cittadini stranieri è richiesta la conoscenza dell'italiano di livello B1.", certification: "Attestato di Qualifica Professionale EQF 3 riconosciuto dalla Regione Calabria, previo superamento dell'esame; certificazione delle Unità di Competenza acquisite.", allowancePerHour: '3,50' },
  icdl: { title: 'ICDL Base', href: 'corso-icdl.html', a: 'lavoro', l: 'Se cerchi lavoro', foto: ['informatica', '35% 60%'], req: [GOL], area: 'Informatica', funding: 'finanziato', program: 'GOL', audience: 'persone', mode: 'aula', location: SEDE, status: 'raccolta_adesioni', summary: "Competenze digitali di base con certificazione ICDL, nell'ambito del Programma GOL.", objectives: 'Usare il computer e i servizi online in modo sicuro e consapevole.', contents: 'Computer essentials, online essentials, elaborazione testi, fogli di calcolo.', recipients: 'Persone iscritte al Programma GOL.', certification: 'Certificazione ICDL Base (AICA).' },
  pcacademy: { title: 'PCAcademy Gymnasium, la tua palestra del computer', href: 'corso-pcacademy.html', a: 'formazione', l: 'Per tutti', foto: ['informatica', '35% 60%'], req: [], area: 'Informatica', funding: 'non_finanziato', audience: 'persone', mode: 'aula', location: 'Midia Scrl, Via Lissania 22, Lamezia Terme (CZ)', status: 'raccolta_adesioni', summary: 'La linea PCAcademy aiuta a superare le difficoltà con PC, tablet e smartphone: Gymnasium è la palestra per fare pratica.', objectives: 'Prendere confidenza con i dispositivi e gli strumenti digitali di tutti i giorni.', contents: 'Uso di PC, tablet e smartphone; servizi digitali di base (SPID, PEC, firma elettronica).', recipients: 'Chiunque voglia migliorare il rapporto con il computer.' },
  excel: { title: 'Advanced Excel', href: 'corso-excel.html', a: 'imprese', l: 'Per le imprese', foto: ['imprese', '45% 65%'], req: [], area: 'Informatica', funding: 'finanziato', program: 'Voucher formazione continua', audience: 'imprese', mode: 'aula', location: SEDE, status: 'raccolta_adesioni', summary: 'Excel avanzato per dipendenti di aziende, finanziabile con i voucher per la formazione continua.', objectives: 'Analizzare dati e automatizzare report con Excel.', contents: 'Funzioni avanzate, tabelle pivot, analisi dati, automazioni.', recipients: 'Lavoratori di imprese che accedono ai voucher per la formazione continua.' },
};
const STATI_C = Object.fromEntries(Object.entries({ raccolta_adesioni: '', iscrizioni_aperte: 'stato-aperto', iscrizioni_chiuse: 'stato-chiuso', in_corso: 'stato-corso', terminato: 'stato-finito' }).map(([k, c]) => [k, [c, PAROLE.stati[k]]]));
const STATI = { pre_iscritto: ['', 'Pre-iscritto'], in_valutazione: ['stato-corso', 'In valutazione'], ammesso: ['stato-aperto', 'Ammesso'], non_ammesso: ['stato-chiuso', 'Non ammesso'], in_partenza: ['stato-aperto', 'In partenza'], in_corso: ['stato-aperto', 'In corso'], concluso: ['stato-corso', 'Concluso'], attestato_disponibile: ['stato-aperto', 'Attestato disponibile'], lista_attesa: ['stato-finito', "In lista d'attesa"], ritirato: ['stato-chiuso', 'Ritirato'] };
/* Passaggi ammessi: src/domain/enrollment-status.ts */
const AVANTI = { pre_iscritto: ['in_valutazione', 'ritirato'], in_valutazione: ['ammesso', 'non_ammesso', 'lista_attesa', 'ritirato'], ammesso: ['in_partenza', 'ritirato'], in_partenza: ['in_corso', 'ritirato'], in_corso: ['concluso', 'ritirato'], concluso: ['attestato_disponibile'], lista_attesa: ['in_valutazione', 'ritirato'], non_ammesso: [], attestato_disponibile: [], ritirato: [] };
const FONTI = { web: 'Dal sito', sede: 'In sede', telefono: 'Per telefono' };
const ISCRITTI = [
  { id: 1, nome: 'Giulia Esposito', email: 'corsista.a@example.test', corso: 'facilitatore', stato: 'in_valutazione', data: '2026-12-10', fonte: 'web', noto: 'Instagram', crm: 'Inviato al CRM: ultimo aggiornamento il 18/12/2026', storia: [['in_valutazione', '18/12/2026 alle 10:15 · Anna Segreteria', 'Esempio di nota: portare il documento in sede.'], ['pre_iscritto', '10/12/2026 alle 18:42']] },
  { id: 2, nome: 'Giulia Esposito', email: 'corsista.a@example.test', corso: 'icdl', stato: 'pre_iscritto', data: '2026-12-21', fonte: 'web', noto: 'Non indicato', crm: 'In coda per il CRM: invio dei dati al prossimo giro (entro 10 minuti)', storia: [['pre_iscritto', '21/12/2026 alle 21:05']] },
  { id: 3, nome: 'Marco Gallo', email: 'corsista.b@example.test', corso: 'icdl', stato: 'pre_iscritto', data: '2026-12-20', fonte: 'web', noto: 'Passaparola', crm: 'Non inviato: senza consenso marketing', storia: [['pre_iscritto', '20/12/2026 alle 11:30']] },
  { id: 4, nome: 'Persona di esempio A', email: 'esempio.a@example.test', corso: 'facilitatore', stato: 'ammesso', data: '2026-11-24', fonte: 'sede', noto: "Centro per l'impiego", crm: 'Non inviato: senza consenso marketing', attiva: 1, storia: [['ammesso', '02/12/2026 alle 12:20 · Anna Segreteria'], ['in_valutazione', '25/11/2026 alle 09:10 · Anna Segreteria'], ['pre_iscritto', '24/11/2026 alle 16:00 · Anna Segreteria']] },
  { id: 5, nome: 'Persona di esempio B', email: 'esempio.b@example.test', corso: 'pcacademy', stato: 'lista_attesa', data: '2026-11-12', fonte: 'telefono', noto: 'Non indicato', crm: 'Non inviato: senza consenso marketing', attiva: 1, storia: [['lista_attesa', '16/11/2026 alle 10:00 · Anna Segreteria'], ['in_valutazione', '13/11/2026 alle 10:00 · Anna Segreteria'], ['pre_iscritto', '12/11/2026 alle 15:30 · Anna Segreteria']] },
  { id: 6, nome: 'Persona di esempio C', email: 'esempio.c@example.test', corso: 'excel', stato: 'ritirato', data: '2026-11-05', fonte: 'web', noto: 'Google', crm: 'Nel CRM come «non contattare»: senza consenso marketing', storia: [['ritirato', '20/11/2026 alle 17:40 · Anna Segreteria', 'Esempio di nota: ha trovato un altro corso.'], ['pre_iscritto', '05/11/2026 alle 08:55']] },
  ...[[7, 'E'], [8, 'H'], [9, 'I'], [10, 'L']].map(([id, l]) => ({ id, nome: 'Persona di esempio ' + l, email: `esempio.${l.toLowerCase()}@example.test`, corso: 'facilitatore', stato: 'ammesso', data: '2026-11-23', fonte: 'web', noto: 'Non indicato', crm: 'Non inviato: senza consenso marketing', storia: [['ammesso', '02/12/2026 alle 12:30 · Anna Segreteria'], ['in_valutazione', '25/11/2026 alle 09:30 · Anna Segreteria'], ['pre_iscritto', '23/11/2026 alle 17:00']] })),
];
/* Moduli da firmare: stesso elenco per lo staff e per la persona. Sono tutti fogli da scaricare, firmare e inviare.
   Quelli veri li fornisce Midia */
const MODULI = {
  domanda: { t: 'Domanda di iscrizione', istr: 'Compila tutti i campi, scrivi la data e firma in fondo alla seconda pagina.', per: 'tutti', quando: 'subito', obb: 1, pag: 2, file: 'domanda-di-iscrizione.pdf' },
  regolamento: { t: 'Regolamento del corso', istr: 'Leggilo e firma in fondo alla pagina.', per: 'programma', quando: 'subito', obb: 1, pag: 1, file: 'regolamento-del-corso.pdf' },
};
const STATI_M = { rifare: ['stato-chiuso', 'Da rifare'], consegnare: ['', 'Da consegnare'], verifica: ['stato-corso', 'In verifica'], approvato: ['stato-aperto', 'Approvato'] };
const CONSEGNE = { 1: { domanda: ['approvato', '19/12/2026'], regolamento: ['rifare', '20/12/2026', 'Manca la firma', 'Firma in fondo alla pagina.'] }, 2: { domanda: ['verifica', '22/12/2026', 2], regolamento: ['consegnare'] }, 3: { domanda: ['verifica', '21/12/2026', 2], regolamento: ['consegnare'] }, 4: { domanda: ['approvato', '26/11/2026'], regolamento: ['approvato', '26/11/2026'] }, 5: { domanda: ['consegnare'] }, 6: { domanda: ['approvato', '07/11/2026'] } };
for (const id of [7, 8, 9, 10]) CONSEGNE[id] = { domanda: ['approvato', '26/11/2026'], regolamento: ['approvato', '26/11/2026'] };

CONSEGNE[10].regolamento = ['verifica', '21/12/2026', 1];
/* Foglio disegnato: chiaramente un esempio, nessun documento vero */
const foglio = (t, n, firma, righe, foto) => { const G = 'M0 34c12-26 20-26 18-6s14-14 20-10-4 18 8 8 16-12 22-4 14-4 24-8', R = righe || ['Firma'], L = firma || righe ? (R.length > 1 ? 9 : 11) : 15;
  const firme = firma || righe ? R.map((r, i) => { const x = R.length > 1 ? 26 + i * 130 : 150; return `${firma ? '' : `<rect x="${x - 8}" y="326" width="${R.length > 1 ? 122 : 134}" height="76" rx="10" fill="#eaf1fa" stroke="#18519e" stroke-width="2" stroke-dasharray="6 5"/>`}<text x="${x}" y="346" font-size="${R.length > 1 ? 11 : 12}" font-weight="700" fill="#123e7a">${esc(r)}</text>${firma ? `<path transform="translate(${x} 344)" d="${G}" fill="none" stroke="#18519e" stroke-width="2.200" stroke-linecap="round"/>` : ''}<path d="M${x} 388h${R.length > 1 ? 106 : 118}" stroke="#5f7a90"/>`; }).join('') : '';
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${foto ? '-22 -22 344 464' : '0 0 300 420'}" width="600" height="${foto ? 809 : 840}" font-family="sans-serif">${foto ? '<rect x="-22" y="-22" width="344" height="464" fill="#c3d3dd"/><g transform="rotate(-1.200 150 210)">' : ''}<rect width="300" height="420" fill="#fff"/><text x="26" y="46" font-size="15" font-weight="700" fill="#123e7a">${esc(t)}</text><text x="26" y="66" font-size="10" fill="#4a5966">ESEMPIO, pagina ${n}</text>${[...Array(L)].map((_, i) => `<rect x="26" y="${88 + i * 20}" width="${[248, 230, 240, 160][i % 4]}" height="5" rx="2" fill="#cddfe8"/>`).join('')}${firme}${foto ? '</g>' : ''}</svg>`); };
/* PDF minimo, creato nel browser: serve solo a provare «Scarica» */
const scarica = nome => { const t = 'Esempio di modulo Midia: prototipo, foglio senza valore', c = `BT /F1 16 Tf 60 760 Td (${t}) Tj ET`, o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>', `<</Length ${c.length}>>stream\n${c}\nendstream`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>']; let s = '%PDF-1.4\n'; const x = o.map((b, i) => { const p = s.length; s += `${i + 1} 0 obj${b}endobj\n`; return p; }), k = s.length; s += `xref\n0 6\n0000000000 65535 f \n${x.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>startxref\n${k}\n%%EOF`; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'application/pdf' })); a.download = nome.replace(/\.pdf$/, '') + '.pdf'; document.body.append(a); a.click(); a.remove(); annuncia('Foglio di esempio scaricato.'); };
/* Foglio .xlsx fatto nel browser, senza librerie: uno zip non compresso con dentro il minimo che Excel chiede.
   Tutte le celle sono testo, quindi quello che c'è scritto non può mai diventare una formula. fogli: [nome, righe, larghezze] */
window.midiaFoglio = (nome, fogli) => { const T = new TextEncoder(), X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', S = 'http://schemas.openxmlformats.org/', M = S + 'spreadsheetml/2006/main', R = S + 'officeDocument/2006/relationships', P = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  const foglio = ([, righe, larghe]) => `${X}<worksheet xmlns="${M}"><cols>${larghe.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" style="2" customWidth="1"/>`).join('')}</cols><sheetData>${righe.map((r, y) => `<row r="${y + 1}">${r.map((v, x) => v ? `<c r="${String.fromCharCode(65 + x)}${y + 1}" s="${y ? 2 : 1}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>` : '').join('')}</row>`).join('')}</sheetData></worksheet>`;
  const parti = [['[Content_Types].xml', `${X}<Types xmlns="${S}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${P}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${P}styles+xml"/>${fogli.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${P}worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${X}<Relationships xmlns="${S}package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${X}<workbook xmlns="${M}" xmlns:r="${R}"><sheets>${fogli.map(([n], i) => `<sheet name="${esc(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${X}<Relationships xmlns="${S}package/2006/relationships">${fogli.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId9" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', `${X}<styleSheet xmlns="${M}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="49" fontId="1" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>`],
    ...fogli.map((f, i) => [`xl/worksheets/sheet${i + 1}.xml`, foglio(f)])].map(([n, t]) => [T.encode(n), T.encode(t)]);
  const crc = b => { let c = -1; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); } return (c ^ -1) >>> 0; }, num = (...v) => { const o = []; v.forEach(([n, x]) => { for (let i = 0; i < n; i++) o.push(x >>> 8 * i & 255); }); return new Uint8Array(o); };
  const pezzi = [], indice = []; let pos = 0; parti.forEach(([n, b]) => { const c = [[2, 20], [2, 0], [2, 0], [2, 0], [2, 33], [4, crc(b)], [4, b.length], [4, b.length], [2, n.length], [2, 0]]; indice.push(num([4, 0x02014b50], [2, 20], ...c, [2, 0], [2, 0], [2, 0], [4, 0], [4, pos]), n); const t = num([4, 0x04034b50], ...c); pezzi.push(t, n, b); pos += t.length + n.length + b.length; });
  const lungo = indice.reduce((s, x) => s + x.length, 0), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([...pezzi, ...indice, num([4, 0x06054b50], [2, 0], [2, 0], [2, parti.length], [2, parti.length], [4, lungo], [4, pos], [2, 0])], { type: P + 'sheet' })); a.download = nome; document.body.append(a); a.click(); a.remove(); };
const segno = ([c, l]) => `<span class="stato ${c}">${l}</span>`;
const it = d => d.split('-').reverse().join('/');

/* ---------- Lezioni: giorni, orari e aule inventati, uguali per iscritti e staff ----------
   Le date sono testo (anno-mese-giorno) e le ore sono quelle dell'orologio in Italia: così l'ora legale non sposta niente */
const GG = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'], MM = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const Dt = d => new Date(d + 'T12:00:00Z'), piu = (d, n) => { const x = Dt(d); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }, sett = d => Dt(d).getUTCDay(), maiu = t => t[0].toUpperCase() + t.slice(1);
const inParole = d => `${GG[sett(d)]} ${+d.slice(8)} ${MM[+d.slice(5, 7) - 1]}`, mese = d => `${MM[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`, ora1 = t => t.replace(/^0/, ''), orario = l => `dalle ${ora1(l.da)} alle ${ora1(l.a)}`;
const SEDE_M = 'Via Lissania 22, 88046 Lamezia Terme (CZ)', BREVE = { facilitatore: 'Facilitatore linguistico', icdl: 'ICDL Base', pcacademy: 'PCAcademy Gymnasium', excel: 'Advanced Excel' };
const LEZIONI = [
  ...['2027-01-11', '2027-01-13', '2027-01-18', '2027-01-20', '2027-01-25', '2027-01-27', '2027-02-01', '2027-02-03'].map(d => ({ c: 'facilitatore', d, da: '09:00', a: '13:00', ...(d === '2027-01-20' ? { online: 'https://esempio.it/lezione', nota: 'Esempio di nota: tieni vicino carta e penna.' } : { aula: 'Aula 1' }) })),
  ...['2027-01-14', '2027-01-18', '2027-01-21', '2027-01-25', '2027-01-28', '2027-02-01'].map(d => ({ c: 'pcacademy', d, da: '17:00', a: '19:00', aula: 'Aula 2' })),
];
const perData = (a, b) => (a.d + a.da).localeCompare(b.d + b.da);

/* ---------- Google Calendar e promemoria: le stesse regole per pannello e Area Iscritti ----------
   Le scelte del pannello restano in questo browser. ?google=mai|collegato|scaduto|errore, ?promemoria=1|0 e ?email=0 valgono di più.
   Nel pannello, per le lezioni, «adesso» è un momento fisso: lo stesso giorno dell'esempio nell'Area Iscritti */
const SERVIZI = window.midiaServizi, ADESSO = par.get('caso') === 'primo' ? ['2026-12-22', '09:40'] : ['2027-01-12', '09:40'], STATI_G = ['mai', 'collegato', 'scaduto', 'errore'];
let promSi, google = STATI_G.includes(par.get('google')) ? par.get('google') : SERVIZI.dati('google').stato || 'collegato';
const emailSpenta = par.get('email') === '0', QUANDO = { sera: ['il giorno prima, alle 17:00', 1, '17:00'], mattina: ['la mattina stessa, alle 7:00', 0, '07:00'] };
const promemoria = () => { const d = SERVIZI.dati('promemoria'); return { si: promSi ?? SERVIZI.acceso('promemoria', true), quando: QUANDO[d.quando] ? d.quando : 'sera', corsi: d.corsi || {} }; };
/* 'sera', 'mattina' o 'no'. Spenti per tutti vuol dire spenti anche dove il corso ha una scelta sua */
const sceltaP = k => { const p = promemoria(); return !p.si ? 'no' : p.corsi[k] || p.quando; };
const minuto = (d, t) => Dt(d).getTime() / 6e4 + t.slice(0, 2) * 60 + +t.slice(3), ORA_M = minuto(...ADESSO), partenza = l => { const q = QUANDO[sceltaP(l.c)]; return q && { d: piu(l.d, -q[1]), t: q[2] }; };
const ammessi = k => ISCRITTI.filter(i => i.corso === k && ['ammesso', 'in_partenza', 'in_corso'].includes(i.stato)).length, quanteP = n => n === 1 ? '1 persona' : n + ' persone';
/* Queste due non sono arrivate in Google, quando il collegamento è scaduto o c'è un errore */
const mancaG = l => l.c === 'facilitatore' && ['2027-02-01', '2027-02-03'].includes(l.d);
const mailP = (lez, quando) => { const l = lez[0], g = quando === 'mattina' ? 'Oggi' : 'Domani', tit = lez.length > 1 ? `${g} hai ${lez.length} lezioni` : `${g} hai lezione, alle ${ora1(l.da)}`;
  return `<p class="email-o"><span>Oggetto:</span> <strong>${tit}</strong></p><div class="email-c"><img class="logo-n" src="img/midia-logo.svg" alt="Midia Scrl"><p class="tit-n">${tit}</p><p>${maiu(inParole(l.d))}</p>${lez.map(x => `<div class="voce-n"><div><p><strong>${maiu(orario(x))}</strong></p><p>${esc(CORSI[x.c].title)}</p>${x.online ? '<p>Online. Il link è nella tua Area Iscritti.</p>' : `<p>${esc(x.aula)}, ${SEDE_M}</p><p><span class="finto-link">Come arrivare</span></p>`}</div></div>`).join('')}<p><span class="btn btn-s">Apri la tua Area Iscritti</span></p><div class="piede-n"><p>Midia Scrl, 0968 200150</p><p>Non vuoi più i promemoria? <span class="finto-link">Spegnili dal tuo profilo</span></p></div></div>`; };

/* ---------- Aiuti comuni ---------- */
const avviso = (t, x, c = 'ok') => `<div class="alert ${c}" tabindex="-1"><p>${t}</p><div><p>${x}</p></div></div>`;
const messaggi = document.createElement('div'); messaggi.className = 'messaggio-p'; messaggi.setAttribute('role', 'status'); document.body.append(messaggi);
let timer; const annuncia = t => { messaggi.textContent = t; clearTimeout(timer); timer = setTimeout(() => messaggi.textContent = '', 7000); };
const fatto = (dove, t, x, c = 'ok') => { const r = typeof dove === 'string' ? document.getElementById(dove) : dove; r.innerHTML = avviso(t, x, c); r.scrollIntoView({ block: 'nearest' }); };

/* Casi da vedere (?chiave=valore): data-caso mostra, data-senza nasconde, data-al-posto toglie l'altro blocco */
$$('[data-caso]').forEach(e => { const [k, v] = e.dataset.caso.split(':'); if (par.get(k) !== v) return; e.hidden = false; if (e.dataset.alPosto) $(e.dataset.alPosto).hidden = true; });
$$('[data-caso-no]').forEach(e => { const [k, v] = e.dataset.casoNo.split(':'); if (par.get(k) === v) e.hidden = true; });
$$('[data-senza]').forEach(e => mostra(e, !par.has(e.dataset.senza)));
const viste = $$('[data-vista]');
if (viste.length) { const v = par.get('vista') || (par.has('nuovo') && 'nuovo'), k = viste.find(x => x.dataset.vista === v) || viste[0]; viste.forEach(x => mostra(x, x === k)); }

/* Campi condizionati: data-se="nome:valore" */
const condizioni = r => $$('[data-se]', r).forEach(e => { const [k, v] = e.dataset.se.split(':'), f = e.closest('form'); mostra(e, f && new FormData(f).get(k) === v); });
document.addEventListener('change', e => { const f = e.target.closest('form'); if (f) condizioni(f); });
$$('form').forEach(condizioni);

const copia = async b => { const c = document.getElementById(b.dataset.copiaDa), r = $('.esito-spazio', b.closest('.riq')), incolla = b.closest('.fb-passo') ? 'Ti serve tra poco, per incollarlo. Prototipo: l\'indirizzo è di esempio.' : 'Adesso incollalo dove ti serve. Prototipo: l\'indirizzo è di esempio.'; try { await navigator.clipboard.writeText(c.textContent); fatto(r, 'Copiato', incolla); } catch { getSelection().selectAllChildren(c); fatto(r, 'Copia tu', 'L\'indirizzo è selezionato: premi Ctrl e C insieme.', ''); } };

/* Finestre di conferma */
let apertaDa;
const apriD = (id, da) => { apertaDa = da || document.activeElement; document.getElementById(id).showModal(); };
$$('dialog.conferma').forEach(d => d.addEventListener('close', () => apertaDa?.isConnected && apertaDa.focus()));
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('pdf' in b.dataset) return scarica(b.dataset.nome || 'modulo-di-esempio');
  if (b.dataset.copiaDa) return copia(b);
  if (b.dataset.apri) return apriD(b.dataset.apri, b);
  if ('mChiudi' in b.dataset) return b.closest('dialog').close();
  if (b.dataset.fatto) { b.closest('dialog')?.close(); fatto(b.dataset.in, b.dataset.fattoT || 'Fatto', b.dataset.fatto.startsWith('Prototipo') ? b.dataset.fatto : `${b.dataset.fatto} ${NIENTE}`, b.dataset.fatto.startsWith('Prototipo') ? '' : 'ok'); return; }
  if (b.dataset.cf) { const i = $('[name="codiceFiscale"]', b.closest('form')); i.value = b.dataset.cf; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); }
});

/* ---------- Moduli: controllo, riepilogo degli errori, esito ---------- */
const el = (f, n) => { const x = f.elements[n]; return x instanceof RadioNodeList ? x[0] : x; };
const pulisci = f => { $$('.errore', f).forEach(x => 'err' in x.dataset ? x.textContent = '' : x.remove()); $$('[aria-invalid]', f).forEach(x => { x.removeAttribute('aria-invalid'); x.dataset.d ? x.setAttribute('aria-describedby', x.dataset.d) : x.removeAttribute('aria-describedby'); }); const s = $('.riassunto-spazio', f); if (s) s.innerHTML = ''; const o = $('.esito-spazio', f); if (o) o.innerHTML = ''; };
const visibile = x => !x.closest('[hidden]');
const errori = (f, err, titolo = 'Controlla questi dati') => {
  const k = Object.keys(err);
  k.forEach((c, n) => { const x = c && el(f, c); if (!x) return; x.closest('details')?.setAttribute('open', ''); const i = `err-${f.dataset.m}-${n}`; x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', [x.dataset.d, i].filter(Boolean).join(' ')); x.closest('.campo, .spunta, .opzioni, fieldset').insertAdjacentHTML('beforeend', `<p class="errore" id="${i}">Errore: ${esc(err[c])}</p>`); });
  const s = $('.riassunto-spazio', f); if (!s) return el(f, k[0]).focus();
  s.innerHTML = `<div class="riassunto" tabindex="-1" role="group" aria-label="${titolo}"><p class="t">${titolo}</p><ul>${k.map(c => `<li>${c && el(f, c) ? `<button type="button" data-c="${c}">${esc(err[c])}</button>` : esc(err[c])}</li>`).join('')}</ul></div>`;
  $$('button', s).forEach(b => b.onclick = () => { const x = el(f, b.dataset.c); fuoco(x); });
  fuoco($('.riassunto', s)); s.scrollIntoView({ block: 'center' });
};
const controlla = f => {
  const err = {}, v = Object.fromEntries(new FormData(f));
  [...f.elements].forEach(x => { if (!x.name || !visibile(x)) return; const t = String(v[x.name] ?? '').trim();
    if (x.dataset.obb && !t) err[x.name] ??= x.dataset.obb;
    else if (x.dataset.re && t && !new RegExp(x.dataset.re, 'u').test(t)) err[x.name] = x.dataset.rem; });
  return [err, v];
};
/* extra[nome](v, err, f): controlli in più. dopo[nome](v, f): cosa succede se è tutto a posto. titoli[nome]: titolo del riepilogo */
const extra = {}, dopo = {}, titoli = {};
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, n = f.dataset.m; if (!n) return;
  pulisci(f); const [err, v] = controlla(f); extra[n]?.(v, err, f);
  if (Object.keys(err).length) return errori(f, err, titoli[n]);
  if (dopo[n]) return dopo[n](v, f);
  fatto($('.esito-spazio', f), f.dataset.okT, `${f.dataset.ok} ${NIENTE}`);
});
const vai = u => { location.href = u; };

/* ---------- Accesso ---------- */
const accesso = (v, err) => { if (!v.email.trim() || !v.password) err[v.email.trim() ? 'password' : 'email'] = 'Inserisci email e password.'; };
const nuova = (v, err) => { if (v.password.length < 12) err.password = 'La password deve avere almeno 12 caratteri.'; else if (v.password !== v.confirm) err.confirm = 'Le due password non coincidono.'; };
const RIF = 'Accesso non riuscito';
extra.accedi = extra.account = extra['gestione-1'] = accesso; titoli.accedi = titoli.account = titoli['gestione-1'] = RIF;
extra.registrati = extra.nuova = nuova;
dopo.accedi = () => vai('area-iscritti.html');
/* Chi crea l'account durante la pre-iscrizione sa cosa succede dopo */
const daCorso = pagina === 'registrati' && CORSI[par.get('corso')] ? par.get('corso') : '';
const alPosto = (f, h) => { const p = f.parentElement; p.innerHTML = h; fuoco($('.alert', p)); };
dopo.registrati = (v, f) => alPosto(f, avviso('Controlla la tua email', `Ti abbiamo inviato un link per confermare l'indirizzo: aprilo per attivare l'account. Se non lo trovi, guarda anche nella posta indesiderata.</p><p>Se questo indirizzo era già registrato, puoi <a href="accedi.html">accedere</a> o <a href="password-dimenticata.html">recuperare la password</a>.</p>${daCorso ? '<p>Quando hai confermato, torni alla pre-iscrizione. Restano 2 passi.</p>' : ''}<p>${NIENTE}${daCorso ? ` <a href="pre-iscrizione.html?corso=${daCorso}&amp;account=1&amp;ripresa=1">Apri il link dell'email</a>` : ''}`));
dopo.dimenticata = (v, f) => alPosto(f, avviso('Richiesta ricevuta', `Se l'indirizzo corrisponde a un account, riceverai un'email con il link per scegliere una nuova password. Il link vale per un'ora.</p><p>${NIENTE}`));
dopo.nuova = (v, f) => alPosto(f, avviso('Password aggiornata', `La nuova password è attiva. <a href="catalogo.html">Vai ai corsi</a> oppure <a href="area-iscritti.html">apri l'Area Iscritti</a>.</p><p>${NIENTE}`));

/* ---------- Corso scelto (?corso=...) ---------- */
const chiave = CORSI[par.get('corso')] ? par.get('corso') : 'facilitatore', corso = CORSI[chiave], lista = par.has('lista');
if (/^pre-iscrizione/.test(pagina)) {
  $$('[data-c="t"]').forEach(e => e.textContent = corso.title); $$('[data-c="l"]').forEach(e => e.textContent = corso.l);
  $$('.indietro').forEach(e => { e.href = corso.href; }); $$('[data-c-href]').forEach(e => e.href = corso.href);
  $$('[data-testa-corso]').forEach(e => e.className = e.className.replace(/\ba-(lavoro|formazione|imprese|consulenza)\b/, 'a-' + corso.a));
}

/* ---------- Pre-iscrizione ---------- */
const CF = /^[A-Z0-9]{16}$/, normale = s => (s || '').replace(/\s+/g, '').toUpperCase();
const anno = s => { const y = Number(normale(s).slice(6, 8)); return Number.isNaN(y) ? 2000 : y <= 26 ? 2000 + y : 1900 + y; };
const minore = s => CF.test(normale(s)) && anno(s) > 2008;
const domanda = (q, n) => `<fieldset class="opzioni"><legend>${q}</legend><div><label><input type="radio" name="req_${n}" value="si" data-obb="Rispondi alla domanda: ${esc(q)}"><span>Sì</span></label><label><input type="radio" name="req_${n}" value="no"><span>No</span></label></div></fieldset>`;
/* Il portale vero usa la data di nascita intera; nel prototipo basta l'anno */
if (pagina === 'pre-iscrizione') {
  /* Si contano solo i passi veri: account (se manca), dati, consensi. Le domande sui requisiti vengono prima e non hanno numero */
  const w = $('#wizard'), dentro = par.has('account'), NUM = dentro ? ['dati', 'consensi'] : ['account', 'dati', 'consensi'], FILA = [...(corso.req.length && !par.has('ripresa') ? ['requisiti'] : []), ...NUM], posto = id => id === 'nonadatto' ? .5 : id === 'sede' ? FILA.indexOf('dati') + .5 : FILA.indexOf(id), av = $('.avanzamento', w);
  if (lista) { $('h1').textContent = 'Avvisami alla prossima edizione'; $('.pagina .intro').textContent = 'Ti scriviamo noi quando il corso riparte. Per iscriverti online devi avere almeno 18 anni.'; $('[data-m="consensi"] [type=submit]').textContent = 'Avvisami alla prossima edizione'; }
  /* Con un account la testata mostra anche «Esci», come nell'Area Iscritti */
  if (dentro) { const e = '<a class="btn btn-2 btn-s area" href="home.html">Esci</a>', su = $('.testata-dx .area'), giu = $('#menu > .btn'); su.href = giu.href = 'area-iscritti.html'; su.insertAdjacentHTML('afterend', e); giu.insertAdjacentHTML('afterend', e.replace(' btn-s area', '')); }
  const quante = corso.req.length, sigle = PAROLE.spiega(corso.req.join(' '));
  $('#domande').innerHTML = corso.req.map(domanda).join('');
  $('#req-intro').textContent = [quante > 1 ? `Rispondi a ${quante === 2 ? 'due' : quante} domande, per vedere se puoi partecipare.` : 'Rispondi a una domanda, per vedere se puoi partecipare.', ...sigle].join(' ');
  PAROLE.spiega(corso.title).forEach(t => $('.pagina .intro').insertAdjacentHTML('afterend', `<p class="sigla">${t}</p>`));
  $('[data-di]', w).textContent = NUM.length; if (dentro) { av.classList.replace('tre', 'due'); $('i:last-child', av).remove(); }
  mostra($(`[data-passo="${FILA[0]}"] [data-indietro]`, w), false);
  $('[data-reg]', w).href = 'registrati.html?corso=' + chiave;
  let ora;
  const vedi = id => { ora = id; $$('.passo', w).forEach(s => mostra(s, s.dataset.passo === id)); const n = NUM.indexOf(id) + 1; mostra(av, n > 0); $('[data-n]', w).textContent = n; $$('i', av).forEach((x, i) => x.classList.toggle('on', i < n)); };
  const passo = (id, storia = true) => { const era = posto(ora); vedi(id); if (storia) history.pushState({ id }, ''); fuoco($(`#t-${id}`)); w.scrollIntoView({ block: 'start' }); entra($(`.passo[data-passo="${id}"]`, w), { x: posto(id) < era ? -14 : 14, y: 0 }); };
  vedi(FILA[0]);
  addEventListener('popstate', e => passo(e.state?.id || FILA[0], false));
  $$('[data-indietro]', w).forEach(b => b.onclick = () => passo(ora === 'nonadatto' ? 'requisiti' : FILA[FILA.indexOf(ora) - 1]));
  dopo.requisiti = v => { const no = corso.req.filter((q, i) => v['req_' + i] === 'no'); $('#mancanti').innerHTML = no.map(q => `<li>${q} Hai risposto No.</li>`).join(''); $('#dipende').textContent = no.length > 1 ? 'Dipende da queste risposte:' : 'Dipende da questa risposta:'; passo(no.length ? 'nonadatto' : NUM[0]); };
  dopo.account = () => passo('dati');
  const cf = $('[name="codiceFiscale"]', w), dati = $('[data-m="dati"]', w);
  $('[data-passo="sede"]', w).innerHTML = window.midiaSede({ attr: 'id="t-sede"', dati: true });
  cf.oninput = () => { $('#nascita').textContent = CF.test(normale(cf.value)) ? `Data di nascita: 01/01/${anno(cf.value)} (esempio)` : ''; };
  /* Meno di 18 anni: ci si ferma subito, anche se mancano altri dati, e quello che è scritto si cancella */
  extra.dati = (v, err) => { if (!CF.test(normale(v.codiceFiscale))) err.codiceFiscale = 'Il codice fiscale non è valido: controlla di averlo scritto per intero (16 caratteri).'; else if (minore(v.codiceFiscale)) Object.keys(err).forEach(k => delete err[k]); };
  dopo.dati = v => { if (!minore(v.codiceFiscale)) return passo('consensi'); dati.reset(); $('#nascita').textContent = ''; passo('sede'); };  dopo.consensi = () => vai(`pre-iscrizione-inviata.html?corso=${chiave}${lista ? '&lista=1' : ''}`);
}
if (pagina === 'pre-iscrizione-inviata' && lista) { $('h1').textContent = 'Avvisami alla prossima edizione'; $('#inviata').textContent = "Sei in lista d'attesa"; $('#poi').hidden = true; $('.fatto .btn').href = 'area-iscritti.html'; $('.fatto .btn').textContent = 'Vai alla tua area'; $('#ricevuta').textContent = `Ti avviseremo quando apriranno le iscrizioni alla prossima edizione di "${corso.title}".`; }

/* ---------- Foto con il punto da tenere al centro (corsi e foto del sito) ---------- */
function fotoP(b, quando = () => {}) {
  const q = k => $(`[data-fp="${k}"]`, b), [cx, cy] = $$('[type=range]', b), file = $('[type=file]', b), alt = $('[name="fotoAlt"]', b); let nuova = false, src = '', x = 50, y = 50;
  const disegna = () => { $$('img', b).forEach(i => { if (i.getAttribute('src') !== src) i.src = src; }); $$('.ritagli img', b).forEach(i => i.style.objectPosition = `${x}% ${y}%`); q('segno').style.left = x + '%'; q('segno').style.top = y + '%'; cx.value = x; cy.value = y; };
  const stato = n => { nuova = n; ['segno', 'cursori', 'desc'].forEach(k => mostra(q(k), n)); b.classList.toggle('con-punto', n); quando(n); };
  const nuovaF = (u, t) => { src = u; x = y = 50; alt.value = ''; q('nota').textContent = t; q('esito').textContent = 'Adesso scegli il punto importante e scrivi la descrizione, poi salva.'; q('img').alt = 'Foto scelta'; stato(true); disegna(); const m = b.closest('form'); if (m) pulisci(m); };
  file.onchange = () => { const f = file.files[0]; if (!f) return; if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 5 * 1048576) { q('esito').textContent = 'Errore: scegli una foto JPEG, PNG o WebP di al massimo 5 MB.'; file.value = ''; return; } nuovaF(URL.createObjectURL(f), `Foto scelta: ${f.name}`); };
  q('prova').onclick = () => nuovaF('img/formazione-1600.webp', 'Foto di esempio scelta');
  const punto = e => { if (!nuova) return; const r = q('img').getBoundingClientRect(); x = Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * 100); y = Math.round(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) * 100); disegna(); };
  q('zona').onpointerdown = e => { if (!nuova) return; e.preventDefault(); punto(e); q('zona').setPointerCapture(e.pointerId); }; q('zona').onpointermove = e => e.buttons && punto(e);
  cx.oninput = () => { x = +cx.value; disegna(); }; cy.oninput = () => { y = +cy.value; disegna(); };
  return { metti: (u, pos, a, nota) => { src = u; [x, y] = pos.match(/\d+/g).map(Number); alt.value = a; file.value = ''; q('nota').textContent = nota; q('img').alt = a || 'Foto attuale'; q('esito').textContent = ''; stato(false); disegna(); }, nuova: () => nuova, alt: () => alt.value.trim(), src: () => src, pos: () => `${x}% ${y}%`, dici: t => q('esito').textContent = t };
}

/* ---------- Pannello: togliere un corso dal sito e rimetterlo ----------
   I corsi non si cancellano. Le scelte restano fino a «Ricomincia da capo» o alla chiusura della scheda */
const scelteC = (() => { let s; try { s = JSON.parse(sessionStorage.getItem('midia-corsi')); } catch { /* solo prototipo */ } return { fuori: {}, ...s }; })();
const tieniC = () => { try { sessionStorage.setItem('midia-corsi', JSON.stringify(scelteC)); } catch { /* solo prototipo */ } };
const iscrizioniC = k => ISCRITTI.filter(i => i.corso === k).length;
/* Finestra di conferma costruita al momento: il focus parte sempre da «Annulla» */
const chiedi2 = (titolo, testo, azione, classe, fai, primaAnnulla) => {
  const d = document.createElement('dialog'), torna = document.activeElement, si = azione ? `<button type="button" class="btn ${classe}" data-si>${azione}</button>` : '', no = `<button type="button" class="btn${primaAnnulla ? '' : ' btn-2'}" data-m-chiudi autofocus>Annulla</button>`;
  d.className = 'conferma'; d.setAttribute('aria-labelledby', 'chiedi-t');
  d.innerHTML = `<div class="conferma-t"><h2 id="chiedi-t">${titolo}</h2><button class="icona-btn" type="button" data-m-chiudi aria-label="Chiudi"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>${testo}<div class="azioni">${primaAnnulla ? no + si : si + no}</div>`;
  let fatta = false; d.addEventListener('close', () => { d.remove(); if (!fatta && torna?.isConnected) torna.focus(); });
  if (azione) $('[data-si]', d).onclick = () => { fatta = true; d.close(); fai(); };
  document.body.append(d); d.showModal();
};
/* Togliere chiede conferma, rimettere no */
const chiediTogli = (k, titolo, fai) => {
  const n = iscrizioniC(k);
  chiedi2('Togliere il corso dal sito?', `<p class="forte-p">«${esc(titolo)}»</p><ul class="punti"><li>Non compare più ai visitatori.</li><li>Resta nel pannello con tutti i dati.</li><li>Lo puoi rimettere quando vuoi.</li></ul>${n ? `<p><strong>${n === 1 ? 'Ha 1 iscritto: continua a vederlo nella sua area.' : `Ha ${n} iscritti: continuano a vederlo nella loro area.`}</strong></p>` : ''}`, 'Togli dal sito', 'btn-2', fai, true);
};
const dettoSito = (k, via) => via ? ['Corso tolto dal sito', `Non compare più ai visitatori.${iscrizioniC(k) ? ' Chi è iscritto continua a vederlo nella sua area.' : ' Resta nel pannello con tutti i dati.'}`] : ['Corso rimesso sul sito', 'Adesso tutti lo vedono.'];

if (pagina === 'pannello-corsi') {
  const righe = () => $$('tr[data-corso]'), esito = (t, x) => { fatto('esito-corsi', t, `${x} ${NIENTE}`); fuoco($('#esito-corsi .alert')); };
  const dis = () => righe().forEach(r => { const fuori = !!scelteC.fuori[r.dataset.corso]; $('[data-sito]', r).textContent = fuori ? 'Non è sul sito' : 'Visibile sul sito'; mostra($('[data-rimetti]', r), fuori); mostra($('[data-fuori]', r), !fuori); });
  const sito = (k, via) => { scelteC.fuori[k] = via ? 1 : 0; tieniC(); dis(); esito(...dettoSito(k, via)); };
  $('tbody').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.closest('tr').dataset.corso;
    if ('rimetti' in b.dataset) return sito(k, false);
    chiediTogli(k, CORSI[k].title, () => sito(k, true)); });
  $('#corsi-da-capo').onclick = () => { try { sessionStorage.removeItem('midia-corsi'); } catch { /* solo prototipo */ } vai('pannello-corsi.html'); };
  dis();
}

/* ---------- Pannello: corso ---------- */
if (pagina === 'pannello-corso') {
  const f = $('[data-m="corso"]'), nuovo = par.has('nuovo'), c = nuovo ? { req: [], title: '' } : corso, passi = $$('[data-passo-c]', f), schede = $$('[data-vai-passo]'), copia = par.has('copiato');
  const titolo = nuovo ? 'Nuovo corso' : c.title; $$('[data-t-corso]').forEach(e => e.textContent = titolo);
  [...f.elements].forEach(x => { if (x.name && x.type !== 'file' && x.type !== 'checkbox') x.value = c[x.name] ?? (x.tagName === 'SELECT' ? x.options[0].value : ''); });
  if (nuovo || copia) f.elements.published.checked = false;
  if (copia) { $('[data-sul-sito-p]').textContent = 'Il corso non è sul sito: lo vedi solo tu.'; $('#k-status').value = 'raccolta_adesioni'; }
  else if (!nuovo) { $$('[data-c-href]').forEach(x => x.href = c.href); $('#k-status').value = c.status; $('#duplica-b').href = `pannello-corso.html?corso=${chiave}&copiato=1`; $('[data-loc-href]').href = `pannello-locandina.html?corso=${chiave}`; }
  const cons = { raccolta_adesioni: 'Ci si può pre-iscrivere, anche se le date non ci sono ancora.', iscrizioni_aperte: 'Ci si può pre-iscrivere.', iscrizioni_chiuse: 'Non ci si può più pre-iscrivere: resta «Avvisami alla prossima edizione».', in_corso: 'Non ci si può pre-iscrivere: resta «Avvisami alla prossima edizione».', terminato: 'Il corso resta sul sito, ma si può solo chiedere di essere avvisati.' }, dico = () => $('[data-conseg-c]').textContent = cons[$('#k-status').value]; $('#k-status').onchange = dico; dico();
  const pubb = () => $('[data-conseg-p]').textContent = f.elements.published.checked ? 'Quando salvi, tutti vedono il corso così.' : 'Quando salvi, il corso lo vedi solo tu.'; f.elements.published.addEventListener('change', pubb); pubb();
  dopo['stato-corso'] = (v, g) => fatto($('.esito-spazio', g), 'Stato cambiato', `Stato del corso: ${STATI_C[v.status][1]}. ${NIENTE}`);
  if (!nuovo) {
    /* La copia non è ancora salvata: non c'è niente da togliere */
    const k = chiave, n = iscrizioniC(k), riga = $('[data-sul-sito-p]'), comera = riga.innerHTML;
    const dis = () => { const fuori = !!scelteC.fuori[k];
      f.elements.published.checked = !fuori; if (fuori) riga.textContent = `Il corso non è sul sito.${n ? ' Chi è iscritto lo vede nella sua area.' : ''}`; else riga.innerHTML = comera;
      $('#sito-x').textContent = `${fuori ? 'Adesso il corso è fuori dal sito.' : 'Adesso il corso è sul sito.'} Resta nel pannello con tutti i dati.${n ? (n === 1 ? ' Ha 1 iscritto.' : ` Ha ${n} iscritti.`) : ''}`;
      mostra($('#rimetti-b'), fuori); mostra($('#togli-b'), !fuori); };
    const sito = via => { scelteC.fuori[k] = via ? 1 : 0; tieniC(); dis(); $('[data-conseg-p]').textContent = via ? 'Quando salvi, il corso lo vedi solo tu.' : 'Quando salvi, tutti vedono il corso così.'; const [t, x] = dettoSito(k, via); fatto('esito-sito', t, `${x} ${NIENTE}`); fuoco($('#esito-sito .alert')); };
    if (copia) mostra($('.sito-c'), false);
    else { $('#togli-b').onclick = () => chiediTogli(k, c.title, () => sito(true)); $('#rimetti-b').onclick = () => sito(false); dis(); }
  }
  const ol = $('#domande-c'); let id = 0;
  const conta = () => { mostra($('#domande-0'), !ol.children.length); $$('.riq > legend', ol).forEach((l, i) => l.textContent = `Domanda ${i + 1}`); $$('[data-togli]', ol).forEach((b, i) => b.textContent = `Togli la domanda ${i + 1}`); };
  const aggiungi = (q = '') => { const n = ++id, li = document.createElement('li');
    li.innerHTML = `<fieldset class="riq"><legend></legend><div class="campo"><label for="q${n}">Testo della domanda</label><input id="q${n}" name="q${n}" value="${esc(q)}" data-obb="Scrivi la domanda."></div><div class="campo medio-c"><label for="qt${n}">Come si risponde</label><select id="qt${n}" name="qt${n}"><option value="b">Sì o No</option><option value="s">Scelta da un elenco</option><option value="n">Numero (per esempio gli anni di lavoro)</option></select></div><div data-se="qt${n}:b" class="campo medio-c"><label for="qb${n}">Risposta giusta</label><select id="qb${n}" name="qb${n}"><option>Sì</option><option>No</option></select></div><div data-se="qt${n}:s" class="due-campi" hidden><div class="campo"><label for="qo${n}">Risposte possibili (una per riga, almeno due)</label><textarea id="qo${n}" name="qo${n}" rows="3" data-obb="Scrivi almeno due risposte possibili, una per riga."></textarea></div><div class="campo"><label for="qa${n}">Risposte giuste (una per riga)</label><textarea id="qa${n}" name="qa${n}" rows="3" data-obb="Scegli almeno una risposta che dà accesso al corso."></textarea></div></div><div data-se="qt${n}:n" class="due-campi" hidden><div class="campo"><label for="qm${n}">Valore minimo (per esempio 2)</label><input id="qm${n}" name="qm${n}" inputmode="decimal" data-obb="Indica almeno un valore minimo."></div><div class="campo"><label for="qx${n}">Valore massimo (vuoto se non c'è)</label><input id="qx${n}" name="qx${n}" inputmode="decimal"></div></div><div><button class="btn btn-3 btn-s" type="button" data-togli></button></div></fieldset>`;
    ol.append(li); $('[data-togli]', li).onclick = () => { li.remove(); conta(); $('#domanda-piu').focus(); }; conta(); return li; };
  c.req.forEach(aggiungi); conta(); $('#domanda-piu').onclick = () => $('input', aggiungi()).focus();
  const elenco = t => t?.includes(';') ? `<ul class="punti">${t.replace(/\.$/, '').split(';').map(x => x.trim()).filter(Boolean).map(x => `<li>${esc(x[0].toUpperCase() + x.slice(1))}</li>`).join('')}</ul>` : `<p>${esc(t || '')}</p>`;
  const anteprima = () => { const v = Object.fromEntries(new FormData(f)), fin = v.funding === 'finanziato', st = nuovo ? 'raccolta_adesioni' : $('#k-status').value, aperto = PAROLE.aperto(st), costoP = PAROLE.costo(fin, v.program);
    const etic = /\bgol\b/i.test(fin ? v.program : '') ? 'Se cerchi lavoro' : v.audience === 'imprese' ? 'Per le imprese' : 'Per tutti', dom = $$('[name^="q"]', ol).filter(x => /^q\d/.test(x.name) && x.value).map(x => x.value);
    $('#anteprima').innerHTML = `<div class="foglio"><div class="foglio-t"><span class="foglio-foto"><img src="${fp.src()}" alt="" style="object-position:${fp.pos()}"></span><strong>${esc(v.title || 'Titolo del corso')}</strong>${v.summary ? `<p>${esc(v.summary)}</p>` : ''}<p>Etichetta: ${etic}</p></div><div class="foglio-c"><div class="pila">${[['Cosa si impara', v.objectives], ['Argomenti', v.contents], ['Chi può partecipare', v.recipients]].filter(x => x[1]).map(([t, x]) => `<div class="pila-s"><p><strong>${t}</strong></p>${elenco(x)}</div>`).join('')}${dom.length ? `<ul class="punti">${dom.map(q => `<li>${esc(q)}</li>`).join('')}</ul>` : ''}</div><div class="pila"><p>${segno([aperto ? 'stato-aperto' : STATI_C[st][0], PAROLE.frase(st, v.startDate)])}</p><p class="prezzo-a">${costoP[0]}</p>${costoP[1] ? `<p>${esc(costoP[1])}</p>` : ''}<dl>${v.hours ? `<dt>Durata</dt><dd>${esc(v.hours)} ore${v.stageHours ? `, di cui ${esc(v.stageHours)} di stage` : ''}</dd>` : ''}<dt>Come si segue</dt><dd>${PAROLE.modo[v.mode]}</dd>${aperto ? '' : `<dt>Inizio</dt><dd>${v.startDate ? it(v.startDate) : 'Date da decidere'}</dd>`}<dt>Sede</dt><dd>${esc(v.location || 'Sede da decidere')}</dd></dl><span class="btn btn-s">${aperto ? 'Pre-iscriviti' : 'Avvisami alla prossima edizione'}</span></div></div></div>`; };
  let ora = 0, arrivo = nuovo ? 0 : 6;
  const mostraPasso = (n, porta = true) => { ora = n; arrivo = Math.max(arrivo, n); passi.forEach((s, i) => mostra(s, i === n)); schede.forEach((b, i) => { i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.disabled = i > arrivo; }); $('#c-avanti').textContent = n < 6 ? 'Avanti' : nuovo ? 'Salva il corso' : 'Salva le modifiche'; mostra($('#c-indietro'), n > 0); condizioni(f); if (n === 6) anteprima(); if (porta) { fuoco($('h3', passi[n])); passi[n].closest('section.riq').scrollIntoView({ block: 'start' }); } };
  schede.forEach((b, i) => b.onclick = () => { pulisci(f); mostraPasso(i); }); $('#c-indietro').onclick = () => { pulisci(f); mostraPasso(ora - 1); };
  const base = v => { const e = {}, n = s => /^\d{1,6}$/.test(s); if (!v.title.trim()) e.title = 'Scrivi il titolo del corso.'; if (!v.area.trim()) e.area = "Scrivi l'area del corso, per esempio Informatica."; if (!v.hours.trim()) e.hours = 'Indica quante ore dura il corso.'; else if (!n(v.hours) || +v.hours <= 0) e.hours = 'Le ore devono essere un numero intero maggiore di zero.'; if (v.stageHours && !n(v.stageHours)) e.stageHours = 'Le ore di stage devono essere un numero intero (0 o più).'; else if (+v.stageHours > +v.hours) e.stageHours = 'Le ore di stage non possono superare le ore del corso.'; return e; };
  const date = v => { const e = {}; if (v.fadPercent && !(/^\d+$/.test(v.fadPercent) && +v.fadPercent <= 100)) e.fadPercent = 'La parte online va da 0 a 100.'; if (v.startDate && v.endDate && v.endDate < v.startDate) e.endDate = 'La data di fine non può essere prima della data di inizio.'; return e; };
  const cont = v => v.allowancePerHour && !/^\d{1,6}([.,]\d{1,2})?$/.test(v.allowancePerHour) ? { allowancePerHour: "Scrivi l'indennità in euro, per esempio 3,50." } : {};
  extra.corso = (v, err) => { const tutti = { 0: base, 1: date, 3: cont }, da = ora === 6 ? [0, 1, 3] : tutti[ora] ? [ora] : []; for (const n of da) { const e = tutti[n](v); if (Object.keys(e).length) { if (n !== ora) mostraPasso(n, false); Object.assign(err, e); break; } } if ((ora === 4 || ora === 6) && fp.nuova() && !fp.alt()) { if (ora !== 4) mostraPasso(4, false); err.fotoAlt = "Descrivi la foto, per chi non può vederla."; } };
  dopo.corso = () => { if (ora < 6) return mostraPasso(ora + 1); fatto($('.esito-spazio', f), nuovo ? 'Corso creato' : 'Fatto', `${nuovo ? (f.elements.published.checked ? 'Il corso è sul sito.' : 'Lo vedi solo tu: pubblicalo quando è pronto.') : 'Modifiche salvate.'} ${NIENTE}`);
    /* Pubblicato: la locandina è già pronta. Nel prototipo i dati appena scritti passano alla pagina dopo con la memoria della scheda */
    if (!nuovo && !copia) { scelteC.fuori[chiave] = f.elements.published.checked ? 0 : 1; tieniC(); }
    if (!f.elements.published.checked) return;
    const v = Object.fromEntries([...new FormData(f)].filter(([, x]) => typeof x === 'string')), s = fp.src(), a = document.createElement('p'); let u = `pannello-locandina.html?corso=${chiave}`;
    try { sessionStorage.setItem('midia-locandina', JSON.stringify({ ...v, status: nuovo || copia ? 'raccolta_adesioni' : $('#k-status').value, foto: [/^img\//.test(s) ? s.replace(/^img\/|-(800|1600)\.webp$/g, '') : 'aula-lavagna', fp.pos()] })); u = 'pannello-locandina.html?corso=appena'; } catch { /* si apre con i dati di prima */ }
    a.innerHTML = `<a class="btn btn-2 btn-s" href="${u}">Prepara la locandina</a>`; $('.esito-spazio .alert > div', f).append(a); };
  f.elements.brochure.onchange = e => { const x = e.target.files[0]; $('#loc-att').textContent = x ? `File scelto: ${x.name}` : 'Nessun volantino.'; };
  const area = nuovo ? ['aula-lavagna', '50% 45%'] : c.foto, NOTA_F = nuovo ? 'Se non ne scegli una, usiamo la foto della sua materia.' : `Adesso c'è la foto della materia «${c.area}», la stessa dei corsi simili. Puoi sceglierne una solo per questo corso.`;
  const fp = fotoP($('[data-foto-p]'), n => mostra($('#foto-togli'), n)); fp.metti(`img/${area[0]}-800.webp`, area[1], '', NOTA_F);
  $('#foto-togli-si').onclick = () => { $('#togli-foto').close(); fp.metti(`img/${area[0]}-800.webp`, area[1], '', NOTA_F); fp.dici('Foto tolta. Salva per confermare.'); };

  /* ---------- Passo «Lezioni»: ogni cambio si salva subito, poi si può avvisare chi fa il corso ---------- */
  const L = nuovo || copia ? [] : LEZIONI.filter(l => l.c === chiave).map(l => ({ ...l })), dL = $('#lez-d'), fL = $('form', dL), rD = $('#rip-d'), fR = $('form', rD), persone = nuovo || copia ? 0 : ammessi(chiave), quante = quanteP(persone);
  L.forEach(l => { l.cod = 'L-' + l.d.slice(2).replace(/-/g, ''); });
  mostra($('#lez-proto'), chiave === 'facilitatore' && !nuovo && !copia);
  const limiti = () => [f.elements.startDate.value || (L.length && chiave === 'facilitatore' ? '2027-01-11' : ''), f.elements.endDate.value || (L.length && chiave === 'facilitatore' ? '2027-06-30' : '')];
  const doveL = l => l.online ? 'Online' : l.aula, quandoT = l => `${inParole(l.d)}, ${orario(l)}`, insieme = (a, b) => a.d === b.d && a.da < b.a && b.da < a.a;
  /* Doppia: errore. Fuori dalle date o aula occupata: avviso, si può salvare lo stesso */
  const doppia = (l, me) => L.some(x => x !== me && !x.via && insieme(x, l)), attenti = l => { const [a, z] = limiti(), o = l.aula && LEZIONI.find(x => x.c !== chiave && x.aula?.toLowerCase() === l.aula.trim().toLowerCase() && insieme(x, l)); return [l.d < ADESSO[0] ? 'Il giorno è già passato.' : '', (a && l.d < a) || (z && l.d > z) ? `Il giorno è fuori dalle date del corso (${a ? 'dal ' + it(a) : ''}${z ? ' al ' + it(z) : ''}).` : '', o ? `${o.aula} è già occupata: ${BREVE[o.c]}, ${orario(o)}.` : ''].filter(Boolean); };
  /* Per ogni lezione: quando parte il promemoria e se è già in Google Calendar */
  const PUNTO = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, CAMP = PUNTO('<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4"/>'), SPUNTA = PUNTO('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), ATT = PUNTO('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.300l3.500 2"/>'), NO_G = PUNTO('<circle cx="12" cy="12" r="9"/><path d="M12 7v6.500M12 16.600v.1"/>');
  const dettoP = l => { const q = partenza(l), inizio = minuto(l.d, l.da); if (l.via) return 'Promemoria: non parte'; if (inizio <= ORA_M) return l.nuova ? 'Promemoria: non parte' : 'Promemoria inviato'; if (emailSpenta) return 'Promemoria fermo: email spenta'; if (!q) return 'Nessun promemoria'; if (minuto(q.d, q.t) > ORA_M) return `Promemoria: ${q.d === ADESSO[0] ? 'oggi' : `${+q.d.slice(8)} ${MM[+q.d.slice(5, 7) - 1]}`}, ${ora1(q.t)}`; return !l.nuova && !l.era ? 'Promemoria inviato' : inizio - ORA_M > 120 ? 'Promemoria: parte subito' : 'Il promemoria non parte: mancano meno di 2 ore'; };
  const dettoG = l => google === 'collegato' ? (l.tocca ? [ATT, 'Tra poco in Google'] : [SPUNTA, 'In Google']) : l.tocca || mancaG(l) ? [NO_G, 'Non ancora in Google'] : [SPUNTA, 'In Google'];
  const segniL = l => `<p>${CAMP}<span>${dettoP(l)}</span></p>${google === 'mai' ? '' : (([i, t]) => `<p${i === NO_G ? ' class="no-g"' : ''}>${i}<span>${t}</span></p>`)(dettoG(l))}`;
  /* Sotto l'elenco: le due scelte che valgono per tutte le lezioni del corso */
  const disS = () => { const q = sceltaP(chiave), tutti = promemoria().si, sua = tutti && promemoria().corsi[chiave];
    const P = emailSpenta ? ["Fermi: l'invio delle email è spento.", '<a class="btn btn-2 btn-s" href="pannello-email.html">Vai all\'invio delle email</a>'] : !tutti ? ['Spenti per tutti i corsi.', '<a class="btn btn-2 btn-s" href="pannello-promemoria.html">Vai ai promemoria</a>'] : [`${q === 'no' ? 'Spenti per questo corso.' : `Accesi: ${QUANDO[q][0]}.`}${sua ? ' Scelta solo di questo corso.' : ''}${persone || q === 'no' ? '' : ' Adesso nessuno è ammesso: non parte niente.'}`, '<button type="button" class="btn btn-2 btn-s" id="prc-apri">Cambia<span class="solo-lettore"> i promemoria di questo corso</span></button>'];
    const G = { mai: ['Non è collegato.', 'Collega'], collegato: ['Collegato. Le lezioni si aggiornano da sole.', 'Apri'], scaduto: ['Il collegamento è scaduto: i cambi non arrivano.', 'Ricollega'], errore: ['Due lezioni non sono arrivate.', 'Guarda'] }[google];
    $('#lez-serv').innerHTML = `<dl class="serv-l"><div><dt>Promemoria agli iscritti</dt><dd>${P[0]}</dd><dd>${P[1]}</dd></div><div><dt>Google Calendar</dt><dd>${G[0]}</dd><dd><a class="btn btn-2 btn-s" href="pannello-google-calendar.html${par.has('google') ? '?google=' + google : ''}">${G[1]}<span class="solo-lettore"> Google Calendar</span></a></dd></div></dl>`; };
  $('#lez-serv').onclick = e => { if (!e.target.closest('#prc-apri')) return; const p = promemoria(); $('#prc-base').textContent = `Adesso: ${QUANDO[p.quando][0]}.`; $('[data-m="prom-corso"]').elements.q.value = p.corsi[chiave] || ''; apriD('prc-d'); };
  dopo['prom-corso'] = v => { SERVIZI.salva('promemoria', { corsi: { ...promemoria().corsi, [chiave]: v.q } }); disL(); $('#prc-d').close(); $('#prc-apri').focus(); fatto('lez-esito', 'Promemoria cambiati', `${sceltaP(chiave) === 'no' ? 'Per questo corso non partono più.' : `Per questo corso partono ${QUANDO[sceltaP(chiave)][0]}.`} Prototipo: la scelta resta solo in questo browser.`); };
  const disL = () => { L.sort(perData); disS(); const box = $('#lez-l');
    box.innerHTML = !L.length ? '<p class="vuoto-r">Non ci sono ancora lezioni. Chi è ammesso legge: «Le date non ci sono ancora. Quando ci sono, ti scriviamo.»</p>' : `<div class="tab-box"><table class="tab lez-tab"><caption class="solo-lettore">Lezioni del corso</caption><thead><tr><th scope="col">Giorno</th><th scope="col">Ora</th><th scope="col">Dove</th><th scope="col">${google === 'mai' ? 'Promemoria' : 'Promemoria e Google'}</th><th scope="col"><span class="solo-lettore">Azioni</span></th></tr></thead><tbody>${L.map((l, i) => { const di = `<span class="solo-lettore">: ${quandoT(l)}</span>`; return `<tr><td><strong>${maiu(inParole(l.d))}</strong> ${l.d.slice(0, 4)}${l.via ? '<small class="no">Annullata</small>' : l.era ? `<small>Spostata: prima era ${inParole(l.era.d)}, ${orario(l.era)}</small>` : ''}${l.muta && persone ? '<small>Iscritti non ancora avvisati</small>' : ''}</td><td class="ora-t">${ora1(l.da)} - ${ora1(l.a)}</td><td>${esc(doveL(l))}${l.nota ? `<small>${esc(l.nota)}</small>` : ''}</td><td class="segni-l">${segniL(l)}</td><td><div class="az-t">${l.muta && persone ? `<button type="button" class="btn btn-s" data-l-avvisa="${i}">Avvisa${di}</button>` : ''}${l.via ? '' : `<button type="button" class="btn btn-2 btn-s" data-l-cambia="${i}">Cambia${di}</button><button type="button" class="btn btn-3 btn-s" data-l-${l.nuova ? 'elimina' : 'annulla'}="${i}">${l.nuova ? 'Elimina' : 'Annulla'}${di}</button>`}</div></td></tr>`; }).join('')}</tbody></table></div>`; };
  let io, sicuro = false, nuove = [];
  const apriL = (l, v = {}) => { io = l || null; fL.reset(); pulisci(fL); sicuro = false; $('#lz-avvisi').innerHTML = ''; $('#lz-salva').textContent = 'Salva la lezione'; $('#lez-d-t').textContent = l ? 'Sposta o cambia la lezione' : 'Aggiungi una lezione'; const x = { aula: 'Aula 1', ...l, link: l?.online, dove: l?.online ? 'online' : 'aula', ...v }; ['d', 'da', 'a', 'aula', 'link', 'nota'].forEach(k => { fL.elements[k].value = x[k] || ''; }); fL.elements.dove.value = x.dove; condizioni(fL); apriD('lez-d'); };
  fL.addEventListener('input', () => { if (!sicuro) return; sicuro = false; $('#lz-avvisi').innerHTML = ''; $('#lz-salva').textContent = 'Salva la lezione'; });
  const da_a = (v, err) => { if (v.da && v.a && v.a <= v.da && !err.a) err.a = "La fine deve essere dopo l'inizio."; };
  const daModulo = v => ({ c: chiave, d: v.d, da: v.da, a: v.a, ...(v.dove === 'online' ? { online: v.link.trim() } : { aula: v.aula.trim() }), ...(v.nota?.trim() ? { nota: v.nota.trim() } : {}) });
  extra.lezione = (v, err) => { da_a(v, err); if (!Object.keys(err).length && doppia(daModulo(v), io)) err.d = "C'è già una lezione di questo corso in questo giorno, alla stessa ora."; };
  const spostataL = (x, l) => x.d !== l.d || x.da !== l.da || x.a !== l.a, altroP = (x, l) => doveL(x) !== doveL(l) || (x.online || '') !== (l.online || '');
  const cambiaL = (x, l) => { const spostata = spostataL(x, l), altroPosto = altroP(x, l), era = x.era || { d: x.d, da: x.da, a: x.a }; ['aula', 'online', 'nota'].forEach(k => delete x[k]); Object.assign(x, l, { tocca: 1 }, spostata ? { era } : {}, spostata || altroPosto ? { muta: 1 } : {}); return { spostata, altroPosto }; };
  dopo.lezione = v => { const l = daModulo(v), A = attenti(l);
    if (A.length && !sicuro) { sicuro = true; $('#lz-avvisi').innerHTML = avviso('Controlla prima di salvare', A.join(' '), ''); $('#lz-salva').textContent = 'Salva lo stesso'; return fuoco($('#lz-avvisi .alert')); }
    const prima = io, { spostata, altroPosto } = prima ? cambiaL(io, l) : {}; if (!prima) L.push(io = Object.assign(l, { nuova: 1, tocca: 1 }));
    const lui = io; dL.close(); disL(); if (!prima) return salvate('Lezione aggiunta', `${maiu(quandoT(l))}.`, [lui]);
    fatto('lez-esito', spostata ? 'Lezione spostata' : 'Lezione cambiata', `${maiu(quandoT(l))}. ${NIENTE}`); if ((spostata || altroPosto) && persone) avvisa(lui); };
  /* Dopo un'aggiunta l'avviso è facoltativo */
  const salvate = (t, x, chi) => { fatto('lez-esito', t, `${x} ${NIENTE}`); if (!persone) return; const b = document.createElement('p'); b.innerHTML = '<button type="button" class="btn btn-2 btn-s">Avvisa gli iscritti</button>'; b.firstChild.onclick = () => avvisa(chi); $('#lez-esito .alert > div').append(b); };
  let perChi; const avvisa = l => { perChi = [l].flat(); const n = perChi.length, x = perChi[0], T = esc(corso.title), piuL = Array.isArray(l);
    $('#avv-n').innerHTML = `L'email arriva a <strong>${quante}</strong>: chi è ammesso, sta per iniziare o fa già il corso.`; $('#avv-o').textContent = piuL ? (n > 1 ? 'Le date delle lezioni' : 'Una lezione nuova') : x.via ? 'Una lezione è annullata' : x.era ? 'Una lezione è spostata' : 'Una lezione è cambiata';
    const dv = l => l.online ? 'Online. Il link è nella tua Area Iscritti.' : `${esc(l.aula)}, ${SEDE_M}`;
    $('#avv-x').innerHTML = `<p>Ciao,</p>${piuL ? (n > 1 ? `<p>abbiamo aggiunto ${n} lezioni del corso ${T}. La prima è:</p>` : `<p>c'è una lezione nuova del corso ${T}:</p>`) + `<p><strong>${maiu(quandoT(x))}</strong><br>${dv(x)}</p>` : x.via ? `<p>la lezione del corso ${T} di <strong>${quandoT(x)}</strong> è annullata. Questa lezione non si fa.</p>` : `<p>${x.era ? `la lezione del corso ${T} di ${inParole(x.era.d)} è spostata.` : `la lezione del corso ${T} è cambiata.`}</p><p><strong>${x.era ? 'Adesso è ' : ''}${quandoT(x)}</strong><br>${dv(x)}</p>`}<p><span class="btn btn-s">Vedi il calendario</span></p><p>La segreteria di Midia, 0968 200150</p>`; apriD('avv-d'); };
  $('#avv-si').onclick = () => { perChi.forEach(x => { delete x.muta; delete x.nuova; }); $('#avv-d').close(); disL(); fatto('lez-esito', 'Iscritti avvisati', `L'email va a ${quante}. ${NIENTE}`); };
  $('#lez-l').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset; if (k.lCambia) apriL(L[k.lCambia]); if (k.lAvvisa) avvisa(L[k.lAvvisa]); if (k.lAnnulla) { io = L[k.lAnnulla]; $('#ann-q').textContent = maiu(quandoT(io)); apriD('ann-d', b); } if (k.lElimina) { const l = L[k.lElimina]; chiedi2('Eliminare la lezione?', `<p class="forte-p">${maiu(quandoT(l))}</p><p>Nessuno è stato avvisato, quindi sparisce dall'elenco. <strong>Non si può annullare.</strong></p>`, 'Elimina per sempre', 'btn-2 btn-no', () => { L.splice(L.indexOf(l), 1); disL(); fatto('lez-esito', 'Lezione eliminata', `${maiu(quandoT(l))}. ${NIENTE}`); fuoco($('#lez-esito .alert')); }, true); } };
  $('#ann-si').onclick = () => { const l = io; Object.assign(l, { via: 1, muta: 1, tocca: 1 }); $('#ann-d').close(); disL(); fatto('lez-esito', 'Lezione annullata', `${maiu(quandoT(l))}. ${NIENTE}`); if (persone) avvisa(l); };
  $('#lez-piu').onclick = () => apriL();
  $('#lez-proto').onclick = e => { const p = e.target.dataset.provaL; if (!p) return; apriL(null, { fine: { d: '2027-02-08', da: '13:00', a: '09:00' }, doppia: { d: '2027-01-18', da: '09:00', a: '13:00' }, fuori: { d: '2027-07-05', da: '09:00', a: '13:00' }, aula: { d: '2027-01-14', da: '16:00', a: '18:00', aula: 'Aula 2' }, tardi: { d: '2027-01-12', da: '11:00', a: '13:00' } }[p]); fL.requestSubmit(); };
  /* Ripeti ogni settimana: prima l'elenco, poi si salva */
  const passoR = si => { mostra(fR, !si); mostra($('#rip-e'), si); };
  $('#lez-rip').onclick = () => { fR.reset(); pulisci(fR); passoR(false); const [a, z] = limiti(); fR.elements.dal.value = L.length ? piu(L[L.length - 1].d, 1) : a; fR.elements.al.value = z; fR.elements.aula.value = 'Aula 1'; condizioni(fR); apriD('rip-d'); };
  extra.ripeti = (v, err) => { da_a(v, err); if (![1, 2, 3, 4, 5, 6].some(n => v['g' + n])) err.g1 = 'Scegli almeno un giorno.'; if (v.dal && v.al && v.al < v.dal) err.al = "L'ultimo giorno non può essere prima del primo."; else if (v.dal && v.al && piu(v.dal, 400) < v.al) err.al = 'Scegli al massimo un anno.'; };
  const contaR = () => { const n = $$('#rip-l input:checked').length; $('#rip-n').textContent = n === 1 ? 'Stai per aggiungere 1 lezione' : `Stai per aggiungere ${n} lezioni`; $('#rip-si').textContent = n === 1 ? 'Salva 1 lezione' : `Salva ${n} lezioni`; $('#rip-si').disabled = !n; };
  dopo.ripeti = v => { nuove = []; for (let d = v.dal; d <= v.al; d = piu(d, 1)) if (v['g' + sett(d)]) nuove.push(daModulo({ ...v, d }));
    if (!nuove.length) return errori(fR, { al: 'Tra questi due giorni non c\'è nessuna lezione: controlla le date.' });
    $('#rip-l').innerHTML = nuove.map((l, i) => { const no = doppia(l), A = no ? ["C'è già una lezione a quest'ora."] : attenti(l); return `<li><div class="spunta"><input type="checkbox" id="rl${i}" data-i="${i}"${no ? ' disabled' : ' checked'}><label for="rl${i}">${maiu(inParole(l.d))} ${l.d.slice(0, 4)}, ${orario(l)}${A.length ? `<small>${esc(A.join(' '))}</small>` : ''}</label></div></li>`; }).join(''); contaR(); passoR(true); $('#rip-n').focus(); rD.scrollTop = 0; };
  $('#rip-l').onchange = contaR; $('#rip-no').onclick = () => { passoR(false); fR.elements.dal.focus(); };
  $('#rip-si').onclick = () => { const s = $$('#rip-l input:checked').map(x => nuove[x.dataset.i]); s.forEach(x => { x.nuova = x.tocca = 1; }); L.push(...s); rD.close(); disL(); salvate(s.length === 1 ? '1 lezione aggiunta' : s.length + ' lezioni aggiunte', `La prima è ${quandoT(s[0])}.`, s); };
  /* ---------- Lezioni da un foglio Excel ----------
     Si scarica, si compila, si carica. Prima di salvare si vede sempre cosa cambia; con un errore non si salva niente.
     Nel prototipo il file scelto non viene letto: le righe sono quelle degli esempi qui sotto, ma il confronto con le lezioni è vero */
  const dX = $('#xl-d'), fX = $('[data-m="foglio"]'), COL = ['Giorno', 'Dalle', 'Alle', 'Dove', 'Link', 'Nota', 'Annullata', 'Codice'], NOMI_F = { giusto: 'foglio giusto', errori: 'foglio con errori', tipo: 'non è un file Excel', grande: 'file troppo grande', uguale: 'nessun cambiamento' };
  const rigaF = l => [it(l.d), l.da, l.a, doveL(l), l.online || '', l.nota || '', l.via ? 'Sì' : '', l.cod || ''];
  const passoX = (n, porta = true) => { $$('[data-xl]').forEach(s => mostra(s, s.dataset.xl === String(n))); if (porta) { $('#xl-' + n).focus({ preventScroll: true }); dX.scrollTop = 0; } };
  let casoF = NOMI_F[par.get('foglio')] ? par.get('foglio') : 'giusto', esitoF;
  const apriX = () => { fX.reset(); pulisci(fX); $('#xl-esito').innerHTML = ''; $('#xl-caso').textContent = NOMI_F[casoF]; $('#xl-dentro').textContent = L.length ? `Dentro ${L.length === 1 ? "c'è già la lezione" : `ci sono già le ${L.length} lezioni`} di questo corso. Se hai un foglio vecchio, scaricane uno nuovo.` : 'Il foglio è vuoto: le colonne sono già pronte.'; $('#xl-scarica').className = 'btn'; $('[data-xl="1"] [data-xl-va]').className = 'btn btn-2'; if (!dX.open) apriD('xl-d', $('#lez-xl')); };
  $('#lez-xl').onclick = () => { apriX(); passoX(1); };
  $('#xl-scarica').onclick = () => { L.forEach((l, i) => { l.cod ||= 'L-N' + (i + 1); });
    window.midiaFoglio(`lezioni-${chiave}.xlsx`, [['Lezioni', [COL, ...L.map(rigaF)], [13, 8, 8, 26, 30, 40, 11, 12]], ['Istruzioni', [['Come si compila', ''], ['Lezione nuova', 'Scrivila nella prima riga vuota. Lascia vuota la colonna Codice.'], ['Lezione da cambiare', 'Correggi la sua riga.'], ['Lezione da annullare', 'Scrivi Sì nella colonna Annullata. Se togli la riga, la lezione resta com\'è.'], ['Lezione online', 'Scrivi Online nella colonna Dove e il link nella colonna Link.'], ['Codice', 'Non toccarlo: serve al portale per riconoscere la lezione.'], ['', ''], ['Una riga di esempio', ''], ...COL.map((c, i) => [c, ['25/01/2027', '09:00', '13:00', 'Aula 1', '', 'Porta un documento', '', ''][i]])], [24, 80]]]);
    fatto('xl-esito', 'Foglio scaricato', 'Aprilo con Excel. Prototipo: le lezioni sono di esempio.'); $('#xl-scarica').className = 'btn btn-2'; $('[data-xl="1"] [data-xl-va]').className = 'btn'; };
  $$('[data-xl-va]').forEach(b => b.onclick = () => passoX(b.dataset.xlVa)); $('#xl-altro').onclick = () => { apriX(); passoX(3); };
  /* Le righe degli esempi: partono dal foglio scaricato, con qualche riga cambiata */
  const righeF = caso => { const R = L.map((l, i) => { l.cod ||= 'L-N' + (i + 1); return rigaF(l); }), di = c => R.find(r => r[7] === c), metti = (c, v) => { const r = di(c); if (r) Object.entries(v).forEach(([k, x]) => { r[k] = x; }); };
    const nuova = (g, da = '09:00', a = '13:00', dove = 'Aula 1', link = '') => R.push([g, da, a, dove, link, '', '', '']);
    if (caso === 'giusto') { metti('L-270125', { 0: '26/01/2027', 1: '14:00', 2: '18:00' }); metti('L-270127', { 3: 'Aula 2' }); metti('L-270201', { 6: 'Sì' }); const i = R.findIndex(r => r[7] === 'L-270203'); if (i >= 0) R.splice(i, 1); nuova('08/02/2027'); nuova('10/02/2027'); }
    if (caso === 'errori') { metti('L-270113', { 2: '' }); metti('L-270120', { 4: '' }); metti('L-270127', { 1: '13:00', 2: '09:00' }); metti('L-270203', { 7: 'L-27' }); nuova('30/02/2027'); nuova('25/01/2027', '10:00', '12:00'); }
    return R; };
  const giornoF = t => { const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(t.trim()); if (!m) return ''; const d = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`, x = new Date(d + 'T12:00:00Z'); return !isNaN(x) && x.toISOString().slice(0, 10) === d ? d : ''; }, oraF = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim()); return m && m[1] < 24 && m[2] < 60 ? m[1].padStart(2, '0') + ':' + m[2] : ''; };
  const confronta = righe => { const E = { nuove: [], cambiate: [], annullate: [], uguali: [], errori: [], fuori: [] }, viste = new Set(), buone = [];
    righe.forEach((r, i) => { const n = i + 2, [g, da, a, dove, link, nota, via, cod] = r.map(x => x.trim()), male = t => { E.errori.push([n, t]); bene = false; }; let bene = true;
      const c = cod && L.find(l => l.cod === cod); if (c) viste.add(c); if (cod && !c) return male(`il codice «${esc(cod)}» non esiste. Scarica di nuovo il foglio e non toccare la colonna «Codice».`);
      const l = { c: chiave, d: giornoF(g), da: oraF(da), a: oraF(a), ...(/^(online|a distanza)$/i.test(dove) ? { online: link } : { aula: dove }), ...(nota ? { nota } : {}) }, si = /^s[iì]$/i.test(via);
      if (!g) male('manca il giorno. Scrivi per esempio 25/01/2027.'); else if (!l.d) male(`il giorno «${esc(g)}» non esiste. Scrivi giorno, mese e anno, per esempio 25/01/2027.`);
      if (!da) male("manca l'ora di inizio. Scrivi per esempio 09:00."); else if (!l.da) male(`l'ora «${esc(da)}» non va bene. Scrivi per esempio 09:00.`);
      if (!a) male("manca l'ora di fine. Scrivi per esempio 13:00."); else if (!l.a) male(`l'ora «${esc(a)}» non va bene. Scrivi per esempio 13:00.`); else if (l.da && l.a <= l.da) male("la fine è prima dell'inizio. Controlla «Dalle» e «Alle».");
      if (!dove) male('manca il luogo. Scrivi l\'aula, oppure «Online».'); else if ('online' in l && !/^https:\/\/\S+\.\S+$/.test(l.online)) male('manca il link della lezione online. Inizia con https://.');
      if (via && !si) male('nella colonna «Annullata» scrivi «Sì», oppure lasciala vuota.'); if (si && !c) male('una lezione nuova non può essere già annullata. Togli il «Sì» o la riga.'); if (c?.via && !si) male('questa lezione è già annullata. Per rifarla scrivi una riga nuova, senza codice.');
      if (bene) buone.push({ n, c, l, si }); });
    L.forEach(l => { if (!viste.has(l) && !l.via) E.fuori.push(l); });
    buone.forEach((b, i) => { const { n, c, l, si } = b; if (si) return E[c.via ? 'uguali' : 'annullate'].push(c);
      const x = buone.slice(0, i).find(y => !y.si && insieme(y.l, l)), y = !x && E.fuori.find(y => insieme(y, l)); if (x || y) return E.errori.push([n, x ? `c'è già una lezione in quel giorno, alla stessa ora: è alla riga ${x.n}.` : "c'è già una lezione in quel giorno, alla stessa ora. Nel foglio non c'è, ma nel portale sì."]);
      if (!c) E.nuove.push(l); else if (spostataL(c, l) || altroP(c, l) || (c.nota || '') !== (l.nota || '')) E.cambiate.push([c, l]); else E.uguali.push(c); });
    E.errori.sort((a, b) => a[0] - b[0]); return E; };
  const cambi = n => n === 1 ? '1 cambio' : n + ' cambi', riga2 = l => `${quandoT(l)}, ${esc(doveL(l))}`, riga1 = l => maiu(riga2(l)), guarda = l => { const A = attenti(l); return A.length ? `<small class="att-x"><strong>Attenzione:</strong> ${esc(A.join(' '))}</small>` : ''; };
  const gruppo = (t, L, riga, sotto = '') => L.length ? `<section class="gr-x"><h4>${t} <span>(${L.length})</span></h4>${sotto ? `<p>${sotto}</p>` : ''}<ul>${L.map(x => `<li>${riga(x)}</li>`).join('')}</ul></section>` : '';
  const vediF = caso => { casoF = caso; apriX(); if (caso === 'tipo' || caso === 'grande') { passoX(3); return errori(fX, { file: caso === 'tipo' ? DETTO_F.tipo('calendario.pdf') : DETTO_F.grande(3.4 * 1048576) }, 'Il foglio non va bene'); }
    const E = esitoF = confronta(righeF(caso)), n = E.nuove.length + E.cambiate.length + E.annullate.length, s = $('#xl-salva'), t = $('#xl-4'), k = new Set(E.errori.map(x => x[0])).size; s.hidden = !!k || !n; $('#xl-altro').className = s.hidden ? 'btn' : 'btn btn-2'; $('#xl-altro').textContent = k ? 'Carica il foglio corretto' : 'Carica un altro foglio';
    t.textContent = k ? (k === 1 ? "C'è una riga da correggere" : `Ci sono ${k} righe da correggere`) : n ? 'Controlla prima di salvare' : 'Non cambia niente'; s.textContent = 'Salva ' + cambi(n);
    $('#xl-r').innerHTML = k ? `<p><strong>Non abbiamo salvato niente.</strong> Correggi queste righe in Excel, salva il foglio e caricalo di nuovo.</p><ol class="err-x">${E.errori.map(([r, x]) => `<li><strong>Riga ${r}:</strong> ${x}</li>`).join('')}</ol>`
      : !n ? `<p>Il foglio è uguale alle lezioni che ci sono già. Non c'è niente da salvare.</p>${gruppo('Non sono nel foglio: restano come sono', E.fuori, riga1)}`
      : `<p>Non hai ancora salvato. Se qualcosa non torna, correggi il foglio e caricalo di nuovo.</p>${gruppo('Lezioni nuove', E.nuove, l => riga1(l) + guarda(l))}${gruppo('Lezioni cambiate', E.cambiate, ([c, l]) => `<span class="era-x">Prima: ${riga2(c)}</span><span><strong>Adesso:</strong> ${riga2(l)}</span>${(c.nota || '') !== (l.nota || '') ? `<span>Nota: ${esc(l.nota || 'nessuna')}</span>` : ''}${guarda(l)}`)}${gruppo('Lezioni annullate', E.annullate, riga1)}${gruppo('Non sono nel foglio: restano come sono', E.fuori, riga1, 'Per annullarne una, scrivi «Sì» nella colonna «Annullata».')}${E.uguali.length ? `<details class="apribile"><summary>Uguali a prima (${E.uguali.length})</summary><ul class="punti">${E.uguali.map(l => `<li>${riga1(l)}${l.via ? ', annullata' : ''}</li>`).join('')}</ul></details>` : ''}`;
    passoX(4); };
  const DETTO_F = { tipo: n => `«${n}» non è un foglio Excel. In Excel scegli «Salva con nome» e il tipo .xlsx.`, grande: b => `Il file è troppo grande: ${(b / 1048576).toFixed(1).replace('.', ',')} MB, il massimo è 1 MB. Togli le immagini, oppure scarica un foglio nuovo.` };
  titoli.foglio = 'Il foglio non va bene'; extra.foglio = (v, err) => { const x = v.file; if (!x?.name) err.file = 'Scegli prima il foglio.'; else if (!/\.xlsx$/i.test(x.name)) err.file = DETTO_F.tipo(x.name); else if (x.size > 1048576) err.file = DETTO_F.grande(x.size); };
  dopo.foglio = () => vediF(['tipo', 'grande'].includes(casoF) ? 'giusto' : casoF);
  dX.addEventListener('click', e => { const b = e.target.closest('[data-foglio]'); if (b) vediF(b.dataset.foglio); }); $('#lez-proto').addEventListener('click', e => { const b = e.target.closest('[data-foglio]'); if (b) vediF(b.dataset.foglio); });
  $('#xl-salva').onclick = () => { const E = esitoF, coppie = E.cambiate.map(([c, l]) => { const prima = { ...c }; cambiaL(c, l); return [prima, c]; }); E.annullate.forEach(l => Object.assign(l, { via: 1, muta: 1, tocca: 1 })); E.nuove.forEach(l => Object.assign(l, { nuova: 1, tocca: 1 })); L.push(...E.nuove);
    const n = E.nuove.length + E.cambiate.length + E.annullate.length, conta = (k, una, piu) => k ? `${k} ${k === 1 ? una : piu}` : ''; dX.close(); disL();
    fatto('lez-esito', 'Lezioni aggiornate', `${maiu([conta(E.nuove.length, 'nuova', 'nuove'), conta(E.cambiate.length, 'cambiata', 'cambiate'), conta(E.annullate.length, 'annullata', 'annullate')].filter(Boolean).join(', '))}. ${NIENTE}`); if (persone && n) avvisaF(E, coppie); };
  /* Dopo un foglio: una sola email con tutti i cambi */
  const avvisaF = (E, coppie) => { avvisa([...E.nuove, ...coppie.map(x => x[1]), ...E.annullate]); $('#avv-o').textContent = 'Le lezioni del corso sono cambiate'; const lista = (t, x) => x.length ? `<p class="gr-n">${t}</p><ul class="punti">${x.map(r => `<li>${r}</li>`).join('')}</ul>` : '';
    $('#avv-x').innerHTML = `<p>Ciao,</p><p>ci sono dei cambi nelle lezioni del corso ${esc(corso.title)}.</p>${lista('Lezioni nuove', E.nuove.map(riga1))}${lista('Lezioni cambiate', coppie.map(([p, l]) => `Prima: ${quandoT(p)}, ${esc(doveL(p))}. <strong>Adesso: ${quandoT(l)}, ${esc(doveL(l))}.</strong>`))}${lista('Lezioni annullate', E.annullate.map(l => `${maiu(quandoT(l))}. Non si fa.`))}<p><span class="btn btn-s">Vedi il calendario</span></p><p>La segreteria di Midia, 0968 200150</p>`; };
  /* Senza lezioni gli esempi «errori» e «nessun cambiamento» non hanno niente da confrontare */
  if (!L.length) $$('#xl-casi [data-foglio="errori"], #xl-casi [data-foglio="uguale"]').forEach(b => b.closest('li').remove());
  disL();
  const P = { lezioni: 2, foto: 4 }[par.get('passo')]; mostraPasso(P || 0, !!P);
  if (P === 2 && par.has('foglio')) { const x = par.get('foglio'); NOMI_F[x] ? vediF(x) : (apriX(), passoX(['2', '3'].includes(x) ? x : 1)); }
}

/* ---------- Pannello: locandina ----------
   Un solo disegno in tre formati: tutto è in cqw, cioè in parti della larghezza del foglio. Etichetta e colore seguono la regola delle aree */
if (pagina === 'pannello-locandina') {
  const f = $('#loc-f'), po = $('#poster'), caso = par.get('caso'), L = { ...CORSI };
  try { const x = JSON.parse(sessionStorage.getItem('midia-locandina')); if (x?.title) L.appena = { ...x, a: x.funding === 'finanziato' && /\bgol\b/i.test(x.program) ? 'lavoro' : x.audience === 'imprese' ? 'imprese' : 'formazione' }; } catch { /* restano i corsi di esempio */ }
  const F = { post: ['4 / 5', 'Post per Facebook e Instagram: 1080 per 1350 pixel, PNG.'], storia: ['9 / 16', 'Storia per Facebook, Instagram e WhatsApp: 1080 per 1920 pixel, PNG.'], a4: ['210 / 297', 'Foglio A4 per la stampa: 21 per 29,7 centimetri, PDF.'] };
  const MODO = PAROLE.modo, SCH = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.500C10 5 7 4.500 3.500 4.800v13.400c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.400"/></svg>';
  const loghi = {}; let k = L[par.get('corso')] ? par.get('corso') : 'facilitatore';
  if (caso === 'loghi') loghi[k] = ['', '', ''];
  f.elements.corso.innerHTML = Object.entries(L).map(([i, c]) => `<option value="${i}"${i === k ? ' selected' : ''}>${esc(c.title)}${i === 'appena' ? ' (appena salvato)' : ''}</option>`).join('');
  const disegna = () => {
    k = f.elements.corso.value; const c = L[k], t = caso === 'lungo' && k === 'facilitatore' ? "Facilitatore linguistico e di accompagnamento per l'accoglienza, l'orientamento e l'accesso ai servizi pubblici del territorio" : c.title, fin = c.funding === 'finanziato', [forma, misura] = F[f.elements.formato.value], mancano = fin && !loghi[k];
    const [cos, chi] = PAROLE.costo(fin, c.program), dati = [!fin ? cos : cos === 'Gratuito' && chi ? `${cos}. ${chi}` : cos, c.hours ? `${c.hours} ore${+c.stageHours ? `, di cui ${c.stageHours} di stage` : ''}` : '', MODO[c.mode] + (/Lamezia Terme/.test(c.location) && c.mode !== 'fad' ? ', a Lamezia Terme' : ''), PAROLE.frase(c.status, c.startDate)].filter(Boolean);
    po.className = `poster a-${c.a} f-${f.elements.formato.value}`; po.style.aspectRatio = forma; $('#l-misura').textContent = misura;
    $('.tondo', po).className = 'tondo' + (caso === 'senza-foto' ? ' segno' : ''); $('.tondo', po).innerHTML = caso === 'senza-foto' ? SCH : `<img src="img/${c.foto[0]}-1600.webp" alt="" style="object-position:${c.foto[1]}">`;
    $('.tit', po).textContent = t; $('.dati-p', po).innerHTML = dati.map(x => `<span>${esc(x)}</span>`).join('');
    $('#l-dati').innerHTML = [t, ...dati].map(x => `<li>${esc(x)}</li>`).join('');
    /* Titolo: grande finché non tocca la luna, poi si riduce; se è molto lungo si riduce anche la luna. Non si taglia mai */
    const s = $('.scritte', po), l = $('.luna', po), prova = min => { let m = f.elements.formato.value === 'post' ? 8.4 : 9.6; do { po.style.setProperty('--tit', m + 'cqw'); m -= 0.3; } while (s.offsetTop < l.offsetTop + l.offsetHeight + 4 && m > min); return s.offsetTop >= l.offsetTop + l.offsetHeight; }; if (!prova(6)) { po.classList.add('lungo-p'); prova(4); }
    $('.loghi-p', po).innerHTML = !fin ? '' : mancano ? '<span class="manca">Mancano i loghi dei finanziatori</span>' : loghi[k].map((u, i) => u ? `<img src="${u}" alt="Logo di un finanziatore">` : `<span>Logo ${i + 1}</span>`).join('');
    mostra($('#l-loghi'), fin); $('#l-avviso').innerHTML = mancano ? avviso('Mancano i loghi dei finanziatori', `Questo corso è finanziato${c.program ? ` (${esc(c.program)})` : ''}: i loghi sono obbligatori. Caricali qui sotto, poi puoi scaricare la locandina.`, 'no') : '';
    const b = $('#l-scarica'); b.disabled = mancano; mancano ? b.setAttribute('aria-describedby', 'l-avviso') : b.removeAttribute('aria-describedby'); $('#l-esito').innerHTML = '';
    $$('[data-l]').forEach(a => { a.href = `pannello-corso.html?corso=${k === 'appena' ? 'facilitatore' : k}`; }); $('[data-l="torna"]').textContent = c.title;
  };
  f.onchange = e => {
    if (e.target.type !== 'file') return disegna();
    const buoni = [...e.target.files].filter(x => /^image\/(png|jpeg|svg\+xml)$/.test(x.type)); if (buoni.length) loghi[k] = buoni.map(x => URL.createObjectURL(x)); e.target.value = ''; disegna();
    fatto('l-esito', buoni.length ? 'Loghi aggiunti' : 'File non adatto', buoni.length ? `Controlla che si leggano bene nella fascia bianca. ${NIENTE}` : 'Scegli immagini PNG, JPEG o SVG.', buoni.length ? 'ok' : 'no'); };
  $('#l-scarica').onclick = () => fatto('l-esito', 'La locandina è pronta', `Nel portale qui si scarica il file. Prototipo: non è stato scaricato nulla.`, '');
  disegna(); document.fonts?.ready.then(disegna);
}

/* ---------- Pannello: iscritti ---------- */
const CONSEG = { in_valutazione: 'Controlli se ha i requisiti, poi decidi. Puoi ancora cambiare idea.', ammesso: 'La persona è ammessa al corso. Se c\'è un modulo da fare dopo l\'ammissione, glielo chiediamo adesso.', non_ammesso: 'La persona non partecipa. Non si può annullare: scrivi il motivo.', in_partenza: 'Il corso sta per iniziare.', in_corso: 'La persona sta seguendo il corso.', concluso: 'Il corso è finito. Dopo resta solo l\'attestato.', attestato_disponibile: 'La persona sa che può ritirare l\'attestato. È l\'ultimo passo: non si può annullare.', lista_attesa: 'La persona aspetta un posto. Potrai rimetterla in valutazione.', ritirato: 'La persona lascia il corso. Non si può annullare.' };
const MOTIVO = 'Scrivi il motivo: lo leggete solo voi dello staff.';
const moduliDi = id => Object.entries(CONSEGNE[id] || {}), mancanti = id => moduliDi(id).filter(([, m]) => ['consegnare', 'rifare'].includes(m[0])).length, daVer = id => moduliDi(id).filter(([, m]) => m[0] === 'verifica').length;
const conto = n => n === 1 ? '1 modulo' : n + ' moduli';
if (pagina === 'pannello-iscritti') {
  const f = $('#filtri-i'), tb = $('#tabella-i tbody'), col = $('.colonne'); const VISTE = ['tabella', 'colonne']; let vista = VISTE.includes(par.get('vista')) ? par.get('vista') : 'tabella', mossa, presa;
  for (const [k, v] of par) if (f.elements[k]) f.elements[k].value = v;
  if (['da', 'a', 'fonte'].some(k => par.get(k))) $('#altri-f').open = true;
  const righe = () => { const v = Object.fromEntries(new FormData(f)); return ISCRITTI.filter(x => ['corso', 'stato', 'fonte'].every(k => !v[k] || x[k] === v[k]) && (!v.da || x.data >= v.da) && (!v.a || x.data <= v.a) && (!v.moduli || (v.moduli === 'mancanti' ? mancanti : daVer)(x.id))).sort((a, b) => b.data.localeCompare(a.data)); };
  const nota = x => [daVer(x.id) && `${conto(daVer(x.id))} da controllare`, mancanti(x.id) && `${conto(mancanti(x.id))} da consegnare`].filter(Boolean).join(', ');
  const disegna = () => {
    const r = righe(), filtri = Object.values(Object.fromEntries(new FormData(f))).some(Boolean);
    $('#conta-i').textContent = `${r.length === 1 ? '1 iscrizione' : r.length + ' iscrizioni'}${filtri ? ' con i filtri scelti' : ''}`; mostra($('#togli-i'), filtri);
    tb.innerHTML = r.map(x => `<tr><td><a class="nome-t" href="pannello-iscritto.html?id=${x.id}">${x.nome}</a></td><td>${CORSI[x.corso].title}</td><td>${segno(STATI[x.stato])}${nota(x) ? `<small>${nota(x)}</small>` : ''}</td><td>${it(x.data)}</td></tr>`).join('') || '<tr><td colspan="4"><p class="vuoto-r">Nessuno con questi filtri. Togline uno per vedere più persone.</p></td></tr>';
    col.innerHTML = Object.entries(STATI).map(([s, [, l]]) => { const y = r.filter(x => x.stato === s); return `<section class="colonna" data-s="${s}" aria-labelledby="col-${s}"><h2 id="col-${s}">${l} (${y.length})</h2>${y.map(x => `<div class="scheda-i" draggable="true" data-id="${x.id}"><a class="nome-t" draggable="false" href="pannello-iscritto.html?id=${x.id}">${x.nome}</a><p>${CORSI[x.corso].title}</p>${AVANTI[s].length ? `<button type="button" class="link testo-b" aria-expanded="false" data-sposta>Sposta in…<span class="solo-lettore"> (${x.nome})</span></button><ul hidden>${AVANTI[s].map(t => `<li><button type="button" data-a="${t}">${STATI[t][1]}</button></li>`).join('')}</ul>` : '<p>Percorso finito</p>'}</div>`).join('') || '<p>Nessuno</p>'}</section>`; }).join('');
    mostra($('#tabella-i'), vista === 'tabella'); mostra($('#colonne-i'), vista === 'colonne'); $$('[data-vista-i]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vistaI === vista));
  };
  const chiedi = (id, a, da) => { const x = ISCRITTI.find(i => i.id === +id), g = $('[data-m="sposta"]'), l = STATI[a][1]; mossa = [x, a]; pulisci(g); g.reset(); $('#sposta-t').textContent = `${x.nome}: «${l}»?`; $('[data-conseg]', g).textContent = CONSEG[a]; $('[type=submit]', g).textContent = `Segna come «${l}»`; $('label', g).textContent = a === 'non_ammesso' ? 'Motivo' : 'Nota per lo staff (facoltativa)'; apriD('sposta', da); };
  extra.sposta = (v, err) => { if (mossa[1] === 'non_ammesso' && !v.note.trim()) err.note = MOTIVO; };
  dopo.sposta = (v, g) => { mossa[0].stato = mossa[1]; g.closest('dialog').close(); disegna(); fatto('esito-i', 'Fatto', `${mossa[0].nome} adesso è «${STATI[mossa[1]][1]}».${v.notify ? ' Le abbiamo inviato un\'email.' : ''} ${NIENTE}`); };
  col.onclick = e => { const s = e.target.closest('[data-sposta]'), a = e.target.closest('[data-a]'); if (s) { const u = s.nextElementSibling; u.hidden = !u.hidden; s.setAttribute('aria-expanded', !u.hidden); } if (a) chiedi(a.closest('.scheda-i').dataset.id, a.dataset.a, a); };
  col.ondragstart = e => { const c = e.target.closest('.scheda-i'); if (!c) return; presa = c.dataset.id; e.dataTransfer.setData('text/plain', presa); const ok = AVANTI[ISCRITTI.find(i => i.id === +presa).stato]; $$('.colonna').forEach(k => k.classList.add(ok.includes(k.dataset.s) ? 'si' : 'no')); };
  col.ondragover = e => { if (e.target.closest('.colonna.si')) e.preventDefault(); };
  col.ondrop = e => { const k = e.target.closest('.colonna.si'); if (k) { e.preventDefault(); chiedi(presa, k.dataset.s); } };
  col.ondragend = () => $$('.colonna').forEach(k => k.classList.remove('si', 'no'));
  f.oninput = disegna; $('#togli-i').onclick = () => { f.reset(); disegna(); f.elements.corso.focus(); };
  $$('[data-vista-i]').forEach(b => b.onclick = () => { vista = b.dataset.vistaI; disegna(); }); disegna();
}
if (pagina === 'pannello-iscritto') {
  const x = ISCRITTI.find(i => i.id === +par.get('id')) || ISCRITTI[0], q = (k, h) => $$(`[data-p="${k}"]`).forEach(e => e.innerHTML = h), f = $('[data-m="stato-i"]');
  const disegna = () => {
    q('nome', x.nome); q('stato', segno(STATI[x.stato])); q('email', x.email); q('email-s', x.email); q('tel', '000 0000000'); q('crm', x.crm); q('corso', `<a href="pannello-corso.html?corso=${x.corso}">${CORSI[x.corso].title}</a>`); q('data', x.storia.at(-1)[1].split(' · ')[0]); q('fonte', FONTI[x.fonte]); q('noto', x.noto);
    q('moduli', `<ul class="staff moduli-s">${moduliDi(x.id).map(([k, m]) => `<li><div><p><strong>${MODULI[k].t}</strong></p><p>${segno(m[0] === 'verifica' ? ['stato-corso', 'Da controllare'] : STATI_M[m[0]])}${m[1] ? `<span class="piano"> ${m[1]}</span>` : ''}</p>${m[0] === 'rifare' ? `<p class="piano">${m[2]}. ${m[3]}</p>` : ''}</div>${m[0] === 'verifica' ? `<a class="btn btn-2 btn-s" href="pannello-moduli-verifica.html?chi=${x.id}">Controlla<span class="solo-lettore"> ${MODULI[k].t}</span></a>` : m[0] === 'approvato' ? `<button type="button" class="btn btn-3 btn-s" data-pdf data-nome="${MODULI[k].file}">Scarica<span class="solo-lettore"> ${MODULI[k].t}</span></button>` : ''}</li>`).join('')}</ul>`);
    q('risposte', CORSI[x.corso].req.length ? `<h3>Risposte date</h3><dl class="righe-dati spazio-s">${CORSI[x.corso].req.map(r => `<div><dt>${r}</dt><dd>Sì</dd></div>`).join('')}</dl>` : '');
    q('storico', x.storia.map(([s, d, n]) => `<li><strong>${STATI[s][1]}</strong><span>${d}</span>${n ? `<p>${esc(n)}</p>` : ''}</li>`).join(''));
    const t = AVANTI[x.stato]; mostra(f, t.length); mostra($('[data-finale]'), !t.length); mostra($('[data-solo-piu]'), t.length > 1); f.elements.to.innerHTML = t.map(s => `<option value="${s}">Segna come «${STATI[s][1]}»</option>`).join(''); mossa(); mostra($('[data-attiva]'), x.attiva);
  };
  const mossa = () => { const a = f.elements.to.value; if (!a) return; $('[type=submit]', f).textContent = `Segna come «${STATI[a][1]}»`; $('[data-conseg]', f).textContent = CONSEG[a]; $('label[for="k-note"]').textContent = a === 'non_ammesso' ? 'Motivo' : 'Nota per lo staff (facoltativa)'; };
  f.elements.to.onchange = mossa;
  extra['stato-i'] = (v, err) => { if (v.to === 'non_ammesso' && !v.note.trim()) err.note = MOTIVO; };
  const esitoF = document.createElement('div'); esitoF.className = 'esito-spazio'; esitoF.setAttribute('aria-live', 'polite'); f.before(esitoF);
  dopo['stato-i'] = v => { x.stato = v.to; x.storia.unshift([v.to, '22/12/2026 alle 10:00 · Admin Midia', v.note]); f.reset(); disegna(); fatto(esitoF, 'Fatto', `${x.nome} adesso è «${STATI[v.to][1]}».${v.notify ? ' Le abbiamo inviato un\'email.' : ''} ${NIENTE}`); fuoco($('.alert', esitoF)); };
  disegna();
  const g = $('[data-m="persona"]'), [n, ...c] = x.nome.split(' '); g.elements.firstName.value = n; g.elements.lastName.value = c.join(' '); g.elements.phone.value = '000 0000000';
  extra['correggi-email'] = (v, err) => { if (!err.correctEmail && v.correctEmail !== v.correctEmailRepeat) err.correctEmailRepeat = 'Le due email sono diverse.'; };
  const a = $('[data-m="aggiungi"]'), cf = a.elements.codiceFiscale;
  /* Solo maggiorenni: si dice appena il codice è completo, così non si compila il resto per niente */
  const SOLO_18 = 'Il portale è solo per maggiorenni. I minorenni si gestiscono in sede.';
  cf.addEventListener('input', () => { $('#n-solo18').innerHTML = minore(cf.value) ? `<div class="alert no"><p>${SOLO_18}</p></div>` : ''; });
  extra.persona = (v, err) => { if (minore(v.codiceFiscale)) err.codiceFiscale = SOLO_18; };
  a.elements.courseId.onchange = e => { const r = CORSI[e.target.value]?.req || []; $('#req-n').innerHTML = r.map(domanda).join(''); mostra($('#req-n'), r.length); };
  extra.aggiungi = (v, err) => { if (!err.email && v.email !== v.emailRepeat) err.emailRepeat = 'Le due email sono diverse.'; if (minore(v.codiceFiscale)) { Object.keys(err).forEach(k => delete err[k]); err.codiceFiscale = SOLO_18; return; } (CORSI[v.courseId]?.req || []).forEach((r, i) => { if (v['req_' + i] === 'no') err['req_' + i] = `Non può iscriversi a questo corso: ${r}`; }); };
  dopo.aggiungi = () => vai('pannello-iscritto.html?id=4&aggiunto=1');
}

/* ---------- Pannello: casi da risolvere ed eliminazione dell'account ---------- */
let eliminato = false, casoCf;
const persona = () => pagina === 'pannello-cancellazioni' ? 'Persona di esempio C' : $('[data-p="nome"]').textContent;
extra.elimina = (v, err) => { if (v.conferma.trim().toLowerCase() !== persona().toLowerCase()) err.conferma = `Scrivi nome e cognome per intero: ${persona()}.`; };
dopo.elimina = (v, f) => { eliminato = true; f.closest('dialog').close(); f.reset(); const b = $('[data-apri="elimina"]'); b.disabled = true; fatto('esito-elimina', 'Account eliminato', `I dati della persona sono stati cancellati. ${NIENTE}`); };
const chiudiCaso = t => { $('#caso').hidden = true; fatto('esito-caso', 'Fatto', `${t} ${NIENTE}`); mostra($('#nessun-caso'), true); fuoco($('#esito-caso .alert')); };
extra.cf = (v, err) => { if (v.azione === 'chiudi' && !v.nota.trim()) err.nota = 'Scrivi in due parole come lo hai capito.'; if (v.azione === 'collega' && !v.documento) err.documento = 'Scegli il documento che hai visto.'; if (v.azione === 'aspetta' && !v.nota2.trim()) err.nota2 = 'Scrivi cosa manca, così chi legge sa cosa fare.'; };
dopo.cf = v => { casoCf = v.azione; if (casoCf === 'aspetta') return fatto('esito-caso', 'Nota salvata', `Il caso resta in elenco. ${NIENTE}`); $('[data-cf-testo]').textContent = casoCf === 'chiudi' ? 'Il codice resta sull\'account di Marco Gallo. Il caso si chiude e non cambia nulla.' : 'Il codice passa alla Persona di esempio D. Marco Gallo resta senza codice fiscale e riceve un\'email. Ogni passaggio viene registrato.'; apriD('cf-si', $('[data-m="cf"] [type=submit]')); };
if (pagina === 'pannello-codici-fiscali') $('#cf-ok').onclick = () => { $('#cf-si').close(); chiudiCaso(casoCf === 'chiudi' ? 'Il codice resta a Marco Gallo.' : 'Il codice adesso è della Persona di esempio D. Marco Gallo riceve un\'email.'); };
extra['chiudi-canc'] = (v, err) => { if (v.esito === 'respinta' && !v.motivo.trim()) err.motivo = 'Scrivi il motivo: la persona ha diritto di saperlo.'; if (v.esito === 'evasa' && !eliminato) err.esito = 'Prima elimina l\'account con il pulsante qui sotto, poi invia la risposta.'; };
dopo['chiudi-canc'] = v => chiudiCaso(v.esito === 'evasa' ? 'La persona riceve un\'email: i suoi dati sono stati cancellati.' : 'La persona riceve un\'email con il motivo.');

/* ---------- Pannello: statistiche (numeri inventati) ---------- */
if (pagina === 'pannello-statistiche') {
  const f = $('#periodo'), OGGI = new Date(2026, 11, 22), G = 864e5, iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, giorno = s => { const [a, m, d] = s.split('-'); return new Date(a, m - 1, d); };
  const PESI = { corsi: [['Facilitatore linguistico e di accompagnamento', 46], ['ICDL Base', 28], ['PCAcademy Gymnasium, la tua palestra del computer', 16], ['Advanced Excel', 10]], provenienza: [['instagram', 31], ['Non si sa', 27], ['facebook', 21], ['google', 15], ['newsletter', 6]], conosciuto: [['Instagram', 24], ['Passaparola', 22], ['Facebook', 17], ["Centro per l'impiego", 14], ['Google', 11], ['Altro', 3], ['Non lo ha detto', 9]], campagne: [['Nessuna campagna', 58], ['esempio-icdl-gennaio', 22], ['esempio-volantino', 12], ['esempio-gol-autunno', 8]], stati: Object.values(STATI).map(([, l], i) => [l, [22, 18, 13, 6, 4, 14, 9, 6, 3, 5][i]]) };
  /* Resti più alti: le voci sommano sempre al totale */
  const riparti = (p, tot) => { const s = p.reduce((a, x) => a + x[1], 0), r = p.map(([l, w]) => [l, Math.floor(tot * w / s), tot * w / s % 1]); let m = tot - r.reduce((a, x) => a + x[1], 0); [...r].sort((a, b) => b[2] - a[2]).forEach(x => { if (m-- > 0) x[1]++; }); return r.map(([l, n]) => [l, n]); };
  const alGiorno = d => { const n = Math.round(d / G), m = d.getMonth(); if (d.getDay() === 0) return n % 3 === 0 ? 1 : 0; return Math.max(0, [1, 1, 1, 1, 1, 0, 0, 0, 2, 2, 2, 1][m] + (n * 7 % 5 === 0 ? 1 : 0) - (n * 3 % 4 === 0 ? 1 : 0)); };
  const barre = (cap, th, r, tot) => { const max = Math.max(...r.map(x => x[1]), 1); return `<table class="barre"><caption class="solo-lettore">${cap}</caption><thead><tr><th scope="col">${th}</th><td></td><th scope="col" class="n">Iscrizioni</th><th scope="col" class="n">Sul totale</th></tr></thead><tbody>${r.map(([l, n]) => `<tr${n ? '' : ' class="zero"'}><th scope="row">${l}</th><td aria-hidden="true"><i style="width:${n / max * 100}%"></i></td><td class="n">${n}</td><td class="n">${Math.round(n / tot * 100)}%</td></tr>`).join('')}</tbody></table>`; };
  const disegna = (da, a) => {
    const sett = new Map(); let tot = 0;
    for (let d = new Date(da); d <= a; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) { const l = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7), k = iso(l), n = alGiorno(d); tot += n; sett.set(k, (sett.get(k) || 0) + n); }
    f.elements.da.value = iso(da); f.elements.a.value = iso(a); const per = `dal ${it(iso(da))} al ${it(iso(a))}`; $('#totale').innerHTML = `<b>${tot}</b> ${tot === 1 ? 'iscrizione' : 'iscrizioni'} ${per}`;
    if (!tot) return $$('[data-stat]').forEach(x => x.innerHTML = '<p>Nessuna iscrizione in questo periodo. Prova a sceglierne uno più ampio.</p>');
    const w = [...sett], max = Math.max(...w.map(x => x[1]));
    $('[data-stat="settimane"]').innerHTML = `<div role="img" aria-label="Iscrizioni per settimana ${per}. I numeri sono nella tabella qui sotto."><div class="sett${w.length > 20 ? ' fitte' : ''}">${w.map(([k, n]) => `<div title="Settimana dal ${it(k)}: ${n}"><b>${n}</b><i style="height:${n / max * 170}px"></i></div>`).join('')}</div><p class="sett-e"><span>${it(w[0][0])}</span><span>${it(w.at(-1)[0])}</span></p></div><details class="apribile"><summary>Mostra i numeri settimana per settimana</summary>${barre(`Iscrizioni per settimana ${per}`, 'Settimana dal', w.map(([k, n]) => [it(k), n]), tot)}</details>`;
    for (const [k, th] of [['corsi', 'Corso'], ['provenienza', 'Provenienza'], ['conosciuto', 'Risposta'], ['campagne', 'Campagna'], ['stati', 'Stato']]) $(`[data-stat="${k}"]`).innerHTML = barre(`Iscrizioni: ${th.toLowerCase()}, ${per}`, th, riparti(PESI[k], tot), tot);
  };
  const giorni = n => new Date(OGGI.getFullYear(), OGGI.getMonth(), OGGI.getDate() - n + 1), scegli = k => { $$('[data-periodo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.periodo === k)); $('#esito-p').innerHTML = ''; k === '30' || k === '90' ? disegna(giorni(+k), OGGI) : k === 'anno' ? disegna(new Date(2026, 0, 1), OGGI) : k === 'scorso' && disegna(new Date(2025, 0, 1), new Date(2025, 11, 31)); };
  $$('[data-periodo]').forEach(b => b.onclick = () => scegli(b.dataset.periodo));
  f.addEventListener('submit', e => { e.preventDefault(); const { da, a } = Object.fromEntries(new FormData(f)), m = !da || !a ? 'Le date del periodo non sono valide: mostro gli ultimi 90 giorni.' : da > a ? 'La data di inizio viene dopo quella di fine: mostro gli ultimi 90 giorni.' : giorno(a) - giorno(da) > 1096 * G ? 'Il periodo può essere al massimo di tre anni: mostro gli ultimi 90 giorni.' : ''; if (m) { scegli('90'); return fatto('esito-p', 'Periodo non valido', m, 'no'); } scegli(''); disegna(giorno(da), giorno(a)); });
  scegli('90');
}

/* ---------- Pannello: editor, pagine, blog ---------- */
$$('[data-editor]').forEach(ed => {
  const t = $('.testo-ed', ed), box = $('.inserto', ed), CMD = { h2: ['formatBlock', 'h2'], h3: ['formatBlock', 'h3'], bold: ['bold'], ul: ['insertUnorderedList'], ol: ['insertOrderedList'] }; let sel;
  const salvaSel = () => { const s = getSelection(); if (s.rangeCount && t.contains(s.anchorNode)) sel = s.getRangeAt(0).cloneRange(); }, riprendi = () => { t.focus(); const s = getSelection(); if (sel) { s.removeAllRanges(); s.addRange(sel); } else { s.selectAllChildren(t); s.collapseToEnd(); } };
  t.addEventListener('blur', salvaSel);
  $$('[data-cmd]', ed).forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => { riprendi(); const [c, v] = CMD[b.dataset.cmd]; document.execCommand(c, false, v && document.queryCommandValue('formatBlock') === v ? 'p' : v); }; });
  const chiudi = () => { box.hidden = true; $$('[data-inserto]', ed).forEach(b => b.setAttribute('aria-expanded', false)); };
  const inserisci = h => { riprendi(); document.execCommand('insertHTML', false, h); chiudi(); };
  const CAMPI = { link: ['Indirizzo del link', 'Seleziona prima le parole da collegare. Per esempio https://www.regione.calabria.it', 'Applica il link', v => /^(https?:\/\/|mailto:|\/(?!\/))\S+$/.test(v), 'Usa un indirizzo completo che inizia con https://, http:// oppure mailto:.', v => { const s = sel && !sel.collapsed ? sel.toString() : v; return `<a href="${esc(v)}">${esc(s)}</a>`; }], video: ['Indirizzo del video su YouTube', 'Copialo dalla barra degli indirizzi o da “Condividi” su YouTube. Sul sito il video si carica solo quando il visitatore preme “Guarda il video”.', 'Inserisci il video', v => /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v), 'Incolla un indirizzo di YouTube (youtube.com o youtu.be).', v => `<p class="segnaposto">Video YouTube: ${esc(v)}</p><p><br></p>`], image: ["Descrizione dell'immagine", "Cosa si vede, per chi non può vedere l'immagine. Nel prototipo si inserisce una foto di esempio.", "Inserisci l'immagine", v => v, "Descrivi la foto, per chi non può vederla.", v => `<p><img src="img/aula-lavagna-800.webp" alt="${esc(v)}"></p><p><br></p>`], pdf: ["Nome dell'allegato", 'Solo PDF, al massimo 10 MB. Sul sito compare come link da scaricare. Nel prototipo si inserisce un segnaposto.', "Inserisci l'allegato", v => v, "Scrivi il nome dell'allegato.", v => `<p class="segnaposto">Allegato PDF: ${esc(v)}</p><p><br></p>`] };
  $$('[data-inserto]', ed).forEach(b => b.onclick = () => { salvaSel(); const aperto = b.getAttribute('aria-expanded') === 'true'; chiudi(); if (aperto) return; const [l, h, az, ok, er, html] = CAMPI[b.dataset.inserto]; b.setAttribute('aria-expanded', true); box.hidden = false; box.innerHTML = `<div class="campo"><label for="ins">${l}</label><p class="aiuto-c" id="ins-h">${h}</p><input id="ins" aria-describedby="ins-h" autocomplete="off"></div><div class="azioni"><button type="button" class="btn btn-2 btn-s">${az}</button><button type="button" class="btn btn-3 btn-s">Annulla</button></div>`; const i = $('input', box), [si, no] = $$('button', box); i.focus(); no.onclick = () => { chiudi(); b.focus(); }; const go = () => { $('.errore', box)?.remove(); const v = i.value.trim(); if (!ok(v)) { i.setAttribute('aria-invalid', true); i.setAttribute('aria-describedby', 'ins-h ins-e'); i.parentElement.insertAdjacentHTML('beforeend', `<p class="errore" id="ins-e">Errore: ${er}</p>`); return i.focus(); } inserisci(html(v)); }; si.onclick = go; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } }; });
});
const vuotoEd = f => { const t = $('.testo-ed', f); return !t.textContent.trim() && !$('img, .segnaposto', t); };
const erroreEd = (f, m) => { const t = $('.testo-ed', f); $('.riassunto-spazio', f).innerHTML = `<div class="riassunto" tabindex="-1" role="group" aria-label="Controlla questi dati"><p class="t">Controlla questi dati</p><ul><li><button type="button">${m}</button></li></ul></div>`; $('.riassunto button', f).onclick = () => t.focus(); fuoco($('.riassunto', f)); };
const nuovoSi = si => { $$('[data-nuova-si]').forEach(e => mostra(e, si)); $$('[data-nuova-no]').forEach(e => mostra(e, !si)); };
if (pagina === 'pannello-pagine') {
  const f = $('[data-m="pagina"]'), nuova = par.get('vista') === 'nuova', t = $$('[data-pagina-t]').find(x => x.dataset.paginaT === par.get('p')) || $('[data-pagina-t]');
  if (nuova) viste.forEach(v => mostra(v, v.dataset.vista === 'pagina')); nuovoSi(nuova);
  const [note, corpo] = t.innerHTML.split('<hr>'), e = f.elements;
  if (nuova) { mostra($('#punti'), false); e.published.checked = false; $('#pg-salva').textContent = 'Crea la pagina'; let tocco; e.slug.oninput = () => tocco = 1; e.title.oninput = () => { if (!tocco) e.slug.value = e.title.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }; }
  else { $$('[data-pg="t"]').forEach(x => x.textContent = t.dataset.t); $('[data-pg="link"]').href = t.dataset.link; e.title.value = t.dataset.t; e.seoDescription.value = t.dataset.d; $('.testo-ed', f).innerHTML = corpo; $('[data-pg="note"]').innerHTML = note; mostra($('#punti'), note); }
  extra.pagina = (v, err) => { if (nuova && !/^[a-z0-9]+(-[a-z0-9]+)*(\/[a-z0-9]+(-[a-z0-9]+)*)*$/.test(v.slug)) err.slug = "Scrivi l'indirizzo con lettere minuscole, numeri e trattini."; };
  dopo.pagina = v => { if (vuotoEd(f)) return erroreEd(f, 'Scrivi il testo della pagina.'); if (v.reviewDone) mostra($('#punti'), false); fatto($('.esito-spazio', f), nuova ? 'Pagina creata' : 'Fatto', `${nuova ? (v.published ? 'Si vede già sul sito.' : 'La vedi solo tu: spunta «Mostra la pagina sul sito» quando è pronta.') : 'Pagina salvata.'} ${NIENTE}`); };
}
if (pagina === 'pannello-blog') {
  const f = $('[data-m="articolo"]'), e = f.elements, nuovo = par.has('nuovo'), S1 = "Esempio: qui compare il riassunto dell'articolo, in due o tre righe, con la sua foto di copertina.", S2 = "Esempio: riassunto dell'articolo.";
  const A = { 1: ["Titolo dell'articolo più recente, scritto dal pannello", 'corsi-e-opportunita', S1, 'pubblicato', 'articolo.html'], 2: ['Secondo articolo, con il corso collegato', 'lavoro-e-tirocini', S2, 'pubblicato', 'articolo-2.html', 'facilitatore'], 3: ['Terzo articolo, anche senza foto di copertina', 'vita-in-midia', S2, 'pubblicato', 'articolo-3.html', '', 1], 4: ['Esempio di articolo programmato', 'corsi-e-opportunita', S2, 'programmato', 'articolo.html'], 5: ['Esempio di bozza', 'imprese', S2, 'bozza', 'articolo.html'] }, a = A[par.get('n')] || A[1];
  nuovoSi(nuovo); const bott = $('#ar-salva');
  if (nuovo) bott.textContent = 'Salva la bozza';
  else {
    $$('[data-ar="t"]').forEach(x => x.textContent = a[0]); $$('[data-ar="link"]').forEach(x => x.href = a[4]); mostra($('[data-ar="pub"]'), a[3] === 'pubblicato');
    e.title.value = a[0]; e.category.value = a[1]; e.excerpt.value = a[2]; e.linkedCourseId.value = a[5] || ''; e.status.value = a[3]; if (a[3] === 'programmato') e.publishAt.value = '2027-01-10T09:00';
    $('.testo-ed', f).innerHTML = '<p>Esempio: questo è il testo dell\'articolo. Il paragrafo può contenere <strong>parole in evidenza</strong> e <a href="catalogo.html">link alle pagine del sito</a>.</p><h2>Esempio di titolo di sezione</h2><p>Esempio: un secondo paragrafo.</p>';
    if (a[6]) $('[data-togli-foto]', f).dataset.subito = 1;
    const et = () => bott.textContent = { bozza: 'Salva la bozza', programmato: 'Salva e programma', pubblicato: a[3] === 'pubblicato' ? 'Salva le modifiche' : 'Pubblica' }[e.status.value]; f.addEventListener('change', et); et(); condizioni(f);
  }
  const sociale = () => { const c = e.condividi.checked; mostra($('[data-social]', f), c); $('[data-social-c]', f).textContent = c ? 'Quando l\'articolo è sul sito, esce da solo anche su Facebook, una volta sola.' : 'L\'articolo si legge solo sul sito.'; }; if (!nuovo && ['3', '5'].includes(par.get('n'))) e.condividi.checked = false; e.condividi.addEventListener('change', sociale); sociale();
  extra.articolo = (v, err) => { if (!nuovo && v.status === 'programmato') { if (!v.publishAt) err.publishAt = 'Scegli giorno e ora di pubblicazione.'; else if (v.publishAt <= '2026-12-22T10:00') err.publishAt = 'Scegli una data futura, oppure pubblica subito.'; } if (!nuovo && $('.anteprima-f img', f) && !v.coverAlt.trim()) err.coverAlt = "Descrivi la foto, per chi non può vederla."; };
  dopo.articolo = v => { if (vuotoEd(f)) return erroreEd(f, "Scrivi il testo dell'articolo."); if (nuovo) return vai('pannello-blog.html?vista=articolo&n=5&creato=1'); fatto($('.esito-spazio', f), 'Fatto', `${v.status === 'bozza' ? 'Bozza salvata.' : v.status === 'programmato' ? `Pubblicazione programmata: ${it(v.publishAt.slice(0, 10))} alle ${v.publishAt.slice(11)}.` : a[3] === 'pubblicato' ? 'Modifiche salvate.' : 'Articolo pubblicato.'} ${NIENTE}`); };
}

/* Immagini: anteprima subito, senza caricare nulla */
$$('[data-foto]').forEach(b => {
  const box = $('.anteprima-f', b), file = $('[type=file]', b), alt = $('input:not([type=file])', b), togli = $('[data-togli-foto]', b), out = $('.esito-f', b), lab = $('label', b), gemella = $('[data-ant-foto]');
  const metti = u => { box.innerHTML = `<img src="${u}" alt="Anteprima della foto scelta">`; lab.textContent = "Cambia la foto"; mostra(alt.closest('.campo'), true); togli.disabled = false; if (gemella) gemella.src = u; };
  file.onchange = () => { const x = file.files[0]; if (!x) return; if (!/^image\/(jpeg|png|webp)$/.test(x.type) || x.size > 5 * 1048576) { out.textContent = "Errore: scegli una foto JPEG, PNG o WebP di al massimo 5 MB."; file.value = ''; return; } metti(URL.createObjectURL(x)); alt.value = ''; out.textContent = `Foto scelta: ${x.name}. Scrivi la descrizione, poi salva. Prototipo: il file resta sul tuo PC.`; };
  const via = m => { box.innerHTML = `<span>${m}</span>`; file.value = ''; alt.value = ''; lab.textContent = "Scegli la foto"; mostra(alt.closest('.campo'), false); togli.disabled = true; };
  togli.onclick = () => { via(togli.dataset.togliFoto); out.textContent = 'Foto tolta. Salva per confermare.'; if (gemella) gemella.src = 'img/aula-moderna-800.webp'; file.focus(); };
  if (togli.dataset.subito) via(togli.dataset.togliFoto);
});

/* ---------- Pannello: sito e impostazioni ---------- */
if (pagina === 'pannello-banner') {
  const f = $('[data-m="banner"]'), dis = () => $$('[data-ant]').forEach(x => x.textContent = f.elements[x.dataset.ant].value); f.addEventListener('input', dis); dis();
}
if (pagina === 'pannello-menu') {
  let v = [['Formazione', '/corsi'], ['Servizi al lavoro', '/servizi-al-lavoro'], ['Imprese', '/imprese'], ['Consulenza', '/consulenza'], ['Chi siamo', '/chi-siamo'], ['Blog', '/blog'], ['Contatti', '/contatti']];
  const ol = $('#voci-m'), LINK = 'Usa un percorso del sito che inizia con / (per esempio /corsi) oppure un indirizzo che inizia con https://.';
  const mini = () => $('#mini-menu').innerHTML = v.map(x => `<li>${esc(x[0] || 'Senza nome')}</li>`).join('');
  const dis = () => { ol.innerHTML = v.map(([l, h], i) => `<li><fieldset class="riq"><legend>Voce ${i + 1}</legend><div class="due-campi"><div class="campo"><label for="l${i}">Nome della voce</label><input id="l${i}" name="l${i}" value="${esc(l)}" maxlength="40" data-obb="Scrivi il nome della voce ${i + 1}."></div><div class="campo"><label for="h${i}">Pagina che apre, per esempio /corsi</label><input id="h${i}" name="h${i}" value="${esc(h)}" data-obb="${LINK}" data-re="^(/(?!/).*|https://.+)$" data-rem="${LINK}"></div></div><div class="azioni">${[['su', 'Sposta su', i === 0], ['giu', 'Sposta giù', i === v.length - 1], ['via', 'Togli', v.length === 1]].map(([k, t, no]) => `<button type="button" class="btn ${k === 'via' ? 'btn-3' : 'btn-2'} btn-s" data-k="${k}" data-i="${i}"${no ? ' disabled' : ''}>${t}<span class="solo-lettore"> la voce ${i + 1}</span></button>`).join('')}</div></fieldset></li>`).join(''); mini(); $('#voce-piu').disabled = v.length >= 10; mostra($('#voci-max'), v.length >= 10); };
  ol.oninput = e => { const n = e.target.name; v[+n.slice(1)][n[0] === 'l' ? 0 : 1] = e.target.value; mini(); };
  ol.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const i = +b.dataset.i, k = b.dataset.k, j = k === 'su' ? i - 1 : i + 1; if (k === 'via') v.splice(i, 1); else [v[i], v[j]] = [v[j], v[i]]; dis(); const q = k === 'via' ? $('#voce-piu') : $(`[data-k="${k}"][data-i="${j}"]`); (q.disabled ? $(`#l${j}`) : q).focus(); };
  $('#voce-piu').onclick = () => { v.push(['', '']); dis(); $(`#l${v.length - 1}`).focus(); }; dis();
}
/* ---------- Pannello: «Trova il tuo percorso» ----------
   Il motore è uno solo, in script.js (window.midiaPercorso): qui si cambiano le domande, si provano e si pubblicano.
   Ogni cambio va nella bozza. Il sito cambia solo con «Pubblica» */
if (pagina === 'pannello-percorso') {
  const T = window.midiaPercorso, CHI = 'Admin Midia', ico = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const LUC = ico('<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.500v2"/>'), SU = ico('<path d="M12 19V5.500M6 11l6-6 6 6"/>'), GIU = ico('<path d="M12 5v13.500M6 13l6 6 6-6"/>'), OKI = ico('<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.700 2.700L16 9.500"/>'), NOI = ico('<circle cx="12" cy="12" r="9"/><path d="M12 7.500v5.500M12 16.400v.1"/>');
  const copia_ = x => JSON.parse(JSON.stringify(x)), uguali = (a, b) => JSON.stringify(a) === JSON.stringify(b), q = t => `«${esc(t.trim() || 'senza testo')}»`, oppure = v => v.length < 2 ? v.join('') : v.slice(0, -1).join(', ') + ' o ' + v.at(-1);
  const TITOLI = { ...Object.fromEntries(T.corsi.map(c => [c.id, c.t])) }, MAX_DOM = 12, MAX_RIS = 10;
  const PROGRAMMI = [...new Set(T.corsi.map(c => c.prog).filter(Boolean))], AREE = [...new Set(T.corsi.map(c => c.a))].sort();

  /* Memoria del prototipo. ?caso= mostra un esempio e non tocca quello che c'è finché non si cambia qualcosa */
  const mem = T.memoria(), caso = par.get('caso'); let pub = T.pubblicata(), bozza = T.sana(mem.bozza) ? mem.bozza : copia_(pub), versioni = mem.versioni || [], ora = mem.ora || { quando: '', chi: 'Versione originale' };
  if (caso) { pub = T.originale(); versioni = []; ora = { quando: '', chi: 'Versione originale' }; bozza = caso === 'nuova' || caso === 'pubblicata' ? T.conNuova() : T.originale(); }
  if (caso === 'pubblicata') { versioni = [{ ...ora, conf: pub }]; pub = copia_(bozza); ora = { quando: '23/12/2026, 10:15', chi: CHI }; }
  const dom = id => bozza.domande.find(d => d.id === id);
  /* L'esempio degli avvisi fa vedere anche un corso tolto dal sito */
  const sulSito = () => caso === 'avvisi' ? T.catalogo().filter(c => c.id !== 'excel') : T.catalogo();
  if (caso === 'avvisi') { dom('bisogno').r.push(T.R('sicurezza', 'Sicurezza sul lavoro')); dom('vuoi').r.find(r => r.id === 'certificazione').corsi = ['excel']; dom('idea').chi.r.situazione = ['tolta']; }
  if (caso === 'errori') { const nuova = (id, t, chi, r) => ({ id, t, aiuto: '', piu: 0, aperta: 0, chi, r }), due = () => [T.R('si', 'Sì', { niente: 1 }), T.R('no', 'No', { niente: 1 })];
    bozza.domande.push(nuova('salute', 'Hai una malattia o una disabilità?', { modo: 'tutti', r: {} }, due()), nuova('corso-prima', 'Hai già fatto un corso con noi?', { modo: 'solo', r: { 'corso-quando': ['si'] } }, due()), nuova('corso-quando', 'Vuoi continuare quel corso?', { modo: 'solo', r: { 'corso-prima': ['si'] } }, due()));
    dom('vuoi').r.find(r => r.id === 'trovare').frase = 'Con noi il lavoro è garantito.'; }
  const tieni = () => { try { localStorage.setItem(T.TP, JSON.stringify({ pubblicata: pub, bozza, versioni, ora })); } catch { /* vale solo in questa pagina */ } };

  /* ---- Controlli prima di pubblicare: 'no' blocca, 'av' avvisa ---- */
  const VIETATE = /\b(malatti\w*|malat[oaie]|salute|disabil\w*|invalid\w*|handicap\w*|gravidanza|incinta|religion\w*|religios\w*|cattolic\w*|musulman\w*|ebre[oaie]|partit[oi] politic\w*|opinion[ei]|sindacat\w*|etni\w*|razz[ae]|nazionalita|cittadinanza|origin[ei]|orientamento sessuale)\b/, PROMESSE = /\b(garanti\w*|assicuriamo|sicuramente|di sicuro|certamente|hai diritto|puoi iscriverti subito|ti assumiamo|hai i requisiti)\b/;
  const vietata = t => T.piana(t).replace(/salute e sicurezza|sicurezza e salute/g, '').match(VIETATE)?.[0], promessa = t => T.piana(t).match(PROMESSE)?.[0];
  const controlli = conf => {
    const L = [], D = conf.domande, on = T.accese(conf), S = T.strade(conf), sito = sulSito(), dico = (tipo, t, d, r) => L.push({ tipo, t, d: d?.id, r: r?.id }), pos = id => D.findIndex(x => x.id === id), legate = d => d.chi.modo === 'tutti' ? [] : Object.entries(d.chi.r).filter(([, v]) => v.length).map(([k]) => k);
    /* Due domande che si aspettano a vicenda, anche passando da altre */
    const giro = d => { const visti = new Set(), vai = id => { const x = D.find(y => y.id === id); return !!x && legate(x).some(k => k === d.id || (!visti.has(k) && visti.add(k) && vai(k))); }; return vai(d.id); };
    D.forEach((d, i) => {
      if (d.spenta) return; const nome = d.t.trim() ? q(d.t) : `La domanda ${i + 1}`, testi = [d.t, d.aiuto, ...d.r.map(r => r.t)];
      if (!d.t.trim()) dico('no', `La domanda ${i + 1} non ha il testo.`, d);
      if (!d.areeAuto && d.r.length + (d.aperta ? 1 : 0) < 2) dico('no', `${nome} ha bisogno di almeno due risposte, oppure di una risposta e della casella aperta.`, d);
      const v = testi.map(vietata).find(Boolean); if (v) dico('no', `${nome} contiene la parola «${esc(v)}». Non chiediamo salute, religione, opinioni o origine: scrivila in un altro modo o toglila.`, d);
      if (giro(d)) dico('no', `${nome} aspetta una domanda che a sua volta aspetta lei: non compare mai. Cambia «Chi la vede».`, d);
      else { const dopo_ = legate(d).find(k => pos(k) > i); if (dopo_) dico('no', `${nome} dipende da ${q(D[pos(dopo_)].t)}, che viene dopo. Spostala più giù.`, d); else if (d.t.trim() && !S.viste.has(d.id) && on.includes(d)) dico('av', `Nessuno vede ${nome}. Controlla «Chi la vede».`, d); }
      d.r.forEach((r, k) => {
        if (!r.t.trim()) return dico('no', `In ${nome} la risposta ${k + 1} non ha il testo.`, d, r);
        if (d.r.findIndex(x => T.piana(x.t.trim()) === T.piana(r.t.trim())) < k) dico('no', `In ${nome} la risposta ${q(r.t)} c'è due volte.`, d, r);
        const p = promessa(r.frase); if (p) dico('no', `La frase di ${q(r.t)} contiene «${esc(p)}». Non promettiamo niente: scrivi «potresti».`, d, r);
        const via = r.corsi.filter(c => !sito.some(x => x.id === c)), buoni = r.tutti || r.serv.length || r.corsi.length > via.length || r.aree.some(a => sito.some(c => c.a === a)) || r.prog.some(a => sito.some(c => c.prog === a));
        via.forEach(c => dico('av', `${q(r.t)} propone il corso ${q(TITOLI[c] || c)}, che non è sul sito. Chi la sceglie non lo vede.`, d, r));
        if (!buoni && !r.niente && !via.length) dico('av', `La risposta ${q(r.t)} non porta a niente. Scegli cosa proporre, oppure «Niente di preciso».`, d, r);
      });
    });
    if (S.max > T.MAX_D) { const d = on.find(x => S.peggio[x.id]), r = d && T.risposteDi(d).find(x => S.peggio[d.id].r.includes(x.id)); dico('no', `Troppe domande: chi risponde ${q(r?.t || 'con la casella aperta')} arriva a ${S.max}. Al massimo sono ${T.MAX_D}. Spegnine una, oppure mostrala a meno persone.`); }
    if (sito.some(c => c.prog === 'GOL') && ![...S.viste.keys()].some(k => dom_(conf, k).r.some(r => r.gol))) dico('av', 'Nessuno può più vedere i corsi GOL: serve la domanda sulla NASpI e sul Centro per l\'impiego.');
    return { L: [...L.filter(x => x.tipo === 'no'), ...L.filter(x => x.tipo === 'av')], max: S.max };
  };
  const dom_ = (conf, id) => conf.domande.find(d => d.id === id);

  /* ---- Parole per l'elenco ---- */
  const nomeR = (d, i) => i === T.ALTRO ? 'la casella aperta' : i.startsWith('area:') ? q(i.slice(5)) : (r => r ? q(r.t) : '(risposta eliminata)')(d.r.find(x => x.id === i));
  const fraseChi = d => { const v = Object.entries(d.chi.r).filter(([, x]) => x.length), cond = v.map(([k, x]) => { const y = dom(k); return y ? oppure(x.map(i => nomeR(y, i))) : '(domanda eliminata)'; });
    return d.chi.modo === 'tutti' ? 'La vedono tutti.' : !v.length ? (d.chi.modo === 'solo' ? 'Non la vede nessuno: scegli chi.' : 'La vedono tutti.') : d.chi.modo === 'solo' ? `La vede solo chi risponde ${cond.join(', e anche ')}.` : `La vedono tutti, tranne chi risponde ${cond.join(' o ')}.`; };
  const quanteR = d => `${d.areeAuto ? 'Le aree dei corsi e ' : ''}${d.r.length === 1 ? '1 risposta' : d.r.length + ' risposte'}${d.aperta ? ', con la casella aperta' : ''}`;
  const propone = r => { const v = [...r.aree, ...r.prog.map(p => 'programma ' + p), ...r.corsi.map(c => TITOLI[c] || c), ...r.serv.map(s => T.S[s][1]), ...(r.tutti ? ['tutti i corsi adatti'] : [])]; return r.minore ? 'Si iscrive in sede: vede i contatti della segreteria' : v.length ? 'Propone: ' + v.join(', ') : r.niente ? 'Niente di preciso' : 'Non propone ancora niente'; };

  /* ---- Prova: resta aperta mentre si cambia ---- */
  const spiega = (a, e) => {
    if (!e.fatte.length) return '<p class="piano">Rispondi qui sopra: man mano compare cosa proponiamo e perché.</p>';
    if (e.minore) return `<p>${LUC} I contatti della segreteria: chi ha meno di 18 anni si iscrive in sede. È una regola fissa.</p>`;
    const riga = (t, x) => `<li><strong>${esc(t)}</strong><small>${x}</small></li>`, c = e.corsi.map(({ c, ...x }) => riga(c.t, T.perche(x, c))), s = e.servizi.slice(0, 3).map(x => riga(T.S[x.s][1], T.perche(x)));
    return `${c.length ? `<p>Corsi, dal più vicino:</p><ol class="tp-per">${c.join('')}</ol>` : '<p>Per ora nessun corso.</p>'}${s.length ? `<p>Servizi, dal più adatto:</p><ol class="tp-per">${s.join('')}</ol>` : ''}${e.trovati.map(x => `<p>${OKI} ${q(x.t)}: riconosciuto per ${x.w.map(q).join(', ')}.</p>`).join('')}${e.persi.map(x => `<p>${NOI} ${q(x)}: non trova niente. Se deve trovare qualcosa, aggiungi la parola a una risposta, in «Parole che la riconoscono».</p>`).join('')}${e.esclusi.filter(x => x.prog === 'GOL').length ? `<p>${LUC} I corsi GOL non ci sono: la persona non ha risposto di poterci entrare. È una regola fissa.</p>` : ''}`;
  };
  const prova = T.assistente($('#prova-a'), { conf: bozza, prova: true, quando: (a, e) => $('#prova-p').innerHTML = spiega(a, e) });
  /* Porta la prova alla domanda che si sta cambiando, con le prime risposte che ci arrivano */
  const portaA = d => { const x = T.strade(bozza).viste.get(d.id); if (!x) return; const a = {}; Object.entries(x).forEach(([k, v]) => a[k] = { r: v.r, t: v.r.includes(T.ALTRO) ? 'prova' : '' }); prova.metti(bozza, a); };

  /* ---- Pagina: elenco o una domanda. Si va avanti e indietro anche con il browser ---- */
  let aperta = dom(par.get('domanda')) ? par.get('domanda') : '', prima = null;
  const corpo = $('#tp-corpo'), capo = (t, serve, perc) => $('#tp-capo').innerHTML = `<nav class="percorso" aria-label="Percorso"><ol><li><a href="pannello.html">Da fare</a></li><li><a href="pannello-sito.html">Sito</a></li>${perc ? `<li><a href="pannello-percorso.html" data-elenco>Trova il tuo percorso</a></li><li><span aria-current="page">Domanda ${perc}</span></li>` : '<li><span aria-current="page">Trova il tuo percorso</span></li>'}</ol></nav><div><h1 tabindex="-1">${t}</h1>${perc ? '' : '<a class="btn btn-2 btn-s tp-vai-prova" href="#prova">Vai alla prova</a>'}</div><div class="intro-pan"><p class="serve"><strong>A cosa serve:</strong> ${serve}</p></div>`;
  const vai_ = (id, fuoco_ = true) => { aperta = id; prima = id ? copia_(dom(id)) : null; const u = new URLSearchParams(location.search); id ? u.set('domanda', id) : u.delete('domanda'); try { history.pushState({ id }, '', location.pathname + (u.size ? '?' + u : '')); } catch { /* da file */ } $('#tp-esito').innerHTML = ''; mostraTutto(); scrollTo({ top: 0, behavior: 'instant' }); if (fuoco_) $('h1').focus({ preventScroll: true }); };
  addEventListener('popstate', () => { const id = new URLSearchParams(location.search).get('domanda'); aperta = dom(id) ? id : ''; prima = aperta ? copia_(dom(aperta)) : null; mostraTutto(); $('h1').focus(); });

  const listaC = L => `<ul class="tp-contr">${L.map(x => `<li class="${x.tipo}">${NOI}<div><p><strong>${x.tipo === 'no' ? 'Da correggere:' : 'Attenzione:'}</strong> ${x.t}</p>${x.d ? `<button type="button" class="link testo-b" data-vai-c="${esc(x.d)}" data-vai-r="${esc(x.r || '')}">Vai alla domanda</button>` : ''}</div></li>`).join('')}</ul>`;
  const stato = () => {
    const s = $('#tp-stato'); if (!s) return; const { L, max } = controlli(bozza), no = L.filter(x => x.tipo === 'no').length, av = L.length - no, cambi = !uguali(bozza, pub);
    s.innerHTML = `<div class="barra-i"><h2 id="tp-stato-t">${cambi ? 'Hai modifiche non ancora sul sito' : 'Il sito mostra queste domande'}</h2><span class="stato${cambi ? '' : ' stato-aperto'}">${cambi ? 'Bozza' : 'Pubblicate'}</span></div>
      ${L.length ? `<p class="conseg">${no ? `${no === 1 ? "C'è 1 cosa" : `Ci sono ${no} cose`} da correggere prima di pubblicare.` : `Puoi pubblicare. Prima leggi ${av === 1 ? "l'avviso" : `i ${av} avvisi`}.`}</p>${listaC(L)}` : `<p class="tp-ok">${OKI} Tutto a posto. Il percorso più lungo ha ${max} domande.</p>`}
      <div class="azioni"><button class="btn" type="button" id="tp-pubblica"${cambi ? '' : ' disabled'}>Pubblica</button>${cambi ? '<button class="btn btn-3" type="button" id="tp-butta">Butta le modifiche</button>' : ''}</div>`;
  };
  const elencoD = () => {
    capo('Trova il tuo percorso', 'qui cambi le domande che aiutano chi visita il sito a trovare un corso o un servizio.');
    const n = bozza.domande.length;
    corpo.innerHTML = `<section class="riq" id="tp-stato" aria-labelledby="tp-stato-t"></section>
<section class="riq" aria-labelledby="tp-dom-t"><h2 id="tp-dom-t">Le domande, in ordine</h2><p class="piano">Ogni persona vede solo quelle che le servono, al massimo ${T.MAX_D}.</p><ol class="tp-lista">${bozza.domande.map((d, i) => { const nome = `<span class="solo-lettore">: ${esc(d.t || 'domanda ' + (i + 1))}</span>`, b = (k, t, no = false) => `<button type="button" class="btn btn-3 btn-s" data-az="${k}" data-id="${esc(d.id)}"${no ? ' disabled' : ''}>${t}${nome}</button>`;
      return `<li${d.spenta ? ' class="spenta"' : ''}><span class="tp-n" aria-hidden="true">${i + 1}</span><div class="tp-cosa"><h3>${esc(d.t) || 'Domanda senza testo'}</h3>${d.spenta ? '<p><strong>Spenta: nel sito non c\'è.</strong></p>' : ''}<p class="piano">${quanteR(d)}. ${d.piu ? 'Si scelgono più caselle' : 'Si sceglie una risposta'}.</p><p class="piano">${fraseChi(d)}</p></div><button type="button" class="btn btn-2 btn-s" data-az="apri" data-id="${esc(d.id)}">Modifica${nome}</button><div class="tp-az">${b('su', SU + 'Su', !i)}${b('giu', GIU + 'Giù', i === n - 1)}${d.fissa ? `<p class="tp-luc">${LUC} Fissa: serve per le regole</p>` : b('spegni', d.spenta ? 'Accendi' : 'Spegni') + b('via', 'Elimina')}</div></li>`; }).join('')}</ol>
<div class="pila-s"><div><button class="btn btn-2" type="button" id="tp-piu"${n >= MAX_DOM ? ' disabled' : ''}>Aggiungi una domanda</button></div>${n >= MAX_DOM ? `<p class="piano">Sono già ${MAX_DOM}: prima eliminane una.</p>` : ''}</div></section>
<section class="riq" aria-labelledby="tp-reg-t"><h2 id="tp-reg-t">Regole fisse</h2><p>Valgono sempre e non si possono cambiare.</p><ul class="tp-regole">${['Il portale è solo per maggiorenni: chi ha meno di 18 anni vede i contatti della segreteria.', 'I corsi GOL si propongono solo a chi risponde di poterci entrare, o «Non so».', 'I tirocini Lavoro Giovani Calabria non si propongono a chi ha più di 35 anni o non vive in Calabria.', 'Non promettiamo niente sui requisiti: scriviamo «potresti», e la segreteria verifica.', 'Non si fanno domande su salute, religione, opinioni o origine.'].map(x => `<li>${LUC}<span>${x}</span></li>`).join('')}</ul><p class="piano">Un corso nuovo entra da solo, dalla sua area o dal suo programma: non serve toccare le domande.</p></section>
<section class="riq" aria-labelledby="tp-ver-t"><h2 id="tp-ver-t">Versioni</h2><p>Sul sito adesso: <strong>${esc(ora.chi)}</strong>${ora.quando ? `, ${esc(ora.quando)}` : ''}.</p>${versioni.length ? `<details class="apribile"><summary>Torna alla versione di prima (${versioni.length})</summary><ul class="staff">${versioni.map((v, i) => `<li><p><strong>${esc(v.quando || 'Prima versione')}</strong><br><span class="piano">${esc(v.chi)}, ${v.conf.domande.length} domande</span></p><button type="button" class="btn btn-2 btn-s" data-ver="${i}">Rimetti<span class="solo-lettore"> la versione ${esc(v.quando || 'originale')}</span></button></li>`).join('')}</ul></details>` : '<p class="piano">Quando pubblichi, qui trovi le ultime 10 versioni, con chi e quando.</p>'}<div><button type="button" class="btn btn-3 btn-s" id="tp-orig">Rimetti le domande originali</button></div></section>`;
    stato();
  };

  /* Scelte di una risposta: gruppi chiusi, aperti solo se c'è già qualcosa */
  const GRUPPI = [['aree', 'Aree di corsi', () => AREE.map(a => [a, a])], ['prog', 'Programmi', () => PROGRAMMI.map(a => [a, a])], ['corsi', 'Corsi precisi', r => [...new Set([...sulSito().map(c => c.id), ...r.corsi])].map(c => [c, (TITOLI[c] || c) + (sulSito().some(x => x.id === c) ? '' : ' (non è sul sito)')])], ['serv', 'Servizi', () => Object.entries(T.S).map(([k, v]) => [k, v[1]])]];
  const spunta = (id, nome, val, si, t, no = '') => `<div class="spunta"><input type="checkbox" id="${id}" name="${nome}" value="${esc(val)}"${si ? ' checked' : ''}${no}><label for="${id}">${t}</label></div>`;
  const campoT = (id, nome, t, aiuto, val, max, righe) => `<div class="campo"><label for="${id}">${t}</label>${aiuto ? `<p class="aiuto-c" id="${id}-h">${aiuto}</p>` : ''}${righe ? `<textarea rows="${righe}" id="${id}" name="${nome}" maxlength="${max}"${aiuto ? ` aria-describedby="${id}-h"` : ''}>${esc(val)}</textarea>` : `<input type="text" id="${id}" name="${nome}" maxlength="${max}" value="${esc(val)}"${aiuto ? ` aria-describedby="${id}-h"` : ''}>`}</div>`;
  const rispostaE = (d, r, k, apri) => { const p = `r${k}`, fissa = r.gol ? 'Regola fissa: chi la sceglie può vedere i corsi GOL.' : r.imprese ? 'Regola fissa: chi la sceglie vede i corsi per le imprese.' : '';
    return `<li><details class="apribile riq tp-ris" data-k="${k}"${apri ? ' open' : ''}><summary><span><b data-nome>${esc(r.t) || 'Risposta senza testo'}</b><small data-prop>${esc(propone(r))}</small></span></summary><div class="pila">
${campoT(p + '-t', 't', 'Testo della risposta', '', r.t, 60)}${fissa ? `<p class="tp-luc">${LUC} ${fissa}</p>` : ''}
<fieldset class="tp-prop"><legend>Cosa proponiamo a chi la sceglie</legend><p class="aiuto-c">Puoi scegliere più cose. Con un'area o un programma i corsi nuovi entrano da soli.</p>
${GRUPPI.map(([g, t, v]) => `<details class="apribile"${r[g].length ? ' open' : ''}><summary>${t} <span data-conto="${g}">${r[g].length ? `(${r[g].length})` : ''}</span></summary><div class="pila-s">${v(r).map(([val, n], j) => spunta(`${p}-${g}${j}`, g, val, r[g].includes(val), esc(n))).join('')}</div></details>`).join('')}
<div class="pila-s">${spunta(p + '-tutti', 'tutti', 1, r.tutti, 'Tutti i corsi adatti a chi risponde')}${spunta(p + '-niente', 'niente', 1, r.niente, 'Niente di preciso: contano le altre risposte')}</div></fieldset>
${r.gol || r.imprese && !d.aperta ? '' : campoT(p + '-p', 'parole', 'Parole che la riconoscono (facoltative)', 'Servono per la casella aperta. Separale con una virgola, per esempio: tirocinio, stage.', r.parole, 300, 2)}
${campoT(p + '-f', 'frase', 'Frase da mostrare nel risultato (facoltativa)', 'Scrivi «potresti», mai una promessa. La segreteria verifica i requisiti.', r.frase, 300, 2)}
${d.piu ? spunta(p + '-s', 'sola', 1, r.sola, 'Se la sceglie, toglie le altre, come «Non so»') : ''}
<div class="tp-az">${[['r-su', SU + 'Su', !k], ['r-giu', GIU + 'Giù', k === d.r.length - 1], ['r-via', 'Elimina', false]].map(([a, t, no]) => `<button type="button" class="btn btn-3 btn-s" data-az="${a}" data-k="${k}"${no ? ' disabled' : ''}>${t}<span class="solo-lettore">: ${esc(r.t || 'risposta ' + (k + 1))}</span></button>`).join('')}</div></div></details></li>`; };
  const chiE = d => { const i = bozza.domande.indexOf(d), v = bozza.domande.filter((x, k) => x !== d && (k < i || d.chi.r[x.id]?.length)); if (d.fissa) return `<p class="tp-luc">${LUC} ${fraseChi(d)} È una regola fissa.</p>`;
    return `<fieldset class="opzioni lunghe"><legend class="solo-lettore">Chi la vede</legend><div>${[['tutti', 'Tutti', ''], ['solo', 'Solo chi ha risposto…', ''], ['tranne', 'Tutti, tranne chi ha risposto…', 'Se domani aggiungi una risposta, chi la sceglie vede già questa domanda.']].map(([m, t, s]) => `<label><input type="radio" name="modo" value="${m}"${d.chi.modo === m ? ' checked' : ''}${m !== 'tutti' && !v.length ? ' disabled' : ''}><span>${t}${s ? `<small>${s}</small>` : ''}</span></label>`).join('')}</div></fieldset>
${!v.length ? '<p class="piano">È la prima domanda: la vedono tutti.</p>' : d.chi.modo === 'tutti' ? '' : `<div class="riquadro"><p>${d.chi.modo === 'solo' ? 'In una domanda basta una di queste risposte. Se scegli in più domande, devono valere tutte.' : 'Basta una di queste risposte per non vederla.'}</p>${v.map((x, j) => { const s = d.chi.r[x.id] || [], o = [...T.risposteDi(x).map(r => [r.id, esc(r.t)]), ...(x.aperta ? [[T.ALTRO, 'Ha scritto nella casella aperta']] : [])]; return `<details class="apribile"${s.length ? ' open' : ''}><summary>${esc(x.t) || 'Domanda senza testo'}</summary><fieldset class="tp-prop"><legend class="solo-lettore">${esc(x.t)}</legend><div class="pila-s">${o.map(([val, t], m) => spunta(`c${j}-${m}`, 'chi:' + x.id, val, s.includes(val), t)).join('')}</div></fieldset></details>`; }).join('')}</div>`}<p class="conseg" id="tp-chi">${fraseChi(d)}</p>`; };
  const domandaE = (apri = -1) => {
    const d = dom(aperta), i = bozza.domande.indexOf(d); capo(esc(d.t) || 'Domanda nuova', 'qui cambi questa domanda e quello che proponiamo. Le modifiche restano in bozza finché non pubblichi.', i + 1);
    corpo.innerHTML = `<form class="vista" id="tp-f" novalidate><section class="riq" aria-labelledby="e1"><h2 id="e1">1. La domanda</h2>${campoT('d-t', 'd-t', 'Testo della domanda', 'Breve, con parole di tutti i giorni.', d.t, 100)}${campoT('d-a', 'd-aiuto', 'Aiuto sotto la domanda (facoltativo)', '', d.aiuto, 160)}
<p class="conseg">Non chiedere salute, religione, opinioni o origine.</p>
${d.fissa ? `<p class="tp-luc">${LUC} Si sceglie una sola risposta. È una regola fissa.</p>` : `<fieldset class="opzioni"><legend>Quante risposte si possono scegliere?</legend><div><label><input type="radio" name="piu" value="0"${d.piu ? '' : ' checked'}><span>Una sola risposta<small>Si va avanti da soli.</small></span></label><label><input type="radio" name="piu" value="1"${d.piu ? ' checked' : ''}><span>Più caselle<small>Si va avanti con «Avanti».</small></span></label></div></fieldset>${spunta('d-ap', 'aperta', 1, d.aperta, 'Aggiungi la casella aperta: «Altro: scrivilo con parole tue»')}`}</section>
<section class="riq" aria-labelledby="e2"><h2 id="e2">2. Chi la vede</h2>${chiE(d)}</section>
<section class="riq" aria-labelledby="e3"><h2 id="e3">3. Le risposte</h2>${d.fissa ? `<p class="tp-luc">${LUC} Queste risposte non si cambiano: servono per le regole fisse.</p><ul class="punti">${d.r.map(r => `<li>${esc(r.t)}${r.minore ? ': si iscrive in sede, vede i contatti della segreteria' : ''}</li>`).join('')}</ul>` : `${d.areeAuto ? `<div class="dove-t">${OKI}<div><p><strong>Le aree arrivano da sole dai corsi sul sito:</strong> ${esc(T.aree().join(', '))}.</p><p>Ogni persona vede solo quelle dei corsi adatti a lei. Qui sotto ci sono le altre risposte.</p></div></div>` : ''}<p class="piano">Tocca una risposta per aprirla.</p><ol class="tp-ris-l">${d.r.map((r, k) => rispostaE(d, r, k, k === apri)).join('')}</ol><div class="pila-s"><div><button type="button" class="btn btn-2 btn-s" data-az="r-piu"${d.r.length >= MAX_RIS ? ' disabled' : ''}>Aggiungi una risposta</button></div>${d.r.length >= MAX_RIS ? `<p class="piano">Sono già ${MAX_RIS}: prima eliminane una.</p>` : ''}</div>`}</section>
<section class="riq" aria-labelledby="e4"><h2 id="e4">Controlli su questa domanda</h2><div id="tp-suoi"></div></section>
<div class="azioni"><button class="btn" type="submit">Fatto, torna alle domande</button><button class="btn btn-3" type="button" data-az="annulla">Rimetti com'era</button></div></form>`;
    suoi(); $('#prova-qui').innerHTML = '<button type="button" class="btn btn-2 btn-s" id="prova-porta">Prova questa domanda</button>';
  };
  const suoi = () => { const s = $('#tp-suoi'); if (!s) return; const L = controlli(bozza).L.filter(x => x.d === aperta || !x.d); s.innerHTML = L.length ? listaC(L).replace(/<button[\s\S]*?<\/button>/g, '') : `<p class="tp-ok">${OKI} Tutto a posto.</p>`; };
  const mostraTutto = () => { $('#prova-qui').innerHTML = ''; aperta ? domandaE() : elencoD(); };
  /* Un cambio: si salva la bozza e si aggiornano prova e controlli, senza spostare il focus */
  const cambiato = () => { tieni(); prova.metti(bozza); stato(); suoi(); };
  const rifai = (sel, apri) => { cambiato(); aperta ? domandaE(apri) : elencoD(); const x = typeof sel === 'string' ? $(sel) : null; (x && !x.disabled ? x : $('h1')).focus(); };
  const detto = (t, x, c = 'ok') => { fatto('tp-esito', t, x, c); fuoco($('#tp-esito .alert')); };

  corpo.addEventListener('submit', e => { e.preventDefault(); e.stopPropagation(); vai_(''); });
  corpo.addEventListener('input', e => {
    const x = e.target, d = dom(aperta); if (!d || !x.name) return; const det = x.closest('[data-k]'), r = det && d.r[+det.dataset.k];
    if (x.name === 'd-t') { d.t = x.value; $('h1').textContent = d.t || 'Domanda nuova'; } else if (x.name === 'd-aiuto') d.aiuto = x.value;
    else if (x.name === 'aperta') d.aperta = +x.checked;
    else if (x.name === 'piu') { d.piu = +x.value; if (!d.piu) d.r.forEach(y => delete y.sola); return rifai(`[name=piu][value="${d.piu}"]`); }
    else if (x.name === 'modo') { d.chi = { modo: x.value, r: x.value === 'tutti' ? {} : d.chi.r }; return rifai(`[name=modo][value="${x.value}"]`); }
    else if (x.name.startsWith('chi:')) { const k = x.name.slice(4), v = new Set(d.chi.r[k] || []); x.checked ? v.add(x.value) : v.delete(x.value); d.chi = { ...d.chi, r: { ...d.chi.r, [k]: [...v] } }; if (!v.size) delete d.chi.r[k]; $('#tp-chi').innerHTML = fraseChi(d); }
    else if (r) {
      if (['t', 'parole', 'frase'].includes(x.name)) r[x.name] = x.value;
      else if (x.name === 'sola') x.checked ? r.sola = 1 : delete r.sola;
      else { if (Array.isArray(r[x.name])) r[x.name] = $$(`[name="${x.name}"]:checked`, det).map(y => y.value); else x.checked ? r[x.name] = 1 : delete r[x.name];
        /* «Niente di preciso» e le proposte si escludono */
        if (x.name === 'niente' && x.checked) { ['aree', 'prog', 'corsi', 'serv'].forEach(g => r[g] = []); delete r.tutti; $$('.tp-prop input:checked', det).forEach(y => y.checked = y === x); } else if (x.checked && r.niente) { delete r.niente; $('[name=niente]', det).checked = false; }
        GRUPPI.forEach(([g]) => $(`[data-conto=${g}]`, det).textContent = r[g].length ? `(${r[g].length})` : ''); }
      $('[data-nome]', det).textContent = r.t || 'Risposta senza testo'; $('[data-prop]', det).textContent = propone(r);
    }
    cambiato();
  });
  const sposta = (L, i, j) => { [L[i], L[j]] = [L[j], L[i]]; };
  const nuovoId = () => 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  corpo.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const D = bozza.domande, k = b.dataset.az, i = D.findIndex(d => d.id === b.dataset.id), d = D[i];
    if (b.dataset.vaiC) { const id = b.dataset.vaiC, r = dom(id).r.findIndex(x => x.id === b.dataset.vaiR); vai_(id); if (r >= 0 && !dom(id).fissa) { domandaE(r); fuoco($(`#r${r}-t`)); $(`#r${r}-t`).scrollIntoView({ block: 'center' }); } return; }
    if (b.id === 'tp-piu') { const n = { id: nuovoId(), t: '', aiuto: '', piu: 0, aperta: 0, chi: { modo: 'tutti', r: {} }, r: [T.R(nuovoId(), ''), T.R(nuovoId(), '')] }; D.push(n); cambiato(); vai_(n.id); return $('#d-t').focus(); }
    if (b.id === 'tp-pubblica') return pubblica();
    if (b.id === 'tp-butta') return chiedi2('Buttare le modifiche?', '<p>Le domande tornano come sono adesso sul sito.</p>', 'Butta le modifiche', 'btn-2 btn-no', () => { bozza = copia_(pub); cambiato(); elencoD(); detto('Modifiche buttate', 'Le domande sono come sul sito.'); }, true);
    if (b.id === 'tp-orig') return chiedi2('Rimettere le domande originali?', '<p>Le trovi in bozza. Il sito cambia solo quando pubblichi.</p>', 'Rimetti in bozza', '', () => { bozza = T.originale(); cambiato(); elencoD(); detto('Domande originali in bozza', 'Provale, poi premi «Pubblica».'); });
    if (b.dataset.ver) { const v = versioni[+b.dataset.ver]; return chiedi2('Rimettere questa versione?', `<p>${esc(v.quando || 'Prima versione')}, ${esc(v.chi)}. La trovi in bozza al posto delle domande di adesso. Il sito cambia solo quando pubblichi.</p>`, 'Rimetti in bozza', '', () => { bozza = copia_(v.conf); cambiato(); elencoD(); detto('Versione di prima in bozza', 'Provala, poi premi «Pubblica».'); }); }
    if (k === 'apri') return vai_(d.id);
    if (k === 'su' || k === 'giu') { const j = k === 'su' ? i - 1 : i + 1, id = d.id; sposta(D, i, j); rifai(`[data-az="${k}"][data-id="${id}"]:not(:disabled), [data-az="${k === 'su' ? 'giu' : 'su'}"][data-id="${id}"]`); return annuncia(`${d.t || 'Domanda'}: adesso è la numero ${j + 1}.`); }
    if (k === 'spegni') { d.spenta ? delete d.spenta : d.spenta = 1; rifai(`[data-az="spegni"][data-id="${d.id}"]`); return annuncia(d.spenta ? 'Domanda spenta, in bozza.' : 'Domanda accesa, in bozza.'); }
    if (k === 'via') { const legate = D.filter(x => x.chi.modo !== 'tutti' && x.chi.r[d.id]?.length); return chiedi2('Eliminare la domanda?', `<p class="forte-p">${q(d.t)}</p>${legate.length ? `<p><strong>Da questa dipende chi vede:</strong></p><ul class="punti">${legate.map(x => `<li>${esc(x.t)}</li>`).join('')}</ul><p>Dopo, controlla «Chi la vede» in ${legate.length === 1 ? 'quella domanda' : 'quelle domande'}.</p>` : ''}<p>Il sito cambia solo quando pubblichi. Se ti serve ancora, puoi spegnerla.</p>`, 'Elimina', 'btn-2 btn-no', () => { D.splice(D.indexOf(d), 1); cambiato(); elencoD(); detto('Domanda eliminata dalla bozza', 'Il sito la mostra ancora, finché non pubblichi.'); }, true); }
    const o = dom(aperta); if (!o) return; const n = +b.dataset.k;
    if (k === 'annulla') { D[D.indexOf(o)] = copia_(prima); rifai('h1'); return annuncia("La domanda è com'era quando l'hai aperta."); }
    if (k === 'r-piu') { o.r.push(T.R(nuovoId(), '')); return rifai(`#r${o.r.length - 1}-t`, o.r.length - 1); }
    if (k === 'r-su' || k === 'r-giu') { const j = k === 'r-su' ? n - 1 : n + 1; sposta(o.r, n, j); return rifai(`[data-az="${k}"][data-k="${j}"]:not(:disabled), [data-az="${k === 'r-su' ? 'r-giu' : 'r-su'}"][data-k="${j}"]`, j); }
    if (k === 'r-via') return chiedi2('Eliminare la risposta?', `<p class="forte-p">${q(o.r[n].t)}</p><p>Il sito cambia solo quando pubblichi.</p>`, 'Elimina', 'btn-2 btn-no', () => { o.r.splice(n, 1); rifai('[data-az="r-piu"]'); annuncia('Risposta eliminata dalla bozza.'); }, true);
  });
  const pubblica = () => {
    const { L } = controlli(bozza), no = L.filter(x => x.tipo === 'no');
    if (no.length) { detto('Non si può ancora pubblicare', `${no.length === 1 ? "C'è 1 cosa" : `Ci sono ${no.length} cose`} da correggere. ${no.length === 1 ? 'La trovi' : 'Le trovi'} qui sotto, con scritto «Da correggere».`, 'no'); return; }
    chiedi2('Pubblicare le domande?', `<p>Il sito cambia subito, nella pagina e nella finestra con il simbolo Midia. Puoi sempre tornare alla versione di prima.</p>${L.length ? `<p><strong>Prima leggi:</strong></p><ul class="punti">${L.map(x => `<li>${x.t}</li>`).join('')}</ul>` : ''}`, L.length ? 'Pubblica lo stesso' : 'Pubblica', '', () => {
      versioni = [{ ...ora, conf: pub }, ...versioni].slice(0, 10); pub = copia_(bozza); ora = { quando: new Date().toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' }), chi: CHI }; tieni(); elencoD(); pubblicate(); });
  };
  const pubblicate = () => detto('Domande pubblicate', 'Il sito le mostra già. <a href="assistente.html" target="_blank" rel="noopener">Guarda la pagina<span class="solo-lettore"> (si apre in una nuova scheda)</span></a>. Prototipo: valgono solo in questo browser.');
  document.addEventListener('click', e => { const a = e.target.closest('[data-elenco]'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); vai_(''); } if (e.target.closest('#prova-porta')) { portaA(dom(aperta)); fuoco($('#prova-t')); } });
  $('#prova-t').tabIndex = -1;
  $('#tp-da-capo').onclick = () => { try { localStorage.removeItem(T.TP); } catch { /* solo prototipo */ } vai('pannello-percorso.html'); };
  prima = aperta ? copia_(dom(aperta)) : null; mostraTutto(); if (aperta) portaA(dom(aperta)); if (caso === 'pubblicata') fatto('tp-esito', 'Domande pubblicate', 'Il sito le mostra già. <a href="assistente.html?caso=domanda-nuova">Guarda la domanda nuova</a>. Prototipo: è un esempio, le tue modifiche non cambiano.');
}
if (pagina === 'pannello-email') {
  const f = $('[data-m="email"]'), e = f.elements, SMTP = { gmail: ['smtp.gmail.com', 465, 'ssl'], aruba: ['smtp.aruba.it', 465, 'ssl'], microsoft365: ['smtp.office365.com', 587, 'starttls'] };
  e.service.onchange = () => { const s = e.service.value, t = ['brevo', 'hubspot'].includes(s) ? s : 'smtp'; $$('[data-serv]').forEach(x => mostra(x, x.dataset.serv === t)); if (SMTP[s]) [e.smtp_host.value, e.smtp_port.value, e.smtp_security.value] = SMTP[s]; if (s === 'smtp') { e.smtp_host.value = ''; $('#tecnici').open = true; } };
  extra.email = (v, err) => { const s = v.service; if (s === 'brevo') { if (!v.brevo_api_key) err.brevo_api_key = 'Scrivi la chiave.'; } else if (s === 'hubspot') { if (!v.hubspot_user) err.hubspot_user = "Scrivi l'utente di HubSpot."; if (!v.hubspot_password) err.hubspot_password = 'Scrivi la password.'; } else { if (!v.smtp_host.trim()) err.smtp_host = "Scrivi l'indirizzo del server (per esempio smtp.gmail.com)."; if (!['465', '587', '25', '2525'].includes(v.smtp_port.trim())) err.smtp_port = 'Usa una porta della posta: 465, 587, 25 o 2525.'; if (!v.smtp_user.trim()) err.smtp_user = "Scrivi l'utente."; if (!v.smtp_password) err.smtp_password = 'Scrivi la password.'; } };
}
extra.tracciamento = (v, err) => { if (v.googleAdsConversionLabel && !v.googleAdsId && !err.googleAdsId) err.googleAdsId = "Per usare l'etichetta di conversione serve anche l'ID di Google Ads (AW-…)."; };
dopo.tracciamento = (v, f) => { const a = [v.ga4Id && 'Google Analytics 4', v.metaPixelId && 'Meta Pixel', v.googleAdsId && 'Google Ads'].filter(Boolean); $('#attivi').innerHTML = `<strong>Accesi ora:</strong> ${a.join(', ') || 'nessuno'}.`; fatto($('.esito-spazio', f), f.dataset.okT, `${f.dataset.ok} ${NIENTE}`); };
/* WhatsApp: spento finché qualcuno non sceglie «Sì» */
if (pagina === 'pannello-contatti') {
  const S = window.midiaServizi, g = $('[data-m="whatsapp"]'), e = g.elements, d = S.dati('whatsapp'); let acc = S.acceso('whatsapp', false);
  e.si.value = acc ? 'si' : 'no'; e.numero.value = d.numero || ''; e.frase.value = d.frase ?? S.FRASE; condizioni(g);
  const dici = () => { const s = $('#wa-stato'); s.className = 'stato ' + (acc ? 'stato-aperto' : 'stato-finito'); s.textContent = acc ? 'Acceso' : 'Spento'; mostra($('#wa-spegni'), acc); $('#wa-c').textContent = e.si.value === 'si' ? (acc ? 'Quando salvi, la pagina Contatti usa questi dati.' : 'Quando salvi, il pulsante compare nella pagina Contatti.') : acc ? 'Quando salvi, il pulsante sparisce dalla pagina Contatti.' : ''; $('#wa-prova').href = S.linkWa(e.numero.value, e.frase.value.trim()); };
  g.addEventListener('input', dici); dici();
  $('#wa-prova').onclick = ev => { pulisci(g); const [err] = controlla(g); if (Object.keys(err).length) { ev.preventDefault(); errori(g, err); } };
  const salva = si => { acc = si; S.salva('whatsapp', { si, numero: e.numero.value.trim(), frase: e.frase.value.trim() }); dici(); fatto($('.esito-spazio', g), si ? 'WhatsApp è acceso' : 'WhatsApp è spento', `${si ? 'Il pulsante è nella pagina Contatti.' : 'Nella pagina Contatti non compare più niente.'} <a href="contatti.html" target="_blank" rel="noopener">Guarda la pagina<span class="solo-lettore"> (si apre in una nuova scheda)</span></a>. Prototipo: la scelta resta solo in questo browser.`); };
  dopo.whatsapp = v => salva(v.si === 'si'); $('#wa-spegni').onclick = () => { pulisci(g); e.si.value = 'no'; condizioni(g); salva(false); };
}
if (pagina === 'pannello-youtube') {
  let canale = '';
  dopo.youtube = (v, f) => { canale = v.channelId.trim(); fatto($('.esito-spazio', f), 'Canale salvato', `${canale ? 'Premi «Aggiorna adesso» per vedere subito i video.' : 'I video non si aggiornano più.'} ${NIENTE}`); };
  $('#importa-b').onclick = () => { if (!canale) return fatto('esito-yt', 'Manca il canale', 'Prima scrivi il codice del canale e salva.', 'no'); fatto('esito-yt', 'Video aggiornati', 'Ci sono 3 video nuovi. Prototipo: i video qui sotto sono finti.'); $('#video-l').innerHTML = `<ul class="punti">${[1, 2, 3].map(n => `<li>Video di esempio ${n}</li>`).join('')}</ul>`; };
}
if (pagina === 'pannello-crm') {
  let crm = 'none'; const f = $('[data-m="crm"]'), dici = () => $('[data-crm-c]').textContent = { none: 'Con «Nessuno» non inviamo nulla. Chi è già nel CRM ci resta.', hubspot: 'Quando salvi, i contatti partono da soli ogni 10 minuti.', webhook: 'Quando salvi, creiamo la chiave segreta. I contatti partono da soli ogni 10 minuti.' }[new FormData(f).get('provider')]; f.addEventListener('change', dici); dici(); $$('[name="provider"]', f).forEach(r => r.onchange = () => { ['prepara', 'chiave', 'canc-crm', 'prova-crm'].forEach(i => mostra(document.getElementById(i), false)); pulisci(f); });
  extra.crm = (v, err) => { if (v.provider === 'hubspot' && !v.hubspot_token.trim()) err.hubspot_token = 'Incolla il token di HubSpot.'; if (v.provider === 'webhook' && !/^https:\/\/[^\s@/]+\.[^\s@/]+\S*$/.test(v.webhook.trim())) err.webhook = 'Incolla l\'indirizzo intero: inizia con https://.'; if (v.provider !== 'webhook') return; const visti = {}; nomi().forEach(x => { const n = x.value.trim(); if (n && visti[n] && !err[x.name]) err[x.name] = `Il nome «${n}» è già usato: ogni campo ne vuole uno diverso.`; visti[n] = 1; }); [['bearer', 'chiave1'], ['apikey', 'chiave2']].forEach(([k, c]) => { if (v.intestazione === k && !v[c].trim()) err[c] = 'Scrivi la chiave, oppure scegli «Non serve».'; }); };
  const nomi = () => $$('[data-base]', f), nomeDi = k => $(`[data-base="${k}"]`, f).value.trim() || k;
  $('#nomi-b').onclick = () => { nomi().forEach(x => x.value = x.dataset.base); annuncia('Nomi di partenza rimessi.'); };
  /* Guida di esempio: il formato definitivo lo scrive chi realizza il collegamento */
  $('#guida-b').onclick = () => {
    const c = { [nomeDi('nome')]: 'Prova', [nomeDi('cognome')]: 'Midia', [nomeDi('email')]: 'prova@example.test', [nomeDi('telefono')]: '000 0000000', [nomeDi('corsi')]: ['ICDL Base'], [nomeDi('stato')]: 'Pre-iscritto', [nomeDi('conosciuto')]: 'Instagram', [nomeDi('pubblicita')]: '' }, j = o => esc(JSON.stringify(o, null, 2)), b = t => ({ id_evento: 'evt_esempio_001', tipo: t, id_contatto: 'c_esempio_7f3a' });
    const h = `<!doctype html><html lang="it"><meta charset="utf-8"><title>Collegamento aperto Midia: guida per il tecnico</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#30373d}h1,h2{color:#123e7a}pre{background:#e8f4f8;padding:1rem;border-radius:12px;overflow:auto}</style><h1>Collegamento aperto Midia</h1><p><strong>Bozza di esempio dal prototipo: nomi e formato possono cambiare.</strong></p><h2>Come funziona</h2><p>Il portale invia una richiesta POST in JSON all'indirizzo https indicato nel pannello. Può essere un indirizzo del CRM oppure uno creato con Make (Custom webhook), Zapier (Catch Hook) o n8n (Webhook).</p><h2>I tre messaggi</h2><ul><li><strong>contatto.aggiornato</strong>: crea il contatto, oppure aggiornalo se c'è già.</li><li><strong>contatto.non_contattare</strong>: la persona ha tolto il consenso. Non inviarle più comunicazioni.</li><li><strong>contatto.cancella</strong>: cancella il contatto in modo definitivo.</li></ul><pre>${j({ ...b('contatto.aggiornato'), contatto: c })}</pre><pre>${j(b('contatto.cancella'))}</pre><h2>Riconoscere i messaggi veri</h2><p>Ogni richiesta ha due intestazioni: X-Midia-Timestamp e X-Midia-Firma. La firma è HMAC-SHA256 di «timestamp.corpo» con la chiave segreta. Rifiuta le richieste con firma sbagliata o più vecchie di 5 minuti.</p><h2>Come rispondere</h2><p>Rispondi 200 quando hai preso in carico il messaggio. Con un errore, il portale riprova più tardi. Lo stesso id_evento può arrivare due volte: la seconda va ignorata.</p><h2>Prima di iniziare</h2><p>Prova tutti e tre i messaggi, anche la cancellazione. Il portale sa solo che il messaggio è arrivato, non cosa ha fatto il CRM.</p><p>Non arrivano mai: codice fiscale, data di nascita, moduli, promemoria dello staff.</p></html>`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([h], { type: 'text/html' })); a.download = 'guida-collegamento-aperto-midia.html'; document.body.append(a); a.click(); a.remove(); annuncia('Guida scaricata: aprila o inviala al tecnico. È una bozza di esempio.'); };
  dopo.crm = v => { crm = v.provider; f.elements.hubspot_token.value = ''; $('#esito-crm').innerHTML = ''; mostra($('#prepara'), crm === 'hubspot'); mostra($('#chiave'), crm === 'webhook'); mostra($('#canc-crm'), crm === 'webhook'); mostra($('#prova-crm'), crm !== 'none');
    $('[data-prova-t]').textContent = crm === 'hubspot' ? 'Controlliamo solo il collegamento: in HubSpot non cambia nulla.' : 'Inviamo un contatto finto, «Prova Midia». Poi guarda se è comparso nel CRM.'; $('#prova-crm-b').textContent = crm === 'hubspot' ? 'Prova il collegamento' : 'Invia un contatto di prova';
    fatto($('.esito-spazio', f), 'Salvato', `${crm === 'none' ? 'Il collegamento è spento.' : 'Adesso fai la prova qui sotto.'} ${NIENTE}`); if (crm === 'webhook') { $('#chiave').scrollIntoView({ block: 'center' }); fuoco($('#chiave-t')); } };
  $('#prova-crm-b').onclick = () => crm === 'hubspot' ? fatto('esito-crm', 'Il collegamento funziona', `Midia può inviare i contatti a HubSpot. ${NIENTE}`) : fatto('esito-crm', 'Contatto di prova consegnato', `È arrivato all\'indirizzo. Controlla che sia comparso anche nel CRM: da qui non possiamo vederlo. ${NIENTE}`);
  $('#chiave-b').onclick = async () => { try { await navigator.clipboard.writeText($('#chiave-v').textContent); fatto('esito-chiave', 'Copiata', 'Adesso dalla al tecnico. Prototipo: è una chiave finta.'); } catch { fatto('esito-chiave', 'Copia non riuscita', 'Seleziona la chiave con il mouse e copiala.', 'no'); } };
}

/* ---------- Pannello: PC autorizzati e ingresso ---------- */
if (pagina === 'pannello-sicurezza') {
  const pc = [{ n: 'PC direzione', chi: 'Admin Midia', s: 'Windows, Chrome', d: '15/12/2026', u: 'Oggi alle 09:12', qui: 1 }, { n: 'PC segreteria', chi: 'Anna Segreteria', s: 'Windows, Edge', d: '16/12/2026', u: '21/12/2026 alle 17:48' }]; let scelto, qui = true;
  const attivi = () => pc.filter(x => !x.b);
  const dis = () => { $('.pc-tab tbody').innerHTML = pc.map((x, i) => `<tr><td><strong>${x.n}</strong>${x.qui ? '<small>È quello che stai usando</small>' : ''}</td><td>${x.chi}</td><td>${x.b ? segno(['stato-chiuso', 'Bloccato']) : x.u}</td><td>${x.b ? '' : `<button type="button" class="btn btn-2 btn-s" data-blocca="${i}">Blocca<span class="solo-lettore"> ${x.n}</span></button>`}</td></tr>`).join(''); $('#pc-avviso').innerHTML = attivi().length === 1 ? avviso('Resta un solo PC', 'Se si rompe, per rientrare serve un codice monouso di chi gestisce il sito. Autorizzane almeno un altro.', '') : ''; };
  $('.pc-tab').onclick = e => { const b = e.target.closest('[data-blocca]'); if (!b) return; scelto = pc[b.dataset.blocca]; qui = scelto.qui; $('#blocca-t').textContent = `Bloccare «${scelto.n}»?`; $('#blocca-c').innerHTML = `<p>Chi lo sta usando esce subito. Non si può annullare: per rientrare da quel PC serve una nuova richiesta.</p>${qui ? '<p><strong>È il PC che stai usando: esci subito dalla gestione.</strong></p>' : ''}${attivi().length === 1 ? "<p><strong>È l'ultimo PC autorizzato: nessuno potrà più entrare senza un codice monouso.</strong></p>" : ''}`; apriD('blocca', b); };
  $('#pc-blocca').onclick = () => { $('#blocca').close(); if (qui) return vai('pannello-accedi.html'); scelto.b = 1; dis(); fatto('esito-pc', 'PC bloccato', `Da «${scelto.n}» non si può più entrare. ${NIENTE}`); };
  const fine = (id, t, x) => { document.getElementById(id).close(); $('#richiesta').hidden = true; dis(); fatto('esito-pc', t, `${x} ${NIENTE}`); fuoco($('#esito-pc .alert')); };
  $('#pc-si').onclick = () => { pc.push({ n: 'PC segreteria 2', chi: 'Anna Segreteria', s: 'Windows, Edge', d: '22/12/2026', u: 'Mai' }); fine('autorizza', 'PC autorizzato', 'Da «PC segreteria 2» ora si può entrare, con password e codice personali.'); };
  $('#pc-no').onclick = () => fine('rifiuta', 'Richiesta rifiutata', '«PC segreteria 2» non può entrare.');
  dis();
}
if (pagina === 'pannello-accedi') {
  const passo = n => { $$('[data-passo-a]').forEach(x => mostra(x, x.dataset.passoA === String(n))); fuoco(n === 2 ? $('#k-code') : $('[data-passo-a="1"] [name="email"]')); };
  dopo['gestione-1'] = () => passo(2); dopo['gestione-2'] = v => vai(v.pc === 'si' ? 'pannello.html' : 'pannello-pc.html');
  $('#g-esci').onclick = () => { $$('form').forEach(f => f.reset()); passo(1); };
  const d = $('#staff-dim'); d.setAttribute('aria-expanded', false); d.setAttribute('aria-controls', 'staff-dim-c'); d.onclick = () => { const c = $('#staff-dim-c'); c.hidden = !c.hidden; d.setAttribute('aria-expanded', !c.hidden); if (!c.hidden) $('input', c).focus(); };
}
if (pagina === 'pannello-pc') {
  dopo.pc = v => { $('#nome-pc').textContent = v.nome.trim(); $$('[data-pc]').forEach(x => mostra(x, x.dataset.pc === '2')); fuoco($('[data-pc="2"] h2')); };
  let volte = 0; $('#controlla').onclick = () => volte++ ? fatto('esito-att', 'PC autorizzato', 'Ora puoi entrare. <a href="pannello.html">Apri la gestione</a>. Prototipo: al secondo controllo la richiesta risulta approvata.') : fatto('esito-att', 'Ancora in attesa', "L'amministratore non ha ancora risposto. Riprova tra poco.", '');
  dopo.monouso = () => vai('pannello.html');
}
/* ---------- Pannello: foto del sito ---------- */
if (pagina === 'pannello-immagini') {
  const ed = fotoP($('#cambia [data-foto-p]')), f = $('[data-m="foto-sito"]'); let ora;
  $$('[data-foto-s]').forEach(li => {
    $('[data-cambia]', li).onclick = e => { ora = li; const i = $('img', li); pulisci(f); $('#cambia-t').textContent = `Cambia la foto: ${li.dataset.n}`; ed.metti(i.getAttribute('src'), i.style.objectPosition || '50% 50%', i.alt, 'Foto di adesso'); apriD('cambia', e.currentTarget); };
    $('[data-originale]', li).onclick = e => { ora = li; apriD('originale', e.currentTarget); };
  });
  extra['foto-sito'] = (v, err) => { if (!ed.nuova()) err.foto = 'Scegli prima una foto.'; else if (!ed.alt()) err.fotoAlt = 'Descrivi la foto, per chi non può vederla.'; };
  dopo['foto-sito'] = () => { const i = $('img', ora); i.src = ed.src(); i.alt = ed.alt(); i.style.objectPosition = ed.pos(); $('[data-originale]', ora).hidden = false; $('#cambia').close(); annuncia(`Foto cambiata: ${ora.dataset.n}. ${NIENTE}`); };
  $('#originale-si').onclick = () => { const i = $('img', ora), d = ora.dataset; i.src = d.src; i.alt = d.alt; i.style.objectPosition = d.pos; $('[data-originale]', ora).hidden = true; $('#originale').close(); $('[data-cambia]', ora).focus(); annuncia(`È tornata la foto originale: ${d.n}. ${NIENTE}`); };
}

/* ---------- Pannello: articoli su Facebook, guida un passo alla volta ----------
   Il portale non vede Facebook: ricorda solo il servizio, il passo e «completata». Nel prototipo fino alla chiusura della scheda. */
if (pagina === 'pannello-facebook') {
  const K = 'midia-guida-fb', PASSI = ['inizio', '1', '2', '3', '4', '5', 'fine']; let G = { passo: 'inizio', servizio: 'metricool', fatta: false };
  try { Object.assign(G, JSON.parse(sessionStorage.getItem(K)) || {}); } catch { /* solo prototipo */ }
  const NOMI = { metricool: 'Metricool', make: 'Make' }; if (NOMI[par.get('servizio')]) G.servizio = par.get('servizio'); if (PASSI.includes(par.get('passo'))) { G.passo = par.get('passo'); G.fatta = G.passo === 'fine'; }
  const radio = $$('[name="servizio"]'), sezione = () => $$('.fb-passo').find(s => s.dataset.fb === G.passo && (!s.dataset.servizio || s.dataset.servizio === G.servizio));
  const vedi = (porta, verso = 1) => { if (G.passo === 'fine') G.fatta = true; try { sessionStorage.setItem(K, JSON.stringify(G)); } catch { /* solo prototipo */ }
    const s = sezione(); mostra($('#fb-inizio'), G.passo === 'inizio'); mostra($('#fb-passi'), !!s); mostra($('#fb-fine'), G.passo === 'fine'); $$('.fb-passo').forEach(x => mostra(x, x === s)); $$('#fb-fine [data-servizio]').forEach(x => mostra(x, x.dataset.servizio === G.servizio));
    radio.forEach(r => { r.checked = r.value === G.servizio; }); $('[data-fb-nome]').textContent = NOMI[G.servizio]; mostra($('#fb-chiudi'), G.fatta); $('#fb-via').textContent = G.fatta ? 'Rivedi i passi' : 'Inizia la guida';
    if (!porta) return; const qui = s || (G.passo === 'fine' ? $('#fb-fine') : $('#fb-inizio')); fuoco($('h2', qui)); (s || $('.capo-pan')).scrollIntoView({ block: 'start', behavior: 'instant' }); entra(qui, { x: 14 * verso, y: 0 }); };
  const va = (p, verso) => { G.passo = p; history.pushState({ p }, ''); vedi(true, verso); }, accanto = n => PASSI[PASSI.indexOf(G.passo) + n];
  radio.forEach(r => r.onchange = () => { G.servizio = r.value; vedi(false); });
  $('#fb-via').onclick = () => va('1', 1); $('#fb-chiudi').onclick = () => va('fine', 1); $('#fb-rivedi').onclick = () => va('inizio', -1);
  $$('[data-fb-avanti]').forEach(b => b.onclick = () => va(accanto(1), 1)); $$('[data-fb-indietro]').forEach(b => b.onclick = () => va(accanto(-1), -1));
  history.replaceState({ p: G.passo }, ''); addEventListener('popstate', e => { if (!e.state?.p) return; const verso = PASSI.indexOf(e.state.p) < PASSI.indexOf(G.passo) ? -1 : 1; G.passo = e.state.p; vedi(true, verso); });
  vedi(false);
}

/* ---------- Pannello: Google Calendar ----------
   Mai collegato: guida in 4 passi, l'ultimo è la prova. Poi lo stato: collegato, scaduto, un errore. Il portale scrive in Google, mai il contrario */
if (pagina === 'pannello-google-calendar') {
  const PASSI = ['inizio', '1', '2', '3', '4', 'stato']; let passo = google === 'mai' ? (PASSI.includes(par.get('passo')) ? par.get('passo') : 'inizio') : 'stato', provata = false;
  const MANCANO = LEZIONI.filter(mancaG), quandoL = l => `${inParole(l.d)}, ${orario(l)}`;
  const lista = `<ul class="punti">${MANCANO.map(l => `<li>${BREVE[l.c]}: ${quandoL(l)}</li>`).join('')}</ul>`;
  const disegna = () => { const s = $('#gg-segno'); [s.className, s.textContent] = { mai: ['stato stato-finito', 'Spento'], collegato: ['stato stato-aperto', 'Collegato'], scaduto: ['stato stato-chiuso', 'Collegamento scaduto'], errore: ['stato stato-chiuso', 'Due lezioni non arrivate'] }[google];
    const manca = ['scaduto', 'errore'].includes(google); $('#gg-ultimo').textContent = google === 'scaduto' ? 'Domenica 10 gennaio 2027, alle 18:20' : 'Oggi, alle 9:30'; $('#gg-quante').textContent = manca ? `${LEZIONI.length - MANCANO.length} su ${LEZIONI.length}` : `${LEZIONI.length}, di 2 corsi`;
    $('#gg-esito').innerHTML = google === 'scaduto' ? `<div class="alert no" tabindex="-1"><p>Il collegamento con Google è scaduto</p><div><p>Può succedere, per esempio dopo un cambio di password. Nel portale e nell'Area Iscritti va tutto bene. In Google mancano queste lezioni:</p>${lista}<p>Quando lo ricolleghi, arrivano da sole.</p><p><button class="btn" type="button" id="gg-ricollega">Ricollega</button></p></div></div>`
      : google === 'errore' ? `<div class="alert no" tabindex="-1"><p>Due lezioni non sono arrivate in Google</p><div><p>Google non ha risposto. Il portale ci riprova da solo. Se hai fretta, premi «Riprova».</p>${lista}<p><button class="btn" type="button" id="gg-riprova">Riprova</button></p></div></div>` : ''; };
  const vedi = (porta, verso = 1) => { mostra($('#gg-inizio'), passo === 'inizio'); mostra($('#gg-passi'), /^\d$/.test(passo)); mostra($('#gg-stato'), passo === 'stato'); mostra($('#gg-esito'), passo === 'stato' || passo === 'inizio'); $$('[data-gg]').forEach(x => mostra(x, x.dataset.gg === passo));
    if (passo === '4') { provata = false; prova(); $('#gg-prova-e').innerHTML = ''; } if (!porta) return; const b = $(`[data-gg="${passo}"]`) || $('#gg-' + passo); fuoco($('h2', b)); (/^\d$/.test(passo) ? b : $('.capo-pan')).scrollIntoView({ block: 'start', behavior: 'instant' }); entra(b, { x: 14 * verso, y: 0 }); };
  const prova = () => { mostra($('#gg-prova'), !provata); mostra($('#gg-vedo'), provata); mostra($('#gg-non'), provata); };
  const va = (p, verso) => { passo = p; history.pushState({ p }, ''); vedi(true, verso); }, tieniG = x => { google = x; SERVIZI.salva('google', { stato: x }); disegna(); };
  const detto = (t, x) => { fatto('gg-esito', t, `${x} Prototipo: la scelta resta solo in questo browser.`); $('.capo-pan').scrollIntoView({ block: 'start', behavior: 'instant' }); $('#gg-esito .alert').focus({ preventScroll: true }); };
  $('#gg-via').onclick = () => va('1', 1); $$('[data-gg-avanti]').forEach(b => b.onclick = () => va(PASSI[PASSI.indexOf(passo) + 1], 1)); $$('[data-gg-indietro]').forEach(b => b.onclick = () => google !== 'mai' && passo === '2' ? va('stato', -1) : va(PASSI[PASSI.indexOf(passo) - 1], -1));
  $('#gg-apri').onclick = () => { va('3', 1); annuncia('Prototipo: qui Google si apre in un\'altra scheda.'); };
  $('#gg-prova').onclick = () => { provata = true; prova(); fatto('gg-prova-e', 'Lezione di prova creata', `Adesso guarda in Google Calendar. Può servire un minuto. ${NIENTE}`); $('#gg-vedo').focus(); };
  $('#gg-non').onclick = () => { provata = false; prova(); fatto('gg-prova-e', 'Controlla queste cose', "Sei entrato in Google Calendar con l'account di Midia? Nell'elenco dei calendari, «Lezioni Midia» ha la spunta? Poi crea di nuovo la prova.", ''); $('#gg-prova').focus(); };
  $('#gg-vedo').onclick = () => { const di_nuovo = google !== 'mai'; tieniG('collegato'); passo = 'stato'; history.pushState({ p: passo }, ''); vedi(false); detto(di_nuovo ? 'Google Calendar è di nuovo collegato' : 'Google Calendar è collegato', di_nuovo ? 'Le due lezioni che mancavano sono arrivate. La lezione di prova è stata tolta.' : `Le ${LEZIONI.length} lezioni sono nel calendario «Lezioni Midia». La lezione di prova è stata tolta.`); };
  $('#gg-esito').onclick = e => { if (e.target.id === 'gg-ricollega') va('2', 1); if (e.target.id === 'gg-riprova') { tieniG('collegato'); detto('Fatto', 'Le due lezioni adesso sono in Google.'); } };
  $('#gg-spegni-si').onclick = () => { $('#gg-spegni').close(); $('#gg-imp').open = false; tieniG('mai'); passo = 'inizio'; history.replaceState({ p: passo }, ''); vedi(false); detto('Google Calendar è spento', 'Il portale non ci scrive più. Per riaccenderlo rifai la guida.'); };
  $('#gg-link').checked = !!SERVIZI.dati('google').link; dopo['gg-link'] = (v, f) => { SERVIZI.salva('google', { link: v.link ? 1 : 0 }); fatto($('.esito-spazio', f), 'Scelta salvata', `${v.link ? 'In Google si legge anche il link.' : 'In Google si legge solo «Online».'} ${NIENTE}`); };
  history.replaceState({ p: passo }, ''); addEventListener('popstate', e => { const p = e.state?.p; if (!p) return; const verso = PASSI.indexOf(p) < PASSI.indexOf(passo) ? -1 : 1; passo = google === 'mai' ? (p === 'stato' ? 'inizio' : p) : p === 'inizio' || p === '1' ? 'stato' : p; vedi(true, verso); });
  disegna(); vedi(false);
}

/* ---------- Pannello: promemoria ----------
   Partono da soli prima di ogni lezione. Due lezioni nello stesso giorno: una sola email */
if (pagina === 'pannello-promemoria') {
  const f = $('[data-m="promemoria"]'), e = f.elements; let tipo = 'aula', tutti = false;
  const p0 = promemoria(); e.si.value = p0.si ? 'si' : 'no'; e.quando.value = p0.quando; condizioni(f); $('#pr-oggi').textContent = `${inParole(ADESSO[0])} ${ADESSO[0].slice(0, 4)}, ore ${ora1(ADESSO[1])}`;
  const ES = { aula: ['2027-01-13'], online: ['2027-01-20'], due: ['2027-01-18'] }, NOTA = { aula: '', online: "Il link della lezione non è nell'email: si apre dall'Area Iscritti.", due: 'Due lezioni nello stesso giorno: una sola email.' };
  const mail = () => { $('#pr-mail').innerHTML = mailP(LEZIONI.filter(l => ES[tipo].includes(l.d) && (tipo === 'due' || l.c === 'facilitatore')).sort(perData), e.quando.value); $('#pr-nota').textContent = NOTA[tipo]; mostra($('#pr-nota'), NOTA[tipo]); };
  const quandoP = q => `${maiu(q.d === ADESSO[0] ? 'oggi' : inParole(q.d))}, ore ${ora1(q.t)}`, tab = (cap, L) => `<div class="tab-box"><table class="tab"><caption class="solo-lettore">${cap}</caption><thead><tr><th scope="col">Quando</th><th scope="col">Lezione</th><th scope="col">A chi</th></tr></thead><tbody>${L.map(([q, l, n]) => `<tr><td><strong>${quandoP(q)}</strong></td><td>${CORSI[l.c].title}<small>${maiu(quandoT(l))}</small></td><td>${n}</td></tr>`).join('')}</tbody></table></div>`, quandoT = l => `${inParole(l.d)}, ${orario(l)}`;
  const disegna = () => { const p = promemoria(), s = $('#pr-segno'); [s.className, s.textContent] = !p.si ? ['stato stato-finito', 'Spenti'] : emailSpenta ? ['stato stato-chiuso', 'Fermi'] : ['stato stato-aperto', 'Accesi']; mostra($('#pr-acceso'), p.si);
    const T = [...new Set(LEZIONI.map(l => l.c))], L = LEZIONI.filter(l => ammessi(l.c)).map(l => [partenza(l), l, quanteP(ammessi(l.c))]).filter(([q]) => q && minuto(q.d, q.t) > ORA_M).sort((a, b) => minuto(a[0].d, a[0].t) - minuto(b[0].d, b[0].t)), POCHI = 4, vuoti = T.filter(k => !ammessi(k)), fermi = T.filter(k => ammessi(k) && p.corsi[k] === 'no');
    $('#pr-l').innerHTML = emailSpenta ? '<p class="vuoto-r">Finché l\'email è spenta non parte niente.</p>' : `<div class="pila">${L.length ? tab('Prossimi promemoria', tutti ? L : L.slice(0, POCHI)) : '<p class="vuoto-r">Per adesso non c\'è nessun promemoria da inviare.</p>'}${!tutti && L.length > POCHI ? `<div><button type="button" class="btn btn-2 btn-s" id="pr-altri">Vedi tutti (${L.length})</button></div>` : ''}${vuoti.map(k => `<p>${CORSI[k].title}: nessuno è ammesso, quindi non parte niente.</p>`).join('')}${fermi.map(k => `<p>${CORSI[k].title}: promemoria spenti solo per questo corso. <a href="pannello-corso.html?corso=${k}&amp;passo=lezioni">Vai alle lezioni</a></p>`).join('')}</div>`; if ($('#pr-altri')) $('#pr-altri').onclick = () => { tutti = true; disegna(); fuoco($('#pr-pross')); };
    const prima = LEZIONI[0]; $('#pr-g').innerHTML = par.get('caso') === 'primo' ? `<p class="vuoto-r">Ancora nessuno.${L.length && p.si && !emailSpenta ? ` Il primo parte ${quandoP(L[0][0]).toLowerCase()}.` : ''}</p>` : tab('Ultimi promemoria inviati', [[{ d: '2027-01-10', t: '17:00' }, prima, quanteP(ammessi(prima.c))]]);
    dico(); mail(); };
  const dico = () => { const si = e.si.value === 'si', acc = promemoria().si; $('#pr-c').textContent = si ? `Quando salvi, il portale invia un'email prima di ogni lezione: ${QUANDO[e.quando.value][0]}.` : acc ? 'Quando salvi, i promemoria si fermano per tutti i corsi.' : ''; };
  f.addEventListener('input', () => { dico(); mail(); });
  dopo.promemoria = v => { SERVIZI.salva('promemoria', { si: v.si === 'si', quando: e.quando.value }); promSi = v.si === 'si'; disegna(); fatto($('.esito-spazio', f), v.si === 'si' ? 'I promemoria sono accesi' : 'I promemoria sono spenti', `${v.si === 'si' ? `Partono ${QUANDO[e.quando.value][0]}.` : 'Non parte più niente da solo.'} Prototipo: la scelta resta solo in questo browser.`); };
  $$('[data-pr-v]').forEach(b => b.onclick = () => { tipo = b.dataset.prV; $$('[data-pr-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pr-prova-e').innerHTML = ''; mail(); });
  $('#pr-prova').onclick = () => emailSpenta ? fatto('pr-prova-e', 'La prova non è partita', 'L\'invio delle email è spento. <a href="pannello-email.html">Vai all\'invio delle email</a>', 'no') : fatto('pr-prova-e', 'Prova inviata', `Guarda la tua posta, anche quella indesiderata. ${NIENTE}`);
  if (emailSpenta) $('#pr-esito').innerHTML = avviso("L'email è spenta: i promemoria sono fermi", 'Accendi l\'invio delle email. Poi i prossimi promemoria partono da soli.</p><p><a class="btn" href="pannello-email.html">Vai all\'invio delle email</a>', 'no');
  disegna();
}

/* Chi è entrato: amministratore o segreteria. Nel prototipo si sceglie con ?ruolo= e resta finché la scheda è aperta.
   La segreteria in Impostazioni vede solo PC e accessi, e non può autorizzare o bloccare un PC. Nel portale vero lo decide il server, non la pagina */
const RUOLO = (() => { try { const r = par.get('ruolo'); if (r) sessionStorage.setItem('midia-ruolo', r); return sessionStorage.getItem('midia-ruolo'); } catch { return par.get('ruolo'); } })(), SEGR = RUOLO === 'segreteria', SOLO_ADMIN = ['email', 'promemoria', 'google-calendar', 'contatti', 'tracciamento', 'youtube', 'crm'].map(x => 'pannello-' + x);
if (SEGR && $('.pan-testa .chi')) {
  $('.pan-testa .chi').innerHTML = 'Anna Segreteria <span>Segreteria</span>'; $$('[data-solo-admin]').forEach(x => x.remove()); $$('[data-solo-segreteria]').forEach(x => mostra(x, true));
  if (pagina === 'pannello-impostazioni') $$('.riquadri a').forEach(a => SOLO_ADMIN.includes(a.getAttribute('href').replace('.html', '')) && a.closest('li').remove()), $('[data-riq=pc] .stato')?.remove();
  if (SOLO_ADMIN.includes(pagina)) $('#contenuto').innerHTML = `<div class="vista">${$('.capo-pan').outerHTML}<div class="vuoto-p"><div><h2>Questa pagina la usa l'amministratore</h2><p>Se qui c'è qualcosa da cambiare, dillo a un amministratore.</p></div></div><p><a class="btn" href="pannello.html">Torna a Da fare</a></p></div>`;
  if (pagina === 'pannello-sicurezza') { $('.serve').innerHTML = '<strong>A cosa serve:</strong> qui vedi da quali PC si può entrare nella gestione.'; $('#richiesta > p').textContent = 'Un amministratore ti chiama e ti chiede il codice.'; $('#richiesta .azioni').outerHTML = '<p class="conseg">Lo autorizza un amministratore.</p>'; $('#pc > .conseg').textContent = 'Se un PC si perde o cambia proprietario, dillo subito a un amministratore.'; $$('.pc-tab tbody small').forEach(x => x.remove()); $('.pc-tab').classList.add('solo-l'); }
}
/* Lo stato nei riquadri: si vede senza aprire la pagina */
const statoR = { newsletter: () => SERVIZI.acceso('newsletter', true) ? [1, 'Accesa'] : [0, 'Spenta'], email: () => emailSpenta ? [0, 'Spenta'] : [1, 'Accesa'], promemoria: () => emailSpenta ? [0, 'Fermi: email spenta'] : promemoria().si ? [1, 'Accesi'] : [0, 'Spenti'], google: () => ({ collegato: [1, 'Collegato'], mai: [0, 'Spento'], scaduto: [2, 'Da ricollegare'], errore: [2, 'Da controllare'] })[google], whatsapp: () => SERVIZI.acceso('whatsapp', false) ? [1, 'WhatsApp acceso'] : [0, 'WhatsApp spento'], percorso: () => window.midiaPercorso.memoria().bozza ? [2, 'Bozza da pubblicare'] : [1, 'Sul sito'], facebook: () => { let g; try { g = JSON.parse(sessionStorage.getItem('midia-guida-fb')); } catch { /* da fare */ } return g?.fatta ? [1, 'Guida completata'] : g && g.passo !== 'inizio' ? [2, 'Guida da finire'] : [0, 'Guida da fare']; } };
$$('[data-riq]').forEach(li => { const x = statoR[li.dataset.riq]?.(), s = $('[data-riq-s]', li); if (x) { s.className = 'stato ' + ['stato-finito', 'stato-aperto', ''][x[0]]; s.textContent = x[1]; } });

/* Da fare: due avvisi che compaiono solo quando servono */
if (pagina === 'pannello') $$('[data-avviso]').forEach(li => { const g = li.dataset.avviso === 'google'; mostra(li, g ? google === 'scaduto' : emailSpenta); if (g && par.has('google')) $('a', li).setAttribute('href', 'pannello-google-calendar.html?google=' + google);
  /* La segreteria non può sistemarlo: sa a chi dirlo */
  if (SEGR) { const a = $('a', li), d = document.createElement('div'); d.className = 'riga-o'; d.innerHTML = a.innerHTML; $('.piano', d).textContent += " Avvisa l'amministratore."; $(':scope > .i', d)?.remove(); a.replaceWith(d); } });

/* ---------- Pannello: newsletter ----------
   Tre passi, poi una bozza nel servizio collegato: l'invio vero parte da lì. Spenta: sul sito e nell'area non resta niente */
if (pagina === 'pannello-newsletter') {
  const S = window.midiaServizi, f = $('[data-m="nl"]'), g = $('[data-m="nl-servizio"]'); let serv = S.dati('newsletter').nome || 'Brevo', n = 1;
  const ART = { a1: ["Titolo dell'articolo più recente, scritto dal pannello", 'formazione', '74% 40%'], a2: ['Secondo articolo, con il corso collegato'], a3: ['Terzo articolo, anche senza foto di copertina'] };
  const nomi = x => $$('[data-nl-s]').forEach(e => { e.textContent = x; });
  const stato = si => { const s = $('#nl-stato'); s.className = 'stato ' + (si ? 'stato-aperto' : 'stato-finito'); s.textContent = si ? 'Accesa' : 'Spenta'; mostra($('#nl-spento'), !si); mostra($('#nl-acceso'), si); nomi(si ? serv : g.elements.servizio.value); mostra($('#nl-accendi'), false); mostra($('#nl-prova-c'), true); };
  const scelti = k => $$(`[name="${k}"]:checked`, f).map(x => x.value);
  const disegna = () => { const v = f.elements, riga = (t, x, foto, az) => `<div class="voce-n">${foto ? `<img src="img/${foto[0]}-800.webp" alt="" style="object-position:${foto[1]}">` : ''}<div><p><strong>${esc(t)}</strong></p>${x ? `<p>${esc(x)}</p>` : ''}<p><span class="finto-link">${az}</span></p></div></div>`;
    const co = scelti('corsi').map(k => CORSI[k]).map(c => riga(c.title, `${PAROLE.frase(c.status, c.startDate)}. ${c.summary}`, c.foto, 'Vedi il corso')), ar = scelti('articoli').map(k => ART[k]).map(([t, ...i]) => riga(t, '', i[0] && i, 'Leggi la notizia'));
    $('#nl-ant').innerHTML = `<p class="email-o"><span>Oggetto:</span> <strong>${esc(v.titolo.value)}</strong></p><div class="email-c"><img class="logo-n" src="img/midia-logo.svg" alt="Midia Scrl"><p class="tit-n">${esc(v.titolo.value)}</p><p>${esc(v.testo.value)}</p>${co.length ? `<p class="gr-n">Corsi</p>${co.join('')}` : ''}${ar.length ? `<p class="gr-n">Notizie</p>${ar.join('')}` : ''}<div class="piede-n"><p>Midia Scrl, Via Lissania 22, 88046 Lamezia Terme (CZ)</p><p>Ricevi questa email perché l'hai chiesta. <a href="newsletter-uscita.html" target="_blank" rel="noopener">Non voglio più riceverla<span class="solo-lettore"> (si apre in una nuova scheda)</span></a></p></div></div>`; };
  const passo = (k, porta = true) => { n = k; $$('[data-nl]').forEach(x => mostra(x, x.dataset.nl === String(k))); mostra(f, k !== 'fine'); if (k === 'fine') $('#nl-ft').textContent = f.elements.titolo.value; else { $('#nl-avanti').textContent = k < 3 ? 'Avanti' : 'Crea la bozza in ' + serv; mostra($('#nl-indietro'), k > 1); if (k === 3) { disegna(); $('#nl-prova-e').innerHTML = ''; } } if (porta) fuoco(k === 'fine' ? $('#nl-f') : $('#nl-' + k)); };
  extra.nl = (v, err) => { if (n === 1 && !scelti('corsi').length && !scelti('articoli').length) err.corsi = 'Scegli almeno un corso o un articolo.'; };
  dopo.nl = () => passo(n === 3 ? 'fine' : n + 1); $('#nl-indietro').onclick = () => { pulisci(f); passo(n - 1); }; $('#nl-altra').onclick = () => { f.reset(); passo(1); };
  $$('[data-nl-v]').forEach(b => b.onclick = () => { $$('[data-nl-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#nl-ant').classList.toggle('tel', b.dataset.nlV === 'tel'); });
  $('#nl-prova').onclick = () => fatto('nl-prova-e', 'Prova inviata', `Guarda la tua posta, anche quella indesiderata. ${NIENTE}`);
  /* Servizio: prima la prova, poi si accende */
  g.addEventListener('input', () => { nomi(g.elements.servizio.value); mostra($('#nl-accendi'), false); mostra($('#nl-prova-c'), true); $('.esito-spazio', g).innerHTML = ''; });
  dopo['nl-servizio'] = () => { fatto($('.esito-spazio', g), 'Il collegamento funziona', `Adesso puoi accendere la newsletter. ${NIENTE}`); mostra($('#nl-prova-c'), false); mostra($('#nl-accendi'), true); $('#nl-accendi').focus(); };
  const cambia = si => { S.salva('newsletter', { si, nome: serv }); stato(si); fatto('nl-esito', si ? 'La newsletter è accesa' : 'La newsletter è spenta', `${si ? 'Sul sito compare il campo per iscriversi: in fondo alle pagine e sotto gli articoli.' : 'Sul sito non compare più niente.'} <a href="home.html#nov-t" target="_blank" rel="noopener">Guarda il sito<span class="solo-lettore"> (si apre in una nuova scheda)</span></a>. Prototipo: la scelta resta solo in questo browser.`); fuoco($('#nl-esito .alert')); };
  $('#nl-accendi').onclick = () => { serv = g.elements.servizio.value; g.reset(); condizioni(g); $('.esito-spazio', g).innerHTML = ''; cambia(true); passo(1, false); };
  $('#nl-spegni-si').onclick = () => { $('#nl-spegni').close(); $('#nl-imp').open = false; cambia(false); };
  stato(S.acceso('newsletter', true)); const p = par.get('passo'); passo(p === 'fine' ? p : ['2', '3'].includes(p) ? +p : 1, false);
}

/* ---------- Pannello: link per le campagne ---------- */
if (pagina === 'pannello-link') {
  const f = $('[data-m="link"]'), e = f.elements, MEZZO = { instagram: 'social', facebook: 'social', google: 'cpc', whatsapp: 'messaggio', newsletter: 'email', volantino: 'qr', altro: 'altro' };
  const L = [['esempio-icdl-gennaio', 'instagram', '/corsi/icdl-base', '18/12/2026, Anna Segreteria'], ['esempio-volantino', 'volantino', '/sei-disoccupato', '11/12/2026, Admin Midia'], ['esempio-gol-autunno', 'facebook', '/corsi', '02/12/2026, Anna Segreteria']];
  const pulito = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), testo = (n, v) => [...e[n].options].find(o => o.value === v)?.text || v;
  const dis = () => $('.link-tab tbody').innerHTML = L.map((x, i) => `<tr><td><strong>${esc(x[0])}</strong></td><td>${testo('canale', x[1])}</td><td>${testo('pagina', x[2])}</td><td>${x[3]}</td><td><button type="button" class="btn btn-2 btn-s" data-usa="${i}">Riusa<span class="solo-lettore"> ${esc(x[0])}</span></button></td></tr>`).join('');
  const nome = () => { const n = pulito(e.campagna.value); $('[data-lk="nome"]').textContent = n && n !== e.campagna.value ? `Nelle statistiche si leggerà: ${n}` : ''; }; e.campagna.oninput = nome; f.addEventListener('input', () => mostra($('#pronto'), false));
  /* Disegno che ricorda un codice QR: nel sito vero si genera quello buono */
  const qr = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; const N = 25, ang = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9), oc = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`; let p = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { h = (h * 1103515245 + 12345) >>> 0; if (!ang(x, y) && h >> 16 & 1 && !(y > 9 && y < 15)) p += `M${x} ${y}h1v1h-1z`; } return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 29 29" width="600" height="600"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><g fill="#123e7a">${oc(0, 0)}${oc(18, 0)}${oc(0, 18)}<path d="${p}"/><text x="12.500" y="13.700" font-size="4.200" font-weight="700" text-anchor="middle" font-family="sans-serif">ESEMPIO</text></g></svg>`; };
  extra.link = (v, err) => { if (v.campagna.trim() && !pulito(v.campagna)) err.campagna = 'Usa almeno una lettera o un numero.'; };
  dopo.link = v => { const n = pulito(v.campagna), u = `https://midia.it${v.pagina}?utm_source=${v.canale}&utm_medium=${MEZZO[v.canale]}&utm_campaign=${n}`; $('#link-v').textContent = u; $('#qr').src = 'data:image/svg+xml,' + encodeURIComponent(qr(u)); $('#esito-link').innerHTML = ''; mostra($('#pronto'), true); L.unshift([n, v.canale, v.pagina, '22/12/2026, Admin Midia']); dis(); fuoco($('#pronto-t')); };
  $('#qr-b').onclick = () => { const a = document.createElement('a'); a.href = $('#qr').src; a.download = 'qr-di-esempio.svg'; document.body.append(a); a.click(); a.remove(); annuncia('Scaricato un codice QR di esempio: non si può inquadrare.'); };
  $('.link-tab').onclick = ev => { const b = ev.target.closest('[data-usa]'); if (!b) return; const x = L[b.dataset.usa]; [e.campagna.value, e.canale.value, e.pagina.value] = x; nome(); mostra($('#pronto'), false); fuoco(e.pagina); annuncia('Dati copiati qui sopra: cambia quello che serve e crea il link.'); };
  dis();
}

/* ---------- Pannello: moduli da firmare ---------- */
if (pagina === 'pannello-moduli') {
  /* Elenco: a che punto siamo */
  const tutti = k => ISCRITTI.filter(x => CONSEGNE[x.id]?.[k]).map(x => [x, CONSEGNE[x.id][k]]), frase = L => L.filter(([n]) => n).map(([n, uno, piu]) => `${n} ${n === 1 ? uno : piu}`).join(', ');
  $$('[data-conta-m]').forEach(td => { const k = td.dataset.contaM, L = tutti(k), n = s => L.filter(([, m]) => m[0] === s).length;
    td.textContent = frase([[n('approvato'), 'approvato', 'approvati'], [n('verifica'), 'da controllare', 'da controllare'], [n('rifare'), 'da rifare', 'da rifare'], [n('consegnare'), 'da consegnare', 'da consegnare']]); });
  $$('[data-coda]').forEach(e => e.textContent = ISCRITTI.reduce((a, x) => a + daVer(x.id), 0));

  const f = $('[data-m="modulo"]'), e = f.elements, nuovo = par.has('nuovo'), m = MODULI[par.get('m')] || MODULI.domanda; nuovoSi(nuovo);

  if (!nuovo) { $$('[data-mo="t"]').forEach(x => x.textContent = m.t); e.titolo.value = m.t; e.per.value = m.per; e.quando.value = m.quando; e.obbligatorio.checked = !!m.obb;
    e.istruzioni.value = m.istr; $('[data-mo="file"]').textContent = m.file; $('#foglio-ora [data-pdf]').dataset.nome = m.file; $('label[for="k-file"]').textContent = 'Cambia il foglio (facoltativo)'; }
  mostra($('#foglio-ora'), !nuovo);

  /* Anteprima: gli stessi blocchi della pagina della persona */
  const passo = (n, t, x, az) => `<div class="flusso"><div class="avanzamento quattro"><p>Passo ${n} di 4</p><div aria-hidden="true">${[1, 2, 3, 4].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</div></div><div class="testo-f"><p class="tit-f">${t}</p>${x}</div><div class="azioni-f">${az}</div></div>`, tasto = (t, c = '') => `<button type="button" class="btn ${c}" tabindex="-1">${t}</button>`;
  const dis = () => {
    $('#ante').innerHTML = `<div class="foglio"><div class="foglio-t"><strong>${esc(e.titolo.value || 'Nome del modulo')}</strong><p>Per il corso (qui c'è il nome del corso)</p></div><div class="ante-c">${passo(1, 'Prendi il foglio', '<p>Scarica il foglio e stampalo.</p>', tasto('Scarica il foglio') + tasto('Invia il foglio firmato', 'btn-2'))}${passo(2, 'Stampa e firma il foglio', `<p>${esc(e.istruzioni.value || 'Qui compaiono le istruzioni.')}</p>`, tasto('Ho firmato'))}</div></div>`;

    $('#conseg-m').textContent = `Quando salvi, chi si iscrive da adesso lo trova nella sua area ${e.quando.value === 'subito' ? 'appena si iscrive' : 'dopo l\'ammissione'} e riceve un'email.`; };
  f.addEventListener('input', dis); f.addEventListener('change', dis);
  condizioni(f); dis();
  extra.modulo = (v, err) => { const x = e.file.files[0]; if (!x && nuovo) err.file = 'Scegli il foglio vuoto in PDF. Se vuoi solo provare, usa un PDF qualsiasi.';
    if (x && (x.type !== 'application/pdf' || x.size > 10 * 1048576)) err.file = 'Serve un PDF di al massimo 10 MB.';
    if (v.per === 'scelti' && !Object.keys(CORSI).some(k => v['c_' + k])) err.c_facilitatore = 'Scegli almeno un corso.'; };
  dopo.modulo = () => fatto($('.esito-spazio', f), nuovo ? 'Modulo pronto' : 'Modulo salvato', `Chi si iscrive da adesso lo trova nella sua area. ${NIENTE}`);
}
if (pagina === 'pannello-moduli-verifica') {
  let coda = ISCRITTI.flatMap(x => moduliDi(x.id).filter(([, m]) => m[0] === 'verifica').map(([k, m]) => ({ x, k, m }))); const i0 = coda.findIndex(c => c.x.id === +par.get('chi')); if (i0 > 0) coda.unshift(...coda.splice(i0, 1));
  const V = k => $(`[data-ve="${k}"]`), f = $('[data-m="rifare"]'), primo = () => coda[0];
  const legge = () => { const v = Object.fromEntries(new FormData(f)); V('legge').textContent = v.motivo ? `${primo().x.nome} riceve un'email e nella sua area legge: «${v.motivo}.${v.nota.trim() ? ' ' + v.nota.trim() : ''}»` : 'La persona riceve un\'email e nella sua area legge il motivo che scegli.'; };
  const dis = porta => { const c = primo(); $$('[data-coda]').forEach(e => e.textContent = coda.length); mostra($('#verifica'), c); mostra($('#ve-vuoto'), !c); if (!c) return; const { x, k, m } = c;
    $('#ve-t').textContent = `${MODULI[k].t}, ${x.nome}`; V('sotto').innerHTML = `Inviato il ${m[1]} per ${CORSI[x.corso].title}. <a href="pannello-iscritto.html?id=${x.id}">Apri la scheda</a>`; V('quanti').textContent = coda.length > 1 ? `1 di ${coda.length}` : 'Ultimo'; V('ok').textContent = `${x.nome} riceve un'email. Dopo non può più cambiarlo.`;    V('pagine').innerHTML = [...Array(MODULI[k].pag)].map((_, n) => `<li><button type="button" data-n="${n + 1}"><img src="${foglio(MODULI[k].t, n + 1, n + 1 === MODULI[k].pag)}" alt=""><span>Ingrandisci pagina ${n + 1}</span></button></li>`).join('') + ''; mostra($('#ve-dopo'), coda.length > 1); f.reset(); legge(); if (porta) fuoco($('#ve-t')); };
  V('pagine').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('#grande-t').textContent = `Pagina ${b.dataset.n}`; V('grande').src = $('img', b).src; V('grande').alt = `Esempio di foglio firmato, pagina ${b.dataset.n}`; apriD('grande', b); };
  const via = (id, t, s) => { document.getElementById(id).close(); coda.shift(); dis(true); fatto('esito-ve', t, `${s} ${NIENTE}`); if (!coda.length) fuoco($('#esito-ve .alert')); };
  $('#ve-si').onclick = () => via('approva', 'Approvato', `${MODULI[primo().k].t} di ${primo().x.nome}.`); dopo.rifare = () => via('rifare', 'Richiesta inviata', `${primo().x.nome} deve rifare il modulo.`);
  f.addEventListener('input', legge); $('#ve-dopo').onclick = () => { coda.push(coda.shift()); $('#esito-ve').innerHTML = ''; dis(true); }; dis();
}

/* ---------- Pannello: messaggi tra iscritti e segreteria ---------- */
if (pagina === 'pannello-iscritto') {
  const x = ISCRITTI.find(i => i.id === +par.get('id')) || ISCRITTI[0], b = $('[data-scrivi]'); if (b) b.href = `pannello-messaggi.html?chi=${x.id}`;

}
if (pagina === 'pannello-messaggi') {
  const IO = 'Admin Midia', OGGI_M = '22/12/2026';
  /* da: 'p' persona, altrimenti il nome di chi ha risposto */
  let CONV = [
    { id: 3, aspetta: 'ieri alle 16:20', ord: 1, m: [['p', '21/12/2026', '16:20', 'Buongiorno, ho inviato la foto della domanda di iscrizione. Va bene così o devo rifarla?']] },
    { id: 1, aspetta: 'oggi alle 09:05', ord: 2, m: [['p', '18/12/2026', '11:02', 'Buongiorno, quando sapremo se siamo ammessi al corso?'], ['Anna Segreteria', '18/12/2026', '12:15', 'Buongiorno Giulia, stiamo controllando i requisiti. Ti scriviamo appena abbiamo finito.'], ['p', '22/12/2026', '09:05', 'Grazie. Ho visto che devo rifare il regolamento perché manca la firma. Posso venire a firmarlo in sede?']] },
    { id: 5, aspetta: 'oggi alle 09:40', ord: 3, preso: 'Anna Segreteria', m: [['p', '22/12/2026', '09:40', 'Ciao, il corso sul computer quando ricomincia?']] },
    { id: 4, ord: 9, m: [['p', '21/12/2026', '10:10', 'Devo portare qualcosa il primo giorno?'], [IO, '21/12/2026', '10:32', 'Buongiorno, basta un documento. Ti aspettiamo.']] },
    { id: 6, ord: 10, risolta: 1, m: [['p', '19/11/2026', '17:30', 'Ho trovato un altro corso, vorrei ritirarmi.'], ['Anna Segreteria', '20/11/2026', '09:00', 'Va bene, ti abbiamo ritirato. Se cambi idea scrivici.']] },
  ].map(c => ({ ...c, x: ISCRITTI.find(i => i.id === c.id), bozza: '' }));
  let SITO = [{ n: 'Persona di esempio F', e: 'esempio.f@example.test', d: '21/12/2026 alle 18:12', t: 'Buonasera, i corsi GOL sono aperti anche a chi prende la NASpI? Grazie.' }, { n: 'Persona di esempio G', e: 'esempio.g@example.test', tel: '000 0000000', d: '22/12/2026 alle 08:47', t: 'Ho una piccola impresa e vorrei formare due dipendenti su Excel. Come funziona?' }];
  let PRONTE = [['Modulo ricevuto', 'Buongiorno, abbiamo ricevuto il modulo. Lo controlliamo e ti scriviamo un\'email.'], ['Vieni in sede', 'Buongiorno, puoi venire in sede, in Via Lissania 22 a Lamezia Terme. Chiama prima lo 0968 200150 per fissare un orario.'], ['Date da decidere', 'Buongiorno, le date non sono ancora fissate. Ti avvisiamo appena ci sono.']];
  if (par.has('vuoto')) { CONV = CONV.filter(c => !c.aspetta); SITO = []; }
  const f = $('[data-m="rispondi"]'), T = f.elements.testo, attesa = () => CONV.filter(c => c.aspetta).sort((a, b) => a.ord - b.ord); let quali = 'attesa', ora = null;
  const chiesto = ISCRITTI.find(i => i.id === +par.get('chi'));
  if (chiesto) { const d = CONV.find(c => c.x.nome === chiesto.nome); if (d) ora = d; else CONV.push(ora = { id: chiesto.id, x: chiesto, ord: 0, m: [], bozza: '' }); if (!ora.aspetta) quali = 'tutte'; }
  const elenco = () => quali === 'attesa' ? attesa() : [...attesa(), ...CONV.filter(c => !c.aspetta && !c.risolta), ...CONV.filter(c => c.risolta)];
  const conti = () => { const n = attesa().length; $('[data-n-iscritti]').textContent = n; $('[data-n-sito]').textContent = SITO.length; $$('[data-conto]').forEach(e => { $('b', e).textContent = n + SITO.length; mostra(e, n + SITO.length); }); };
  const lista = () => { const L = elenco(); if (ora && !L.includes(ora)) L.unshift(ora); $('#posta-l').innerHTML = L.map(c => { const u = c.m.at(-1); return `<li><button type="button" data-c="${CONV.indexOf(c)}"${c === ora ? ' aria-current="true"' : ''}><strong>${esc(c.x.nome)}</strong>${c.aspetta ? `<span class="aspetta">Aspetta da ${c.aspetta}</span>` : `<span>${c.risolta ? 'Risolta' : c.m.length ? 'Hai già risposto' : 'Nuova conversazione'}</span>`}${u ? `<span class="pezzo">${esc(u[3])}</span>` : ''}${c.preso && c.aspetta ? `<span>Se ne occupa ${c.preso === IO ? 'tu' : c.preso}</span>`.replace('Se ne occupa tu', 'Te ne occupi tu') : ''}</button></li>`; }).join(''); $$('[data-quali]').forEach(b => b.setAttribute('aria-pressed', b.dataset.quali === quali)); };
  const conv = () => { mostra($('#posta'), ora); mostra($('#posta-0'), !ora); if (!ora) return; const { x, m } = ora, corso = CORSI[x.corso].title, tel = x.nome.split(' ')[0] === 'Persona' ? 'La persona' : x.nome.split(' ')[0];
    $('#conv-t').textContent = x.nome; $('#conv-s').innerHTML = `${segno(STATI[x.stato])} per ${corso}`; $('#conv-d').innerHTML = `<a class="link" href="pannello-iscritto.html?id=${x.id}">Apri la scheda</a>`;
    $('#conv-a').innerHTML = [ora.aspetta && ora.preso !== IO && `<button type="button" class="btn btn-2 btn-s" data-f="prendo">${ora.preso ? 'Passa a me' : 'Prendo io'}</button>`, m.length && !ora.risolta && '<button type="button" class="btn btn-2 btn-s" data-f="risolta">Segna come risolta</button>', ora.risolta && '<button type="button" class="btn btn-2 btn-s" data-f="riapri">Riapri</button>'].filter(Boolean).join('');
    $('#conv-n').innerHTML = [ora.preso && ora.aspetta && `<p><strong>${ora.preso === IO ? 'Te ne occupi tu.' : `Se ne occupa ${ora.preso}.`}</strong> ${ora.preso === IO ? 'I colleghi lo vedono, così non rispondete in due.' : 'Prima di rispondere, parlane con lei.'}</p>`, ora.risolta && '<p><strong>Risolta.</strong> Si riapre da sola se la persona scrive ancora.</p>'].filter(Boolean).join('');
    let g = ''; $('#conv-m').innerHTML = m.map(([da, d, h, t, letto]) => `${d !== g ? `<li class="giorno-m">${(g = d) === OGGI_M ? 'Oggi' : d}</li>` : ''}<li class="msg ${da === 'p' ? 'loro' : 'mio'}"><p class="msg-chi">${da === 'p' ? esc(x.nome) : `Segreteria Midia, ${da === IO ? 'tu' : da}`}</p><div class="msg-testo">${da === 'p' ? `<p class="msg-corso">${corso}</p>` : ''}<p>${esc(t)}</p></div><p class="msg-ora">${da === 'p' ? '' : letto === 0 ? '<span class="msg-stato">Inviato</span> ' : '<span class="msg-stato letto">Letto</span> '}${h}</p></li>`).join('') || '<li class="giorno-m">Nessun messaggio, per ora</li>';
    $('#conv-c').textContent = `${tel} legge «Segreteria Midia», senza il tuo nome. Riceve un'email che avvisa, senza il testo.`; T.value = ora.bozza; conta(); };
  const conta = () => $('#conta-t').textContent = T.value ? `${T.value.length.toLocaleString('it-IT')} di 2.000 caratteri` : '';
  const pronte = () => $('#pronte-l').innerHTML = PRONTE.map(([n], i) => `<button type="button" data-r="${i}">${esc(n)}</button>`).join('') || '<p class="piano">Nessuna. Premi «Modifica» per scriverne una.</p>';
  const tutto = () => { conti(); lista(); conv(); };
  const apri = c => { ora = c; pulisci(f); tutto(); };
  if (!ora) ora = attesa()[0] || null;
  $('#posta-l').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; $('#esito-ms').innerHTML = ''; apri(CONV[b.dataset.c]); fuoco($('#conv-t')); };
  $$('[data-quali]').forEach(b => b.onclick = () => { quali = b.dataset.quali; if (!elenco().includes(ora)) ora = elenco()[0] || null; tutto(); if (!ora) fuoco($('#posta-tutte')); });
  $('#posta-tutte').onclick = () => { quali = 'tutte'; apri(elenco()[0] || null); $('[data-quali="tutte"]').focus(); };
  T.oninput = () => { ora.bozza = T.value; conta(); };
  $('#pronte-l').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; T.value = (T.value.trim() ? T.value.trim() + '\n' : '') + PRONTE[b.dataset.r][1]; T.value = T.value.slice(0, 2000); ora.bozza = T.value; conta(); T.focus(); };
  $('#conv-a').onclick = e => { const k = e.target.closest('[data-f]')?.dataset.f; if (!k) return; const n = ora.x.nome;
    if (k === 'prendo') { ora.preso = IO; tutto(); fatto('esito-ms', 'Te ne occupi tu', `I colleghi vedono che rispondi tu a ${n}. ${NIENTE}`); }
    if (k === 'risolta') { ora.risolta = 1; ora.aspetta = ''; const c = attesa()[0]; if (quali === 'attesa') ora = c || null; tutto(); fatto('esito-ms', 'Risolta', `La conversazione con ${n} è in «Tutte». Si riapre se scrive ancora. ${NIENTE}`); }
    if (k === 'riapri') { ora.risolta = 0; tutto(); fatto('esito-ms', 'Riaperta', `Puoi scrivere di nuovo a ${n}. ${NIENTE}`); }
    fuoco($('#esito-ms .alert')); };
  dopo.rispondi = v => { ora.m.push([IO, OGGI_M, '10:00', v.testo.trim(), 0]); Object.assign(ora, { aspetta: '', bozza: '', risolta: 0, preso: '' }); tutto(); fatto('esito-ms', 'Inviato', `${ora.x.nome} trova la risposta nella sua area. ${attesa().length ? `Aspettano ancora in ${attesa().length}.` : 'Nessun altro aspetta.'} ${NIENTE}`); fuoco($('#esito-ms .alert')); };
  /* Risposte pronte: si cambiano in una finestra e si salvano tutte insieme */
  let prova = []; const righe = () => $('#pronte-e').innerHTML = prova.map(([n, t], i) => `<li class="riquadro"><div class="campo"><label for="pn${i}">Nome breve</label><input id="pn${i}" name="pn${i}" maxlength="40" value="${esc(n)}" data-obb="Scrivi il nome della risposta ${i + 1}."></div><div class="campo"><label for="pt${i}">Testo</label><textarea id="pt${i}" name="pt${i}" rows="3" maxlength="2000" data-obb="Scrivi il testo della risposta ${i + 1}.">${esc(t)}</textarea></div><div><button type="button" class="btn btn-3 btn-s" data-via="${i}">Togli<span class="solo-lettore"> la risposta ${i + 1}</span></button></div></li>`).join('');
  const fp = $('[data-m="pronte"]'); $('#pronte-m').onclick = e => { prova = PRONTE.map(x => [...x]); pulisci(fp); righe(); apriD('pronte', e.currentTarget); };
  $('#pronte-e').oninput = e => { const n = e.target.name; prova[+n.slice(2)][n[1] === 'n' ? 0 : 1] = e.target.value; };
  $('#pronte-e').onclick = e => { const b = e.target.closest('[data-via]'); if (b) { prova.splice(+b.dataset.via, 1); righe(); $('#pronte-piu').focus(); } };
  $('#pronte-piu').onclick = () => { prova.push(['', '']); righe(); $(`#pn${prova.length - 1}`).focus(); };
  dopo.pronte = () => { PRONTE = prova; pronte(); $('#pronte').close(); fatto('esito-ms', 'Risposte pronte salvate', `Le vede tutto lo staff. ${NIENTE}`); };
  /* Dal sito: si risponde per email */
  const sito = () => { $('#sito-l').innerHTML = SITO.map((s, i) => `<li><article class="riq" aria-labelledby="si${i}"><div class="posta-t"><div><h2 id="si${i}">${s.n}</h2><p class="piano">Ha scritto il ${s.d}</p></div></div><p>${esc(s.t)}</p><p>${s.e}${s.tel ? `, tel. ${s.tel}` : ''}</p><div class="azioni"><a class="btn btn-2" href="mailto:${s.e}?subject=${encodeURIComponent('Risposta di Midia')}">Rispondi per email</a><button type="button" class="btn btn-3" data-si="${i}">Ho risposto<span class="solo-lettore"> a ${s.n}</span></button></div></article></li>`).join(''); mostra($('#sito-0'), !SITO.length); conti(); };
  $('#sito-l').onclick = e => { const b = e.target.closest('[data-si]'); if (!b) return; const [s] = SITO.splice(+b.dataset.si, 1); sito(); fatto('esito-ms', 'Fatto', `La richiesta di ${s.n} non è più in elenco. ${NIENTE}`); fuoco($('#esito-ms .alert')); };
  const scheda = par.get('scheda') === 'sito' ? 'sito' : 'iscritti'; $$('[data-pannello-ms]').forEach(e => mostra(e, e.dataset.pannelloMs === scheda)); $$('[data-scheda]').forEach(a => a.dataset.scheda === scheda ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  pronte(); sito(); tutto(); if (chiesto) T.focus();
}

/* ---------- Area Iscritti ----------
   Una risposta in alto («Adesso...»), poi un blocco per corso con stato, percorso e moduli.
   Testi per ogni stato: DOVE. Nel codice vero vanno accanto a ENROLLMENT_LABELS (src/domain/enrollment-status.ts). */
if (/^area-/.test(pagina)) {
const AI = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const SI = AI('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), PENNA = AI('<path d="M4 20l1-4.500L16.500 4a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.500 19 4 20zM14.500 6l3.500 3.500"/>'), ORA = AI('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.300l3.500 2"/>'), GIU = AI('<path d="M12 4v11M7.500 10.500L12 15l4.500-4.500M4.500 19.500h15"/>'), OCCHIO = AI('<path d="M2.500 12C5 7.700 8.200 5.500 12 5.500s7 2.200 9.500 6.500c-2.500 4.300-5.700 6.500-9.500 6.500S5 16.300 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'), LIBRO = AI('<path d="M12 6.500C10 5 7 4.500 3.500 4.800v13.400c3.500-.3 6.500.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.400"/>'), COCCARDA = AI('<circle cx="12" cy="9" r="5.500"/><path d="M8.500 13.500L7 21.500l5-2.500 5 2.500-1.500-8"/>'), NO = AI('<path d="M12 5v8.500M12 18.200v.100"/>'), FRECCIA = AI('<path d="M4.500 12h15M13 5.500l6.500 6.500-6.500 6.500"/>'), FOTOC = AI('<rect x="3" y="6.500" width="18" height="13" rx="2.500"/><path d="M8.500 6.500l1.500-2.500h4l1.500 2.500"/><circle cx="12" cy="13" r="3.500"/>'), OKG = AI('<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.700 2.700L16 9.500"/>'), TELI = AI('<path d="M5 3.500h3.500l1.800 4.700-2.300 1.700a12 12 0 0 0 6.100 6.100l1.700-2.300 4.700 1.800V19a2 2 0 0 1-2.200 2C10.600 20.400 3.600 13.400 3 5.700A2 2 0 0 1 5 3.500z"/>'), BUSTA = AI('<rect x="3" y="5.500" width="18" height="13.500" rx="2"/><path d="M3.500 7l8.500 6.500L20.500 7"/>');
const TEL = '<a href="tel:+390968200150">0968&nbsp;200150</a>', CONF = t => `<p class="da-conf">${t}: <span>da confermare con Midia</span></p>`;

/* Stato vero -> passo del percorso (0 = fuori dal percorso), frase, cosa succede dopo, dato da confermare.
   {S} = scrivi alla segreteria di questo corso, o chiama */
const PASSI_A = ['Richiesta', 'Risposta', 'Corso', 'Attestato'];
const DOVE = {
  pre_iscritto: [1, 'Abbiamo ricevuto la tua richiesta.', 'Adesso la segreteria la legge. Poi ti scriviamo noi.', 'Quanto tempo ci vuole'],
  in_valutazione: [2, 'Stiamo valutando la tua iscrizione.', "Non c'è ancora una risposta. Quando c'è, ti scriviamo noi.", 'Quanto tempo ci vuole'],
  lista_attesa: [2, "Sei in lista d'attesa.", 'Per adesso non hai un posto. Se cambia qualcosa, ti scriviamo noi.'],
  ammesso: [3, 'La risposta è sì: puoi fare il corso.', 'Il corso non è ancora iniziato. Ti scriviamo noi quando sta per iniziare.', 'Data di inizio'],
  in_partenza: [3, 'Il corso sta per iniziare.', 'Hai un posto nel corso.', 'Giorno, ora e luogo della prima lezione'],
  in_corso: [3, 'Il corso è iniziato.', 'Hai una domanda sulle lezioni? {S}'],
  concluso: [4, 'Hai finito il corso.', "L'attestato non è ancora pronto. Quando è pronto, ti scriviamo noi.", 'Quanto tempo ci vuole'],
  attestato_disponibile: [4, 'Il tuo attestato è pronto.', 'Vuoi sapere come averlo? {S}', "Come si ritira l'attestato"],
  non_ammesso: [0, 'La risposta è no: non puoi fare questo corso.', 'Vuoi sapere perché? {S}'],
  ritirato: [0, 'Non sei più in questo corso.', 'Pensi che sia un errore? {S}'],
  annullato: [0, 'Questo corso non si fa più.', 'Vuoi sapere cosa puoi fare? {S}'],
};
const STORIA = { pre_iscritto: 'Hai inviato la richiesta', in_valutazione: 'Abbiamo iniziato a valutarla', lista_attesa: "Sei in lista d'attesa", ammesso: 'La risposta è sì', in_partenza: 'Il corso sta per iniziare', in_corso: 'Il corso è iniziato', concluso: 'Hai finito il corso', attestato_disponibile: "L'attestato è pronto", non_ammesso: 'La risposta è no', ritirato: 'Non sei più nel corso', annullato: 'Il corso non si fa più' };
const MIO = { rifare: ['no', 'Da rifare', NO], consegnare: ['fare', 'Da inviare', PENNA], verifica: ['att', 'Lo stiamo controllando', ORA], approvato: ['ok', 'Va bene', SI] };

/* Casi di esempio: nessuna persona, data o conversazione vera */
const linea = s => { const via = ['pre_iscritto', 'in_valutazione', 'ammesso', 'in_partenza', 'in_corso', 'concluso', 'attestato_disponibile'], n = via.indexOf(s), t = n >= 0 ? via.slice(0, n + 1) : s === 'ritirato' ? ['pre_iscritto', s] : ['pre_iscritto', 'in_valutazione', s];
  const g = t.length < 6 ? ['10/12/2026', '16/12/2026', '18/12/2026', '21/12/2026', '11/01/2027'] : ['10/02/2026', '18/02/2026', '02/03/2026', '16/03/2026', '23/03/2026', '30/10/2026', '10/12/2026']; return t.map((x, i) => [x, g[i]]).reverse(); };
const uno = (corso, stato, moduli) => ({ corso, stato, moduli, storia: linea(stato) });
const FATTI = { domanda: ['approvato', '19/12/2026'], regolamento: ['approvato', '19/12/2026'] }, DOM = { domanda: FATTI.domanda };
/* Messaggi: [chi ('io' o 'loro'), giorno, ora, testo, corso, letto] */
const STAMPA = [['io', '21 dicembre', '18:05', 'Buongiorno. Non ho la stampante. Come faccio con il foglio da firmare?', 'facilitatore', 1], ['loro', 'Oggi', '10:20', 'Buongiorno Ahmed. Non è un problema: chiamaci allo 0968\u00a0200150 e troviamo una soluzione.', 'facilitatore']];
const CASI = {
  fare: ['Un corso, un modulo da inviare', 'Ahmed', 'Esempio', [uno('facilitatore', 'in_valutazione', { ...DOM, regolamento: ['consegnare'] })]],
  niente: ['Un corso, niente da fare', 'Ahmed', 'Esempio', [uno('facilitatore', 'in_valutazione', { ...DOM, regolamento: ['verifica', '22/12/2026'] })]],
  due: ['Due corsi con moduli', 'Giulia', 'Esposito', [1, 2].map(id => { const x = ISCRITTI.find(i => i.id === id); return { corso: x.corso, stato: x.stato, moduli: CONSEGNE[id], storia: x.storia.map(([s, d]) => [s, d.slice(0, 10)]) }; }), 0,
    [['io', '18 dicembre', '11:02', 'Buongiorno, quando sapremo se siamo ammessi al corso?', 'facilitatore', 1], ['loro', '18 dicembre', '12:15', 'Buongiorno Giulia, stiamo controllando i requisiti. Ti scriviamo appena abbiamo finito.', 'facilitatore', 1], ['io', 'Oggi', '09:05', 'Grazie. Ho visto che devo rifare il regolamento perché manca la firma. Posso venire a firmarlo in sede?', 'facilitatore']]],
  rifare: ['Un modulo da rifare', 'Ahmed', 'Esempio', [uno('facilitatore', 'in_valutazione', { ...DOM, regolamento: ['rifare', '20/12/2026', 'Manca la firma', 'Firma in fondo alla pagina.'] })]],
  risposta: ['Un modulo e una risposta della segreteria', 'Ahmed', 'Esempio', [uno('facilitatore', 'in_valutazione', { ...DOM, regolamento: ['consegnare'] })], 0, STAMPA, 1],
  leggi: ['Solo una risposta da leggere', 'Ahmed', 'Esempio', [uno('facilitatore', 'in_valutazione', FATTI)], 0, STAMPA, 1],
  no: ['La risposta è no', 'Ahmed', 'Esempio', [uno('facilitatore', 'non_ammesso', FATTI)]],
  lezioni: ['Due corsi con le lezioni', 'Giulia', 'Esposito', [uno('facilitatore', 'in_corso', FATTI), uno('pcacademy', 'in_partenza', {})]],
  spostata: ['Una lezione spostata e una annullata', 'Giulia', 'Esposito', [uno('facilitatore', 'in_corso', FATTI)]],
  'senza-date': ['Ammesso, le lezioni non ci sono ancora', 'Ahmed', 'Esempio', [uno('facilitatore', 'ammesso', FATTI)]],
  'modulo-lezione': ['Un modulo da inviare e la prossima lezione', 'Ahmed', 'Esempio', [uno('facilitatore', 'in_partenza', { ...DOM, regolamento: ['consegnare'] })]],
  finito: ['Corso finito, attestato pronto', 'Giulia', 'Esposito', [uno('facilitatore', 'attestato_disponibile', FATTI)]],
  vuota: ['Nessuna iscrizione', 'Ahmed', 'Esempio', []],

};
const FUORI = 'fuori', st = par.get('stato');
const caso = par.get('vuota') === '1' ? 'vuota' : CASI[par.get('caso')] ? par.get('caso') : st ? '' : pagina === 'area-calendario' ? 'lezioni' : 'fare';
const [, nome, cognome, corsi, , scritti = [], nuovi0 = 0] = CASI[caso] || ['', 'Ahmed', 'Esempio', [uno('facilitatore', DOVE[st] ? st : 'in_valutazione', FATTI)]];
if (st === FUORI) corsi[0].fuori = 1;
const email = nome.toLowerCase() + '@example.test', tel = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
/* Quello che si fa nel prototipo resta fino a «Ricomincia», «Esci» o alla chiusura della scheda */
const MEM = 'midia-area', memo = (() => { try { return JSON.parse(sessionStorage.getItem(MEM)) || {}; } catch { return {}; } })();
const tieni = (k, v) => { memo[`${caso}/${k}`] = v; try { sessionStorage.setItem(MEM, JSON.stringify(memo)); } catch { /* solo prototipo */ } }, tenuto = k => memo[`${caso}/${k}`];
const scorda = () => { try { sessionStorage.removeItem(MEM); } catch { /* solo prototipo */ } };
const segna = (c, k, v) => tieni(`${c.corso}/${k}`, v), letto = (c, k) => tenuto(`${c.corso}/${k}`);
corsi.forEach(c => { c.moduli = Object.fromEntries(Object.entries(c.moduli).map(([k, m]) => [k, letto(c, k) === 'inviato' ? ['verifica', '22/12/2026'] : m])); c.C = CORSI[c.corso]; c.vivo = DOVE[c.stato][0] > 0; });
const nuovi = tenuto('letti') ? 0 : nuovi0;
const qs = o => '?' + new URLSearchParams({ ...(caso ? { caso } : { stato: st }), ...o });
const versoModulo = (c, k) => 'area-iscrizione.html' + qs({ corso: c.corso, modulo: k }), /* I messaggi ricordano da dove si arriva: la x riporta lì, con lo stesso caso */
  DA = pagina === 'area-iscrizione' ? { da: 'corso', qui: par.get('corso') || corsi[0]?.corso || '', ...(par.get('modulo') ? { modulo: par.get('modulo') } : {}) } : pagina === 'area-profilo' ? { da: 'profilo' } : pagina === 'area-calendario' ? { da: 'calendario' } : {},
  versoMsg = c => 'area-messaggi.html' + qs({ ...(c ? { corso: c.corso } : {}), ...DA }), CASA = 'area-iscritti.html' + qs({});
const chiedi = (t, c) => t.replace('{S}', `<a href="${versoMsg(c)}">Scrivi alla segreteria</a> o chiama ${TEL}.`);

/* ---------- Lezioni dell'iscritto ----------
   Le vede solo chi è ammesso, in partenza o in corso. In ogni esempio «oggi» è un giorno fisso */
const CAL = AI('<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/>'), SEGNAP = AI('<path d="M12 21.500c4.600-4.600 7-8.200 7-11.500a7 7 0 1 0-14 0c0 3.300 2.400 6.900 7 11.500z"/><circle cx="12" cy="10" r="2.500"/>'), SCHERMO = AI('<rect x="3" y="4.500" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.500V20"/>');
const DENTRO = ['ammesso', 'in_partenza', 'in_corso'], OGGI = corsi.some(c => c.stato === 'in_corso') ? '2027-01-12' : '2026-12-22';
const CAMBI = caso === 'spostata' ? { '2027-01-13': { d: '2027-01-14', da: '14:00', a: '18:00' }, '2027-01-18': { via: 1 } } : {};
corsi.forEach(c => { c.lez = DENTRO.includes(c.stato) && caso !== 'senza-date' && st !== 'ammesso' ? LEZIONI.filter(l => l.c === c.corso).map(l => CAMBI[l.d] ? { ...l, ...CAMBI[l.d], era: l } : l).sort(perData) : []; });
const futura = L => L.flatMap(c => c.lez.map(l => ({ ...l, corsoA: c }))).filter(l => l.d >= OGGI && !l.via).sort(perData)[0];
const vicina = d => d === OGGI ? 'oggi' : d === piu(OGGI, 1) ? 'domani' : '', quandoL = d => maiu((vicina(d) ? vicina(d) + ', ' : '') + inParole(d));
const dove = (l, tutto = true) => l.online ? 'Online, dal telefono o dal computer' : `${l.aula}, ${tutto ? SEDE_M : 'Via Lissania 22'}`, prima = l => `Prima era ${inParole(l.era.d)}, ${orario(l.era)}.`;
const strada = (cl = 'link') => `<a class="${cl}" href="${window.midiaMappa.google(SEDE_M)}" target="_blank" rel="noopener noreferrer" data-arriva="${SEDE_M}">${SEGNAP}Come arrivare</a>`, entraL = (cl = 'link testo-b') => `<button type="button" class="${cl}" data-entra>${SCHERMO}Entra nella lezione</button>`;
const CALEND = 'area-calendario.html' + qs({});
/* La prossima lezione: la data sta nella luna, al posto della foto */
const lunaD = l => `<span class="luna data-l a-${CORSI[l.c].a}" aria-hidden="true"><span class="tondo"><span>${GG[sett(l.d)]}</span><b>${+l.d.slice(8)}</b><span>${MM[+l.d.slice(5, 7) - 1]}</span></span></span>`;
const prossima = (l, dopo) => `<div class="adesso-a prossima"><div><h2>La prossima lezione è ${vicina(l.d) || inParole(l.d)}</h2>${l.era ? `<p class="cambio-l"><strong>Spostata.</strong> ${prima(l)}</p>` : ''}<p class="cosa-m">${maiu(vicina(l.d) ? inParole(l.d) + ', ' + orario(l) : orario(l))}</p><p>${esc(CORSI[l.c].title)}</p><p>${dove(l)}</p>${l.nota ? `<p>${esc(l.nota)}</p>` : ''}<div class="az fila-az">${l.online ? entraL(dopo ? 'btn btn-2' : 'btn') : strada(dopo ? 'btn btn-2' : 'btn')}${pagina === 'area-calendario' ? '' : `<a class="btn btn-2" href="${CALEND}">Vedi il calendario</a>`}</div></div>${lunaD(l)}</div>`;
document.addEventListener('click', e => { if (e.target.closest('[data-entra]')) annuncia('Prototipo: qui si apre la lezione online. Il link lo vede solo chi fa il corso.'); });

/* Da fare: prima i moduli da rifare, poi quelli da inviare; a parità, il corso più avanti. I facoltativi non contano */
const daFare = L => L.filter(c => c.vivo).flatMap(c => Object.entries(c.moduli).filter(([k, m]) => ['rifare', 'consegnare'].includes(m[0]) && MODULI[k].obb).map(([k, m]) => ({ c, k, m }))).sort((a, b) => (b.m[0] === 'rifare') - (a.m[0] === 'rifare') || DOVE[b.c.stato][0] - DOVE[a.c.stato][0]);
const luna = c => `<span class="luna a-${c.C.a}"><span class="tondo"><img src="img/${c.C.foto[0]}-800.webp" alt="" width="800" height="533" style="object-position:${c.C.foto[1]}"></span></span>`;
const disco = (cl, ico) => `<span class="disco-a ${cl}">${ico}</span>`;
const titolo = c => c.fuori ? 'Corso non più sul sito' : c.C.title;

/* L'attestato è una festa: il disco si allarga, arriva la spunta, compare il foglio. Il foglio è solo un disegno: per averlo si scrive alla segreteria */
const festa = c => `<div class="festa a-${c.C.a}" aria-hidden="true">${luna(c)}<span class="timbro">${SI}</span><div class="foglio-att"><img src="img/midia-simbolo.svg" alt=""><p><strong>${esc(titolo(c))}</strong>Attestato di esempio</p></div></div>`;

/* La risposta in alto. Ordine: modulo da rifare, modulo da inviare, risposta da leggere, attestato, prossima lezione, altro corso, niente.
   Se c'è altro da fare, la prossima lezione viene subito sotto */
const adesso = L => {
  const pros = futura(L), sola = pros && !L.some(c => c.stato === 'attestato_disponibile'), f = daFare(L), p = (h, x, az = '', segno = disco('ok', SI)) => ({ h, x, az, segno });
  let r;
  if (f.length) { const { c, k, m } = f[0], giu = letto(c, k) === 'scaricato', re = m[0] === 'rifare', altri = f.length - 1;
 r = p(re ? 'Adesso rifai questo modulo' : giu ? 'Adesso invia la foto del modulo firmato' : 'Adesso firma e invia questo modulo',
      `<p class="cosa-m">${esc(MODULI[k].t)}</p><p class="piano">Per il corso ${esc(titolo(c))}</p>${re ? `<p class="motivo"><strong>${m[2]}.</strong> ${m[3]}</p>` : ''}`,
      `<a class="btn" href="${versoModulo(c, k)}">${re ? 'Rifai il modulo' : giu ? 'Invia la foto' : 'Invia il modulo'}</a>${altri ? `<p class="piano">Poi hai ${altri === 1 ? 'un altro modulo' : `altri ${altri} moduli`} da inviare.</p>` : ''}`, luna(c)); }
  else if (nuovi) r = p('Adesso leggi la risposta', '<p>La segreteria ha risposto al tuo messaggio.</p>', `<a class="btn" href="${versoMsg()}">Leggi la risposta</a>`, disco('fare', BUSTA));
  else if (!L.length) r = p('Adesso scegli un corso', "<p>Non hai ancora un'iscrizione. Quando invii una richiesta, qui vedi a che punto è.</p>", '<a class="btn" href="catalogo.html">Vedi i corsi</a>', disco('fare', AI('<path d="M12 6.500C10 5 7 4.500 3.500 4.800v13.400c3.500-.3 6.5.2 8.500 1.700 2-1.500 5-2 8.500-1.700V4.800C17 4.500 14 5 12 6.500zM12 6.500v13.400"/>')));
  else if (sola) return prossima(pros);
  else { const c = L.find(x => x.stato === 'attestato_disponibile') || L.find(x => x.vivo) || L[0], contr = L.some(x => x.vivo && Object.values(x.moduli).some(m => m[0] === 'verifica'));
    if (c.stato === 'attestato_disponibile') r = p('Il tuo attestato è pronto', `<p>Complimenti: hai finito il corso ${esc(titolo(c))}.</p><p>Chiedi alla segreteria come averlo.</p>${CONF(DOVE[c.stato][3])}`, `<a class="btn" href="${versoMsg(c)}">Scrivi alla segreteria</a><button class="btn btn-3" type="button" id="rivedi" hidden>Rivedi</button>`, festa(c));
    else if (!c.vivo) r = p(DOVE[c.stato][1].slice(0, -1), `<p class="piano">Corso: ${esc(titolo(c))}</p><p>Se vuoi, puoi scegliere un altro corso.</p>`, '<a class="btn" href="catalogo.html">Vedi gli altri corsi</a>', luna(c));
    else r = p('Adesso non devi fare niente', `<p>${contr ? 'La segreteria controlla il tuo modulo.' : c.stato === 'in_corso' ? 'Segui le lezioni del tuo corso.' : DOVE[c.stato][1]} Quando c'è una novità, la segreteria ti scrive un'email a <strong>${email}</strong>.</p>`); }
  return `<div class="adesso-a"><div><h2>${r.h}</h2>${r.x}${r.az ? `<div class="az">${r.az}</div>` : ''}</div>${r.segno}</div>${pros ? prossima(pros, true) : ''}`;
};

const percorso = s => { const n = DOVE[s][0], fine = s === 'attestato_disponibile'; if (!n) return '';
  return `<ol class="strada" aria-label="A che punto sei">${PASSI_A.map((t, i) => { const ok = i + 1 < n || (fine && i + 1 === n); return `<li${i + 1 === n ? ' aria-current="step"' : ''}${ok ? ' class="fatta"' : ''}><i>${ok ? SI : ''}</i><span>${t}${i + 1 < n ? '<span class="solo-lettore">, fatto</span>' : ''}${i + 1 === n ? '<b>Sei qui</b>' : ''}</span></li>`; }).join('')}</ol>`; };

/* Una riga per modulo: segno, nome, stato in parole, un solo pulsante */
const riga = (c, [k, m]) => { const M = MODULI[k], [cl, t, ico] = MIO[m[0]], libero = !M.obb && m[0] === 'consegnare';
  const dici = m[0] === 'rifare' ? `${t}: ${m[2].toLowerCase()}` : libero ? 'Se vuoi, puoi inviarlo' : t, di = `<span class="solo-lettore">: ${esc(M.t)}, ${esc(titolo(c))}</span>`;
  const az = m[0] === 'rifare' ? `<a class="btn btn-2 btn-s" href="${versoModulo(c, k)}">Rifai${di}</a>` : m[0] === 'consegnare' ? `<a class="btn btn-2 btn-s" href="${versoModulo(c, k)}">Invia${di}</a>` : m[0] === 'verifica' ? `<a class="link" href="${versoModulo(c, k)}">Cambia${di}</a>` : '';
  return `<li>${disco(cl, ico)}<div><p><strong>${esc(M.t)}</strong></p><p class="${cl}">${dici}</p></div>${az}</li>`; };
const moduliCorso = c => { const m = Object.entries(c.moduli), O = ['rifare', 'consegnare', 'verifica', 'approvato']; if (!c.vivo || !m.length) return '';
  if (m.every(([, x]) => x[0] === 'approvato')) return `<p class="tutto-ok">${OKG}<span>I tuoi moduli vanno bene. Non devi inviare altro.</span></p>`;
  m.sort((a, b) => O.indexOf(a[1][0]) - O.indexOf(b[1][0]));
  return `<div class="moduli-c"><h4>I moduli di questo corso</h4><ul>${m.map(x => riga(c, x)).join('')}</ul></div>`; };
const blocco = (c, aperto) => { const D = [...DOVE[c.stato]]; if (c.stato === 'pre_iscritto' && c.C.status === 'raccolta_adesioni') { D[2] = "Il corso non ha ancora una data. Quando c'è, ti scriviamo noi."; D[3] = 'Data di inizio'; }
  if (DENTRO.includes(c.stato)) { const l = futura([c]); D[3] = ''; if (l) D[2] = `Prossima lezione: <strong>${inParole(l.d)}, ore ${ora1(l.da)}</strong>${l.era ? ' (spostata)' : ''}. <a href="${CALEND}">Vedi tutte le lezioni</a>`; else if (!c.lez.length) D[2] = 'Le date non ci sono ancora. Quando ci sono, ti scriviamo.'; }
  return `<article class="corso-a a-${c.C.a}" aria-label="${esc(titolo(c))}"><header>${luna(c)}<div><h3>${esc(titolo(c))}</h3><span class="tag">${c.C.l}</span></div></header><div class="dentro-a">
<div class="dove-sei"><p class="frase">${D[1]}</p><p>${chiedi(D[2], c)}</p>${D[3] ? CONF(D[3]) : ''}${c.fuori ? `<p>Il corso non è più sul sito, ma la tua iscrizione c'è ancora.</p>` : ''}</div>
${percorso(c.stato)}${moduliCorso(c)}
<div class="sotto-a"><a class="link" href="${versoMsg(c)}">${BUSTA}Fai una domanda su questo corso</a>
<details class="altro-a"${aperto ? ' open' : ''}><summary>Date, fogli e informazioni<span class="solo-lettore"> su ${esc(titolo(c))}</span></summary><div>
<div><h4>Le date</h4><ol class="storico">${c.storia.map(([s, d]) => `<li><strong>${STORIA[s]}</strong><span>${d}</span></li>`).join('')}</ol>${STATI[c.stato] ? `<p class="piano">Nelle email questo stato si chiama «${STATI[c.stato][1]}».</p>` : ''}</div>
<div>${Object.keys(c.moduli).length ? `<h4>I fogli da scaricare</h4><ul class="fogli-a">${Object.keys(c.moduli).map(k => `<li><button type="button" class="link testo-b" data-pdf data-nome="${MODULI[k].file}">${esc(MODULI[k].t)} (PDF)</button></li>`).join('')}</ul>` : ''}${c.fuori ? '' : `<h4>Il corso</h4><p><a class="link" href="${c.C.href}">Leggi la pagina del corso${FRECCIA}</a></p>`}</div></div></details></div></div></article>`; };

/* Aiuto sempre in vista: colonna a destra da 1024 px, barra in basso sotto */
const ETI = nuovi ? `Leggi la risposta <span class="conta-m">${nuovi}<span class="solo-lettore"> nuova</span></span>` : 'Scrivi alla segreteria';
const NOTA = "Ti risponde una persona della segreteria. La risposta non arriva subito.";
const AIUTO = pagina === 'area-messaggi' ? `<aside class="aiuto-l" aria-labelledby="aiuto-t"><h2 id="aiuto-t">È urgente?</h2><p>Chiama la segreteria.</p><a class="btn btn-2" href="tel:+390968200150">${TELI}0968&nbsp;200150</a><p class="piano">Via Lissania 22, Lamezia Terme<br><a href="mailto:info@midia.it">info@midia.it</a></p>${CONF('Orari')}</aside>`
  : `<aside class="aiuto-l" aria-labelledby="aiuto-t"><h2 id="aiuto-t">Serve aiuto?</h2>${nuovi ? '<p><strong>La segreteria ha risposto al tuo messaggio.</strong></p>' : `<p>${NOTA}</p>`}<a class="btn btn-2" href="${versoMsg()}">${nuovi ? '' : BUSTA}${ETI}</a><p>È urgente? Chiama:</p><a class="btn btn-2" href="tel:+390968200150">${TELI}0968&nbsp;200150</a>${CONF('Orari')}</aside>`;
const BARRA = `<aside class="aiuto-barra" aria-label="Segreteria"><a class="btn btn-2 btn-s" href="${versoMsg()}">${ETI}</a><a class="btn btn-2 btn-s" href="tel:+390968200150">${TELI}Chiama</a></aside>`;
const NOMI_C = { lezioni: 'Due corsi', spostata: 'Lezione spostata e lezione annullata', 'senza-date': 'Le date non ci sono ancora', fare: 'Iscrizione ancora in valutazione' };
const CASI_DI = { 'area-calendario': ['lezioni', 'spostata', 'senza-date', 'fare'], 'area-profilo': ['fare', 'due', 'lezioni'], 'area-messaggi': ['fare', 'risposta', 'due'] }[pagina], NOMI_M = { fare: 'Prima volta', risposta: 'Una risposta nuova', due: 'Conversazione in corso' };
const casi = () => { const a = CASI_DI ? pagina + '.html' : 'area-iscritti.html', v = Object.entries(CASI).filter(([k]) => !CASI_DI || CASI_DI.includes(k)), qui = k => k === caso ? ' aria-current="true"' : '';
  return `<aside class="proto" aria-label="Note del prototipo"><p><strong>Prototipo.</strong> Persone, date, stati e messaggi di esempio.${corsi.some(c => c.lez.length) ? ` In questo esempio oggi è ${inParole(OGGI)} ${OGGI.slice(0, 4)}.` : ''} Guarda un altro caso:</p><ul>${v.map(([k, x]) => `<li><a href="${a}?caso=${k}"${qui(k)}>${pagina === 'area-messaggi' ? NOMI_M[k] : pagina === 'area-calendario' ? NOMI_C[k] : pagina === 'area-profilo' && k === 'lezioni' ? 'Giulia, con le lezioni' : pagina === 'area-profilo' ? x[1] : x[0]}</a></li>`).join('')}</ul>${CASI_DI ? '' : `<details${st ? ' open' : ''}><summary>Tutti gli stati</summary><ul>${[...Object.keys(DOVE), FUORI].map(s => `<li><a href="area-iscritti.html?stato=${s}"${s === st ? ' aria-current="true"' : ''}>${STATI[s]?.[1] || (s === FUORI ? 'Corso tolto dal sito' : 'Corso annullato (oggi non esiste)')}</a></li>`).join('')}</ul></details>`}<p><button type="button" class="link testo-b" data-ricomincia>Ricomincia da capo</button></p></aside>`; };
document.addEventListener('click', e => { if (e.target.closest('[data-ricomincia]')) { scorda(); vai((CASI_DI ? pagina + '.html' : 'area-iscritti.html') + qs({})); } if (e.target.closest('.testata a[href="home.html"]:not(.logo), main a[href="home.html"], .menu a[href="home.html"]')) scorda(); });
const NAV = p => `<nav class="schede" aria-label="Area Iscritti">${[['corsi', 'area-iscritti.html', 'Corsi'], ['calendario', 'area-calendario.html', 'Calendario'], ['messaggi', 'area-messaggi.html', `Messaggi${nuovi && p !== 'messaggi' ? ` <span class="conta-m">${nuovi}<span class="solo-lettore"> da leggere</span></span>` : ''}`], ['profilo', 'area-profilo.html', 'Profilo']].map(([k, h, t]) => `<a href="${h}${qs({})}"${p === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const INDIETRO = `<a class="link indietro" href="${CASA}">${FRECCIA}Torna ai tuoi corsi</a>`;
$$('[data-aiuto]').forEach(e => e.outerHTML = AIUTO); $$('[data-casi]').forEach(e => e.outerHTML = casi()); $$('[data-nav]').forEach(e => e.outerHTML = NAV(e.dataset.nav)); $$('[data-barra]').forEach(e => e.outerHTML = BARRA);
$$('main a[href="area-messaggi.html"]').forEach(e => e.href = versoMsg()); $$('[data-chi]').forEach(e => e.textContent = { nome, cognome, email }[e.dataset.chi]);

if (pagina === 'area-iscritti') {
  $('#moduli').innerHTML = adesso(corsi);
  $('#corsi').innerHTML = corsi.length ? `<h2>${corsi.length > 1 ? `I tuoi ${corsi.length} corsi` : 'Il tuo corso'}</h2>${corsi.map(c => blocco(c)).join('')}`
    : '<h2>Come funziona</h2><ol class="passi-i">' + [[PENNA, 'Scegli un corso e invia la richiesta.'], [BUSTA, 'La segreteria la legge e ti dà una risposta.'], [LIBRO, 'Se la risposta è sì, fai il corso.'], [COCCARDA, 'Alla fine, qui vedi quando è pronto il tuo attestato.']].map(([i, p]) => `<li>${disco('', i)}<p>${p}</p></li>`).join('') + '</ol>';
}

/* ---------- Un corso solo (ci si arriva dalle email) oppure un modulo da inviare, un passo alla volta ---------- */
if (pagina === 'area-iscrizione') {
  const c = corsi.find(x => x.corso === par.get('corso')) || corsi[0], k = par.get('modulo'), box = $('#iscrizione');
  if (!c) location.replace(CASA);
  else if (!c.moduli[k]) { document.title = `${titolo(c)} | Midia Scrl`;
    box.innerHTML = `<div class="pagina area-testa"><div class="w">${INDIETRO}<h1 class="h1-area">${esc(titolo(c))}</h1></div></div><div class="w area-g"><div class="col-a"><section aria-label="Cosa devi fare adesso">${adesso([c])}</section><section class="corsi-a" aria-labelledby="punto"><h2 id="punto">A che punto sei</h2>${blocco(c, true)}</section>${casi()}</div>${AIUTO}</div>`;
  } else {
    const M = MODULI[k], m = c.moduli[k], ORD = ['prendi', 'firma', 'foto', 'controlla', 'fine'], PRIMA = { 'manca la firma': 'firma', 'dati mancanti o sbagliati': 'firma', 'non si legge': 'foto', 'manca una pagina': 'foto', 'foglio sbagliato': 'prendi' };
    const re = m[0] === 'rifare', inizio = m[0] === 'approvato' ? 'fine' : re ? PRIMA[m[2].toLowerCase()] || 'prendi' : m[0] === 'verifica' || letto(c, k) === 'scaricato' ? 'foto' : 'prendi';

    let foto = [], ultime = 0, ora, appena = false, rompi = false, primo = true;
    document.title = `${M.t} | Midia Scrl`;
    box.innerHTML = `<div class="pagina area-testa corta"><div class="w">${INDIETRO}<h1 class="h1-modulo">${esc(M.t)}</h1><p class="piano">Per il corso ${esc(titolo(c))}</p></div></div><div class="w area-g"><div class="col-a"><div class="flusso" id="flusso"></div></div>${AIUTO}</div>`;
    const F = $('#flusso'), mancano = () => foto.length < M.pag && !foto[0]?.pdf;
    const carica = (t, cl, camera, extra = '') => `<label class="btn ${cl}"><input type="file" class="solo-lettore" ${camera ? 'accept="image/*" capture="environment"' : 'accept="image/jpeg,image/png,application/pdf" multiple'} data-file ${extra}>${camera ? FOTOC : ''}<span>${t}</span></label>`;
    const disegno = () => `<img class="foglio-d" src="${foglio(M.t, M.pag, false, ['Firma qui'])}" width="600" height="840" alt="Disegno del foglio: la firma va in fondo ${M.pag > 1 ? "all'ultima pagina" : 'alla pagina'}.">`;
    const perche = re ? `<p class="motivo"><strong>${m[2]}.</strong> ${m[3]}</p>` : '';
    const V = {
      prendi: () => ['Prendi il foglio', `${perche}<p>Scarica il foglio e stampalo.${M.pag > 1 ? ` Sono ${M.pag} pagine.` : ''}</p>`, '<button type="button" class="btn" data-giu>Scarica il foglio</button><button type="button" class="btn btn-2" data-vai="foto">Invia il foglio firmato</button>', `<p>Non hai la stampante? <a href="${versoMsg(c)}">Scrivi alla segreteria</a> o chiama ${TEL}.</p>`, `<img class="foglio-d" src="${foglio(M.t, 1, false)}" width="600" height="840" alt="">`],
      firma: () => [re ? 'Firma il foglio' : 'Stampa e firma il foglio', `${perche}${appena ? `<p class="nota-a">Il foglio è nella cartella Download.</p>` : ''}${re ? '' : `<p>${M.istr}</p>`}`, '<button type="button" class="btn" data-vai="foto">Ho firmato</button>', `<p><button type="button" class="link testo-b" data-giu>Scarica ${re ? 'di nuovo' : "un'altra volta"} il foglio</button></p>`, disegno()],
      foto: () => [tel ? 'Fai la foto al foglio firmato' : 'Carica il foglio firmato', `<ul class="consigli"><li>${AI('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>')}Metti il foglio sul tavolo, vicino alla luce.</li><li>${AI('<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4M9 9h6M9 12h6M9 15h3"/>')}Fai vedere tutto il foglio.</li>${M.pag > 1 ? `<li>${AI('<rect x="4" y="7" width="11" height="14" rx="1.500"/><path d="M8.500 7V4.500A1.500 1.500 0 0 1 10 3h8.500A1.500 1.500 0 0 1 20 4.500V16a1.500 1.500 0 0 1-1.500 1.500H15"/>')}Fai una foto per ogni pagina. Le pagine sono ${M.pag}.</li>` : ''}</ul>`, tel ? carica(M.pag > 1 ? 'Scatta la foto della pagina 1' : 'Scatta la foto', '', true) + carica('Ho già la foto o il PDF', 'btn-2', false) : carica('Scegli le foto o il PDF', '', false), '<p class="piano">Al massimo 5 foto, oppure un PDF. In tutto 10 MB.</p><p class="proto"><strong>Prototipo.</strong> <button type="button" class="link testo-b" data-esempio>Usa una foto di esempio</button></p>', ''],
      controlla: () => { const v = foto.slice(ultime), pdf = foto[0].pdf, n = foto.length, fin = !mancano();
        return [pdf ? 'È il foglio giusto?' : v.length > 1 ? 'Le foto si leggono bene?' : M.pag > 1 ? `La pagina ${n} si legge bene?` : 'La foto si legge bene?',
          `<ul class="consigli">${pdf ? '' : `<li>${OKG}Si vede tutto il foglio.</li><li>${OKG}Si leggono le parole.</li>`}${fin ? `<li>${OKG}C'è la firma.</li>` : ''}</ul>`,
          (fin ? '<button type="button" class="btn" data-invia>Sì, invia il modulo</button>' : carica(tel ? `Sì, fai la foto della pagina ${n + 1}` : `Sì, aggiungi la pagina ${n + 1}`, '', tel)) + carica(pdf ? 'No, scegli un altro file' : tel ? 'No, rifai la foto' : 'No, scegli altre foto', 'btn-2', tel && !pdf, 'data-rifai'),
          `<p class="proto"><strong>Prototipo.</strong> <button type="button" class="link testo-b" ${fin ? 'data-rompi>Prova senza internet' : 'data-esempio>Usa una foto di esempio'}</button></p>`,
          `<div class="scatti${v.length > 1 ? ' piu' : ''}">${v.map((x, i) => x.pdf ? `<p class="segnaposto-p">PDF<br>${esc(x.nome)}</p>` : `<button type="button" data-zoom aria-expanded="false"><img src="${x.url}" alt="La tua foto della pagina ${ultime + i + 1}"><span>Ingrandisci</span></button>`).join('')}</div>`]; },
      fine: () => { if (m[0] === 'approvato') return ['Questo modulo va bene', '<p>Non devi fare altro.</p>', `<a class="btn" href="${CASA}">Torna ai tuoi corsi</a>`, '', ''];
        const p = daFare(corsi)[0]; return ['Ricevuto', `<p>Abbiamo il tuo modulo «${esc(M.t)}».</p><p>Adesso la segreteria lo controlla. Poi ti scrive un'email a <strong>${email}</strong>.</p>${CONF('Quanto tempo ci vuole')}`,
          p ? `<p class="ancora"><strong>Hai un altro modulo da inviare:</strong> ${esc(MODULI[p.k].t)}, per il corso ${esc(titolo(p.c))}.</p><a class="btn" href="${versoModulo(p.c, p.k)}">Invia il prossimo modulo</a><a class="btn btn-2" href="${CASA}">Torna ai tuoi corsi</a>` : `<a class="btn" href="${CASA}">Torna ai tuoi corsi</a>`, '<p class="piano">Hai sbagliato foto? Puoi cambiarla finché la segreteria non ha finito.</p>', '']; },
    };
    const mostraP = (id, storia = true) => { if (id === 'controlla' && !foto.length) id = 'foto'; if (id === 'foto') { foto = []; ultime = 0; } ora = id; const [t, x, az, sotto, fig] = V[id](), n = ORD.indexOf(id) + 1, ico = { prendi: GIU, firma: PENNA, foto: FOTOC, controlla: OCCHIO }[id];
      F.className = 'flusso p-' + id; F.innerHTML = `${id === 'fine' ? `<span class="segno-ok">${OKG}</span>` : `<div class="avanzamento quattro"><p>Passo ${n} di 4</p><div aria-hidden="true">${[1, 2, 3, 4].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</div></div>`}<div class="passo-f${fig ? ' con-fig' : ''}"><div class="testo-f"><div class="t-ico">${ico ? disco('fare', ico) : ''}<h2 tabindex="-1">${t}</h2></div>${x}</div>${fig ? `<div class="fig-f">${fig}</div>` : ''}<div class="azioni-f"><p class="errore" role="alert" data-err></p>${az}</div>${sotto ? `<div class="sotto-f">${sotto}</div>` : ''}</div>`;
      if (primo) { primo = false; history.replaceState({ id }, ''); return; } if (storia) history.pushState({ id }, ''); scrollTo({ top: innerWidth < 640 ? F.getBoundingClientRect().top + scrollY - 88 : 0, behavior: 'instant' }); $('h2', F).focus({ preventScroll: true }); if (id !== 'fine') entra($('.passo-f', F), { x: storia ? 14 : -14, y: 0 }); };
    addEventListener('popstate', e => e.state?.id && (ora === 'fine' ? vai(CASA) : mostraP(e.state.id, false)));
    const err = t => { $('[data-err]', F).textContent = t; }, aggiungi = (x, rifai) => { if (rifai) foto.length = ultime; ultime = foto.length; foto.push(...x); mostraP('controlla'); };
    F.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if ('zoom' in b.dataset) { const g = b.classList.toggle('grande'); b.setAttribute('aria-expanded', g); $('span', b).textContent = g ? 'Riduci' : 'Ingrandisci'; }
      if (b.dataset.vai) mostraP(b.dataset.vai);
      if ('giu' in b.dataset) { scarica(M.file); if (!re) segna(c, k, 'scaricato'); appena = true; if (ora === 'prendi') { messaggi.textContent = ''; mostraP('firma'); } }
      if ('esempio' in b.dataset) { const n = foto.length + 1, u = n === M.pag; aggiungi([{ url: foglio(M.t, n, u, u ? ['Firma'] : null, true), size: 900000, nome: `pagina-${n}.jpg` }]); }
      if ('rompi' in b.dataset) { rompi = true; $('[data-invia]', F).click(); }
      if ('invia' in b.dataset) { b.disabled = true; b.textContent = 'Un momento…'; err(''); setTimeout(() => { if (rompi) { rompi = false; b.disabled = false; b.textContent = 'Riprova'; return err('Il modulo non è partito. Controlla internet e riprova: la foto è ancora qui.'); } segna(c, k, 'inviato'); c.moduli[k] = ['verifica', '22/12/2026']; mostraP('fine'); }, 500); } });
    F.addEventListener('change', e => { if (!('file' in e.target.dataset)) return; const n = [...e.target.files], rifai = 'rifai' in e.target.dataset, tenute = rifai ? foto.slice(0, ultime) : foto; if (!n.length) return; const no = t => { err(t); e.target.value = ''; }, pdf = n.filter(f => f.type === 'application/pdf').length;
      if (n.some(f => !/^(image\/|application\/pdf$)/.test(f.type))) return no('Questo file non va bene. Serve una foto (JPG o PNG) o un PDF.');
      if (pdf && (n.length > 1 || tenute.length)) return no('Invia un solo PDF, oppure le foto. Non tutti e due.');
      if (tenute.length + n.length > 5) return no('Sono troppe foto. Al massimo 5.');
      if ([...tenute, ...n].reduce((a, f) => a + f.size, 0) > 10 * 1048576) return no('Il file è troppo grande. In tutto puoi inviare 10 MB: prova con una foto più piccola.');
      aggiungi(n.map(f => ({ url: URL.createObjectURL(f), size: f.size, nome: f.name, pdf: f.type === 'application/pdf' })), rifai); });
    mostraP(ORD.includes(par.get('passo')) && par.get('passo') !== 'controlla' ? par.get('passo') : inizio);
  }
}

/* ---------- Messaggi con la segreteria: persone, non l'assistente ---------- */
if (pagina === 'area-messaggi') {
  const f = $('[data-m="messaggio"]'), t = f.elements.testo, lista = $('#conversazione'), MAX = 2000;
  let L = [...scritti.map(x => [...x]), ...(tenuto('messaggi') || [])], perCorso = corsi.find(c => c.corso === par.get('corso')), rompi = false;
  const invio = { attesa: ['', ORA, 'Un momento…'], no: ['fallito', NO, 'Non è partito'], inviato: ['', SI, 'Inviato'], letto: ['letto', OKG, 'Letto dalla segreteria'] };
  const dis = () => { let g = ''; const primoNuovo = L.length - nuovi;
    lista.innerHTML = L.map(([chi, giorno, o, x, c, s], i) => { const mio = chi === 'io', S = invio[s === 1 ? 'letto' : s || 'inviato'], testa = giorno !== g ? `<li class="giorno-m">${g = giorno}</li>` : '';
      return `${testa}${nuovi && i === primoNuovo ? '<li class="nuovi-m" id="nuovo" tabindex="-1">Risposta nuova</li>' : ''}<li class="msg ${mio ? 'mio' : 'loro'}"><p class="msg-chi">${mio ? 'Tu' : 'Segreteria Midia'}</p><div class="msg-testo">${c ? `<p class="msg-corso">Corso: ${esc(CORSI[c].title)}</p>` : ''}<p>${esc(x)}</p></div><p class="msg-ora">${mio ? `<span class="msg-stato ${S[0]}">${S[1]}${S[2]}</span>` : ''}${s === 'no' ? '<button type="button" class="link testo-b" data-riprova>Riprova</button>' : `<span>ore ${o}</span>`}</p></li>`; }).join('');
    mostra($('#prima'), !L.length); mostra(lista, !!L.length); };
  const misura = () => { mostra($('#bozza-m'), !!t.value.trim()); if (t.value) $('#dopo-invio').textContent = ''; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 3, 168) + 'px'; const r = MAX - t.value.length; $('.conto-m', f).textContent = r <= 200 ? (r < 0 ? `Hai scritto ${-r} caratteri di troppo.` : `Puoi scrivere ancora ${r} caratteri.`) : ''; };
  const chip = () => { mostra($('#per-corso'), !!perCorso); if (perCorso) $('#per-corso span').textContent = `Corso: ${titolo(perCorso)}`; };
  const giuInFondo = () => $('.chat-a').scrollIntoView({ block: 'end', behavior: 'instant' });
  const invia = m => { m[5] = 'attesa'; $('#dopo-invio').textContent = ''; dis(); giuInFondo(); entra(lista.lastElementChild, { y: 8, ms: 200 }); setTimeout(() => { m[5] = rompi ? 'no' : ''; if (rompi) annuncia('Il messaggio non è partito. Controlla internet e riprova.'); rompi = false; tieni('messaggi', L.slice(scritti.length)); dis(); $('#dopo-invio').textContent = m[5] === 'no' || t.value ? '' : 'Inviato. Per uscire tocca la x in alto a destra.'; giuInFondo(); }, 500); };
  t.value = tenuto('bozza') || ''; t.oninput = () => { tieni('bozza', t.value); pulisci(f); misura(); };
  $('#per-corso button').onclick = () => { perCorso = null; chip(); t.focus(); };
  $$('[data-domanda]').forEach(b => b.onclick = () => { t.value = b.textContent; tieni('bozza', t.value); misura(); t.focus(); });
  $('[data-rompi-m]').onclick = () => { rompi = true; if (!t.value.trim()) t.value = 'Messaggio di prova.'; f.requestSubmit(); };
  lista.onclick = e => { if (e.target.closest('[data-riprova]')) invia(L[L.length - 1]); };
  extra.messaggio = (v, er) => { if (v.testo.length > MAX) er.testo = `Il messaggio è troppo lungo: al massimo ${MAX} caratteri.`; };
  dopo.messaggio = () => { const m = ['io', 'Oggi', '11:05', t.value.trim(), perCorso?.corso || '']; t.value = ''; tieni('bozza', ''); perCorso = null; chip(); misura(); L.push(m); invia(m); t.focus({ preventScroll: true }); };
  /* iPhone non sposta la pagina quando si apre la tastiera: alziamo il campo noi */
  const vv = window.visualViewport, su = () => { f.style.setProperty('--tastiera', Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px'); x.closest('.chiudi-m').style.setProperty('--alto', vv.offsetTop + 'px'); }; if (vv) { vv.addEventListener('resize', su); vv.addEventListener('scroll', su); }
  /* La x (o Esc) riporta alla pagina da cui si è arrivati. Il testo non inviato resta come bozza, senza finestre di conferma */
  const x = $('#chiudi-m'), torna = par.get('da');
  x.href = torna === 'corso' && corsi.some(c => c.corso === par.get('qui')) ? 'area-iscrizione.html' + qs({ corso: par.get('qui'), ...(par.get('modulo') ? { modulo: par.get('modulo') } : {}) }) : ['profilo', 'calendario'].includes(torna) ? `area-${torna}.html` + qs({}) : CASA;
  document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (a && t.value.trim() && /^area-/.test(a.getAttribute('href'))) tieni('dillo', 1); });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape' || e.isComposing || $('dialog[open], #cookie:not([hidden]), .menu:not([hidden])')) return; e.preventDefault(); x.click(); }, true);
  dis(); chip(); misura(); if (nuovi) { tieni('letti', 1); $('#nuovo').scrollIntoView({ block: 'start', behavior: 'instant' }); } else if (L.length) giuInFondo();
}

/* Promemoria: lo sceglie lo staff, la persona può spegnerli dal profilo. Corsi con scelte diverse: la frase resta generica */
const SPENTI = () => tenuto('promemoria') === 'no', QUANDO_A = { sera: "Il giorno prima di ogni lezione ti inviamo un'email, alle 17:00.", mattina: "La mattina di ogni lezione ti inviamo un'email, alle 7:00." };
const fraseP = () => { const q = [...new Set((corsi.filter(c => c.lez.length).length ? corsi.filter(c => c.lez.length).map(c => sceltaP(c.corso)) : [sceltaP('')]).filter(x => x !== 'no'))]; return !q.length ? '' : q.length > 1 ? "Prima di ogni lezione ti inviamo un'email." : QUANDO_A[q[0]]; };
const RICORDA = () => { const t = fraseP(), a = x => `<a href="area-profilo.html${qs({})}#promemoria">${x}</a>`; return !t ? '' : `<p class="nota-a ricorda-l">${SPENTI() ? `Hai spento i promemoria. ${a('Riaccendili nel profilo')}` : `${t} ${a('Cambia nel profilo')}`}</p>`; };

/* ---------- Calendario: elenco per giorno; da 1280 px anche il mese ---------- */
if (pagina === 'area-calendario') {
  const box = $('#calendario'), tutte = corsi.flatMap(c => c.lez), viva = corsi.some(c => DENTRO.includes(c.stato)), vuoto = (h, p, az = '') => `<div class="adesso-a"><div><h2>${h}</h2><p>${p}</p>${az ? `<div class="az">${az}</div>` : ''}</div>${disco('', CAL)}</div>`, TORNA = `<a class="btn btn-2" href="${CASA}">Torna ai tuoi corsi</a>`;
  if (!tutte.length) { $('#nel-telefono').remove();
    box.innerHTML = viva ? vuoto('Le date non ci sono ancora', 'Quando ci sono, ti scriviamo.', TORNA) : !corsi.length ? vuoto('Non hai lezioni', 'Prima scegli un corso.', '<a class="btn" href="catalogo.html">Vedi i corsi</a>') : corsi.some(c => ['pre_iscritto', 'in_valutazione', 'lista_attesa'].includes(c.stato)) ? vuoto('Per adesso non hai lezioni', 'Le vedi qui se la risposta alla tua iscrizione è sì.', TORNA) : vuoto('Non hai altre lezioni', 'Qui vedi le lezioni dei corsi che stai facendo.', TORNA);
  } else {
    /* Una lezione spostata lascia un avviso anche nel giorno di prima, così nessuno viene per niente */
    const voci = [...tutte, ...tutte.filter(l => l.era && l.era.d !== l.d).map(l => ({ ...l.era, verso: l }))].sort(perData);
    const riga = l => { const C = CORSI[l.c], no = l.via || l.verso;
      return `<li class="lez a-${C.a}${no ? ' ferma' : ''}">${l.via ? '<p class="cambio-l no"><strong>Annullata.</strong> Questa lezione non si fa.</p>' : l.verso ? `<p class="cambio-l"><strong>Spostata.</strong> Adesso è ${inParole(l.verso.d)}, ${orario(l.verso)}.</p>` : l.era ? `<p class="cambio-l"><strong>Spostata.</strong> ${prima(l)}</p>` : ''}<p class="ora-l">${no ? `<s>${maiu(orario(l))}</s>` : maiu(orario(l))}</p><p class="nome-l">${esc(C.title)}</p>${no ? '' : `<p>${dove(l, false)}</p>${l.nota ? `<p>${esc(l.nota)}</p>` : ''}${l.online ? entraL() : strada()}`}</li>`; };
    const giorni = L => { let m = ''; return `<ol class="giorni-l">${[...new Set(L.map(l => l.d))].map(d => `${mese(d) !== m ? `<li class="mese-l"><h3>${maiu(m = mese(d))}</h3></li>` : ''}<li class="giorno-l${d === OGGI ? ' oggi-l' : ''}" id="g-${d}" tabindex="-1"><span class="disco-g" aria-hidden="true"><b>${+d.slice(8)}</b>${GG[sett(d)].slice(0, 3)}</span><div><h4>${quandoL(d)}</h4><ul>${L.filter(l => l.d === d).map(riga).join('')}</ul></div></li>`).join('')}</ol>`; };
    const dopoO = voci.filter(l => l.d >= OGGI), gia = voci.filter(l => l.d < OGGI && !l.verso), gg = [...new Set(dopoO.map(l => l.d))], POCHI = 6, pr = futura(corsi);
    box.innerHTML = `<div class="cal-a"><div class="cal-t"><h2 id="cal-h">Le tue lezioni</h2><div class="schede cal-v" role="group" aria-label="Come vuoi vedere le lezioni"><button type="button" data-v="elenco">Elenco</button><button type="button" data-v="mese">Mese</button></div></div>${RICORDA()}<div id="elenco"></div><div id="mese" hidden></div></div>`;
    let tutto = gg.length <= POCHI + 1;
    const elenco = () => { const L = tutto ? dopoO : dopoO.filter(l => gg.indexOf(l.d) < POCHI); $('#elenco').innerHTML = (L.length ? giorni(L) : '<p>Non ci sono altre lezioni.</p>') + (tutto ? '' : `<button type="button" class="btn btn-2" id="altre-l">Vedi tutte le lezioni</button>`) + (gia.length ? `<details class="altro-a gia-l"><summary>Lezioni già fatte</summary><div>${giorni(gia)}</div></details>` : ''); if (!tutto) $('#altre-l').onclick = () => { tutto = true; elenco(); fuoco(document.getElementById('g-' + gg[POCHI])); }; };
    let m0 = (pr || voci[0]).d.slice(0, 7);
    const primoM = voci[0].d.slice(0, 7), ultimoM = voci[voci.length - 1].d.slice(0, 7), sposta = (m, n) => piu(m + (n > 0 ? '-28' : '-01'), n > 0 ? 7 : -7).slice(0, 7);
    const pezzo = l => { const no = l.via ? 'Annullata' : l.verso ? 'Spostata' : l.era ? 'Spostata qui' : ''; return `<li><button type="button" class="pezzo-l a-${CORSI[l.c].a}${l.via || l.verso ? ' ferma' : ''}" data-g="${l.d}">${no ? `<strong>${no}</strong>` : ''}<span>${l.via || l.verso ? `<s>${ora1(l.da)}</s>` : ora1(l.da)}</span> ${BREVE[l.c]}</button></li>`; };
    const disMese = () => { const inizio = piu(m0 + '-01', -((sett(m0 + '-01') + 6) % 7)); let r = ''; for (let w = 0; w < 6; w++) { const s = piu(inizio, w * 7); if (w && s.slice(0, 7) !== m0) break; r += '<tr>' + [0, 1, 2, 3, 4, 5, 6].map(i => { const d = piu(s, i), L = voci.filter(l => l.d === d); return d.slice(0, 7) !== m0 ? '<td class="fuori"></td>' : `<td${d === OGGI ? ' class="oggi-l"' : ''}><span class="num">${+d.slice(8)}${d === OGGI ? '<span class="solo-lettore">, oggi</span>' : ''}</span>${L.length ? `<ul>${L.map(pezzo).join('')}</ul>` : ''}</td>`; }).join('') + '</tr>'; }
      $('#mese').innerHTML = `<div class="mese-t"><h3 id="mese-n" aria-live="polite">${maiu(mese(m0 + '-01'))}</h3><div><button type="button" class="icona-btn" data-mese="-1" aria-label="Mese prima"${m0 <= primoM ? ' disabled' : ''}>${FRECCIA}</button><button type="button" class="icona-btn" data-mese="1" aria-label="Mese dopo"${m0 >= ultimoM ? ' disabled' : ''}>${FRECCIA}</button></div></div><table class="mese-g" aria-labelledby="mese-n"><thead><tr>${[1, 2, 3, 4, 5, 6, 0].map(i => `<th scope="col"><abbr title="${GG[i]}">${maiu(GG[i].slice(0, 3))}</abbr></th>`).join('')}</tr></thead><tbody>${r}</tbody></table><p class="piano">Tocca una lezione per vedere dove si fa.</p>`; };
    const vista = v => { mostra($('#elenco'), v === 'elenco'); mostra($('#mese'), v === 'mese'); $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); };
    box.onclick = e => { const v = e.target.closest('[data-v]'), n = e.target.closest('[data-mese]'), g = e.target.closest('[data-g]');
      if (v) vista(v.dataset.v);
      if (n) { m0 = sposta(m0, +n.dataset.mese); disMese(); const b = $(`[data-mese="${n.dataset.mese}"]`); (b.disabled ? $('[data-mese]:not(:disabled)') : b)?.focus(); }
      if (g) { tutto = true; elenco(); vista('elenco'); const x = document.getElementById('g-' + g.dataset.g); x.closest('details')?.setAttribute('open', ''); fuoco(x); x.scrollIntoView({ block: 'center' }); } };
    /* Il mese ha senso solo da 1280 px: se la finestra si stringe torna l'elenco */
    const largo = matchMedia('(min-width: 1280px)'); largo.onchange = e => { if (!e.matches) vista('elenco'); };
    elenco(); disMese(); vista(par.get('vista') === 'mese' && largo.matches ? 'mese' : 'elenco');

    /* Nel calendario del telefono: un indirizzo segreto per persona, che si aggiorna da solo. Il file invece resta com'è */
    const T = $('#nel-telefono'), COME = { iphone: [['Apri questa pagina dal tuo iPhone.', 'Tocca «Aggiungi al calendario».', "Quando l'iPhone lo chiede, tocca «Iscriviti»."], `<button type="button" class="btn" data-webcal>${CAL}Aggiungi al calendario</button>`],
      google: [['Apri questa pagina da un computer. Lo fai una volta sola: poi vedi le lezioni anche nel telefono.', "Copia l'indirizzo qui sotto.", 'Apri Google Calendar. Vicino ad «Altri calendari» clicca il segno più, poi «Da URL».', "Incolla l'indirizzo e clicca «Aggiungi calendario»."]],
      outlook: [["Copia l'indirizzo qui sotto.", 'Apri Outlook e vai nel calendario.', 'Clicca «Aggiungi calendario», poi «Sottoscrivi dal Web».', "Incolla l'indirizzo e clicca «Importa»."]] };
    const COPIAB = '<div class="da-copiare"><code id="ind-cal" translate="no">https://midia.it/calendario/codice-di-esempio.ics</code><button type="button" class="btn" data-copia-cal>Copia</button></div>', esito = t => { $('#cal-esito').textContent = t; };
    $$('[data-tel]', T).forEach(b => b.onclick = () => { $$('[data-tel]', T).forEach(x => x.setAttribute('aria-pressed', x === b)); const [passi, az] = COME[b.dataset.tel]; $('#tel-come').innerHTML = `<ol class="passi-n">${passi.map(x => `<li><div>${x}</div></li>`).join('')}</ol>${az || COPIAB}${b.dataset.tel === 'google' ? '<p>Midia non entra nel tuo account Google.</p><p class="da-conf">Nomi dei pulsanti di Google: <span>da provare con l\'account vero</span></p>' : ''}`; esito(''); entra($('#tel-come'), { y: 8, ms: 200 }); });
    const ics = () => { const f = s => s.replace(/[-:]/g, ''), t = s => s.replace(/([\\;,])/g, '\\$1'), taglia = r => { let o = '', n = 0; for (const c of r) { const k = new TextEncoder().encode(c).length; if (n + k > 73) { o += '\r\n '; n = 1; } o += c; n += k; } return o; };
      return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Midia//Prototipo//IT', 'X-WR-CALNAME:Lezioni Midia (esempio)', 'BEGIN:VTIMEZONE', 'TZID:Europe/Rome', 'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'END:STANDARD', 'BEGIN:DAYLIGHT', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'END:DAYLIGHT', 'END:VTIMEZONE',
        ...tutte.flatMap(l => ['BEGIN:VEVENT', `UID:${l.c}-${(l.era || l).d}@esempio.midia.it`, 'DTSTAMP:20261222T100000Z', `DTSTART;TZID=Europe/Rome:${f(l.d)}T${f(l.da)}00`, `DTEND;TZID=Europe/Rome:${f(l.d)}T${f(l.a)}00`, `SUMMARY:${t((l.via ? 'Annullata: ' : '') + 'Esempio, lezione ' + BREVE[l.c])}`, `LOCATION:${t(l.online ? 'Online: il link è nella tua Area Iscritti' : l.aula + ', ' + SEDE_M)}`, `STATUS:${l.via ? 'CANCELLED' : 'CONFIRMED'}`, 'END:VEVENT']), 'END:VCALENDAR'].map(taglia).join('\r\n') + '\r\n'; };
    T.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return;
      if ('webcal' in b.dataset) esito("Prototipo: sull'iPhone qui si apre il calendario.");
      if ('copiaCal' in b.dataset) { const c = $('#ind-cal'); try { await navigator.clipboard.writeText(c.textContent); esito("Copiato. È un indirizzo di esempio."); } catch { getSelection().selectAllChildren(c); esito("Copia tu: l'indirizzo è selezionato."); } }
      if (b.id === 'cal-file') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics()], { type: 'text/calendar' })); a.download = 'lezioni-midia-esempio.ics'; a.click(); esito('File scaricato. Aprilo per aggiungere le lezioni di esempio.'); } });
    $('#cal-nuovo-si').onclick = () => { $('#cal-nuovo').close(); esito('Fatto: quello di prima non funziona più. Adesso rifai i passi qui sopra. ' + NIENTE); };
  }
}

if (pagina === 'area-profilo') {
  $('#nato').textContent = '01/01/2000';
  /* La newsletter vive dentro il consenso: tolto il consenso, si toglie anche lei. Servizio spento: la voce non c'è */
  const N = $('#prof-news'), M = $('#k-marketing'), nw = $('#k-newsletter'); if (!window.midiaServizi.acceso('newsletter', true)) N.remove(); else M.onchange = () => { nw.disabled = !M.checked; if (!M.checked) nw.checked = false; $('#k-newsletter-h').textContent = M.checked ? 'Puoi smettere quando vuoi, da qui o dal link in ogni email.' : 'Per averla serve prima la spunta qui sopra.'; };
  /* Promemoria: si salva appena si tocca. Se lo staff li ha spenti, la voce non c'è */
  const kp = $('#k-prom'), disP = () => { kp.checked = !SPENTI(); $('#prom-s').textContent = SPENTI() ? 'Spento' : 'Acceso'; }; if (!fraseP()) $('#prof-prom').remove(); else { $('#prom-quando').textContent = fraseP(); disP(); kp.onchange = () => { tieni('promemoria', kp.checked ? 'si' : 'no'); disP(); $('#prom-e').textContent = `${kp.checked ? 'Acceso: ti ricordiamo le lezioni.' : 'Spento: non ti ricordiamo più le lezioni.'} ${NIENTE}`; }; }
  if (location.hash === '#promemoria') addEventListener('load', () => $('#prof-prom')?.scrollIntoView({ block: 'start', behavior: 'instant' }));
  const passo = n => { $$('[data-canc]').forEach(x => mostra(x, x.dataset.canc === String(n))); };
  $('#canc-apri').onclick = () => { passo(2); fuoco($('[data-canc="2"] h3')); };
  $('#canc-no').onclick = () => { passo(1); $('#canc-apri').focus(); };
  $('#canc-si').onclick = () => { passo(3); fuoco($('[data-canc="3"] .alert')); };
  const T = $('[data-m="telefono"]'), apri = si => { mostra(T, si); mostra($('#tel-apri'), !si); $('#tel-esito').innerHTML = ''; };
  $('#tel-apri').onclick = () => { apri(true); $('#k-phone').focus(); }; $('#tel-no').onclick = () => { pulisci(T); apri(false); $('#tel-apri').focus(); };
  dopo.telefono = v => { $('#tel-ora').textContent = v.phone; apri(false); $('#tel-apri').focus(); fatto('tel-esito', 'Numero salvato', NIENTE); };
}

/* L'animazione parte da sola una volta, alla prima apertura; poi solo con «Rivedi». Con il movimento ridotto si vede già tutto e «Rivedi» non serve */
const fe = $('.festa');
if (fe && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const via = () => { fe.classList.remove('via'); void fe.offsetWidth; fe.classList.add('via'); }, b = $('#rivedi');
  b.hidden = false; b.onclick = () => { via(); fe.scrollIntoView({ block: 'nearest' }); };
  if (!tenuto('festa')) quandoSiVede([fe], () => { tieni('festa', 1); via(); });
}

/* Usciti dai messaggi con un testo non inviato: lo diciamo una volta, in cima alla pagina */
if (pagina !== 'area-messaggi' && tenuto('dillo')) { tieni('dillo', ''); if (tenuto('bozza')) { const p = document.createElement('p'); p.className = 'nota-a'; p.setAttribute('role', 'status'); $('.col-a')?.prepend(p); p.innerHTML = `Il tuo messaggio non è partito: è rimasto come bozza. <a href="${versoMsg()}">Riprendi il messaggio</a>`; } }
/* Il percorso si riempie fino a «Sei qui», quando si vede. Senza movimento è già pieno */
quandoSiVede($$('.strada'), v => v.forEach(s => s.classList.add('riempi')));
}
/* ---------- fine Area Iscritti ---------- */
})();
