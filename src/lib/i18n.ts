export const LANGS = ['en',  'el',  'it',  'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** Nomi delle sezioni nell'URL, per lingua */
export const ROUTES = {
  it: { esperienze: 'esperienze', notizie: 'notizie', eventi: 'eventi', mercati: 'mercati', localita: 'localita', bike: 'in-bici', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'diventa-partner', chi: 'chi-siamo', privacy: 'privacy', crediti: 'crediti', network: 'il-network' },
  de: { esperienze: 'erlebnisse', notizie: 'news', eventi: 'veranstaltungen', mercati: 'wochenmaerkte', localita: 'orte', bike: 'mit-dem-rad', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'partner-werden', chi: 'ueber-uns', privacy: 'datenschutz', crediti: 'bildnachweise', network: 'netzwerk' },
  en: { esperienze: 'experiences', notizie: 'news', eventi: 'events', mercati: 'markets', localita: 'places', bike: 'by-bike', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'become-a-partner', chi: 'about', privacy: 'privacy', crediti: 'credits', network: 'network' },
  el: { esperienze: 'empeiries', notizie: 'nea', eventi: 'ekdiloseis', mercati: 'agores', localita: 'topoi', bike: 'me-podilato', golf: 'golf', wedding: 'gamos', nightlife: 'nychta', partner: 'synergasia', chi: 'poioi-eimaste', privacy: 'aporrito', crediti: 'eikones', network: 'to-diktyo' },
  es: { esperienze: 'experiencias', notizie: 'noticias', eventi: 'eventos', mercati: 'mercados', localita: 'lugares', bike: 'en-bici', golf: 'golf', wedding: 'bodas', nightlife: 'de-noche', partner: 'hazte-partner', chi: 'quienes-somos', privacy: 'privacidad', crediti: 'creditos', network: 'la-red' },
} as const;
export type Section = keyof (typeof ROUTES)['it'];

export function url(lang: Lang, section?: Section, slug?: string, hash?: string) {
  const parts: string[] = [];
  if (lang !== DEFAULT_LANG) parts.push(lang);
  if (section) parts.push(ROUTES[lang][section]);
  if (slug) parts.push(slug);
  return '/' + parts.join('/') + (parts.length ? '/' : '') + (hash ? '#' + hash : '');
}

export const SPONDE = {
  chora: { it: "Chora, Little Venice e il porto", de: "Chora, Little Venice und der Hafen", en: "Chora, Little Venice and the harbour", el: "Χώρα, Μικρή Βενετία και λιμάνι" },
  sud: { it: "Ornos, Platis Gialos e le spiagge del sud", de: "Ornos, Platis Gialos und die Südstrände", en: "Ornos, Platis Gialos and the south beaches", el: "Ορνός, Πλατύς Γιαλός και οι παραλίες του νότου" },
  anomera: { it: "Ano Mera e l'est dell'isola", de: "Ano Mera und der Osten der Insel", en: "Ano Mera and the east of the island", el: "Άνω Μερά και η ανατολή του νησιού" },
} as const;
export type Sponda = keyof typeof SPONDE;

export const XP_CATS = {
  spiagge: { it: 'Spiagge e mare', de: 'Strände und Meer', en: 'Beaches and sea', es: 'Playas y mar', el: 'Παραλίες και θάλασσα' },
  barca: { it: 'In barca', de: 'Mit dem Boot', en: 'By boat', es: 'En barco', el: 'Με σκάφος' },
  famiglie: { it: 'Con i bambini', de: 'Mit Kindern', en: 'With children', es: 'Con niños', el: 'Με παιδιά' },
  cultura: { it: 'Cultura e storia', de: 'Kultur und Geschichte', en: 'Culture and history', es: 'Cultura e historia', el: 'Πολιτισμός και ιστορία' },
  sport: { it: 'Sport e golf', de: 'Sport und Golf', en: 'Sport and golf', es: 'Deporte y golf', el: 'Αθλητισμός και γκολφ' },
  gusto: { it: 'Gusto', de: 'Genuss', en: 'Food and wine', es: 'Gastronomía', el: 'Γαστρονομία' },
  benessere: { it: 'Benessere', de: 'Wohlbefinden', en: 'Wellbeing', es: 'Bienestar', el: 'Ευεξία' },
  romantiche: { it: 'Romantiche', de: 'Romantisch', en: 'Romantic', es: 'Románticas', el: 'Ρομαντικές' },
  soggiorni: { it: 'Soggiorni', de: 'Unterkünfte', en: 'Stays', es: 'Alojamientos', el: 'Διαμονή' },
} as const;
export type XpCat = keyof typeof XP_CATS;

export const EV_CATS = {
  sagra: { it: 'Sagre e gusto', de: 'Feste und Genuss', en: 'Food festivals', es: 'Fiestas gastronómicas', el: 'Γαστρονομικές γιορτές' },
  mercato: { it: 'Mercati e fiere', de: 'Märkte', en: 'Markets and fairs', es: 'Mercados y ferias', el: 'Αγορές και πανηγύρια' },
  cultura: { it: 'Cultura e musica', de: 'Kultur und Musik', en: 'Culture and music', es: 'Cultura y música', el: 'Πολιτισμός και μουσική' },
  sport: { it: 'Sport', de: 'Sport', en: 'Sport', es: 'Deporte', el: 'Αθλητισμός' },
  famiglie: { it: 'Famiglie', de: 'Familien', en: 'Families', es: 'Familias', el: 'Οικογένειες' },
  altro: { it: 'Altri eventi', de: 'Weitere', en: 'Other events', es: 'Otros eventos', el: 'Άλλες εκδηλώσεις' },
} as const;

export const WEEKDAYS = {
  it: ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  el: ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"],
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
};

export const LOCALE: Record<Lang, string> = { it: 'it-IT', de: 'de-DE', en: 'en-GB', es: 'es-ES', el: 'el-GR' };

const it = {
  claim: "Il portale dell'isola di Mykonos",
  nav: { esperienze: 'Esperienze', notizie: 'Notizie', eventi: 'Eventi', mercati: 'Mercati', localita: 'Località', bike: 'In bici', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Diventa partner' },
  book: "Prenota un'esperienza",
  search: 'Cerca',
  openMenu: 'Apri il menu',
  closeMenu: 'Chiudi il menu',
  home: 'Lovemykonos, home',
  hero: {
    eyebrow: "Chora, Little Venice, Ano Mera e Delos",
    a: "Mykonos,",
    pre: 'da',
    words: ['amare.', 'vivere.', 'nuotare.', 'scoprire.'],
    sub: "Eventi, esperienze e notizie di ogni giorno: i vicoli bianchi di Chora, i mulini di Kato Mili, le spiagge del sud e l'isola sacra di Delos.",
    cta1: 'Scopri le esperienze',
    cta2: 'Eventi della settimana',
    images: 'Immagini',
  },
  form: { what: 'Cosa', whatPh: 'Esperienze, luoghi, eventi', where: 'Dove', wherePh: "Tutta l'isola", when: 'Quando', whenPh: 'Scegli la data', who: 'Chi', whoVal: '2 persone' },
  oggi: {
    title: 'Oggi a Mykonos', updated: 'Aggiornato alle', meteo: 'Meteo', wind: 'Vento', knots: 'km/h',
    ferries: 'Battelli', ferriesOk: 'Nessun avviso', ferriesOne: '1 avviso attivo', ferriesWarn: 'avvisi attivi', level: 'Livello del lago', levelAt: 'rilevato il',
  },
  xp: {
    eyebrow: 'Cose da fare', title: 'Scegli come vivere Mykonos.', all: 'Tutte', from: 'da', recommended: 'Consigliato',
    allLink: 'Tutte le esperienze', prev: 'Esperienze precedenti', next: 'Esperienze successive', filter: 'Filtra per tipo',
    duration: 'Durata', where: 'Dove', partner: 'Fonte ufficiale', bookNow: 'Vai al sito ufficiale', request: 'Richiedi disponibilità',
    requestText: 'Scrivici la data e il numero di persone: ti rispondiamo con la conferma del partner.',
    name: 'Nome', email: 'Email', date: 'Data preferita', people: 'Persone', message: 'Messaggio', send: 'Invia la richiesta',
    sent: 'Richiesta inviata. Ti rispondiamo entro 24 ore.', example: 'Esempio', soon: 'Prossimamente', soonText: 'Le proposte di visita e degustazione sono in aggiornamento. Saranno prenotabili da qui appena disponibili.', visitSite: 'Visita il sito', noResults: 'Nessuna esperienza per questa ricerca.',
    others: 'Altre esperienze', listIntro: 'Cose da fare a Mykonos e dintorni, scelte dalla redazione, con il collegamento diretto per orari e prenotazioni.',
    sponsoredNote: 'Contenuto in evidenza di un partner',
  },
  news: {
    eyebrow: 'Notizie', title: 'Da Mykonos.', all: 'Tutte le notizie', others: 'Dalle altre testate', live: 'Aggiornato automaticamente',
    read: 'min di lettura', guides: 'Guide e racconti', listIntro: 'Le guide della redazione e le notizie delle testate locali, in un solo posto.',
    feedNote: 'Titoli e link dalle testate locali. Gli articoli si aprono sul sito della fonte.', back: 'Tutte le notizie', related: 'Da leggere anche',
    empty: 'Nessuna notizia al momento.', latest: 'Ultime notizie', source: 'Fonte',
  },
  events: {
    eyebrow: 'Eventi', title: 'Cosa succede a Mykonos.', all: 'Tutti gli eventi', week: 'Questa settimana', markets: 'Mercati settimanali',
    marketsIntro: 'I mercati della zona giorno per giorno. Orario indicativo 8-13, salvo diversa indicazione.', today: 'Oggi', source: 'Fonte',
    allSponde: 'Tutte le zone', allCats: 'Tutti i tipi', empty: 'Nessun evento in programma con questi filtri.', listIntro: 'Concerti, feste, sagre e appuntamenti a Mykonos, aggiornati ogni giorno.',
    info: 'Dettagli e orari', verify: 'Date e programmi possono cambiare: verifica sempre sulla fonte prima di partire.', upcoming: 'In programma',
    weekly: 'ogni settimana', farmers: 'Mercato agricolo', evening: 'serale', nth: 'Solo alcune settimane del mese',
  },
  places: { eyebrow: "L'isola", title: 'Mykonos e dintorni, luogo per luogo.', all: 'Tutte le località', explore: 'Esplora', listIntro: "Chora, Ano Mera, Ornos, Platis Gialos e Agios Stefanos: i luoghi dell'isola tra il porto, le spiagge e l'interno.", xpHere: 'Esperienze in zona', evHere: 'Eventi in zona', marketsHere: 'Mercato settimanale' },
  partners: { label: 'Consigliato da Lovemykonos', sub: 'Partner selezionati', slot: 'Il tuo spazio qui' },
  newsletter: {
    eyebrow: 'La newsletter del venerdì', title: 'Mykonos nel weekend, ogni venerdì.', text: "Eventi, mare e notizie scelte dalla redazione, nella tua lingua.",
    email: 'Email', ph: 'nome@esempio.it', lang: 'Lingua della newsletter', submit: 'Iscriviti', privacy: "Iscrivendoti accetti l'informativa privacy. Puoi cancellarti in ogni momento.",
    invalid: 'Inserisci un indirizzo email valido, ad esempio nome@esempio.it.',
  },
  footer: {
    about: "Il portale dell'isola di Mykonos: esperienze, eventi, notizie e luoghi da Chora a Delos.",
    colLake: 'Mykonos', colInfo: 'Lovemykonos', about2: 'Chi siamo', advertise: 'Pubblicità', contact: 'Contatti', privacy: 'Privacy e cookie', credits: 'Crediti fotografici',
    sponsored: 'I contenuti sponsorizzati sono sempre segnalati',
  },
  partnerPage: {
    eyebrow: 'Per le attività di Mykonos', title: "Fatti scegliere da chi ama Mykonos.",
    intro: 'Lovemykonos porta ogni giorno sul portale turisti e residenti che cercano cosa fare a Mykonos. Le attività partner compaiono dove contano, sempre segnalate e senza banner.',
    offers: [
      { t: 'Scheda esperienza', d: 'La tua esperienza sul portale, in tre lingue, con le richieste che arrivano direttamente a te, senza commissioni.' },
      { t: 'Consigliato da Lovemykonos', d: 'Il bollino con il cuore sulle tue schede e la presenza nella striscia dei partner.' },
      { t: 'Sponsor di sezione', d: 'Un solo sponsor per sezione e per zona: per esempio "I ristoranti del mese" a Chora.' },
      { t: 'Newsletter del venerdì', d: 'Uno spazio dedicato nella newsletter, in italiano, tedesco o inglese.' },
    ],
    radart: {
      eyebrow: 'Strumenti per gli operatori', title: 'Radart: i dati del tuo mercato, letti con chiarezza.',
      intro: 'Radart è la piattaforma di analisi per hotel, ristoranti e operatori del turismo. Mette su una mappa le strutture della tua zona e ti aiuta a capire come ti posizioni rispetto ai concorrenti, prima di decidere prezzi, investimenti e comunicazione.',
      points: [
        { t: 'Analisi della zona', d: 'Scegli un comune o un’area sulla mappa e vedi quali strutture ci sono e come sono distribuite.' },
        { t: 'Confronto con i concorrenti', d: 'Metti la tua struttura accanto a quelle simili e leggi le differenze in una sola schermata.' },
        { t: 'Stagionalità', d: 'L’andamento nel corso dell’anno, per capire quando conviene spingere e quando preparare la stagione.' },
        { t: 'Report pronti', d: 'Ogni analisi si esporta in PDF o CSV, da portare in riunione o al consulente.' },
      ],
      note: 'Radart è un progetto dello stesso gruppo di lavoro di Lovemykonos. È un servizio separato dal portale.',
      cta: 'Chiedi una demo',
    },
    formTitle: 'Parliamone', company: 'Attività', phone: 'Telefono', interest: 'Mi interessa', send: 'Invia', sent: 'Grazie, ti ricontattiamo a breve.',
  },
  about: {
    title: 'Chi siamo',
    body: [
      "Lovemykonos è un portale dedicato all'isola di Mykonos: Chora e Little Venice, i mulini di Kato Mili, Ano Mera e il monastero di Tourliani, le spiagge del sud e la vicina Delos. Fa parte di The Love Network, la rete di portali di Lovegarda.",
      "Raccogliamo ogni giorno eventi e appuntamenti dalla stampa locale e dagli enti ufficiali, segnaliamo attività dell'isola e scriviamo guide pensate per chi Mykonos la vuole vivere davvero, anche fuori stagione, in quattro lingue.",
      'Non siamo un ente pubblico né un consorzio turistico: i contenuti sponsorizzati sono sempre segnalati come tali.',
    ],
  },
  privacy: {
    title: 'Privacy e cookie',
    body: [
      'Informativa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR). Ultimo aggiornamento: 1 ottobre 2026.',
      'Titolare del trattamento: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), P.IVA e C.F. 04491740983. Per qualsiasi richiesta sulla privacy puoi scrivere a info@lovemykonos.eu.',
      'Dati di navigazione: per far funzionare il sito e proteggerlo da abusi, il server che lo ospita registra in modo automatico dati tecnici come indirizzo IP, data e ora della richiesta e tipo di browser. Base giuridica: legittimo interesse del titolare alla sicurezza del servizio (art. 6.1.f GDPR).',
      'Newsletter: trattiamo l’indirizzo email e la lingua scelta per inviarti la newsletter del venerdì. Base giuridica: il tuo consenso (art. 6.1.a GDPR), che puoi revocare in ogni momento con il link presente in ogni invio o scrivendo a info@lovemykonos.eu.',
      'Richieste di disponibilità per le esperienze: trattiamo nome, email, data, numero di persone e messaggio per verificare la disponibilità con l’attività che organizza l’esperienza. Questi dati sono comunicati solo a quell’attività, che li tratta come autonomo titolare. Base giuridica: esecuzione di misure precontrattuali su tua richiesta (art. 6.1.b GDPR).',
      'Contatti per diventare partner: trattiamo i dati dell’attività e della persona di riferimento (nome, email, telefono, messaggio) per rispondere alla richiesta commerciale. Base giuridica: misure precontrattuali (art. 6.1.b GDPR).',
      'Fornitori che trattano i dati per nostro conto: Cloudflare, Inc. (hosting del sito), con sede negli Stati Uniti. Il trasferimento avviene con le garanzie previste dagli articoli 44 e seguenti del GDPR (Data Privacy Framework UE-USA o clausole contrattuali standard). Il riquadro meteo interroga direttamente dal tuo browser il servizio Open-Meteo, che riceve il tuo indirizzo IP per rispondere alla richiesta. Alcuni link verso GetYourGuide e Stay22 sono link di affiliazione: se prenoti, riceviamo una commissione, senza costi per te. La mappa degli alloggi di Stay22 e il calcolo dei percorsi di Google Maps si caricano solo se premi il relativo pulsante; da quel momento il servizio esterno riceve il tuo indirizzo IP e applica la propria informativa.',
      'Conservazione: le richieste di disponibilità e di contatto sono conservate per 24 mesi; i dati della newsletter fino alla revoca del consenso; i dati di navigazione per il tempo strettamente necessario alla sicurezza del servizio.',
      'Cookie: il sito non usa cookie di profilazione, cookie statistici o strumenti di tracciamento di terze parti, e i caratteri tipografici sono serviti dal nostro server. Per questo non ti chiediamo alcun consenso all’apertura del sito.',
      'I tuoi diritti: puoi chiedere in ogni momento l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento (articoli 15-22 GDPR) scrivendo a info@lovemykonos.eu. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
    ],
  },
  credits: { title: 'Crediti fotografici', intro: 'Le immagini provengono da Wikimedia Commons e sono usate secondo le rispettive licenze.' },
  common: { readMore: 'Leggi', back: 'Indietro', notFound: 'Pagina non trovata', notFoundText: 'La pagina che cerchi non esiste o è stata spostata.', goHome: 'Torna alla home', skip: 'Vai al contenuto' },
};

type Dict = typeof it;

const de: Dict = {
  claim: "Das Portal zur Insel Mykonos",
  nav: { esperienze: 'Erlebnisse', notizie: 'News', eventi: 'Veranstaltungen', mercati: 'Märkte', localita: 'Orte', bike: 'Mit dem Rad', golf: 'Golf', wedding: 'Wedding', nightlife: 'Nachtleben', partner: 'Partner werden' },
  book: 'Erlebnis buchen',
  search: 'Suchen',
  openMenu: 'Menü öffnen',
  closeMenu: 'Menü schließen',
  home: 'Lovemykonos, Startseite',
  hero: {
    eyebrow: "Chora, Little Venice, Ano Mera und Delos", a: "Mykonos,", pre: 'zum', words: ['Verlieben.', 'Erleben.', 'Schwimmen.', 'Entdecken.'],
    sub: "Veranstaltungen, Erlebnisse und tägliche News: die weißen Gassen von Chora, die Windmühlen von Kato Mili, die Strände im Süden und die heilige Insel Delos.",
    cta1: 'Erlebnisse entdecken', cta2: 'Veranstaltungen der Woche', images: 'Bilder',
  },
  form: { what: 'Was', whatPh: 'Erlebnisse, Orte, Events', where: 'Wo', wherePh: "Ganze Insel", when: 'Wann', whenPh: 'Datum wählen', who: 'Wer', whoVal: '2 Personen' },
  oggi: {
    title: 'Heute auf Mykonos', updated: 'Aktualisiert um', meteo: 'Wetter', wind: 'Wind', knots: 'km/h',
    ferries: 'Schiffe', ferriesOk: 'Keine Meldungen', ferriesOne: '1 aktive Meldung', ferriesWarn: 'aktive Meldungen', level: 'Wasserstand', levelAt: 'gemessen am',
  },
  xp: {
    eyebrow: 'Buchbare Erlebnisse', title: 'Wähle, wie du Mykonos erlebst.', all: 'Alle', from: 'ab', recommended: 'Empfohlen',
    allLink: 'Alle Erlebnisse', prev: 'Vorherige Erlebnisse', next: 'Nächste Erlebnisse', filter: 'Nach Art filtern',
    duration: 'Dauer', where: 'Wo', partner: 'Offizielle Quelle', bookNow: 'Zur offiziellen Website', request: 'Verfügbarkeit anfragen',
    requestText: 'Schreib uns Datum und Personenzahl: Wir antworten mit der Bestätigung des Partners.',
    name: 'Name', email: 'E-Mail', date: 'Wunschdatum', people: 'Personen', message: 'Nachricht', send: 'Anfrage senden',
    sent: 'Anfrage gesendet. Wir antworten innerhalb von 24 Stunden.', example: 'Beispiel', soon: 'Demnächst', soonText: 'Die Besuchs- und Verkostungsangebote werden derzeit überarbeitet. Sie sind hier buchbar, sobald sie verfügbar sind.', visitSite: 'Zur Website', noResults: 'Keine Erlebnisse für diese Suche.',
    others: 'Weitere Erlebnisse', listIntro: 'Erlebnisse auf Mykonos und Umgebung, von der Redaktion ausgewählt, mit direktem Link für Öffnungszeiten und Buchung.',
    sponsoredNote: 'Hervorgehobener Inhalt eines Partners',
  },
  news: {
    eyebrow: 'News', title: 'Aus Mykonos.', all: 'Alle News', others: 'Aus der Lokalpresse', live: 'Automatisch aktualisiert',
    read: 'Min. Lesezeit', guides: 'Reiseführer und Geschichten', listIntro: 'Die Reiseführer der Redaktion und die News der Lokalpresse an einem Ort.',
    feedNote: 'Schlagzeilen und Links aus der Lokalpresse (auf Italienisch). Die Artikel öffnen sich auf der Website der Quelle.', back: 'Alle News', related: 'Lesenswert',
    empty: 'Derzeit keine News.', latest: 'Neueste News', source: 'Quelle',
  },
  events: {
    eyebrow: 'Veranstaltungen', title: 'Was auf Mykonos los ist.', all: 'Alle Veranstaltungen', week: 'Diese Woche', markets: 'Wochenmärkte',
    marketsIntro: 'Die Märkte der Gegend Tag für Tag. Richtzeit 8 bis 13 Uhr, sofern nicht anders angegeben.', today: 'Heute', source: 'Quelle',
    allSponde: 'Alle Gebiete', allCats: 'Alle Arten', empty: 'Keine Veranstaltungen mit diesen Filtern.', listIntro: 'Konzerte, Feste und Termine auf Mykonos, täglich aktualisiert.',
    info: 'Details und Zeiten', verify: 'Termine und Programme können sich ändern: Bitte vor der Abfahrt bei der Quelle prüfen.', upcoming: 'Demnächst',
    weekly: 'jede Woche', farmers: 'Bauernmarkt', evening: 'abends', nth: 'Nur an bestimmten Wochen im Monat',
  },
  places: { eyebrow: "Die Insel", title: 'Mykonos und Umgebung, Ort für Ort.', all: 'Alle Orte', explore: 'Entdecken', listIntro: "Chora, Ano Mera, Ornos, Platis Gialos und Agios Stefanos: die Orte der Insel zwischen Hafen, Stränden und Hinterland.", xpHere: 'Erlebnisse in der Nähe', evHere: 'Veranstaltungen in der Nähe', marketsHere: 'Wochenmarkt' },
  partners: { label: 'Empfohlen von Lovemykonos', sub: 'Ausgewählte Partner', slot: 'Ihr Platz hier' },
  newsletter: {
    eyebrow: 'Der Freitags-Newsletter', title: 'Mykonos am Wochenende, jeden Freitag.', text: "Veranstaltungen, Meer und News, ausgewählt von der Redaktion, in deiner Sprache.",
    email: 'E-Mail', ph: 'name@beispiel.de', lang: 'Sprache des Newsletters', submit: 'Anmelden', privacy: 'Mit der Anmeldung akzeptierst du die Datenschutzerklärung. Abmeldung jederzeit möglich.',
    invalid: 'Bitte gib eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.de.',
  },
  footer: {
    about: "Das Portal zur Insel Mykonos: Erlebnisse, Veranstaltungen, News und Orte von Chora bis Delos.",
    colLake: 'Mykonos', colInfo: 'Lovemykonos', about2: 'Über uns', advertise: 'Werbung', contact: 'Kontakt', privacy: 'Datenschutz und Cookies', credits: 'Bildnachweise',
    sponsored: 'Gesponserte Inhalte sind immer gekennzeichnet',
  },
  partnerPage: {
    eyebrow: 'Für Betriebe auf Mykonos', title: "Lass dich von Mykonos-Fans finden.",
    intro: 'Lovemykonos bringt täglich Gäste und Einheimische auf das Portal, die Ideen für Mykonos suchen. Partnerbetriebe erscheinen dort, wo es zählt, immer gekennzeichnet und ohne Banner.',
    offers: [
      { t: 'Erlebnis-Eintrag', d: 'Dein Erlebnis auf dem Portal, in vier Sprachen, mit Anfragen direkt an dich, ohne Provision.' },
      { t: 'Empfohlen von Lovemykonos', d: 'Das Herz-Siegel auf deinen Einträgen und Präsenz in der Partnerleiste.' },
      { t: 'Rubrik-Sponsor', d: 'Ein Sponsor pro Rubrik und Gebiet, zum Beispiel "Die Restaurants des Monats" in Chora.' },
      { t: 'Freitags-Newsletter', d: 'Ein eigener Platz im Newsletter, auf Englisch, Griechisch, Italienisch oder Deutsch.' },
    ],
    radart: {
      eyebrow: 'Werkzeuge für Betriebe', title: 'Radart: die Daten deines Marktes, klar gelesen.',
      intro: 'Radart ist die Analyseplattform für Hotels, Restaurants und touristische Betriebe. Sie zeigt die Betriebe deiner Gegend auf einer Karte und hilft dir zu verstehen, wie du im Vergleich zum Wettbewerb dastehst, bevor du über Preise, Investitionen und Kommunikation entscheidest.',
      points: [
        { t: 'Gebietsanalyse', d: 'Wähle eine Gemeinde oder ein Gebiet auf der Karte und sieh, welche Betriebe es gibt und wie sie verteilt sind.' },
        { t: 'Vergleich mit dem Wettbewerb', d: 'Stelle deinen Betrieb neben ähnliche und lies die Unterschiede auf einem Bildschirm.' },
        { t: 'Saisonalität', d: 'Der Verlauf über das Jahr, um zu erkennen, wann sich Einsatz lohnt und wann die Saison vorzubereiten ist.' },
        { t: 'Fertige Berichte', d: 'Jede Analyse lässt sich als PDF oder CSV exportieren.' },
      ],
      note: 'Radart ist ein Projekt desselben Teams wie Lovemykonos. Es ist ein vom Portal getrennter Dienst.',
      cta: 'Demo anfragen',
    },
    formTitle: 'Sprechen wir darüber', company: 'Betrieb', phone: 'Telefon', interest: 'Interesse an', send: 'Senden', sent: 'Danke, wir melden uns in Kürze.',
  },
  about: {
    title: 'Über uns',
    body: [
      "Lovemykonos ist ein Portal über die Insel Mykonos: Chora und Little Venice, die Windmühlen von Kato Mili, Ano Mera mit dem Kloster Tourliani, die Strände im Süden und das nahe Delos. Es gehört zu The Love Network, dem Portalnetzwerk von Lovegarda.",
      "Wir sammeln täglich Veranstaltungen und Termine aus der lokalen Presse und von offiziellen Stellen, stellen Betriebe der Insel vor und schreiben Reiseführer in vier Sprachen für alle, die Mykonos wirklich erleben wollen, auch außerhalb der Saison.",
      'Wir sind weder eine Behörde noch ein Tourismusverband: Gesponserte Inhalte sind immer als solche gekennzeichnet.',
    ],
  },
  privacy: {
    title: 'Datenschutz und Cookies',
    body: [
      'Datenschutzhinweise gemäß Artikel 13 und 14 der Verordnung (EU) 2016/679 (DSGVO). Stand: 1. Oktober 2026.',
      'Verantwortlicher: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italien, USt-IdNr. und Steuernummer 04491740983. Für Anfragen zum Datenschutz schreib an info@lovemykonos.eu.',
      'Nutzungsdaten: Damit die Website funktioniert und vor Missbrauch geschützt ist, speichert der Server automatisch technische Daten wie IP-Adresse, Datum und Uhrzeit der Anfrage und Browsertyp. Rechtsgrundlage: berechtigtes Interesse an der Sicherheit des Dienstes (Art. 6 Abs. 1 lit. f DSGVO).',
      'Newsletter: Wir verarbeiten deine E-Mail-Adresse und die gewählte Sprache, um dir den Freitags-Newsletter zu senden. Rechtsgrundlage: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du jederzeit über den Link in jeder Ausgabe oder per E-Mail an info@lovemykonos.eu widerrufen kannst.',
      'Verfügbarkeitsanfragen für Erlebnisse: Wir verarbeiten Name, E-Mail, Datum, Personenzahl und Nachricht, um die Verfügbarkeit beim Veranstalter des Erlebnisses zu prüfen. Diese Daten werden nur an diesen Veranstalter weitergegeben, der sie als eigener Verantwortlicher verarbeitet. Rechtsgrundlage: vorvertragliche Maßnahmen auf deine Anfrage (Art. 6 Abs. 1 lit. b DSGVO).',
      'Partneranfragen: Wir verarbeiten die Daten des Betriebs und der Ansprechperson (Name, E-Mail, Telefon, Nachricht), um die geschäftliche Anfrage zu beantworten. Rechtsgrundlage: vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO).',
      'Auftragsverarbeiter: Cloudflare, Inc. (Hosting der Website) mit Sitz in den USA. Die Übermittlung erfolgt mit den Garantien der Artikel 44 ff. DSGVO (EU-US Data Privacy Framework oder Standardvertragsklauseln). Das Wetter-Feld fragt direkt aus deinem Browser den Dienst Open-Meteo ab, der dafür deine IP-Adresse erhält. Einige Links zu GetYourGuide und Stay22 sind Affiliate-Links: Wenn du buchst, erhalten wir eine Provision, ohne Mehrkosten für dich. Die Unterkunftskarte von Stay22 und die Routenberechnung von Google Maps werden erst geladen, wenn du auf die jeweilige Schaltfläche klickst; ab dann erhält der externe Dienst deine IP-Adresse und wendet seine eigene Datenschutzerklärung an.',
      'Speicherdauer: Verfügbarkeits- und Kontaktanfragen werden 24 Monate gespeichert, Newsletter-Daten bis zum Widerruf der Einwilligung, Nutzungsdaten nur so lange, wie es für die Sicherheit des Dienstes nötig ist.',
      'Cookies: Die Website verwendet keine Profiling- oder Statistik-Cookies und keine Tracking-Tools von Dritten; die Schriften werden von unserem eigenen Server geladen. Deshalb fragen wir beim Öffnen der Website keine Einwilligung ab.',
      'Deine Rechte: Du kannst jederzeit Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen sowie der Verarbeitung widersprechen (Art. 15-22 DSGVO), per E-Mail an info@lovemykonos.eu. Außerdem hast du das Recht, Beschwerde bei der italienischen Datenschutzbehörde (Garante per la protezione dei dati personali, www.garanteprivacy.it) oder bei der Aufsichtsbehörde deines Wohnsitzlandes einzulegen.',
    ],
  },
  credits: { title: 'Bildnachweise', intro: 'Die Bilder stammen von Wikimedia Commons und werden gemäß den jeweiligen Lizenzen verwendet.' },
  common: { readMore: 'Lesen', back: 'Zurück', notFound: 'Seite nicht gefunden', notFoundText: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', goHome: 'Zur Startseite', skip: 'Zum Inhalt' },
};

const en: Dict = {
  claim: "The guide to the island of Mykonos",
  nav: { esperienze: 'Experiences', notizie: 'News', eventi: 'Events', mercati: 'Markets', localita: 'Places', bike: 'By bike', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Become a partner' },
  book: 'Book an experience',
  search: 'Search',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  home: 'Lovemykonos, home',
  hero: {
    eyebrow: "Chora, Little Venice, Ano Mera and Delos", a: "Mykonos,", pre: 'to', words: ['love.', 'live.', 'swim.', 'discover.'],
    sub: "Events, experiences and daily news: the white lanes of Chora, the Kato Mili windmills, the southern beaches and the sacred island of Delos.",
    cta1: 'Discover experiences', cta2: "This week's events", images: 'Images',
  },
  form: { what: 'What', whatPh: 'Experiences, places, events', where: 'Where', wherePh: "The whole island", when: 'When', whenPh: 'Pick a date', who: 'Who', whoVal: '2 people' },
  oggi: {
    title: 'Today in Mykonos', updated: 'Updated at', meteo: 'Weather', wind: 'Wind', knots: 'km/h',
    ferries: 'Ferries', ferriesOk: 'No notices', ferriesOne: '1 active notice', ferriesWarn: 'active notices', level: 'Lake level', levelAt: 'measured on',
  },
  xp: {
    eyebrow: 'Bookable experiences', title: 'Choose how to live Mykonos.', all: 'All', from: 'from', recommended: 'Recommended',
    allLink: 'All experiences', prev: 'Previous experiences', next: 'Next experiences', filter: 'Filter by type',
    duration: 'Duration', where: 'Where', partner: 'Official source', bookNow: 'Go to the official website', request: 'Check availability',
    requestText: 'Send us the date and number of people: we reply with the partner’s confirmation.',
    name: 'Name', email: 'Email', date: 'Preferred date', people: 'People', message: 'Message', send: 'Send request',
    sent: 'Request sent. We reply within 24 hours.', example: 'Example', soon: 'Coming soon', soonText: 'Visits and tastings are being updated. You will be able to book them here as soon as they are available.', visitSite: 'Visit the website', noResults: 'No experiences match this search.',
    others: 'More experiences', listIntro: 'Things to do in and around Mykonos, picked by our editors, with a direct link for hours and bookings.',
    sponsoredNote: 'Featured partner content',
  },
  news: {
    eyebrow: 'News', title: 'From Mykonos.', all: 'All news', others: 'From the local press', live: 'Updated automatically',
    read: 'min read', guides: 'Guides and stories', listIntro: 'Our editorial guides and the local press headlines, in one place.',
    feedNote: 'Headlines and links from the local press (in Greek). Articles open on the source website.', back: 'All news', related: 'Read next',
    empty: 'No news at the moment.', latest: 'Latest news', source: 'Source',
  },
  events: {
    eyebrow: 'Events', title: "What's on in Mykonos.", all: 'All events', week: 'This week', markets: 'Weekly markets',
    marketsIntro: 'Local markets day by day. Usually 8am to 1pm unless stated otherwise.', today: 'Today', source: 'Source',
    allSponde: 'All areas', allCats: 'All types', empty: 'No events match these filters.', listIntro: 'Concerts, festivals and events in Mykonos, updated daily.',
    info: 'Details and times', verify: 'Dates and programmes can change: always check the source before you go.', upcoming: 'Coming up',
    weekly: 'every week', farmers: "Farmers' market", evening: 'evening', nth: 'Only on certain weeks of the month',
  },
  places: { eyebrow: "The island", title: 'Mykonos and around, place by place.', all: 'All places', explore: 'Explore', listIntro: "Chora, Ano Mera, Ornos, Platis Gialos and Agios Stefanos: the places of the island between the harbour, the beaches and the interior.", xpHere: 'Experiences nearby', evHere: 'Events nearby', marketsHere: 'Weekly market' },
  partners: { label: 'Recommended by Lovemykonos', sub: 'Selected partners', slot: 'Your space here' },
  newsletter: {
    eyebrow: 'The Friday newsletter', title: 'Mykonos this weekend, every Friday.', text: "Events, sea and news picked by our editors, in your language.",
    email: 'Email', ph: 'name@example.com', lang: 'Newsletter language', submit: 'Subscribe', privacy: 'By subscribing you accept the privacy policy. Unsubscribe at any time.',
    invalid: 'Enter a valid email address, for example name@example.com.',
  },
  footer: {
    about: "The guide to the island of Mykonos: experiences, events, news and places from Chora to Delos.",
    colLake: 'Mykonos', colInfo: 'Lovemykonos', about2: 'About', advertise: 'Advertising', contact: 'Contact', privacy: 'Privacy and cookies', credits: 'Photo credits',
    sponsored: 'Sponsored content is always labelled',
  },
  partnerPage: {
    eyebrow: 'For Mykonos businesses', title: "Get chosen by people who love Mykonos.",
    intro: 'Every day Lovemykonos brings visitors and locals looking for things to do in Mykonos. Partner businesses appear where it matters, always labelled and with no banners.',
    offers: [
      { t: 'Experience listing', d: 'Your experience on the portal, in four languages, with enquiries sent straight to you and no commission.' },
      { t: 'Recommended by Lovemykonos', d: 'The heart badge on your listings and a place in the partner strip.' },
      { t: 'Section sponsor', d: 'One sponsor per section and area, for example "Restaurants of the month" in Chora.' },
      { t: 'Friday newsletter', d: 'A dedicated slot in the newsletter, in English, Greek, Italian or German.' },
    ],
    radart: {
      eyebrow: 'Tools for businesses', title: 'Radart: your market data, read clearly.',
      intro: 'Radart is the analysis platform for hotels, restaurants and tourism businesses. It puts the businesses in your area on a map and helps you see how you compare with competitors before deciding on prices, investments and communication.',
      points: [
        { t: 'Area analysis', d: 'Pick a town or an area on the map and see which businesses are there and how they are spread.' },
        { t: 'Competitor comparison', d: 'Put your business next to similar ones and read the differences on a single screen.' },
        { t: 'Seasonality', d: 'The trend across the year, to see when to push and when to prepare the season.' },
        { t: 'Ready-made reports', d: 'Every analysis exports to PDF or CSV.' },
      ],
      note: 'Radart is a project by the same team behind Lovemykonos. It is a separate service from the portal.',
      cta: 'Ask for a demo',
    },
    formTitle: "Let's talk", company: 'Business', phone: 'Phone', interest: "I'm interested in", send: 'Send', sent: "Thank you, we'll be in touch soon.",
  },
  about: {
    title: 'About',
    body: [
      "Lovemykonos is a guide to the island of Mykonos: Chora and Little Venice, the Kato Mili windmills, Ano Mera and the Tourliani monastery, the southern beaches and nearby Delos. It is part of The Love Network, the family of guides started by Lovegarda.",
      "Every day we collect events and dates from the local press and official bodies, feature local businesses and write guides, in four languages, for people who want to truly live Mykonos, in and out of season.",
      'We are neither a public body nor a tourist board: sponsored content is always labelled as such.',
    ],
  },
  privacy: {
    title: 'Privacy and cookies',
    body: [
      'Privacy notice under Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR). Last updated: 1 October 2026.',
      'Data controller: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italy, VAT and tax number 04491740983. For any privacy request, write to info@lovemykonos.eu.',
      'Browsing data: to run the website and protect it from abuse, the hosting server automatically records technical data such as IP address, date and time of the request and browser type. Legal basis: our legitimate interest in the security of the service (Art. 6(1)(f) GDPR).',
      'Newsletter: we process your email address and chosen language to send you the Friday newsletter. Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time through the link in every issue or by writing to info@lovemykonos.eu.',
      'Availability requests for experiences: we process your name, email, date, number of people and message to check availability with the business running the experience. This data is shared only with that business, which processes it as an independent controller. Legal basis: pre-contractual steps at your request (Art. 6(1)(b) GDPR).',
      'Partner enquiries: we process the details of the business and contact person (name, email, phone, message) to answer the commercial enquiry. Legal basis: pre-contractual steps (Art. 6(1)(b) GDPR).',
      'Processors: Cloudflare, Inc. (website hosting), based in the United States. Transfers take place under the safeguards of Articles 44 et seq. GDPR (EU-US Data Privacy Framework or standard contractual clauses). The weather panel queries the Open-Meteo service directly from your browser, which receives your IP address to answer the request. Some links to GetYourGuide and Stay22 are affiliate links: if you book, we earn a commission at no extra cost to you. The Stay22 accommodation map and Google Maps route planning only load when you press the relevant button; from then on the external service receives your IP address and applies its own privacy policy.',
      'Retention: availability and contact requests are kept for 24 months, newsletter data until you withdraw consent, and browsing data only as long as needed for the security of the service.',
      'Cookies: this website uses no profiling or analytics cookies and no third-party tracking tools, and fonts are served from our own server. That is why we do not ask for consent when you open the site.',
      'Your rights: you can request access, rectification, erasure, restriction of processing and data portability, and object to processing (Articles 15-22 GDPR), at any time by writing to info@lovemykonos.eu. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it) or the authority in your country of residence.',
    ],
  },
  credits: { title: 'Photo credits', intro: 'Images come from Wikimedia Commons and are used under their respective licences.' },
  common: { readMore: 'Read', back: 'Back', notFound: 'Page not found', notFoundText: 'The page you are looking for does not exist or has moved.', goHome: 'Back to home', skip: 'Skip to content' },
};

const el: Dict = {
  claim: "Ο οδηγός για το νησί της Μυκόνου",
  nav: { esperienze: 'Εμπειρίες', notizie: 'Νέα', eventi: 'Εκδηλώσεις', mercati: 'Αγορές', localita: 'Τόποι', bike: 'Με ποδήλατο', golf: 'Γκολφ', wedding: 'Γάμος', nightlife: 'Τη νύχτα', partner: 'Γίνετε συνεργάτης' },
  book: 'Κλείστε μια εμπειρία',
  search: 'Αναζήτηση',
  openMenu: 'Άνοιγμα μενού',
  closeMenu: 'Κλείσιμο μενού',
  home: 'Lovemykonos, αρχική',
  hero: {
    eyebrow: "Χώρα, Μικρή Βενετία, Άνω Μερά και Δήλος", a: "Μύκονος,", pre: 'to', words: ['love.', 'live.', 'swim.', 'discover.'],
    sub: "Εκδηλώσεις, εμπειρίες και καθημερινά νέα: τα λευκά σοκάκια της Χώρας, οι ανεμόμυλοι στα Κάτω Μύλοι, οι παραλίες του νότου και το ιερό νησί της Δήλου.",
    cta1: 'Ανακαλύψτε εμπειρίες', cta2: "Οι εκδηλώσεις της εβδομάδας", images: 'Εικόνες',
  },
  form: { what: 'Τι', whatPh: 'Εμπειρίες, τόποι, εκδηλώσεις', where: 'Πού', wherePh: "Όλο το νησί", when: 'Πότε', whenPh: 'Επιλέξτε ημερομηνία', who: 'Ποιοι', whoVal: '2 άτομα' },
  oggi: {
    title: 'Σήμερα στη Μύκονο', updated: 'Ενημέρωση στις', meteo: 'Καιρός', wind: 'Άνεμος', knots: 'χλμ/ώ',
    ferries: 'Πλοία', ferriesOk: 'Καμία ανακοίνωση', ferriesOne: '1 ενεργή ανακοίνωση', ferriesWarn: 'ενεργές ανακοινώσεις', level: 'Στάθμη λίμνης', levelAt: 'μέτρηση στις',
  },
  xp: {
    eyebrow: 'Εμπειρίες για κράτηση', title: 'Διαλέξτε πώς θα ζήσετε τη Μύκονο.', all: 'Όλα', from: 'από', recommended: 'Προτεινόμενα',
    allLink: 'Όλες οι εμπειρίες', prev: 'Προηγούμενες εμπειρίες', next: 'Επόμενες εμπειρίες', filter: 'Φιλτράρισμα ανά είδος',
    duration: 'Διάρκεια', where: 'Πού', partner: 'Επίσημη πηγή', bookNow: 'Μετάβαση στον επίσημο ιστότοπο', request: 'Ελέγξτε διαθεσιμότητα',
    requestText: 'Στείλτε μας ημερομηνία και αριθμό ατόμων: απαντάμε με την επιβεβαίωση του συνεργάτη.',
    name: 'Όνομα', email: 'Email', date: 'Προτιμώμενη ημερομηνία', people: 'Άτομα', message: 'Μήνυμα', send: 'Αποστολή αιτήματος',
    sent: 'Το αίτημα στάλθηκε. Απαντάμε μέσα σε 24 ώρες.', example: 'Παράδειγμα', soon: 'Σύντομα', soonText: 'Οι επισκέψεις και οι γευσιγνωσίες ενημερώνονται. Θα μπορείτε να τις κλείσετε εδώ μόλις είναι διαθέσιμες.', visitSite: 'Επισκεφθείτε τον ιστότοπο', noResults: 'Καμία εμπειρία δεν ταιριάζει σε αυτή την αναζήτηση.',
    others: 'Περισσότερες εμπειρίες', listIntro: 'Τι να κάνετε στη Μύκονο και γύρω του, επιλογές της σύνταξης, με απευθείας σύνδεσμο για ωράριο και κρατήσεις.',
    sponsoredNote: 'Προβεβλημένο περιεχόμενο συνεργάτη',
  },
  news: {
    eyebrow: 'Νέα', title: 'Από τη Μύκονο.', all: 'Όλα τα νέα', others: 'Από τον τοπικό Τύπο', live: 'Αυτόματη ενημέρωση',
    read: 'λεπτά ανάγνωσης', guides: 'Οδηγοί και ιστορίες', listIntro: 'Οι οδηγοί της σύνταξης και οι τίτλοι του τοπικού Τύπου, σε ένα σημείο.',
    feedNote: 'Τίτλοι και σύνδεσμοι από τον τοπικό Τύπο. Τα άρθρα ανοίγουν στον ιστότοπο της πηγής.', back: 'Όλα τα νέα', related: 'Διαβάστε επίσης',
    empty: 'Δεν υπάρχουν νέα αυτή τη στιγμή.', latest: 'Τελευταία νέα', source: 'Πηγή',
  },
  events: {
    eyebrow: 'Εκδηλώσεις', title: "Τι γίνεται στη Μύκονο.", all: 'Όλες οι εκδηλώσεις', week: 'Αυτή την εβδομάδα', markets: 'Εβδομαδιαίες αγορές',
    marketsIntro: 'Οι τοπικές αγορές μέρα με τη μέρα. Συνήθως 8:00 έως 13:00, εκτός αν αναφέρεται διαφορετικά.', today: 'Σήμερα', source: 'Πηγή',
    allSponde: 'Όλες οι περιοχές', allCats: 'Όλα τα είδη', empty: 'Καμία εκδήλωση δεν ταιριάζει σε αυτά τα φίλτρα.', listIntro: 'Συναυλίες, φεστιβάλ και εκδηλώσεις στη Μύκονο, με καθημερινή ενημέρωση.',
    info: 'Λεπτομέρειες και ώρες', verify: 'Ημερομηνίες και προγράμματα μπορεί να αλλάξουν: ελέγχετε πάντα την πηγή πριν πάτε.', upcoming: 'Προσεχώς',
    weekly: 'κάθε εβδομάδα', farmers: "Λαϊκή αγορά", evening: 'βράδυ', nth: 'Μόνο ορισμένες εβδομάδες του μήνα',
  },
  places: { eyebrow: "Το νησί", title: 'Η Μύκονος και τα γύρω, τόπο προς τόπο.', all: 'Όλοι οι τόποι', explore: 'Εξερευνήστε', listIntro: "Χώρα, Άνω Μερά, Ορνός, Πλατύς Γιαλός και Άγιος Στέφανος: οι τόποι του νησιού ανάμεσα στο λιμάνι, τις παραλίες και την ενδοχώρα.", xpHere: 'Εμπειρίες κοντά', evHere: 'Εκδηλώσεις κοντά', marketsHere: 'Εβδομαδιαία αγορά' },
  partners: { label: 'Προτείνεται από το Lovemykonos', sub: 'Επιλεγμένοι συνεργάτες', slot: 'Ο χώρος σας εδώ' },
  newsletter: {
    eyebrow: 'Το newsletter της Παρασκευής', title: 'Η Μύκονος αυτό το Σαββατοκύριακο, κάθε Παρασκευή.', text: "Εκδηλώσεις, θάλασσα και νέα από τη σύνταξη, στη γλώσσα σας.",
    email: 'Email', ph: 'name@example.com', lang: 'Γλώσσα newsletter', submit: 'Εγγραφή', privacy: 'Με την εγγραφή αποδέχεστε την πολιτική απορρήτου. Διαγραφή οποιαδήποτε στιγμή.',
    invalid: 'Εισαγάγετε έγκυρη διεύθυνση email, για παράδειγμα name@example.com.',
  },
  footer: {
    about: "Ο οδηγός για το νησί της Μυκόνου: εμπειρίες, εκδηλώσεις, νέα και τόποι από τη Χώρα ως τη Δήλο.",
    colLake: 'Μύκονος', colInfo: 'Lovemykonos', about2: 'Ποιοι είμαστε', advertise: 'Διαφήμιση', contact: 'Επικοινωνία', privacy: 'Απόρρητο και cookies', credits: 'Πηγές φωτογραφιών',
    sponsored: 'Το χορηγούμενο περιεχόμενο επισημαίνεται πάντα',
  },
  partnerPage: {
    eyebrow: 'Για τις επιχειρήσεις της Μυκόνου', title: "Γίνετε η επιλογή όσων αγαπούν τη Μύκονο.",
    intro: 'Κάθε μέρα το Lovemykonos φέρνει επισκέπτες και κατοίκους που ψάχνουν τι να κάνουν στη Μύκονο. Οι συνεργαζόμενες επιχειρήσεις εμφανίζονται εκεί που μετράει, πάντα με επισήμανση και χωρίς banner.',
    offers: [
      { t: 'Καταχώριση εμπειρίας', d: 'Η εμπειρία σας στην πύλη, σε πολλές γλώσσες, με τα αιτήματα να έρχονται απευθείας σε εσάς και χωρίς προμήθεια.' },
      { t: 'Προτείνεται από το Lovemykonos', d: 'Το σήμα με την καρδιά στις καταχωρίσεις σας και μια θέση στη λωρίδα των συνεργατών.' },
      { t: 'Χορηγός ενότητας', d: 'Ένας χορηγός ανά ενότητα και περιοχή, για παράδειγμα "Τα εστιατόρια του μήνα" στη Χώρα.' },
      { t: 'Newsletter της Παρασκευής', d: 'Ένας αποκλειστικός χώρος στο newsletter, σε κάθε γλώσσα της πύλης.' },
    ],
    radart: {
      eyebrow: 'Εργαλεία για επιχειρήσεις', title: 'Radart: τα δεδομένα της αγοράς σας, καθαρά.',
      intro: 'Το Radart είναι η πλατφόρμα ανάλυσης για ξενοδοχεία, εστιατόρια και τουριστικές επιχειρήσεις. Τοποθετεί στον χάρτη τις επιχειρήσεις της περιοχής σας και σας βοηθά να συγκριθείτε με τους ανταγωνιστές πριν αποφασίσετε για τιμές, επενδύσεις και επικοινωνία.',
      points: [
        { t: 'Ανάλυση περιοχής', d: 'Επιλέξτε έναν τόπο ή μια περιοχή στον χάρτη και δείτε ποιες επιχειρήσεις υπάρχουν και πώς κατανέμονται.' },
        { t: 'Σύγκριση με ανταγωνιστές', d: 'Βάλτε την επιχείρησή σας δίπλα σε παρόμοιες και δείτε τις διαφορές σε μία οθόνη.' },
        { t: 'Εποχικότητα', d: 'Η πορεία μέσα στη χρονιά, για να δείτε πότε να επιταχύνετε και πότε να προετοιμάσετε τη σεζόν.' },
        { t: 'Έτοιμες αναφορές', d: 'Κάθε ανάλυση εξάγεται σε PDF ή CSV.' },
      ],
      note: 'Το Radart είναι έργο της ίδιας ομάδας του Lovemykonos. Είναι υπηρεσία ξεχωριστή από την πύλη.',
      cta: 'Ζητήστε επίδειξη',
    },
    formTitle: "Ας μιλήσουμε", company: 'Επιχείρηση', phone: 'Τηλέφωνο', interest: "Με ενδιαφέρει", send: 'Αποστολή', sent: "Ευχαριστούμε, θα επικοινωνήσουμε σύντομα.",
  },
  about: {
    title: 'Ποιοι είμαστε',
    body: [
      "Το Lovemykonos είναι ένας οδηγός για το νησί της Μυκόνου: η Χώρα και η Μικρή Βενετία, οι ανεμόμυλοι στα Κάτω Μύλοι, η Άνω Μερά με τη μονή της Παναγίας Τουρλιανής, οι παραλίες του νότου και η κοντινή Δήλος. Ανήκει στο The Love Network, το δίκτυο οδηγών που ξεκίνησε το Lovegarda.",
      "Κάθε μέρα συγκεντρώνουμε εκδηλώσεις και ραντεβού από τον τοπικό Τύπο και τους επίσημους φορείς, παρουσιάζουμε επιχειρήσεις του νησιού και γράφουμε οδηγούς σε τέσσερις γλώσσες για όσους θέλουν να ζήσουν πραγματικά τη Μύκονο, μέσα και έξω από τη σεζόν.",
      'Δεν είμαστε δημόσιος φορέας ούτε οργανισμός τουρισμού: το χορηγούμενο περιεχόμενο επισημαίνεται πάντα ως τέτοιο.',
    ],
  },
  privacy: {
    title: 'Απόρρητο και cookies',
    body: [
      'Ενημέρωση για το απόρρητο σύμφωνα με τα άρθρα 13 και 14 του Κανονισμού (ΕΕ) 2016/679 (ΓΚΠΔ). Τελευταία ενημέρωση: 1 Οκτωβρίου 2026.',
      'Υπεύθυνος επεξεργασίας: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Ιταλία, ΑΦΜ 04491740983. Για κάθε αίτημα σχετικά με το απόρρητο, γράψτε στο info@lovemykonos.eu.',
      'Δεδομένα περιήγησης: για τη λειτουργία του ιστότοπου και την προστασία του από καταχρήσεις, ο διακομιστής φιλοξενίας καταγράφει αυτόματα τεχνικά δεδομένα όπως διεύθυνση IP, ημερομηνία και ώρα του αιτήματος και τύπο προγράμματος περιήγησης. Νομική βάση: το έννομο συμφέρον μας για την ασφάλεια της υπηρεσίας (άρθρο 6 παρ. 1 στ. στ ΓΚΠΔ).',
      'Newsletter: επεξεργαζόμαστε τη διεύθυνση email και τη γλώσσα που επιλέξατε για να σας στέλνουμε το newsletter της Παρασκευής. Νομική βάση: η συγκατάθεσή σας (άρθρο 6 παρ. 1 στ. α ΓΚΠΔ), την οποία μπορείτε να ανακαλέσετε οποιαδήποτε στιγμή μέσω του συνδέσμου σε κάθε τεύχος ή γράφοντας στο info@lovemykonos.eu.',
      'Αιτήματα διαθεσιμότητας για εμπειρίες: επεξεργαζόμαστε όνομα, email, ημερομηνία, αριθμό ατόμων και μήνυμα για να ελέγξουμε τη διαθεσιμότητα με την επιχείρηση που διοργανώνει την εμπειρία. Τα δεδομένα κοινοποιούνται μόνο σε αυτή την επιχείρηση, η οποία τα επεξεργάζεται ως αυτοτελής υπεύθυνος. Νομική βάση: προσυμβατικά μέτρα κατόπιν αιτήματός σας (άρθρο 6 παρ. 1 στ. β ΓΚΠΔ).',
      'Αιτήματα συνεργασίας: επεξεργαζόμαστε τα στοιχεία της επιχείρησης και του υπεύθυνου επικοινωνίας (όνομα, email, τηλέφωνο, μήνυμα) για να απαντήσουμε στο εμπορικό αίτημα. Νομική βάση: προσυμβατικά μέτρα (άρθρο 6 παρ. 1 στ. β ΓΚΠΔ).',
      'Εκτελούντες την επεξεργασία: Cloudflare, Inc. (φιλοξενία ιστότοπου), με έδρα τις Ηνωμένες Πολιτείες. Οι διαβιβάσεις γίνονται με τις εγγυήσεις των άρθρων 44 επ. ΓΚΠΔ (EU-US Data Privacy Framework ή τυποποιημένες συμβατικές ρήτρες). Ο πίνακας καιρού ρωτά την υπηρεσία Open-Meteo απευθείας από το πρόγραμμα περιήγησής σας, η οποία λαμβάνει τη διεύθυνση IP σας για να απαντήσει. Ορισμένοι σύνδεσμοι προς GetYourGuide και Stay22 είναι σύνδεσμοι συνεργατών: αν κάνετε κράτηση, λαμβάνουμε προμήθεια χωρίς επιπλέον κόστος για εσάς. Ο χάρτης καταλυμάτων Stay22 και ο σχεδιασμός διαδρομής Google Maps φορτώνουν μόνο όταν πατήσετε το σχετικό κουμπί· από εκεί και πέρα η εξωτερική υπηρεσία λαμβάνει τη διεύθυνση IP σας και εφαρμόζει τη δική της πολιτική απορρήτου.',
      'Διατήρηση: τα αιτήματα διαθεσιμότητας και επικοινωνίας διατηρούνται 24 μήνες, τα δεδομένα του newsletter έως την ανάκληση της συγκατάθεσης και τα δεδομένα περιήγησης μόνο όσο χρειάζεται για την ασφάλεια της υπηρεσίας.',
      'Cookies: ο ιστότοπος δεν χρησιμοποιεί cookies προφίλ ή ανάλυσης ούτε εργαλεία παρακολούθησης τρίτων, και οι γραμματοσειρές φορτώνονται από τον δικό μας διακομιστή. Γι αυτό δεν ζητάμε συγκατάθεση όταν ανοίγετε τον ιστότοπο.',
      'Τα δικαιώματά σας: μπορείτε να ζητήσετε πρόσβαση, διόρθωση, διαγραφή, περιορισμό της επεξεργασίας και φορητότητα των δεδομένων, και να αντιταχθείτε στην επεξεργασία (άρθρα 15-22 ΓΚΠΔ), οποιαδήποτε στιγμή γράφοντας στο info@lovemykonos.eu. Έχετε επίσης δικαίωμα καταγγελίας στην ιταλική αρχή προστασίας δεδομένων (Garante per la protezione dei dati personali, www.garanteprivacy.it) ή στην αρχή της χώρας διαμονής σας.',
    ],
  },
  credits: { title: 'Πηγές φωτογραφιών', intro: 'Οι εικόνες προέρχονται από το Wikimedia Commons και χρησιμοποιούνται σύμφωνα με τις αντίστοιχες άδειες.' },
  common: { readMore: 'Ανάγνωση', back: 'Πίσω', notFound: 'Η σελίδα δεν βρέθηκε', notFoundText: 'Η σελίδα που ψάχνετε δεν υπάρχει ή έχει μετακινηθεί.', goHome: 'Επιστροφή στην αρχική', skip: 'Μετάβαση στο περιεχόμενο' },
};

const es: Dict = {
  claim: 'The guide to Mykonos',
  nav: { esperienze: 'Experiencias', notizie: 'Noticias', eventi: 'Eventos', mercati: 'Mercados', localita: 'Lugares', bike: 'En bici', golf: 'Golf', wedding: 'Bodas', nightlife: 'De noche', partner: 'Hazte partner' },
  book: 'Reserva una experiencia',
  search: 'Buscar',
  openMenu: 'Abrir el menú',
  closeMenu: 'Cerrar el menú',
  home: 'Lovemykonos, portada',
  hero: {
    eyebrow: 'Forte, Pietrasanta, the Apuan Alps and Viareggio', a: 'Forte,', pre: 'a', words: ['amar.', 'vivir.', 'nadar.', 'descubrir.'],
    sub: 'Events, experiences and daily news: the Mykonos beach, the pier and the Apuan Alps behind.',
    cta1: 'Descubre las experiencias', cta2: "Eventos de la semana", images: 'Imágenes',
  },
  form: { what: 'Qué', whatPh: 'Experiencias, lugares, eventos', where: 'Dónde', wherePh: 'All of Mykonos', when: 'Cuándo', whenPh: 'Elige la fecha', who: 'Quién', whoVal: '2 personas' },
  oggi: {
    title: 'Hoy en Mykonos', updated: 'Actualizado a las', meteo: 'Tiempo', wind: 'Viento', knots: 'km/h',
    ferries: 'Ferris', ferriesOk: 'Sin avisos', ferriesOne: '1 aviso activo', ferriesWarn: 'avisos activos', level: 'Nivel del lago', levelAt: 'medido el',
  },
  xp: {
    eyebrow: 'Experiencias reservables', title: 'Elige cómo vivir Mykonos.', all: 'Todas', from: 'de', recommended: 'Recomendado',
    allLink: 'Todas las experiencias', prev: 'Experiencias anteriores', next: 'Experiencias siguientes', filter: 'Filtrar por tipo',
    duration: 'Duración', where: 'Dónde', partner: 'Fuente oficial', bookNow: 'Ir a la web oficial', request: 'Consulta disponibilidad',
    requestText: 'Escríbenos la fecha y el número de personas: te respondemos con la confirmación del partner.',
    name: 'Nombre', email: 'Email', date: 'Fecha preferida', people: 'Personas', message: 'Mensaje', send: 'Enviar la solicitud',
    sent: 'Solicitud enviada. Te respondemos en 24 horas.', example: 'Ejemplo', soon: 'Próximamente', soonText: 'Las visitas y degustaciones se están actualizando. Podrás reservarlas aquí en cuanto estén disponibles.', visitSite: 'Visita la web', noResults: 'Ninguna experiencia coincide con esta búsqueda.',
    others: 'Más experiencias', listIntro: 'Qué hacer en Mykonos y alrededores, elegido por la redacción, con enlace directo a horarios y reservas.',
    sponsoredNote: 'Contenido destacado de un partner',
  },
  news: {
    eyebrow: 'Noticias', title: 'Desde Mykonos.', all: 'Todas las noticias', others: 'De la prensa local', live: 'Actualizado automáticamente',
    read: 'min de lectura', guides: 'Guías y relatos', listIntro: 'Las guías de la redacción y los titulares de la prensa local, en un solo lugar.',
    feedNote: 'Titulares y enlaces de la prensa local. Los artículos se abren en la web de la fuente.', back: 'Todas las noticias', related: 'Lee también',
    empty: 'No hay noticias por ahora.', latest: 'Últimas noticias', source: 'Fuente',
  },
  events: {
    eyebrow: 'Eventos', title: "Qué pasa en Mykonos.", all: 'Todos los eventos', week: 'Esta semana', markets: 'Mercados semanales',
    marketsIntro: 'Los mercados de la zona día a día. Horario orientativo de 8 a 13 h, salvo indicación.', today: 'Hoy', source: 'Fuente',
    allSponde: 'Todas las zonas', allCats: 'Todos los tipos', empty: 'Ningún evento coincide con estos filtros.', listIntro: 'Conciertos, fiestas y eventos en Mykonos y Mykonos, actualizados cada día.',
    info: 'Detalles y horarios', verify: 'Fechas y programas pueden cambiar: consulta siempre la fuente antes de ir.', upcoming: 'Próximamente',
    weekly: 'cada semana', farmers: "Mercado de agricultores", evening: 'por la tarde', nth: 'Solo algunas semanas del mes',
  },
  places: { eyebrow: 'El mar', title: 'Mykonos y alrededores, lugar a lugar.', all: 'Todos los lugares', explore: 'Explora', listIntro: 'Mykonos, Pietrasanta, Seravezza and Viareggio: the places of Mykonos between the sea and the Apuan Alps.', xpHere: 'Experiencias cerca', evHere: 'Eventos cerca', marketsHere: 'Mercado semanal' },
  partners: { label: 'Recomendado por Lovemykonos', sub: 'Partners seleccionados', slot: 'Tu espacio aquí' },
  newsletter: {
    eyebrow: 'La newsletter del viernes', title: 'Mykonos este fin de semana, cada viernes.', text: 'Eventos, mar y noticias elegidos por la redacción, en tu idioma.',
    email: 'Email', ph: 'nombre@ejemplo.com', lang: 'Idioma de la newsletter', submit: 'Suscríbete', privacy: 'Al suscribirte aceptas la política de privacidad. Puedes darte de baja cuando quieras.',
    invalid: 'Introduce una dirección de email válida, por ejemplo nombre@ejemplo.com.',
  },
  footer: {
    about: 'The guide to Mykonos: experiences, events, news and places between the sea and the Apuan Alps.',
    colLake: 'Mykonos', colInfo: 'Lovemykonos', about2: 'Quiénes somos', advertise: 'Publicidad', contact: 'Contacto', privacy: 'Privacidad y cookies', credits: 'Créditos de las fotos',
    sponsored: 'El contenido patrocinado siempre está señalado',
  },
  partnerPage: {
    eyebrow: 'Para las empresas de Mykonos', title: 'Que te elija quien ama Mykonos.',
    intro: 'Cada día Lovemykonos reúne a visitantes y residentes que buscan qué hacer en Mykonos. Las empresas partner aparecen donde cuenta, siempre señaladas y sin banners.',
    offers: [
      { t: 'Ficha de experiencia', d: 'Tu experiencia en el portal, en cuatro idiomas, con las solicitudes directamente a ti y sin comisiones.' },
      { t: 'Recomendado por Lovemykonos', d: 'El sello del corazón en tus fichas y un lugar en la franja de partners.' },
      { t: 'Patrocinador de sección', d: 'Un patrocinador por sección y zona, por ejemplo .' },
      { t: 'Newsletter del viernes', d: 'Un espacio dedicado en la newsletter, en inglés, español, italiano o alemán.' },
    ],
    radart: {
      eyebrow: 'Herramientas para empresas', title: 'Radart: los datos de tu mercado, fáciles de leer.',
      intro: 'Radart es la plataforma de análisis para hoteles, restaurantes y empresas turísticas. Sitúa en el mapa los negocios de tu zona y te ayuda a ver cómo te comparas con la competencia antes de decidir precios, inversiones y comunicación.',
      points: [
        { t: 'Análisis de zona', d: 'Elige un municipio o una zona en el mapa y mira qué negocios hay y cómo se distribuyen.' },
        { t: 'Comparativa con la competencia', d: 'Pon tu negocio junto a otros similares y lee las diferencias en una sola pantalla.' },
        { t: 'Estacionalidad', d: 'La tendencia a lo largo del año, para ver cuándo apretar y cuándo preparar la temporada.' },
        { t: 'Informes listos', d: 'Cada análisis se exporta en PDF o CSV.' },
      ],
      note: 'Radart es un proyecto del mismo equipo de Lovemykonos. Es un servicio independiente del portal.',
      cta: 'Pide una demo',
    },
    formTitle: "Hablemos", company: 'Empresa', phone: 'Teléfono', interest: "Me interesa", send: 'Enviar', sent: "Gracias, te contactaremos pronto.",
  },
  about: {
    title: 'Quiénes somos',
    body: [
      'Lovemykonos is a guide to Mykonos and Mykonos, from Pietrasanta to Viareggio and up into the Apuan Alps. It is part of the Lovegarda network, the Lake Garda portal.',
      'Every day we collect festivals, markets and events from the official municipal and tourist board websites, feature local businesses and write guides for people who want to truly live Mykonos.',
      'No somos un organismo público ni una oficina de turismo: el contenido patrocinado siempre está señalado como tal.',
    ],
  },
  privacy: {
    title: 'Privacidad y cookies',
    body: [
      'Información sobre privacidad conforme a los artículos 13 y 14 del Reglamento (UE) 2016/679 (RGPD). Última actualización: 1 de octubre de 2026.',
      'Responsable del tratamiento: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italia, NIF/IVA 04491740983. Para cualquier solicitud sobre privacidad, escribe a info@lovemykonos.eu.',
      'Datos de navegación: para hacer funcionar la web y protegerla de abusos, el servidor de alojamiento registra automáticamente datos técnicos como la dirección IP, la fecha y hora de la solicitud y el tipo de navegador. Base jurídica: nuestro interés legítimo en la seguridad del servicio (art. 6.1.f RGPD).',
      'Newsletter: tratamos tu dirección de email y el idioma elegido para enviarte la newsletter del viernes. Base jurídica: tu consentimiento (art. 6.1.a RGPD), que puedes retirar en cualquier momento con el enlace de cada envío o escribiendo a info@lovemykonos.eu.',
      'Solicitudes de disponibilidad de experiencias: tratamos tu nombre, email, fecha, número de personas y mensaje para comprobar la disponibilidad con la empresa que organiza la experiencia. Estos datos solo se comparten con esa empresa, que los trata como responsable independiente. Base jurídica: medidas precontractuales a petición tuya (art. 6.1.b RGPD).',
      'Solicitudes de partners: tratamos los datos de la empresa y de la persona de contacto (nombre, email, teléfono, mensaje) para responder a la consulta comercial. Base jurídica: medidas precontractuales (art. 6.1.b RGPD).',
      'Encargados del tratamiento: Cloudflare, Inc. (alojamiento de la web), con sede en Estados Unidos. Las transferencias se realizan con las garantías de los artículos 44 y siguientes del RGPD (EU-US Data Privacy Framework o cláusulas contractuales tipo). El panel del tiempo consulta el servicio Open-Meteo directamente desde tu navegador, que recibe tu dirección IP para responder. Algunos enlaces a GetYourGuide y Stay22 son de afiliación: si reservas, recibimos una comisión sin coste adicional para ti. El mapa de alojamientos de Stay22 y las rutas de Google Maps solo se cargan cuando pulsas el botón correspondiente; a partir de ese momento el servicio externo recibe tu dirección IP y aplica su propia política de privacidad.',
      'Conservación: las solicitudes de disponibilidad y contacto se conservan 24 meses, los datos de la newsletter hasta que retires el consentimiento y los datos de navegación solo el tiempo necesario para la seguridad del servicio.',
      'Cookies: esta web no usa cookies de perfilado ni de analítica ni herramientas de seguimiento de terceros, y las fuentes se sirven desde nuestro propio servidor. Por eso no pedimos el consentimiento al abrir la web.',
      'Tus derechos: puedes solicitar el acceso, la rectificación, la supresión, la limitación del tratamiento y la portabilidad de los datos, y oponerte al tratamiento (artículos 15-22 RGPD), en cualquier momento escribiendo a info@lovemykonos.eu. También tienes derecho a presentar una reclamación ante la autoridad italiana de protección de datos (Garante per la protezione dei dati personali, www.garanteprivacy.it) o ante la autoridad de tu país de residencia, como la Agencia Española de Protección de Datos.',
    ],
  },
  credits: { title: 'Créditos de las fotos', intro: 'Las imágenes proceden de Wikimedia Commons y se usan según sus respectivas licencias.' },
  common: { readMore: 'Leer', back: 'Volver', notFound: 'Página no encontrada', notFoundText: 'La página que buscas no existe o se ha movido.', goHome: 'Volver a la portada', skip: 'Ir al contenido' },
};

export const UI: Record<Lang, Dict> = { it, de, en, es, el };
export const t = (lang: Lang) => UI[lang];

export const ART_CATS: Record<string, Record<Lang, string>> = {
  guide: { it: 'Guide', de: 'Reiseführer', en: 'Guides', es: 'Guías', el: 'Οδηγοί' },
  enogastronomia: { it: 'Enogastronomia', de: 'Essen und Wein', en: 'Food and wine', es: 'Gastronomía', el: 'Γαστρονομία' },
  cultura: { it: 'Cultura', de: 'Kultur', en: 'Culture', es: 'Cultura', el: 'Πολιτισμός' },
  natura: { it: 'Natura', de: 'Natur', en: 'Nature', es: 'Naturaleza', el: 'Φύση' },
  eventi: { it: 'Eventi', de: 'Veranstaltungen', en: 'Events', es: 'Eventos', el: 'Εκδηλώσεις' },
  notizie: { it: 'Notizie', de: 'News', en: 'News', es: 'Noticias', el: 'Νέα' },
};
export const artCat = (c: string, lang: Lang) => ART_CATS[c]?.[lang] ?? c.replace(/-/g, ' ');

/** Titoli e descrizioni pensati per i motori di ricerca (pagine elenco e località) */
export const SEO: Record<string, Record<Lang, { t: string; d: string }>> = {
  mercati: {
    en: { t: "Markets and local produce in Mykonos", d: "The Christmas markets of Chora and Ano Mera, island produce and where to find it in winter." },
    el: { t: "Αγορές και τοπικά προϊόντα στη Μύκονο", d: "Οι χριστουγεννιάτικες αγορές της Χώρας και της Άνω Μεράς, τα προϊόντα του νησιού και πού θα τα βρείτε τον χειμώνα." },
    it: { t: "Mercatini e prodotti locali a Mykonos", d: "I mercatini di Natale di Chora e Ano Mera, i prodotti dell'isola e dove trovarli d'inverno." },
    de: { t: "Märkte und lokale Produkte auf Mykonos", d: "Die Weihnachtsmärkte von Chora und Ano Mera, die Produkte der Insel und wo man sie im Winter findet." },
  },
  esperienze: {
    en: { t: "Things to do in Mykonos", d: "Delos, Little Venice and the Kato Mili windmills, Paraportiani, Armenistis lighthouse, Tourliani monastery and the archaeological museum: things to do in Mykonos." },
    el: { t: "Τι να κάνετε στη Μύκονο", d: "Δήλος, Μικρή Βενετία και Κάτω Μύλοι, Παραπορτιανή, φάρος του Αρμενιστή, μονή Τουρλιανής και αρχαιολογικό μουσείο: τι να κάνετε στη Μύκονο." },
    it: { t: "Cosa fare a Mykonos", d: "Delos, Little Venice e i mulini di Kato Mili, la Paraportiani, il faro di Armenistis, il monastero di Tourliani e il museo archeologico: le cose da fare a Mykonos." },
    de: { t: "Erlebnisse auf Mykonos", d: "Delos, Little Venice und die Windmühlen von Kato Mili, die Paraportiani, der Leuchtturm Armenistis, das Kloster Tourliani und das Archäologische Museum: Erlebnisse auf Mykonos." },
  },
  notizie: {
    en: { t: "Mykonos news", d: "News from the island of Mykonos from the local press, updated every day: events, ferries, sea and what is on." },
    el: { t: "Νέα από τη Μύκονο", d: "Τα νέα του νησιού της Μυκόνου από τον τοπικό Τύπο, με καθημερινή ενημέρωση: εκδηλώσεις, πλοία, θάλασσα και ραντεβού." },
    it: { t: "Notizie da Mykonos", d: "Le notizie dell'isola di Mykonos dalla stampa locale, aggiornate ogni giorno: eventi, traghetti, mare e appuntamenti." },
    de: { t: "Nachrichten aus Mykonos", d: "Aktuelle Nachrichten von der Insel Mykonos aus den lokalen Medien, täglich aktualisiert: Veranstaltungen, Fähren, Meer und Termine." },
  },
  eventi: {
    en: { t: "Mykonos events", d: "The events calendar for Mykonos: Christmas in Chora and Ano Mera, concerts, cinema and Epiphany, updated every day." },
    el: { t: "Εκδηλώσεις στη Μύκονο", d: "Το ημερολόγιο εκδηλώσεων της Μυκόνου: Χριστούγεννα στη Χώρα και την Άνω Μερά, συναυλίες, σινεμά και Θεοφάνια, με καθημερινή ενημέρωση." },
    it: { t: "Eventi a Mykonos", d: "Il calendario degli eventi a Mykonos: il Natale a Chora e Ano Mera, concerti, cinema e Teofania, aggiornato ogni giorno." },
    de: { t: "Veranstaltungen auf Mykonos", d: "Der Veranstaltungskalender für Mykonos: Weihnachten in Chora und Ano Mera, Konzerte, Kino und Theophanie, täglich aktualisiert." },
  },
  localita: {
    en: { t: "Mykonos: what to see", d: "Chora, Ano Mera, Ornos, Platis Gialos and Agios Stefanos: what to see on the island, with upcoming events." },
    el: { t: "Μύκονος: τι να δείτε", d: "Χώρα, Άνω Μερά, Ορνός, Πλατύς Γιαλός και Άγιος Στέφανος: τι να δείτε στο νησί, με τις επόμενες εκδηλώσεις." },
    it: { t: "Mykonos: cosa vedere", d: "Chora, Ano Mera, Ornos, Platis Gialos e Agios Stefanos: cosa vedere sull'isola, con gli eventi in programma." },
    de: { t: "Mykonos: Sehenswertes", d: "Chora, Ano Mera, Ornos, Platis Gialos und Agios Stefanos: Sehenswertes auf der Insel, mit aktuellen Veranstaltungen." },
  },
  bike: {
    en: { t: "Mykonos by bike: routes, GPX and QR", d: "From Chora to Ornos and Platis Gialos, the climb to Armenistis lighthouse and the road to Ano Mera and Kalafatis: bike routes with outline, profile and GPX track." },
    el: { t: "Μύκονος με ποδήλατο: διαδρομές, GPX και QR", d: "Από τη Χώρα στον Ορνό και τον Πλατύ Γιαλό, η ανάβαση στον φάρο του Αρμενιστή και ο δρόμος για την Άνω Μερά και τον Καλαφάτη: διαδρομές με σχέδιο, προφίλ και ίχνος GPX." },
    it: { t: "Mykonos in bici: percorsi, GPX e QR", d: "Da Chora a Ornos e Platis Gialos, la salita al faro di Armenistis e la strada per Ano Mera e Kalafatis: percorsi in bici con tracciato, profilo e traccia GPX." },
    de: { t: "Mykonos mit dem Rad: Routen, GPX und QR", d: "Von Chora nach Ornos und Platis Gialos, der Anstieg zum Leuchtturm Armenistis und die Straße nach Ano Mera und Kalafatis: Radrouten mit Verlauf, Profil und GPX-Track." },
  },
  partner: {
    en: { t: "Become a Lovemykonos partner", d: "Hotels, restaurants, rentals and operators in Mykonos: a listing in four languages with a direct link to your own booking, no commissions." },
    el: { t: "Γίνετε συνεργάτης του Lovemykonos", d: "Ξενοδοχεία, εστιατόρια, ενοικιάσεις και επιχειρήσεις του νησιού: μια καταχώριση σε τέσσερις γλώσσες με απευθείας σύνδεσμο στην κράτησή σας, χωρίς προμήθειες." },
    it: { t: "Diventa partner di Lovemykonos", d: "Hotel, ristoranti, noleggi e operatori dell'isola: una scheda in quattro lingue con link diretto alla vostra prenotazione, senza commissioni." },
    de: { t: "Partner von Lovemykonos werden", d: "Hotels, Restaurants, Verleihe und Anbieter auf Mykonos: ein Eintrag in vier Sprachen mit direktem Link zu Ihrer Buchung, ohne Provisionen." },
  },
};
export const PLACE_SEO: Record<Lang, (name: string) => string> = {
  it: (n) => `${n}: cosa vedere ed eventi`,
  de: (n) => `${n}: Sehenswertes und Events`,
  en: (n) => `${n}: what to see and events`,
  es: (n) => `${n}: qué ver y eventos`,
  el: (n) => `${n}: τι να δείτε και εκδηλώσεις`,
};
export const PLACE_DESC: Record<Lang, (name: string, tag: string) => string> = {
  it: (n, tg) => `${n}. ${tg}: cosa vedere ed eventi in programma, aggiornati ogni giorno.`,
  de: (n, tg) => `${n}. ${tg}: Sehenswertes und aktuelle Veranstaltungen, täglich aktualisiert.`,
  en: (n, tg) => `${n}. ${tg}: what to see and upcoming events, updated every day.`,
  es: (n, tg) => `${n}. ${tg}: qué ver y próximos eventos, actualizados cada día.`,
  el: (n, tg) => `${n}. ${tg}: τι να δείτε και οι επόμενες εκδηλώσεις, με καθημερινή ενημέρωση.`,
};
