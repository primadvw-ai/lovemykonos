#!/usr/bin/env node
/**
 * Lovemykonos, notizie della redazione.
 *
 * Prende le notizie raccolte in src/data/feed.json, sceglie le più utili per chi
 * visita la zona e le riscrive con parole nostre in italiano, tedesco e inglese,
 * citando sempre la fonte. Ogni notizia diventa un articolo in src/content/articoli/.
 *
 * Variabili d'ambiente:
 *   ANTHROPIC_API_KEY   obbligatoria (senza chiave lo script non fa nulla)
 *   ANTHROPIC_MODEL     facoltativa, altrimenti usa il modello Sonnet più recente disponibile
 *   NEWS_PER_DAY        notizie al giorno (predefinito 12)
 *   NEWS_PER_RUN        notizie per esecuzione (predefinito 4)
 *
 * Uso: node scripts/rewrite-news.mjs
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const ROOT = new URL('../', import.meta.url);
const DATA = new URL('src/data/', ROOT);
const ART = new URL('src/content/articoli/', ROOT);
const KEY = process.env.ANTHROPIC_API_KEY;
const PER_DAY = +(process.env.NEWS_PER_DAY || 12);
const PER_RUN = +(process.env.NEWS_PER_RUN || 4);
const UA = 'Mozilla/5.0 (compatible; LovemykonosBot/1.0; +https://lovemykonos.eu/chi-siamo/)';
const log = (...a) => console.log('[notizie]', ...a);

/* ---------- Foto di repertorio per località e sponda ---------- */
const TOWN_IMG = [
  [/Δήλο|Delos/, '/img/xp-delos.jpg'],
  [/Άνω Μερά|Ano Mera|Τουρλιαν|Tourlian|Καλαφάτ|Kalafat|Φτελιά|Ftelia/, '/img/loc-anomera.jpg'],
  [/Ορνό|Ornos|Άγιος Ιωάννης|Agios Ioannis/, '/img/loc-ornos.jpg'],
  [/Πλατύ|Platis|Ψαρού|Psarou|Paradise|Πάραγκα/, '/img/loc-platis.jpg'],
  [/Αρμενιστ|Armenist|φάρο/, '/img/xp-faro.jpg'],
  [/Άγιος Στέφανος|Agios Stefanos|Τούρλο|Tourlos|λιμάν|πλοί|ferry/, '/img/loc-stefanos.jpg'],
  [/Μύκον|Mykonos|Χώρα|Chora/, '/img/loc-chora.jpg'],
];
const SPONDA_IMG = {};
const ANY_IMG = ['/img/hero-1.jpg', '/img/hero-2.jpg', '/img/hero-3.jpg', '/img/hero-4.jpg'];
function pickImage(town, sponda, n) {
  for (const [re, img] of TOWN_IMG) if (town && re.test(town)) return img;
  const pool = SPONDA_IMG[sponda] || ANY_IMG;
  return pool[n % pool.length];
}

/* ---------- Utilità ---------- */
const romeDate = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome' }).format(d);
function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70).replace(/-$/, ''); }
const words = (s) => new Set(String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 3)); // lettere di ogni alfabeto (greco incluso)
function similar(a, b) { const A = words(a), B = words(b); if (!A.size || !B.size) return 0; let i = 0; for (const w of A) if (B.has(w)) i++; const k = Math.min(A.size, B.size); if (k < 2) return A.size === B.size && i === k ? 1 : 0; return i / k; }
const noDash = (s) => String(s ?? '').replace(/\s*[—–]\s*/g, ', ').replace(/,\s*,/g, ',');
const yq = (s) => JSON.stringify(noDash(s));
async function readJson(u, fb) { try { return JSON.parse(await readFile(u, 'utf8')); } catch { return fb; } }

/** Testo dell'articolo originale (solo per dare i fatti al redattore, non viene pubblicato). */
async function sourceText(url, fallback) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'it-IT' }, signal: AbortSignal.timeout(20000), redirect: 'follow' });
    if (!r.ok) throw new Error(r.status);
    const html = await r.text();
    const body = html.replace(/<(script|style|nav|header|footer|aside|form)[\s\S]*?<\/\1>/gi, ' ');
    const ps = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#8217;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()).filter((p) => p.length > 60);
    const txt = ps.join('\n').slice(0, 6000);
    return txt.length > 300 ? txt : null;
  } catch { return null; }
}

