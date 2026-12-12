// Turnierpläne von meinturnierplan.de (vom Nutzer, 11.12.2026): der Verein plant eigene Turniere (Koeppchen Christmas
// Indoor Cup) dort, mit Spielplan und Live-Ergebnissen. Die App zeigt einen Knopf „🏆 Spielplan & Ergebnisse live“ in den Kästen
// Nächstes Spiel / Morgen / Heute; er öffnet einen eigenen Bildschirm mit den offiziellen Widgets (Tabelle/Spiele je Gruppe).
// Der Abruf liefert dafür nur Id, Titel, Zahl der Gruppen und ob es eine Finalrunde gibt — die Ergebnisse lädt das Handy selbst.
// Gefunden über die öffentliche Suche nach „koeppchen“; zugeordnet über Altersklasse (Wort im Titel) und Tag zu einem Trainer-Turnier
// (Coach-Eintrag) derselben Altersklasse am selben Tag. Ohne passenden Eintrag kein Knopf.
export const SUCHE = "https://www.meinturnierplan.de/suche/koeppchen";
export const BASIS = "https://www.meinturnierplan.de/showit.php?id=";
export const KAT_WORT = [[/bambini/i, "U7"], [/pupille/i, "U9"], [/poussin/i, "U11"], [/minime/i, "U13"], [/scolaire/i, "U15"]];
const ent = s => s.replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const iso = (d, m, y) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

// Suchseite → [{id, t, von, bis, kat}]. Einträge ohne Datum oder ohne Altersklasse fallen weg.
export function turniereAus(html) {
  const aus = [];
  for (const teil of String(html).split(/<li class="result-item/).slice(1)) {
    const a = teil.match(/href="\/showit\.php\?id=([a-z0-9]+)"[^>]*>\s*([^<]+?)\s*<\/a>/i);
    const d = [...teil.matchAll(/(\d{1,2})\.(\d{1,2})\.(20\d\d)/g)].map(m => iso(m[1], m[2], m[3]));
    if (!a || !d.length) continue;
    const t = ent(a[2]).trim(), kat = KAT_WORT.find(([re]) => re.test(t))?.[1];
    if (kat) aus.push({ id: a[1], t, von: d[0], bis: d[d.length - 1], kat });
  }
  return aus;
}

const tagLux = iso => new Date(iso).toLocaleDateString("sv-SE", { timeZone: "Europe/Luxembourg" });
// {Spiel-Id: {url, t}} für Trainer-Spiele (nicht abgesagt) unserer Mannschaften, deren Altersklasse und Tag zu einem Turnier passen.
export function turnierplanZu(D, turniere, eigeneSpiele) {
  const aus = {};
  for (const team of D.teams || []) for (const sp of eigeneSpiele(D, team)) {
    if (!sp.coach || sp.abgesagt || aus[sp.id]) continue;
    const tag = tagLux(sp.d), tu = (turniere || []).find(x => x.kat === team.kat && x.von <= tag && tag <= x.bis);
    if (tu) aus[sp.id] = { url: BASIS + tu.id, t: tu.t };
  }
  return aus;
}

// Nach dem Turnier bleibt der Link für den Kasten „Letztes Spiel“ (vom Nutzer, 12.12.2026), auch wenn die Suche das Turnier nicht
// mehr findet: alte Einträge, deren Trainer-Spiel noch steht (nicht abgesagt) und höchstens 8 Tage her ist, werden übernommen.
export function turnierplanBehalten(plan, alt, D, now = Date.now()) {
  const aus = { ...plan }, spiele = new Map();
  for (const k of Object.values(D.klassen || {})) for (const sp of k.spiele || []) spiele.set(String(sp.id), sp);
  for (const [id, x] of Object.entries(alt || {})) {
    const sp = spiele.get(String(id));
    if (aus[id] || !sp || !sp.coach || sp.abgesagt) continue;
    const her = now - Date.parse(sp.d);
    if (her >= 0 && her <= 8 * 864e5) aus[id] = x;
  }
  return aus;
}

// Turnierseite → {g: Zahl der Gruppen (0 = keine Gruppen), f: Finalrunde ja/nein}.
// Seit 12.12.2026 baut meinturnierplan die Seite neu (Adresse /c/<…>/<name>/, nach und nach je Turnier): die Daten stehen dann als
// JSON in `window.preloadedState` (groups, finalMatches) statt als data-group im HTML. Beide Fassungen werden gelesen.
export function aufbauAus(html) {
  const m = String(html).match(/window\.preloadedState\s*=\s*(\{.*\})\s*;?\s*$/m);
  if (m) {
    try {
      const t = Object.values(JSON.parse(m[1]).tournaments || {})[0]?.data;
      if (t) return { g: t.showGroups === false ? 0 : (t.groups || []).length, f: (t.finalMatches || []).length > 0 };
    } catch { /* weiter mit der alten Fassung */ }
  }
  const g = new Set([...String(html).matchAll(/data-group="(\d+)"/g)].map(m => m[1])).size;
  return { g, f: /data-cp-final-match-row/.test(html) };
}
export const idAus = url => (String(url).match(/[?&]id=([a-z0-9]+)/i) || [])[1];

// Ergänzt jeden Eintrag von turnierplan um g/f (Fehler → alter Wert, sonst ohne).
export async function aufbauHolen(plan, alt = {}) {
  const fertig = {};
  for (const v of Object.values(plan)) {
    const id = idAus(v.url);
    if (id && !(id in fertig)) {
      try { const r = await fetch(BASIS + id); fertig[id] = r.ok ? aufbauAus(await r.text()) : null; }
      catch { fertig[id] = null; }
    }
  }
  for (const [k, v] of Object.entries(plan)) {
    const war = alt[k] && alt[k].url === v.url && "g" in alt[k] ? { g: alt[k].g, f: alt[k].f } : null;
    let a = fertig[idAus(v.url)] || war;
    // Gruppen verschwinden bei einem Turnier nicht: liest der Abruf plötzlich 0, hat sich eher die Seite geändert → alter Stand.
    if (a && war && a.g === 0 && war.g >= 2) a = war;
    if (a) Object.assign(v, a);
  }
  return plan;
}

export async function turniereHolen() {
  let letzt;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(SUCHE);
      if (r.ok) return turniereAus(await r.text());
      letzt = new Error("HTTP " + r.status);
      if (r.status < 500) break;
    } catch (e) { letzt = e; }
    await new Promise(r => setTimeout(r, 2000));
  }
  throw letzt;
}
