import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'costa' | 'nord';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['costa', 'nord'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  costa: { label: {"it": "Chora e il sud", "de": "Chora und der Süden", "en": "Chora and the south", "el": "Η Χώρα και ο νότος"}, claim: {"it": "Dal porto alle spiagge", "de": "Vom Hafen zu den Stränden", "en": "From the harbour to the beaches", "el": "Από το λιμάνι στις παραλίες"}, intro: {"it": "Strade brevi da Chora verso Ornos e Platis Gialos, sulla costa riparata del sud.", "de": "Kurze Straßen von Chora nach Ornos und Platis Gialos an der geschützten Südküste.", "en": "Short roads from Chora to Ornos and Platis Gialos on the sheltered south coast.", "el": "Σύντομοι δρόμοι από τη Χώρα προς Ορνό και Πλατύ Γιαλό, στη νότια ακτή."}, map: '' },
  nord: { label: {"it": "Il faro e l'interno", "de": "Leuchtturm und Inselinneres", "en": "The lighthouse and the interior", "el": "Ο φάρος και η ενδοχώρα"}, claim: {"it": "Salite, vento e panorami", "de": "Anstiege, Wind und Ausblicke", "en": "Climbs, wind and views", "el": "Ανηφόρες, αέρας και θέα"}, intro: {"it": "La salita al faro di Armenistis, la strada interna per Ano Mera e la discesa verso Kalafatis.", "de": "Der Anstieg zum Leuchtturm Armenistis, die Inlandsstraße nach Ano Mera und die Abfahrt nach Kalafatis.", "en": "The climb to Armenistis lighthouse, the inland road to Ano Mera and the ride down to Kalafatis.", "el": "Η ανάβαση στον φάρο του Αρμενιστή, ο δρόμος της ενδοχώρας για την Άνω Μερά και η κατάβαση στον Καλαφάτη."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy', el: 'Εύκολη' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate', el: 'Μέτρια' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard', el: 'Δύσκολη' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  ornos: {"it": "Breve e quasi in piano. Strada aperta al traffico: luci accese. Sola andata.", "de": "Kurz und fast flach. Straße mit Verkehr: Licht an. Einfache Strecke.", "en": "Short and almost flat. A road open to traffic: lights on. One way.", "el": "Σύντομη και σχεδόν επίπεδη. Δρόμος με κίνηση: φώτα αναμμένα. Μονή διαδρομή."},
  platis: {"it": "Qualche salita breve. D'estate c'è molto traffico. Sola andata.", "de": "Einige kurze Anstiege. Im Sommer viel Verkehr. Einfache Strecke.", "en": "A few short climbs. Heavy traffic in summer. One way.", "el": "Λίγες σύντομες ανηφόρες. Το καλοκαίρι έχει πολλή κίνηση. Μονή διαδρομή."},
  faro: {"it": "Salita impegnativa, oltre 300 metri. Con il meltemi il vento è forte: per ciclisti allenati o in e-bike. Sola andata.", "de": "Anspruchsvoller Anstieg, über 300 Höhenmeter. Bei Meltemi starker Wind: für Trainierte oder mit E-Bike. Einfache Strecke.", "en": "A hard climb of over 300 metres. When the meltemi blows the wind is strong: for fit riders or e-bikes. One way.", "el": "Απαιτητική ανάβαση, πάνω από 300 μέτρα. Με το μελτέμι ο αέρας είναι δυνατός: για προπονημένους ή με ηλεκτρικό ποδήλατο. Μονή διαδρομή."},
  anomera: {"it": "Salite e discese continue, circa 160 metri di dislivello. Sola andata, adatta all'e-bike.", "de": "Ständiges Auf und Ab, etwa 160 Höhenmeter. Einfache Strecke, gut mit E-Bike.", "en": "Constant ups and downs, about 160 metres of climbing. One way, suited to e-bikes.", "el": "Συνεχή ανεβοκατεβάσματα, περίπου 160 μέτρα. Μονή διαδρομή, κατάλληλη για ηλεκτρικό ποδήλατο."},
  kalafatis: {"it": "Facile all'andata, in salita al ritorno. Sola andata.", "de": "Hin leicht, zurück bergauf. Einfache Strecke.", "en": "Easy on the way out, uphill on the way back. One way.", "el": "Εύκολη στο πήγαινε, ανηφορική στο γύρισμα. Μονή διαδρομή."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