/* ---------- Claude ---------- */
let MODEL = process.env.ANTHROPIC_MODEL;
async function api(path, body) {
  const r = await fetch('https://api.anthropic.com/v1/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(120000),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`API ${r.status}: ${JSON.stringify(j).slice(0, 300)}`);
  return j;
}
async function pickModel() {
  if (MODEL) return MODEL;
  const list = (await api('models?limit=50')).data || [];
  MODEL = (list.find((m) => /sonnet/i.test(m.id)) || list[0])?.id;
  if (!MODEL) throw new Error('nessun modello disponibile');
  return MODEL;
}
async function ask(system, user, maxTokens = 3000, schema = null, _try = 0) {
  // Con uno schema la risposta arriva come chiamata di strumento: JSON sempre valido.
  const body = { model: await pickModel(), max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] };
  if (schema && !_try) { body.tools = [{ name: 'rispondi', description: 'Restituisci il risultato', input_schema: schema }]; body.tool_choice = { type: 'auto' }; body.system += '\nRispondi esclusivamente chiamando lo strumento "rispondi".'; } // PATCH5
  else if (schema) body.system += '\nRispondi solo con un oggetto JSON valido, senza altro testo, conforme a questo schema: ' + JSON.stringify(schema); // PATCH5: 'tool' forzato non supportato dal modello
  const j = await api('messages', body);
  const tool = (j.content || []).find((c) => c.type === 'tool_use');
  if (tool) return tool.input;
  const text = (j.content || []).map((c) => c.text || '').join('');
  const m = text.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch {} }
  if (_try < 2) { log('risposta senza JSON: nuovo tentativo'); return ask(system, user, maxTokens, schema, _try + 1); }
  throw new Error('risposta senza JSON');
}

const VERSION = { type: 'object', properties: { title: { type: 'string' }, summary: { type: 'string' }, body: { type: 'string', description: 'paragrafi separati da una riga vuota' } }, required: ['title', 'summary', 'body'] };
const ARTICLE_SCHEMA = { type: 'object', properties: { en: VERSION, el: VERSION, it: VERSION, de: VERSION, category: { type: 'string', enum: ['eventi', 'notizie', 'cultura', 'enogastronomia', 'natura'] }, town: { type: ['string', 'null'] } }, required: ['en', 'el', 'it', 'de', 'category'] };
const CHOICE_SCHEMA = { type: 'object', properties: { scelte: { type: 'array', items: { type: 'integer' } } }, required: ['scelte'] };

const EDITOR = `Sei la redazione di Lovemykonos (lovemykonos.eu), portale sull'isola di Mykonos (Chora, Ano Mera, Ornos, Platis Gialos, Agios Stefanos e la vicina Delos), per chi la visita e per chi ci vive, in inglese, greco, italiano e tedesco. Le fonti sono in greco.`;

async function choose(cands, n, published = []) {
  const list = cands.map((c, i) => `${i}. [${c.sourceName}${c.town ? ', ' + c.town : ''}] ${c.title}\n   ${(c.excerpt || '').slice(0, 280)}`).join('\n');
  const out = await ask(
    `${EDITOR} Scegli le notizie da riprendere. Preferisci: eventi e concerti, cultura e musei, Delos, traghetti e voli, aperture e chiusure, locali e ristoranti, mare e spiagge, natura, novità per turisti e residenti, sport. Scarta: cronaca nera, incidenti, politica locale e amministrazione, bandi e avvisi pubblici, necrologi, pubblicità, notizie che riguardano solo altre isole delle Cicladi (no, salvo collegamenti con Mykonos), cronaca nera, politica nazionale greca, doppioni della stessa notizia.  Scarta anche: sport locale minore (risultati di partite, campionati locali, settori giovanili), salvo grandi eventi sportivi aperti al pubblico; notizie senza un fatto concreto e utile per chi visita o vive la zona; notizie sullo stesso fatto di una già pubblicata dalla redazione negli ultimi giorni (elenco nel messaggio), anche se raccontato da un'altra fonte o con parole diverse; più notizie sullo stesso fatto nella lista: tienine al massimo una. Il doppione riguarda lo stesso fatto preciso (stesso evento, stessa decisione, stessa data), non lo stesso tema o la stessa località: una notizia nuova su un luogo già trattato va bene. Il portale deve pubblicare ogni giorno: se nella lista ci sono notizie adatte, scegline fino al numero richiesto. Restituisci gli indici scelti.`,
    `Scegli al massimo ${n} notizie, la più interessante per prima. Restituisci una lista vuota solo se tutte le notizie sono da scartare.\n\n${list}${published.length ? '\n\nGià pubblicate dalla redazione negli ultimi giorni (non riprendere lo stesso fatto):\n' + published.map((t) => '- ' + t).join('\n') : ''}`,
    400,
    CHOICE_SCHEMA,
  );
  log(`scelte: ${JSON.stringify(out.scelte ?? out)}`);
  return [...new Set((out.scelte || []).map((i) => Number(i)))].filter((i) => Number.isInteger(i) && cands[i]).slice(0, n);
}

