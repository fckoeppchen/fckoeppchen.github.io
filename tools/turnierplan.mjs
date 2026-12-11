// Turnierpläne von meinturnierplan.de (vom Nutzer, 11.12.2026, Variante A): der Verein plant eigene Turniere (Koeppchen Christmas
// Indoor Cup) dort, mit Spielplan und Live-Ergebnissen. Die App zeigt nur einen Knopf „🏆 Spielplan & Ergebnisse live“ in den Kästen
// Nächstes Spiel / Morgen / Heute, der die Turnierseite öffnet — keine fremden Daten in der App.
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