async function write(item, text) {
  return ask(
    `${EDITOR}
Riscrivi la notizia con parole tue, come un articolo originale della redazione.
Regole:
- Usa solo i fatti presenti nel testo della fonte. Non inventare date, orari, prezzi, nomi o citazioni.
- Non copiare frasi della fonte: riformula tutto. Niente virgolettati presi dalla fonte.
- 150-250 parole in italiano, tono chiaro e utile, frasi brevi. Il titolo è nuovo e diverso da quello della fonte.
- Se i fatti lo permettono, chiudi con un breve paragrafo pratico per chi visita Mykonos (quando, dove, come arrivare, cosa sapere). Altrimenti ometti.
- Versione tedesca, inglese e greca: stessi contenuti, scritte in modo naturale per un lettore straniero, spiegando brevemente i nomi locali poco noti.
- Non usare mai il trattino lungo (—) né il trattino medio (–). Niente titoletti, niente elenchi, solo paragrafi.
- Non citare la fonte nel testo: viene aggiunta in automatico.
Restituisci titolo, sommario e testo per italiano (it), tedesco (de), inglese (en) e greco (el), la categoria e la località principale.`,
    `Fonte: ${item.sourceName}\nTitolo originale: ${item.title}\nData: ${item.date}\nLocalità rilevata: ${item.town || 'non indicata'}\n\nTesto della fonte:\n${text}`,
    4000,
    ARTICLE_SCHEMA,
  );
}

/* ---------- Esecuzione ---------- */
async function main() {
  if (!KEY) { log('ANTHROPIC_API_KEY assente: nessuna notizia riscritta.'); return; }
  const feed = await readJson(new URL('feed.json', DATA), { items: [] });
  const doneFile = new URL('notizie-riscritte.json', DATA);
  const done = await readJson(doneFile, { items: [] });
  const today = romeDate();
  const todayCount = done.items.filter((d) => d.day === today && d.slug).length;
  const quota = Math.min(PER_RUN, PER_DAY - todayCount);
  if (quota <= 0) { log(`quota del giorno raggiunta (${todayCount}/${PER_DAY}).`); return; }

  // PATCH2: le notizie scartate dal filtro troppo severo del 30-31/12 tornano valutabili
  const reconsider = (d) => d.skipped && !d.failed && (!d.reason || d.reason === 'scelta') && d.day >= '2026-12-30' && d.day <= '2026-12-31'; // PATCH3
  const seenUrls = new Set(done.items.filter((d) => (!d.failed || d.skipped) && !reconsider(d)).map((d) => d.url));
  const recentTitles = done.items.slice(-120).filter((d) => !reconsider(d)).map((d) => d.title);
  const cutoff = Date.now() - 1000 * 60 * 60 * 48;
  // Titoli dei nostri articoli degli ultimi 5 giorni: servono a evitare doppioni da fonti diverse
  const fromDay = romeDate(new Date(Date.now() - 15 * 864e5));
  const publishedTitles = [];
  for (const d of done.items) {
    if (!d.slug || !d.day || d.day < fromDay) continue;
    try { const md = await readFile(new URL(`it/${d.slug}.md`, ART), 'utf8'); const m = md.match(/^title: (.*)$/m); if (m) publishedTitles.push(JSON.parse(m[1])); } catch {}
  }
  const published = publishedTitles.slice(-120);
  const cands = [];
  for (const it of feed.items) {
    if (seenUrls.has(it.url) || new Date(it.date) < cutoff) continue;
    if (recentTitles.some((t) => similar(t, it.title) >= 0.6)) continue;
    if (cands.some((c) => similar(c.title, it.title) >= 0.6)) continue;
    cands.push(it);
    if (cands.length >= 25) break;
  }
  if (!cands.length) { log('nessuna notizia nuova da valutare.'); return; }

  let picked = await choose(cands, quota, published);
  if (!picked.length && cands.length) { log('nessuna scelta con elenco: nuovo tentativo'); picked = await choose(cands, quota, published.slice(-8)); } // PATCH4
  // Le notizie scartate non vengono riproposte
  for (const [i, c] of cands.entries()) if (!picked.includes(i)) done.items.push({ url: c.url, title: c.title, day: today, skipped: true, reason: 'scartata' });

  let n = todayCount;
  for (const i of picked) {
    const it = cands[i];
    try {
      // Filtro di qualità: senza testo della fonte e con un estratto troppo corto la notizia si scarta
      const src = await sourceText(it.url);
      if (!src && (it.excerpt || '').length < 400) { done.items.push({ url: it.url, title: it.title, day: today, skipped: true, reason: 'scarna' }); log(`scartata (fonte troppo scarna): ${it.title}`); continue; }
      const text = src || `${it.title}\n${it.excerpt}`;
      const a = await write(it, text);
      if (!a?.it?.title || !a?.it?.body) throw new Error('testo incompleto');
      const twin = published.find((t) => similar(t, a.it.title) >= 0.5);
      if (twin) { done.items.push({ url: it.url, title: it.title, day: today, skipped: true, reason: 'doppione' }); log(`scartata (doppione di "${twin}"): ${it.title}`); continue; }
      published.push(a.it.title);
      let base = slug(a.it.title);
      let s = base, k = 2;
      while (existsSync(new URL(`it/${s}.md`, ART))) s = `${base}-${k++}`;
      const town = a.town && a.town !== 'null' ? a.town : it.town;
      const image = pickImage(town, it.sponda, n);
      const cat = ['eventi', 'notizie', 'cultura', 'enogastronomia', 'natura'].includes(a.category) ? a.category : 'notizie';
      for (const lang of ['en',  'el',  'it',  'de']) {
        const v = a[lang] || a.it;
        const fm = [
          '---',
          `title: ${yq(v.title)}`,
          `summary: ${yq(v.summary)}`,
          `date: "${new Date().toISOString()}"`,
          `category: "${cat}"`,
          it.sponda ? `sponda: "${it.sponda}"` : null,
          `image: "${image}"`,
          `source: ${yq(it.sourceName)}`,
          `sourceUrl: ${JSON.stringify(it.url)}`,
          'news: true',
          '---',
          '',
        ].filter((x) => x !== null).join('\n');
        await mkdir(new URL(`${lang}/`, ART), { recursive: true });
        await writeFile(new URL(`${lang}/${s}.md`, ART), fm + noDash(v.body).trim() + '\n');
      }
      done.items.push({ url: it.url, title: it.title, day: today, slug: s });
      n++;
      log(`pubblicata: ${s} (da ${it.sourceName})`);
    } catch (e) {
      log(`errore su "${it.title}": ${e.message}`);
      // Dopo due tentativi falliti la notizia non viene più riproposta
      const fails = done.items.filter((d) => d.url === it.url && d.failed).length;
      done.items.push({ url: it.url, title: it.title, day: today, failed: true, ...(fails >= 1 ? { skipped: true } : {}) });
    }
  }
  done.items = done.items.slice(-600);
  await writeFile(doneFile, JSON.stringify(done, null, 1) + '\n');
  log(`oggi ${n}/${PER_DAY} notizie.`);
}

main().catch((e) => { console.error(e); process.exit(0); });
