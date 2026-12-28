/* Prüft den Abruf (tools/fussball.mjs, Aufbereitung) und die Logik in index.html.
   Aufruf:  node test/fussball.mjs
   Kein Netz, kein Browser. Rückgabewert 1 bei Abweichung.

   Die Daten sind nachgebaut nach dem Stand 18.10.2026 (Phase 1 beendet, Koeppchen I
   Zweiter in Klasse IV, Koeppchen II Fünfter in Klasse VI, Pokal ohne I/II). */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { aufbereiten, spiel, reiter, ics, eigeneSpiele, CLUB, natiSpiel, natiGruppe, natiTabelle, fupaTabelleMitFlfNamen, reserveSlugs, icsGruppe } from "../tools/fussball.mjs";
import { liveAus, gleich as liveGleich, spielJetzt, naechstesSpiel, passendesSpiel } from "../tools/fussball-live.mjs";
import worker, { kuerzen, passendesSpiel as wPassend, saisonVon, abrufFaellig, zaehlen, zahlenSeite, stundeLux, ansehen, verschluesseln, vapidKopf, mitteilungenSenden, passtZu, liveEreignisse, mittStatus, mitteilungenStand, PAKET, tagzeit, toreRoh, fupaSpiel, ichZaehlen, WAHL_OK, MITT_ARTEN, DRINGLICHKEIT } from "../tools/cloudflare-worker.js";
import { ereignisse as mEreignisse, umLux, spieltagStand } from "../tools/mitteilungen.mjs";
import { FUPA } from "../tools/fupa-modus.mjs";
// Die Live-Teile werden mit FuPa-Schnittstelle geprüft (Schalter aus 29.10.2026); der Widget-Betrieb hat eigene Prüfungen.
const FUPA_STAND = FUPA.api;
FUPA.api = true;
import { turniere, bamDaten, pdfListe, isoLux, zeitAusOrt } from "../tools/bambini.mjs";
import { bamAus, bamDazu, coachDazu, COACH_ID, gegnerPasst, strasse, adressenAus, gegnerForm, ortName, icsEvents, historieAus } from "../tools/fussball.mjs";
import { gruppen as laluxGruppen, halleTermin, laluxDazu, programmAus, mitPlan } from "../tools/lalux.mjs";
import { unsereRtlSpiele, rtlZuordnen, rtlFaellig, rtlHolen } from "../tools/rtl.mjs";
import { ortAus, wetterSpiele, wetterZu, wetterHolen } from "../tools/wetter.mjs";
import { vereineAus, logosHolen } from "../tools/logos.mjs";
import { eventMenue, eventDatum, seitenText, seitenBilder, bildBreite, eventsFaellig, kalenderAdresse, kalenderIds, kalenderEvent, textGleich, titelGleich, zusammenfuehren } from "../tools/vereins-events.mjs";

const hier = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(hier, "..", "index.html"), "utf8");
const i = src.indexOf("==== Logik"), j = src.indexOf("==== Oberfläche");
if (i < 0 || j < 0) throw new Error("Abschnittsmarken Logik/Oberfläche nicht gefunden");
const M = new Function(src.slice(src.lastIndexOf("//", i), src.lastIndexOf("//", j)) + `
  return { natiLiveSpiel, extraReiter, reiterBreiten, bglSicht, bglTabelle, natiSicht, spieltagHeute, minutenBisAnpfiff, liveSpiel, liveBasis, kartenArt, ereignisListe, torArt, mitWorker, liveAnzeige, liveZeit, imLiveFenster, REGELN, klasseVon, zonen, ausgang, aufteilen, anzeige, sicht, nachSpieltag, roem, wocheTage, wocheSpiele, wocheBilanz, istKinder, spieltagMorgen, nachDemSpiel, tagNach, istVorbei, artText, coachZusatz, coachName, wocheSpiele, eventsWoche, eventsSpaeter, eventBis, saisonStats, vorjahrPunkte, duelle, aktuellerSpieltag, naechstesSpiel, tabellenZonen, kastenListe, kastenStart };`)();

let fehler = 0, n = 0;
function ok(bed, text) { n++; if (!bed) { fehler++; console.log("✗ " + text); } }
function gleich(a, b, text) { ok(JSON.stringify(a) === JSON.stringify(b), text + " — ist " + JSON.stringify(a) + ", soll " + JSON.stringify(b)); }

// Uhrzeit offen (00:00, bei U9/U11 üblich): gilt den ganzen Spieltag als „kommt noch“, nicht nur bis 3 Uhr.
{
  const offen = { id: 7, d: "2026-11-14T00:00:01+01:00", h: { id: 1, n: "FC Koeppchen Wormeldange I" }, a: { id: 9, n: "Gegner" }, wir: 1, erg: false, gespielt: false };
  const sa8 = Date.parse("2026-11-14T08:00:00+01:00"), sa23 = Date.parse("2026-11-14T23:30:00+01:00"), so = Date.parse("2026-11-15T08:00:00+01:00");
  ok(!M.istVorbei(offen, sa8) && !M.istVorbei(offen, sa23) && M.istVorbei(offen, so), "Uhrzeit offen: am Spieltag noch nicht vorbei, am Tag danach schon");
  const vv = t => ({ team: { reiter: "U9 1" }, kommend: M.istVorbei(offen, t) ? [] : [offen], gespielt: M.istVorbei(offen, t) ? [offen] : [] });
  ok(M.spieltagHeute(vv(sa8), sa8)?.sp.id === 7 && M.nachDemSpiel(vv(sa8), sa8) === null, "Uhrzeit offen, Spieltag 8 Uhr: Heute-Kasten, noch kein Super-gemacht");
  ok(M.spieltagHeute(vv(sa8), sa8)?.begonnen === false, "Uhrzeit offen: nicht „Spiel läuft“");
  ok(M.nachDemSpiel(vv(so), so)?.spruch, "Uhrzeit offen, Tag danach: Super-gemacht-Streifen");
  const mitZeit = { ...offen, d: "2026-11-14T10:00:00+01:00" };
  ok(!M.istVorbei(mitZeit, Date.parse("2026-11-14T12:59:00+01:00")) && M.istVorbei(mitZeit, Date.parse("2026-11-14T13:01:00+01:00")), "mit Uhrzeit: 3 h nach Anpfiff vorbei");
  const pokal = { ...mitZeit, typ: "CUP" };
  ok(!M.istVorbei(pokal, Date.parse("2026-11-14T13:29:00+01:00")) && M.istVorbei(pokal, Date.parse("2026-11-14T13:31:00+01:00")), "Pokal: erst 3½ h nach Anpfiff vorbei (Verlängerung, Elfmeterschießen)");
}
// Woche in Kalendertagen: auch in der Woche der Zeitumstellung im Frühjahr 7 aufeinanderfolgende Tage.
{
  const w = M.wocheTage(Date.parse("2027-03-27T23:30:00+01:00"));
  ok(w[0] === "2027-03-22" && w[6] === "2027-03-28", "Woche der Frühjahrs-Zeitumstellung: Mo 22.3. bis So 28.3. — ist " + w.join(","));
  const h = M.wocheTage(Date.parse("2026-10-25T22:30:00+01:00"));
  ok(h[0] === "2026-10-26" && h[6] === "2026-11-01", "So nach 22 Uhr am Tag der Herbst-Zeitumstellung: nächste Woche");
}
// Auf-/Abstieg Seniors (Spielreglement Art. 4, vom Nutzer 20.11.2026): Promotion d'Honneur und BGL Ligue, nur mit 16 Mannschaften; Réserves nicht.
{
  const tab = n => Array.from({ length: n }, (_, i) => ({ pl: i + 1 }));
  const ph = M.tabellenZonen("20262027", { n: "Promotion d'Honneur", tabelle: tab(16) });
  ok(ph && ph.auf.join() === "1,2" && ph.aufB.join() === "3,4" && ph.abB.join() === "13,14" && ph.ab.join() === "15,16", "Seniors: Promotion d'Honneur 1–2 hoch, 3–4 Barrage, 13–14 Barrage, 15–16 runter");
  const bgl = M.tabellenZonen("20262027", { n: "BGL Ligue", tabelle: tab(16) });
  ok(bgl && bgl.auf.length === 0 && bgl.abB.join() === "13,14" && bgl.ab.join() === "15,16", "Seniors: BGL Ligue 13–14 Barrage, 15–16 runter");
  ok(M.tabellenZonen("20262027", { n: "Réserves Classe 1", tabelle: tab(12) }) === null && M.tabellenZonen("20262027", { n: "Promotion d'Honneur", tabelle: tab(14) }) === null, "Seniors: Réserves und andere Größe nicht markiert");
  ok(M.tabellenZonen("20262027", { n: "U13 Minimes Cl3 S2 Phase 2", tabelle: tab(6) })?.auf.join() === "1", "Jugend: weiter aus dem Rundschreiben");
}
// Countdown „Nächstes Spiel“ (vom Nutzer, 20.11.2026): ab 2. Tag nach dem letzten Spiel bis 2 Tage vorher, >14 Tage ohne Zähler.
{
  const sp = (id, d, extra = {}) => ({ id, d, h: { id: 1, n: "FC Koeppchen Wormeldange" }, a: { id: 9, n: "Gegner" }, gespielt: false, ...extra });
  const v = (kommend, gespielt) => ({ team: { reiter: "Seniors 1" }, kommend, gespielt });
  const t = s => Date.parse(s);
  const so = sp(1, "2026-11-15T16:00:00+01:00", { gespielt: true, hs: 1, as: 0 }), naechst = sp(2, "2026-11-22T16:00:00+01:00");
  const n = (now, k = [naechst], g = [so]) => M.naechstesSpiel(v(k, g), t(now));
  ok(n("2026-11-15T20:00:00+01:00") === null, "Countdown: am Spieltag nach dem Spiel nicht");
  ok(n("2026-11-16T12:00:00+01:00") === null, "Countdown: So-Spiel → Montag noch nicht");
  ok(n("2026-11-17T08:00:00+01:00")?.tage === 5, "Countdown: So-Spiel → ab Dienstag, noch 5 Tage");
  ok(n("2026-11-20T12:00:00+01:00")?.tage === 2, "Countdown: Freitag noch 2 Tage");
  ok(n("2026-11-21T12:00:00+01:00") === null, "Countdown: am Vortag nicht (Morgen-Kasten)");
  ok(n("2026-11-22T12:00:00+01:00") === null, "Countdown: am Spieltag nicht");
  const sa = sp(3, "2026-11-14T15:00:00+01:00", { gespielt: true, hs: 2, as: 2 });
  ok(n("2026-11-15T12:00:00+01:00", [naechst], [sa]) === null && n("2026-11-16T09:00:00+01:00", [naechst], [sa])?.tage === 6, "Countdown: Sa-Spiel → So nicht, ab Montag");
  ok(n("2026-11-16T12:00:00+01:00", [sp(4, "2026-11-18T20:00:00+01:00")]) === null && n("2026-11-17T12:00:00+01:00", [sp(4, "2026-11-18T20:00:00+01:00")]) === null, "Countdown: englische Woche So/Mi → keiner");
  ok(n("2026-11-16T12:00:00+01:00", [sp(4, "2026-11-18T20:00:00+01:00")], [sa])?.tage === 2, "Countdown: englische Woche Sa/Mi → Montag einer");
  const winter = n("2026-11-24T12:00:00+01:00", [sp(5, "2027-02-14T16:00:00+01:00")]);
  ok(winter && winter.zaehler === false && n("2026-11-24T12:00:00+01:00")?.zaehler !== false, "Countdown: Winterpause ohne Zähler");
  ok(n("2026-11-17T12:00:00+01:00", [sp(6, "2026-11-20T16:00:00+01:00", { abgesagt: true }), naechst])?.sp.id === 2, "Countdown: abgesagtes Spiel übersprungen");
  ok(n("2026-11-17T12:00:00+01:00", [naechst], [])?.tage === 5, "Countdown: ohne gespieltes Spiel (Saisonbeginn) gleich");
  ok(n("2026-11-17T12:00:00+01:00", [naechst], [sp(7, "2026-12-05T16:00:00+01:00", { gespielt: true, hs: 3, as: 0 }), so])?.tage === 5, "Countdown: im Voraus gewertetes Forfait zählt nicht als letztes Spiel");
  ok(n("2026-11-17T12:00:00+01:00", [], [so]) === null, "Countdown: ohne nächstes Spiel nichts");
}
// Blätterer oben (vom Nutzer, 12.12.2026): jedes Spiel eigener Kasten, mehrere gleichzeitig nur bei Spielen direkt hintereinander.
{
  const sp = (id, d, extra = {}) => ({ id, d, h: { id: 1, n: "FC Koeppchen Wormeldange I" }, a: { id: 9, n: "Gegner" }, gespielt: false, ...extra });
  const t = s => Date.parse(s);
  const kl = (reiter, spiele, now) => { const n = t(now), v = { team: { reiter, kat: reiter.startsWith("Seniors") ? "Seniors" : "U9" },
    gespielt: spiele.filter(s => t(s.d) + 3 * 3600e3 < n).reverse(), kommend: spiele.filter(s => t(s.d) + 3 * 3600e3 >= n) };
    return M.kastenListe(v, n).map(k => k.art[0] + k.sp.id).join(" "); };
  // Sa-Turnier + So-LALUX, danach nichts
  const sa = sp(1, "2026-12-12T09:00:00+01:00"), so = sp(2, "2026-12-13T14:00:00+01:00"), paar = [sa, so];
  ok(kl("PUP 1", paar, "2026-12-11T18:00:00+01:00") === "m1", "Blättern: Fr nur Morgen-Turnier");
  ok(kl("PUP 1", paar, "2026-12-12T10:00:00+01:00") === "h1 m2", "Blättern: Sa während Turnier Heute + Morgen");
  ok(kl("PUP 1", paar, "2026-12-12T16:00:00+01:00") === "l1 m2", "Blättern: Sa nachmittags Letztes + Morgen");
  ok(kl("PUP 1", paar, "2026-12-13T15:00:00+01:00") === "l1 h2", "Blättern: So während LALUX Letztes + Heute");
  ok(kl("PUP 1", paar, "2026-12-15T18:00:00+01:00") === "l1 l2", "Blättern: Di beide Letztes");
  ok(kl("PUP 1", paar, "2026-12-19T12:00:00+01:00") === "l2", "Blättern: Sa danach Turnier nach 7 Tagen raus");
  ok(kl("PUP 1", paar, "2026-12-20T15:00:00+01:00") === "", "Blättern: So danach nichts mehr");
  // mit normalem Spiel am Sa danach: am Vortag fallen beide alten raus
  const mit = [...paar, sp(3, "2026-12-19T10:00:00+01:00")];
  ok(kl("PUP 1", mit, "2026-12-17T18:00:00+01:00") === "l1 l2" && kl("PUP 1", mit, "2026-12-18T18:00:00+01:00") === "m3", "Blättern: Vortag des nächsten Spiels nimmt beide alten raus");
  ok(kl("PUP 1", mit, "2026-12-19T16:00:00+01:00") === "l3", "Blättern: nach dem neuen Spiel nur dieses");
  // Normalfall Wochenrhythmus: nie mehr als ein Kasten
  const woche = [sp(4, "2026-11-07T10:00:00+01:00"), sp(5, "2026-11-14T10:00:00+01:00"), sp(6, "2026-11-21T10:00:00+01:00")];
  let max = 0; for (let h = 0; h < 24 * 16; h += 1) max = Math.max(max, kl("PUP 1", woche, new Date(t("2026-11-06T00:00:00+01:00") + h * 3600e3).toISOString()).split(" ").filter(Boolean).length);
  ok(max === 1, "Blättern: Wochenrhythmus nie mehr als ein Kasten");
  // Sa + Mi (Pause dazwischen): nie zwei
  const engl = [sp(7, "2026-11-07T10:00:00+01:00"), sp(8, "2026-11-11T18:00:00+01:00")];
  max = 0; for (let h = 0; h < 24 * 10; h += 1) max = Math.max(max, kl("PUP 1", engl, new Date(t("2026-11-06T00:00:00+01:00") + h * 3600e3).toISOString()).split(" ").filter(Boolean).length);
  ok(max === 1, "Blättern: Sa + Mi nie zwei Kästen");
  // zwei Spiele am selben Tag
  const tag = [sp(9, "2026-12-13T09:00:00+01:00"), sp(10, "2026-12-13T14:00:00+01:00")];
  ok(kl("PUP 1", tag, "2026-12-12T20:00:00+01:00") === "m9 m10", "Blättern: selber Tag, Vorabend zwei Morgen");
  ok(kl("PUP 1", tag, "2026-12-13T13:00:00+01:00") === "l9 h10", "Blättern: selber Tag, nach dem ersten Letztes + Heute");
  // Start: Heute vor Morgen vor zuletzt gespieltem
  ok(M.kastenStart([{ art: "letztes" }, { art: "morgen" }]) === 1 && M.kastenStart([{ art: "heute" }, { art: "morgen" }]) === 0 && M.kastenStart([{ art: "letztes" }, { art: "letztes" }]) === 1, "Blättern: geht beim Spiel auf, das dran ist");
  ok(kl("Seniors 1", paar, "2026-12-12T16:00:00+01:00") === "", "Blättern: nicht bei den Seniors");
  ok(kl("PUP 1", [sa, sp(2, so.d, { abgesagt: true })], "2026-12-12T16:00:00+01:00") === "l1", "Blättern: abgesagtes Spiel zählt nicht (nur ein Kasten)");
}
// Koeppi (22.10.2026): nur Kinder; Vortag-Kasten; Streifen nach dem Spiel (Sieg bzw. U9/U11 immer).
{
  const sp = (id, d, hs, as, erg = true) => ({ id, d, h: { id: 1, n: "FC Koeppchen Wormeldange I" }, a: { id: 9, n: "Gegner" }, wir: 1, erg, gespielt: hs != null, hs, as });
  const sa = "2026-10-24T14:00:00+02:00", fr18 = Date.parse("2026-10-23T18:00:00+02:00");
  const v = (reiter, kommend, gespielt) => ({ team: { reiter }, kommend, gespielt });
  ok(M.istKinder(v("U9 1")) && M.istKinder(v("U13 2")) && M.istKinder(v("U15")) && !M.istKinder(v("Seniors 1")) && !M.istKinder(null), "Koeppi nur bei U9, U11, U13, U15");
  ok(M.tagNach("2026-10-24") === "2026-10-25" && M.tagNach("2026-10-31") === "2026-11-01" && M.tagNach("2026-12-31") === "2027-01-01", "Folgetag auch über Monats-/Jahresende");
  ok(M.spieltagMorgen(v("U13 1", [sp(5, sa)], []), fr18)?.sp.id === 5, "Vortag: Morgen-Kasten");
  ok(M.spieltagMorgen(v("U13 1", [sp(5, sa)], []), Date.parse("2026-10-22T18:00:00+02:00")) === null, "zwei Tage vorher: kein Morgen-Kasten");
  ok(M.spieltagMorgen(v("U13 1", [sp(5, sa)], []), Date.parse("2026-10-23T23:30:00+02:00"))?.sp.id === 5, "Vortag 23:30 (Ortszeit) noch Morgen-Kasten");
  const sieg = sp(4, "2026-10-17T14:00:00+02:00", 7, 1), nl = sp(4, "2026-10-17T14:00:00+02:00", 1, 3);
  const di = Date.parse("2026-10-20T12:00:00+02:00");
  // Vom Verein: gelobt wird das Spielen, nicht der Sieg — nach Sieg und Niederlage derselbe Streifen.
  const s1 = M.nachDemSpiel(v("U13 1", [sp(5, "2026-10-31T14:00:00+01:00")], [sieg]), di), s2 = M.nachDemSpiel(v("U13 1", [], [nl]), di);
  ok(s1 && s2 && s1.spruch && s1.spruch === s2.spruch && !("art" in s1), "nach Sieg und Niederlage: gleicher Streifen mit Spruch, ohne Ergebnis");
  // Sprüche je Woche (seit 25.10.2026): nächste Woche → nächster Spruch; am selben Wochenende nie zwei gleiche,
  // auch wenn eine Mannschaft ein Spiel mehr hat (24.10.: MIN 1 mit Pokal, MIN 2 ohne → vorher gleicher Spruch).
  const woNach = sp(4, "2026-10-24T14:00:00+02:00", 2, 0), mo = Date.parse("2026-10-26T12:00:00+01:00");
  ok(M.nachDemSpiel(v("U13 1", [], [woNach, sieg]), mo).spruch !== s1.spruch, "nächste Woche: anderer Spruch");
  const pokal = sp(6, "2026-10-24T10:00:00+02:00", 5, 2);
  ok(M.nachDemSpiel(v("MIN 1", [], [pokal, sieg]), mo).spruch !== M.nachDemSpiel(v("MIN 2", [], [woNach]), mo).spruch,
     "MIN 1 mit einem Spiel mehr und MIN 2 am selben Wochenende: verschiedene Sprüche");
  const jeReiter = new Set(["MIN 1", "MIN 2", "SCO", "POU 1", "POU 2", "PUP 1", "PUP 2"].map(r => M.nachDemSpiel(v(r, [], [sieg]), di).spruch));
  ok(jeReiter.size === 7, "jeder Jugend-Reiter fängt bei einem eigenen Spruch an (" + jeReiter.size + " von 7)");
  ok(M.nachDemSpiel(v("Seniors 1", [], [sieg]), di) === null, "Seniors: kein Streifen");
  ok(M.nachDemSpiel(v("U13 1", [sp(5, sa)], [sieg]), fr18) === null, "Vortag des nächsten Spiels: Streifen weg");
  ok(M.nachDemSpiel(v("U13 1", [], [sieg]), Date.parse("2026-10-25T15:00:00+01:00")) === null, "nach 7 Tagen: Streifen weg");
  ok(M.nachDemSpiel(v("U9 1", [], [sp(4, "2026-10-17T10:00:00+02:00", null, null, false)]), di)?.spruch, "U9: nach jedem Spiel Streifen mit Spruch");
  ok(M.nachDemSpiel(v("U9 1", [], [sp(4, "2026-10-25T10:00:00+01:00", null, null, false)]), di) === null, "Spiel in der Zukunft (z. B. Forfait im Voraus) zählt nicht");
}

/* --- Rohdaten wie aus der Schnittstelle --- */
const team = (id, name, club) => ({ id, name, clubId1: club, clubId2: null, clubId3: null, clubId4: null });
const K1 = team(45396, "FC Koeppchen Wormeldange I", CLUB), K2 = team(45397, "FC Koeppchen Wormeldange II", CLUB);
const KP = team(45398, "FC Koeppchen Wormeldange", CLUB);
const G = id => team(id, "Gegner " + id, 500000 + id);
const DIV4 = { id: 19189, name: "U13 Minimes Cl4 S2 Phase 1", showResult: true, showRanking: true };
const DIV6 = { id: 19233, name: "U13 Minimes Cl6 S5 Phase 1", showResult: true, showRanking: true };
const CUP = { id: 19615, name: "Coupe U13 Minimes - 1/32 de Finale", showResult: true, showRanking: false };
let mid = 1;
function roh(div, typ, d, h, a, hs, as, extra = {}) {
  return { ak: extra.ak ?? 1, match: { id: mid++, gameday: extra.tag ?? 1, matchDate: d, isPlayed: hs != null, isForfait: false,
                    homeScore: hs, awayScore: as, finalHomeScore: extra.fh ?? (hs ?? null), finalAwayScore: extra.fa ?? (as ?? null),
                    finalScoreComment: null },
           division: div, matchType: { id: typ }, homeTeam: h, awayTeam: a, sportField: { name: "Am Ga" } };
}
const s1 = roh(DIV4, "CC", "2026-09-19T14:30:00+02:00", G(1), K1, 2, 2, { tag: 1 });
{
  // U9/U11 (showResult false): Ergebnis wird gar nicht gespeichert, „gespielt“ bleibt.
  const u9 = spiel(roh({ id: 77, name: "U9 Pupilles", showResult: false, showRanking: false }, "CC", "2026-10-03T11:00:00+02:00", G(1), K1, 20, 1));
  ok(u9.hs === null && u9.as === null && u9.gespielt === true, "U9/U11: Ergebnis nicht gespeichert, gespielt ja");
  ok(spiel(roh(DIV4, "CC", "2026-10-03T11:00:00+02:00", G(1), K1, 2, 1)).hs === 2, "andere Klassen: Ergebnis bleibt");
  // Abgebrochen („Arrêté“): FLF sagt isPlayed false, hat aber ein gewertetes Endergebnis (24.10.2026, U15–Oberkorn 2:0).
  const ab = roh(DIV4, "CUP", "2026-10-24T16:00:00+02:00", K1, G(2), null, null, { fh: 2, fa: 0 });
  ab.match.finalScoreComment = "Arr\uFFFDt\uFFFD";
  const abS = spiel(ab);
  ok(abS.gespielt && abS.hs === 2 && abS.as === 0 && abS.bem === "Arrêté", "abgebrochenes Spiel mit Wertung zählt als gespielt, Bemerkung repariert");
  ok(!spiel(roh(DIV4, "CC", "2026-11-03T11:00:00+02:00", G(1), K1, null, null)).gespielt, "ohne Ergebnis nicht gespielt");
}
const s2 = roh(DIV4, "CC", "2026-10-17T14:30:00+02:00", K1, G(2), 9, 0, { tag: 5 });
const s3 = roh(DIV4, "CC", "2026-09-19T15:00:00+02:00", G(3), G(4), 5, 2, { tag: 1 });
const s4 = roh(DIV6, "CC", "2026-09-26T14:00:00+02:00", G(5), K2, 9, 5, { tag: 2 });
const s5 = roh(CUP, "CUP", "2026-10-24T14:00:00+02:00", KP, G(6), null, null);
// Korrigiertes Endergebnis (z. B. Forfait am grünen Tisch) gilt vor dem gespielten.
// U15-Pokal: eigene Altersklasse (ak 2), darf bei der U13 nicht auftauchen.
const P15 = team(45400, "FC Koeppchen Wormeldange", CLUB);
const CUP15 = { id: 19599, name: "Coupe U15 Scolaires - 1/32 de Finale", showResult: true, showRanking: false };
const s8 = roh(CUP15, "CUP", "2026-10-25T10:00:00+02:00", P15, G(9), null, null, { ak: 2 });
const s6 = roh(DIV6, "CC", "2026-10-03T16:00:00+02:00", K2, G(7), 3, 5, { tag: 3, fh: 0, fa: 3 });

const rank = (pl, t, p) => ({ ranking: { rank: pl, teamId: t.id, totalPlays: 5, totalWins: 0, totalDraws: 0, totalLosses: 0,
                                         totalOwnGoals: 10, totalAgainstGoals: 5, totalPoints: p }, team: { id: t.id, name: t.name } });
const D = aufbereiten({
  saison: { id: "20262027", name: "Saison 2026-2027" },
  vereinsSpiele: [s1, s2, s4, s5, s6, s8],
  klassen: {
    19189: { spiele: [s2, s1, s3], tabelle: [rank(2, K1, 11), rank(1, G(1), 11), rank(3, G(2), 8)] },
    19233: { spiele: [s4, s6], tabelle: [rank(5, K2, 0), rank(1, G(5), 12)] },
    19615: { spiele: [s5], tabelle: null },
    19599: { spiele: [s8], tabelle: null },
  },
});

/* --- Aufbereitung --- */
gleich(D.teams.map(t => t.id), [45400, 45398, 45396, 45397], "Vereinsmannschaften erkannt, nach Reiter-Reihenfolge sortiert (U15 vor U13)");
gleich(D.teams.map(t => t.alter), ["U15 Scolaires", "U13 Minimes", "U13 Minimes", "U13 Minimes"], "Altersklasse je Mannschaft");
gleich(D.teams.find(t => t.id === 45396).klassen, [19189], "Koeppchen I: Klasse IV");
gleich(D.klassen[19189].spiele.map(s => s.d.slice(0, 16)), ["2026-09-19T14:30", "2026-09-19T15:00", "2026-10-17T14:30"],
  "Spiele der Klasse nach Datum, auch die ohne Koeppchen");
gleich(D.klassen[19189].tabelle.map(r => r.pl), [1, 2, 3], "Tabelle nach Platz sortiert");
ok(D.klassen[19615].tabelle === null, "Pokal ohne Tabelle");
const sp6 = D.klassen[19233].spiele.find(s => s.tag === 3);
gleich([sp6.hs, sp6.as], [0, 3], "Endergebnis vor gespieltem Ergebnis");
const sp5 = spiel(s5);
ok(!sp5.gespielt && sp5.hs == null, "offenes Spiel ohne Ergebnis");

/* --- Auf-/Abstiegsregeln (Rundschreiben Phase 1 2026-2027) --- */
gleich(M.klasseVon("U13 Minimes Cl4 S2 Phase 1"), { nr: 4, phase: 1, kat: "U13" }, "Klasse, Phase und Altersklasse aus dem Namen");
gleich(M.zonen("20262027", "U13 Minimes Cl4 S2 Phase 1"), { auf: [1, 2], ab: [5, 6] }, "Klasse IV: 1./2. hoch, 5./6. runter");
gleich(M.zonen("20262027", "U13 Minimes Cl1 S1 Phase 1").auf, [], "Klasse I: niemand steigt auf");
ok(M.zonen("20262027", "U13 Minimes Cl6 S5 Phase 1") === null, "letzte Klasse: keine Regel");
gleich(M.zonen("20262027", "U13 Minimes Cl3 S2 Phase 2"), { auf: [1], ab: [5, 6] }, "U13 Phase 2, Klasse III: 1. hoch, 5./6. runter");
gleich(M.zonen("20262027", "U13 Minimes Cl5 S1 Phase 2"), { auf: [1, 2], ab: [4, 5, 6] }, "U13 Phase 2, Klasse V: 1./2. hoch, 4.–6. runter");
ok(M.zonen("20262027", "U13 Minimes Cl6 S5 Phase 2") === null, "U13 Phase 2, letzte Klasse: keine Regel");
gleich(M.zonen("20262027", "U15 Scolaires Cl4 S3 Phase 2"), { auf: [1, 2], ab: [5, 6] }, "U15 Phase 2, Klasse IV: 1./2. hoch, 5./6. runter");
ok(M.zonen("20262027", "U15 Scolaires Cl5 S1 Phase 2") === null, "U15 Phase 2, letzte Klasse V: keine Regel");
ok(M.zonen("20272028", "U13 Minimes Cl4 S2 Phase 1") === null, "andere Saison: keine Regel");
ok(M.zonen("20262027", "Coupe U13 Minimes - 1/32 de Finale") === null, "Pokal: keine Regel");
gleich(M.zonen("20262027", "U15 Scolaires Cl4 S2 Phase 1"), { auf: [1, 2], ab: [5, 6] }, "U15: dieselben Regeln wie U13");
ok(M.zonen("20262027", "U11 Poussins S5 Tour 1") === null, "U11: keine Regel");
gleich([M.roem(3), M.roem(5)], ["III", "V"], "römische Klassen");

/* --- Sicht eines Reiters --- */
const { tabs, verein } = M.aufteilen(D);
gleich(tabs.map(t => t.id), [45396, 45397], "Reiter nur für Mannschaften mit Liga");
gleich(verein.map(t => t.id), [45400, 45398], "Pokalmannschaften ohne I/II zählen zum Verein");
ok(M.anzeige("FC Koeppchen Wormeldange II") === "Koeppchen II", "eigener Name gekürzt");
ok(M.anzeige("US Sandweiler") === "US Sandweiler", "Gegner unverändert");
gleich(D.teams.map(t => reiter(t)), ["SCO", "MIN", "MIN 1", "MIN 2"], "Reiter-Beschriftung (vom Verein: SCO, MIN 1 …) und Reihenfolge: SCO vor MIN 1 / MIN 2");
gleich(D.teams.map(t => t.reiter || null), [null, null, "MIN 1", "MIN 2"], "Reiter nur für Mannschaften mit Liga");
gleich(D.teams.filter(t => t.datei).map(t => t.datei), ["u13-1.ics", "u13-2.ics"], "Einzel-Kalender behalten den alten Dateinamen (bestehende Abos)");
gleich(D.teams.find(t => t.id === 45396).mit, [45398], "U13-Pokal hängt an U13 1, nicht der U15-Pokal");
gleich([{ n: "FC Koeppchen Wormeldange", kat: "Seniors", ohne: 1 }, { n: "FC Koeppchen Wormeldange I", kat: "Seniors", plus: 1 },
        { n: "FC Koeppchen Wormeldange II", kat: "Seniors", plus: 1 }].map(t => reiter(t)),
  ["Seniors 1", "Seniors 2", "Seniors 3"], "Seniors 1, Réserves als Seniors 2 und 3");

const jetzt = Date.parse("2026-10-18T10:00:00+02:00");
const v1 = M.sicht(D, 45396, jetzt);
gleich(v1.kommend.map(s => s.klasse), ["Coupe U13 Minimes - 1/32 de Finale"], "Koeppchen I sieht den U13-Pokal, nicht den der U15");
gleich(v1.gespielt.map(s => s.tag), [5, 1], "eigene Ergebnisse, neueste zuerst, ohne fremde Spiele");
ok(v1.status && v1.status.was.art === "up" && /Klasse III/.test(v1.status.was.txt), "Platz 2 in Klasse IV → Aufstieg in Klasse III");
ok(v1.status.neuFehlt, "neue Klasse noch nicht eingetragen");
const v2 = M.sicht(D, 45397, jetzt);
ok(v2.kommend.length === 1 && v2.kommend[0].typ === "CUP", "Pokalspiel auch bei Koeppchen II");
ok(v2.status && v2.status.was.art === "" && /Anmeldungen/.test(v2.status.was.txt), "Klasse VI: keine Behauptung über Auf-/Abstieg");
gleich([M.ausgang(v2.gespielt[0], 45397), M.ausgang(v2.gespielt[1], 45397)], ["n", "n"], "Niederlagen aus Sicht von Koeppchen II");
gleich(M.ausgang(spiel(s1), 45396), "u", "Unentschieden");
gleich(M.ausgang(spiel(s2), 45396), "s", "Sieg");

// Ein Spiel ohne Ergebnis rutscht 3 h (Pokal 3½ h) nach Anpfiff aus „Nächste Spiele“.
const nachPokal = Date.parse("2026-10-24T17:45:00+02:00");
const v3 = M.sicht(D, 45396, nachPokal);
ok(v3.kommend.length === 0 && v3.gespielt[0].typ === "CUP", "Pokalspiel ohne Ergebnis nach 3½ h bei den Ergebnissen");
ok(M.sicht(D, 45396, Date.parse("2026-10-24T16:30:00+02:00")).kommend.length === 1, "… aber nicht schon nach 2,5 h");

// Steigt eine neue Klasse dazu, ist sie die aktuelle, die alte wandert zu „früher“.
const DIV3 = { id: 20001, name: "U13 Minimes Cl3 S1 Phase 2", showResult: true, showRanking: true };
const s7 = roh(DIV3, "CC", "2026-11-07T14:00:00+01:00", K1, G(8), null, null, { tag: 1 });
const D2 = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [s1, s2, s7, s4],
  klassen: { 19189: { spiele: [s1, s2], tabelle: [rank(2, K1, 11)] }, 20001: { spiele: [s7], tabelle: [] }, 19233: { spiele: [s4], tabelle: null } } });
const v4 = M.sicht(D2, 45396, jetzt);
ok(v4.aktuell.id === 20001, "neue Klasse ist die aktuelle");
gleich(v4.frueher.map(k => k.id), [19189], "alte Klasse unter „früher“");
ok(v4.status === null, "laufende Phase: kein Abschlusshinweis");

// Phase 2 nur noch mit einer Mannschaft (vom Nutzer, 3.11.2026).
ok(!v1.status.keinePhase && !v2.status.keinePhase, "ohne neue Phase bei irgendwem: kein „keine neue Phase“");
{
  // (a) „I“ bleibt „I“: MIN 2 bekommt den Kasten, MIN 1 läuft normal.
  const v = M.sicht(D2, 45397, jetzt);
  ok(v.status?.keinePhase, "I bleibt: MIN 2 „keine neue Phase“");
  ok(M.sicht(D2, 45396, jetzt).status === null, "I bleibt: MIN 1 ohne Abschlusshinweis");
  gleich(D2.teams.filter(t => t.reiter).map(t => t.reiter), ["MIN 1", "MIN 2"], "I bleibt: Reiter unverändert");
  // (b) FLF lässt das „I“ weg: dieselbe Mannschaft, geht im Reiter MIN 1 auf (auch der Pokal ohne I/II, gleicher Name).
  const KN = team(46000, "FC Koeppchen Wormeldange", CLUB);
  const p2 = roh(DIV3, "CC", "2026-11-07T14:00:00+01:00", KN, G(8), null, null, { tag: 1 });
  const DB = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [s1, s2, s4, s5, p2],
    klassen: { 19189: { spiele: [s1, s2], tabelle: [rank(2, K1, 11)] }, 19233: { spiele: [s4], tabelle: [rank(5, K2, 0)] },
               19615: { spiele: [s5], tabelle: null }, 20001: { spiele: [p2], tabelle: [rank(1, KN, 0)] } } });
  gleich(DB.teams.filter(t => t.reiter).map(t => [t.id, t.reiter, t.datei]), [[45396, "MIN 1", "u13-1.ics"], [45397, "MIN 2", "u13-2.ics"]],
    "I fällt weg: kein dritter Reiter, MIN 1 behält Nummer, Name und Kalender");
  gleich(DB.teams.find(t => t.id === 45396).klassen, [19189, 19615, 20001], "I fällt weg: Phase 1, Pokal und Phase 2 bei MIN 1");
  ok(!DB.teams.some(t => t.ids.includes(46000) && t.id !== 45396), "I fällt weg: keine eigene Mannschaft ohne I mehr");
  const vb1 = M.sicht(DB, 45396, jetzt);
  ok(vb1.aktuell.id === 20001 && vb1.frueher[0].id === 19189 && vb1.kommend.some(s => s.klasse === DIV3.name) && vb1.status === null,
    "I fällt weg: MIN 1 zeigt Phase 2, Phase 1 unter früher");
  const vb2 = M.sicht(DB, 45397, jetzt);
  ok(vb2.status?.keinePhase && vb2.status.was.txt === "Platz 5.", "I fällt weg: MIN 2 „keine neue Phase“, nur Platz (kein Auf-/Abstieg)");
  // (c) So kam es am 4.11.2026: die FLF benennt die I selbst um (gleiche Nummer, „FC Koeppchen Wormeldange“), MIN 2 bleibt.
  const KU = team(45396, "FC Koeppchen Wormeldange", CLUB);
  const u1 = roh(DIV4, "CC", "2026-09-19T14:30:00+02:00", G(1), KU, 2, 2, { tag: 1 }), u2 = roh(DIV3, "CC", "2026-11-14T16:00:00+01:00", KU, G(8), null, null, { tag: 1 });
  const DC = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [u1, s4, u2],
    klassen: { 19189: { spiele: [u1], tabelle: [rank(2, KU, 11)] }, 19233: { spiele: [s4], tabelle: [rank(5, K2, 0)] }, 20001: { spiele: [u2], tabelle: [] } } });
  gleich(DC.teams.filter(t => t.reiter).map(t => [t.id, t.reiter, t.datei]), [[45396, "MIN 1", "u13-1.ics"], [45397, "MIN 2", "u13-2.ics"]],
    "I umbenannt: Reiter bleibt MIN 1 (gleiche Nummer), Kalender bleibt u13-1.ics");
  ok(M.sicht(DC, 45397, jetzt).status?.keinePhase, "I umbenannt: MIN 2 „keine neue Phase“");
  ok(/SUMMARY:⚽ Koeppchen MIN 1 – /.test(icsGruppe(DC, DC.teams.find(t => t.id === 45396).gruppe)) && !/Koeppchen MIN – /.test(icsGruppe(DC, DC.teams.find(t => t.id === 45396).gruppe)),
    "I umbenannt: im Kalender „Koeppchen MIN 1“ wie der Reiter");
  // (d) Phase 3: wieder „… I“ (neue Nummer) und „… II“ — Reiter MIN 1 behält seine Nummer, MIN 2 bekommt Phase 3, kein Kasten mehr.
  const P3 = { id: 20003, name: "U13 Minimes Cl3 S1 Phase 3", showResult: true, showRanking: true };
  const KI = team(47000, "FC Koeppchen Wormeldange I", CLUB);
  const q1 = roh(P3, "CC", "2027-03-06T14:00:00+01:00", KI, G(20), null, null, { tag: 1 }), q2 = roh(P3, "CC", "2027-03-06T16:00:00+01:00", K2, G(21), null, null, { tag: 1 });
  const DD = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [u1, s4, u2, q1, q2],
    klassen: { 19189: { spiele: [u1], tabelle: [] }, 19233: { spiele: [s4], tabelle: [] }, 20001: { spiele: [u2], tabelle: [] }, 20003: { spiele: [q1, q2], tabelle: [] } } });
  gleich(DD.teams.filter(t => t.reiter).map(t => [t.id, t.reiter, t.klassen.length]), [[45396, "MIN 1", 3], [45397, "MIN 2", 2]],
    "Phase 3 mit neuer „I“: Reiter MIN 1 behält Nummer 45396 und alle drei Phasen, MIN 2 bekommt Phase 3");
  ok(!M.sicht(DD, 45397, Date.parse("2027-03-01T12:00:00+01:00")).status?.keinePhase, "Phase 3: MIN 2 wieder dabei → kein Kasten");
  // Nur Pokal ohne I/II (heute): hängt sich weiter an, nichts verschmolzen.
  ok(D.teams.some(t => t.id === 45398 && !t.reiter), "reiner Pokal ohne I/II bleibt eigene Vereinsmannschaft");
}

// U9/U11: auch Freundschaftsspiele (Klasse „Amicaux“ mit showResult true) ohne Ergebnis, „gespielt“ statt „–“.
{
  const P1 = team(45500, "FC Koeppchen Wormeldange I", CLUB);
  const U9L = { id: 30001, name: "U9 Pupilles S6 Tour 1", showResult: false, showRanking: false };
  const AM = { id: 30002, name: "Amicaux 2", showResult: true, showRanking: true };
  const l1 = roh(U9L, "CC", "2026-10-03T11:00:00+02:00", P1, G(9), 3, 1, { ak: 4 });
  const f1 = roh(AM, "FM", "2026-09-19T14:00:00+02:00", P1, G(10), 8, 0, { ak: 4 });
  const f2 = roh(AM, "FM", "2026-09-20T14:00:00+02:00", P1, G(11), null, null, { ak: 4 });
  const fremd = roh(AM, "FM", "2026-09-19T14:00:00+02:00", G(12), G(13), 4, 4, { ak: 0 });
  const DU = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [l1, f1, f2],
    klassen: { 30001: { spiele: [l1], tabelle: null }, 30002: { spiele: [f1, f2, fremd], tabelle: null } } });
  const am = DU.klassen[30002].spiele;
  ok(am.find(x => x.h.id === 45500 && x.gespielt).hs === null && am.find(x => x.h.id === 12000 + 500000 || x.h.n === "Gegner 12").hs === 4,
     "U9-Freundschaftsspiel: Ergebnis nicht gespeichert, fremdes Spiel derselben Klasse unverändert");
  const vU = M.sicht(DU, 45500, Date.parse("2026-10-10T12:00:00+02:00"));
  ok(vU.gespielt.length === 3 && vU.gespielt.every(x => x.erg === false), "U9: alle eigenen Spiele ohne Ergebnis, auch Freundschaftsspiele");
}

// Réserves-Pokal: Pokalmannschaften mit I/II gehören nur zur gleichnamigen Ligamannschaft.
{
  const R1 = team(45403, "FC Koeppchen Wormeldange I", CLUB), R2 = team(45404, "FC Koeppchen Wormeldange II", CLUB);
  const RP1 = team(45405, "FC Koeppchen Wormeldange I", CLUB);
  const L1 = { id: 18918, name: "Réserves Classe 1", showResult: true, showRanking: true };
  const L3 = { id: 18936, name: "Réserves Classe 3 Série 2", showResult: true, showRanking: true };
  const RC = { id: 19511, name: "Coupe des Seniors Réserves - 1/32 de Finale", showResult: true, showRanking: false };
  const r1 = roh(L1, "CC", "2026-11-01T15:00:00+01:00", R1, G(10), null, null, { ak: 5 });
  const r2 = roh(L3, "CC", "2026-11-01T15:00:00+01:00", R2, G(11), null, null, { ak: 5 });
  const r3 = roh(RC, "CUP", "2026-11-09T20:00:00+01:00", G(12), RP1, null, null, { ak: 5 });
  const DR = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [r1, r2, r3],
    klassen: { 18918: { spiele: [r1], tabelle: [] }, 18936: { spiele: [r2], tabelle: [] }, 19511: { spiele: [r3], tabelle: null } } });
  ok(M.sicht(DR, 45403, jetzt).kommend.some(sp => sp.typ === "CUP"), "Réserves I sieht ihren Pokal");
  ok(!M.sicht(DR, 45404, jetzt).kommend.some(sp => sp.typ === "CUP"), "Réserves II sieht den Pokal der Réserves I nicht");
}

// Phase 3 nach der Winterpause: neue FLF-Nummer, gleicher Name (2025-26 echt so passiert).
{
  const K1neu = team(49999, "FC Koeppchen Wormeldange I", CLUB);
  const DIV3b = { id: 20500, name: "U13 Minimes Cl3 S1 Phase 3", showResult: true, showRanking: true };
  const p3 = roh(DIV3b, "CC", "2027-02-27T14:00:00+01:00", K1neu, G(14), 3, 1, { tag: 1 });
  const p3b = roh(DIV3b, "CC", "2027-03-06T14:00:00+01:00", G(15), K1neu, null, null, { tag: 2 });
  const DP = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [p3, s1, s2, p3b],
    klassen: { 19189: { spiele: [s1, s2], tabelle: [rank(2, K1, 11)] },
               20500: { spiele: [p3, p3b], tabelle: [rank(1, K1neu, 3), rank(2, G(14), 0)] } } });
  const t1 = DP.teams.filter(t => t.reiter === "MIN 1");
  ok(t1.length === 1, "neue FLF-Nummer in Phase 3: weiterhin ein Reiter U13 1");
  gleich(t1[0].ids, [45396, 49999], "beide Nummern an derselben Mannschaft, erste bleibt id");
  const vp = M.sicht(DP, 45396, Date.parse("2027-03-01T12:00:00+01:00"));
  ok(vp.aktuell.id === 20500 && vp.frueher[0].id === 19189, "Phase 3 aktuell, Phase 1 früher");
  ok(vp.eigen.has(49999) && vp.kommend.length === 1 && vp.gespielt[0].hs === 3, "Spiele unter der neuen Nummer zählen als eigene");
  ok(eigeneSpiele(DP, t1[0]).length === 4, "Kalender enthält beide Phasen");
}

gleich(M.nachSpieltag(D.klassen[19189].spiele).map(([t, s]) => [t, s.length]), [[1, 2], [5, 1]], "Spieltage gruppiert");

/* --- Kalender --- */
{
  const t1 = D.teams.find(t => t.id === 45396);
  ok(t1.datei === "u13-1.ics", "Dateiname aus dem Reiter");
  const k = ics(D, t1);
  ok(k.startsWith("BEGIN:VCALENDAR\r\n") && k.endsWith("END:VCALENDAR\r\n"), "Kalender mit CRLF");
  gleich((k.match(/BEGIN:VEVENT/g) || []).length, eigeneSpiele(D, t1).length, "ein Termin je eigenem Spiel samt Pokal");
  ok(k.includes("UID:flf-" + s5.match.id + "@fc-koeppchen"), "UID = FLF-Spiel-ID");
  ok(k.includes("DTSTART:20261024T120000Z") && k.includes("DTEND:20261024T134500Z"), "Pokal 14:00 Ortszeit = 12:00 UTC, 1:45 h");
  ok(k.includes("SUMMARY:⚽ Koeppchen MIN 1 – Gegner 2 9:0"), "Ergebnis im Titel, Mannschaft wie der Reiter");
  ok(k.includes("SUMMARY:⚽ Koeppchen MIN – Gegner 6 (Pokal)"), "Pokal ohne I/II: Koeppchen MIN");
  ok(k.includes("(Pokal)"), "Pokal gekennzeichnet");
  ok(k.split("\r\n").every(z => Buffer.byteLength(z, "utf8") <= 75), "Zeilen höchstens 75 Byte");
  ok(ics(D, t1) === k, "gleicher Stand → gleiche Datei (kein Commit bei jedem Lauf)");
  // Gemeinsamer Kalender U13 1 + U13 2 (vom Nutzer, 23.10.2026): beide Mannschaften, Pokal einmal, 1/2 im Titel.
  const t2 = D.teams.find(t => t.id === 45397);
  ok(t1.gruppe?.datei === "minimes-u13.ics" && t2.gruppe?.datei === "minimes-u13.ics" && t1.gruppe.name === "Minimes U13", "U13 1 und U13 2: ein Kalender „Minimes U13“");
  const g = icsGruppe(D, t1.gruppe), ids = new Set([...eigeneSpiele(D, t1), ...eigeneSpiele(D, t2)].map(s => s.id));
  ok((g.match(/BEGIN:VEVENT/g) || []).length === ids.size && ids.size > eigeneSpiele(D, t1).length, "Gruppe: jedes Spiel beider Mannschaften genau einmal");
  ok(g.includes("Koeppchen MIN 1") && g.includes("Koeppchen MIN 2") && g.includes("X-WR-CALNAME:FC Koeppchen Minimes U13"), "Gruppe: 1 und 2 im Titel, Name Minimes U13");
  ok(D.teams.filter(t => t.datei && t.kat === "Seniors").every(t => !t.gruppe), "Seniors: eigene Kalender, keine Gruppe");
  // Uhrzeit offen (00:00 Ortszeit) → ganztägig.
  const s9 = roh(DIV4, "CC", "2026-11-07T00:00:00+01:00", K1, G(13), null, null, { tag: 6 });
  const D9 = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [s1, s9],
    klassen: { 19189: { spiele: [s1, s9], tabelle: [] } } });
  { const k = ics(D9, D9.teams.find(t => t.id === 45396));
    ok(!k.includes("VALUE=DATE") && k.includes("DTSTART:20261106T230000Z") && k.includes("Uhrzeit offen"), "Uhrzeit offen → Termin um 00:00 mit „Uhrzeit offen“ im Titel, kein Ganztagstermin"); }
  // Die FLF schreibt „offen“ auch als 00:00:01 (25.10.2026) — ebenfalls ganztägig, nicht 0:00–1:30 nachts.
  const s9b = roh(DIV4, "CC", "2026-11-14T00:00:01+01:00", K1, G(14), null, null, { tag: 7 });
  const D9b = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [s1, s9b],
    klassen: { 19189: { spiele: [s1, s9b], tabelle: [] } } });
  ok(ics(D9b, D9b.teams.find(t => t.id === 45396)).includes("Uhrzeit offen"), "Uhrzeit offen als 00:00:01 → auch „Uhrzeit offen“ im Titel");
}

/* --- Live (FuPa) — Felder wie am 18.10.2026 gegen Beggen live abgefragt --- */
{
  const SEN = team(44831, "FC Koeppchen Wormeldange", CLUB), BEG = team(46000, "Avenir Beggen", 500100);
  const PH = { id: 18888, name: "Promotion d'Honneur", showResult: true, showRanking: true };
  const sp = roh(PH, "CC", "2026-10-18T16:00:00+02:00", SEN, BEG, null, null, { ak: 0, tag: 8 });
  const DS = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [sp],
    klassen: { 18888: { spiele: [sp], tabelle: [] } } });
  ok(DS.teams[0].reiter === "Seniors 1", "Seniors-Reiter für den Live-Test");
  const fupa = {
    slug: "fc-koeppchen-m1-fc-avenir-beggen-m1-261018", homeGoal: 1, awayGoal: 0, section: "LIVE",
    homeTeam: { slug: "fc-koeppchen-m1-2026-27" }, tickerAuthor: { name: "Paul Krier" },
    live: { minute: 71, period: "secondHalf", running: true, lastTimestamp: "2026-10-18T17:30:03+02:00" },
    highlights: [{ minute: 12, additionalMinute: 0, type: "goal", subtype: "goal_headed",
      team: { teamSlug: "fc-koeppchen-m1-2026-27" }, primaryRole: { firstName: "Pedro", lastName: "Neves Costa" } },
      { minute: 30, type: "card", team: { teamSlug: "x" } },
      { minute: 55, type: "penaltyfail", subtype: "penalty_foul", team: { teamSlug: "fc-koeppchen-m1-2026-27" }, primaryRole: { firstName: "Max", lastName: "Muster" } }],
  };
  const flf = DS.klassen[18888].spiele[0];
  const Lv = liveAus(fupa, flf);
  gleich([Lv.hs, Lv.as, Lv.minute, Lv.ticker], [1, 0, 71, "Paul Krier"], "FuPa → Stand, Minute, Tickerer");
  gleich(Lv.tore, [{ min: 12, plus: 0, heim: true, name: "Pedro Neves Costa", art: "goal_headed" }], "nur Tore, Heim erkannt");
  ok(liveGleich(Lv, { ...Lv, minute: 75, minuteAt: "2026-10-18T17:35:00+02:00" }), "nur Minute anders → kein Commit");
  ok(!liveGleich(Lv, { ...Lv, hs: 2 }), "Tor → Commit");

  const t0 = Date.parse("2026-10-18T17:30:03+02:00");
  ok(spielJetzt(DS, Date.parse("2026-10-18T15:50:00+02:00")) && !spielJetzt(DS, Date.parse("2026-10-18T15:40:00+02:00")), "Zeitfenster ab 15 min vor Anstoß");
  ok(!spielJetzt(DS, Date.parse("2026-10-18T19:05:00+02:00")), "… bis 180 min danach");
  // --wache: Starts um 11:23/14:23/17:23 — 16:00-Anstoß gehört dem Lauf um 14:23, nicht 11:23.
  ok(!naechstesSpiel(DS, Date.parse("2026-10-18T11:23:00+02:00")), "11:23-Lauf wartet nicht auf 16:00");
  ok(naechstesSpiel(DS, Date.parse("2026-10-18T14:23:00+02:00")), "14:23-Lauf übernimmt 16:00");
  ok(naechstesSpiel(DS, Date.parse("2026-10-18T16:40:00+02:00")), "verspäteter Start mitten im Spiel steigt noch ein");
  ok(naechstesSpiel(DS, Date.parse("2026-10-18T18:45:00+02:00")), "180 min: Verlängerung + Elfmeter noch drin");
  ok(!naechstesSpiel(DS, Date.parse("2026-10-18T19:01:00+02:00")), "nach dem Fenster nichts mehr");
  const fs = [{ slug: "a", kickoff: "2026-10-18T16:00:00+02:00" }, { slug: "b", kickoff: "2026-10-25T16:00:00+02:00" }];
  ok(passendesSpiel(fs, "2026-10-18T16:00:00+02:00").slug === "a", "FuPa-Spiel bei gleicher Anstoßzeit");
  ok(passendesSpiel(fs, "2026-10-18T16:30:00+02:00").slug === "a", "Verlegung um 30 min wird noch gefunden");
  ok(passendesSpiel(fs, "2026-10-19T16:00:00+02:00") === null, "anderer Tag: nicht dasselbe Spiel");
  for (const z of ["2026-10-18T16:00:00+02:00", "2026-10-18T16:30:00+02:00", "2026-10-19T16:00:00+02:00"])
    ok(wPassend(fs, z)?.slug === passendesSpiel(fs, z)?.slug, "Worker sucht wie der GitHub-Lauf: " + z);
  gleich([saisonVon("2026-10-18T16:00:00+02:00"), saisonVon("2027-03-07T16:00:00+01:00"), saisonVon("2027-07-01T12:00:00+02:00")],
    ["2026-27", "2026-27", "2027-28"], "Saison aus dem Anstoß (neue ab Juli)");
  const vS = M.sicht(DS, 44831, t0);
  const a = M.liveAnzeige(Lv, vS, t0 + 7 * 60e3);
  ok(a && a.laeuft && a.zeit === "78'", "LIVE-Kasten, Minute zählt weiter (71 + 7)");
  ok(M.liveZeit(Lv, t0 + 40 * 60e3) === "90+", "nach 90 nur noch 90+");
  ok(M.liveZeit({ ...Lv, minute: 44, period: "started" }, t0 + 5 * 60e3) === "45+", "1. Halbzeit endet bei 45+");
  ok(M.liveZeit({ ...Lv, period: "halftime", running: false }, t0) === "Halbzeit", "Halbzeit");
  ok(M.liveZeit({ ...Lv, minute: 98, period: "firstHalfOvertime" }, t0) === "Verlängerung 98'", "Verlängerung");
  ok(M.liveZeit({ ...Lv, minute: 118, period: "secondHalfOvertime" }, t0 + 9 * 60e3) === "Verlängerung 120+", "Verlängerung gedeckelt bei 120");
  ok(M.liveZeit({ ...Lv, period: "penalty", running: false }, t0) === "Elfmeterschießen", "Elfmeterschießen");
  ok(M.liveAnzeige({ ...Lv, section: "POST" }, vS, t0).zeit === "Abpfiff", "nach Abpfiff: Endstand laut FuPa");
  ok(M.liveAnzeige({ ...Lv, section: "PRE" }, vS, t0) === null, "vor Anpfiff kein Kasten");
  ok(M.liveAnzeige(Lv, M.sicht(D, 45396, t0), t0) === null, "kein Kasten bei U13 1");
  ok(M.liveAnzeige({ ...Lv, hs: null, as: null, ticker: null, tore: [], karten: [] }, vS, t0) === null, "FuPa „LIVE“ ohne Tickerer: kein Kasten");
  ok(M.liveAnzeige(Lv, vS, Date.parse("2026-10-18T20:30:00+02:00")) === null, "spätestens 4 h nach Anstoß weg");
  const spFlf = roh(PH, "CC", "2026-10-18T16:00:00+02:00", SEN, BEG, 2, 1, { ak: 0, tag: 8 });
  const DF = aufbereiten({ saison: { id: "20262027", name: "Saison 2026-2027" }, vereinsSpiele: [spFlf],
    klassen: { 18888: { spiele: [spFlf], tabelle: [] } } });
  ok(M.liveAnzeige({ ...Lv, flfId: spFlf.match.id }, M.sicht(DF, 44831, t0), t0) === null, "FLF hat Ergebnis → Kasten weg");
  // Worker und GitHub-Lauf müssen dasselbe aus FuPa machen (zwei Kopien derselben Umrechnung).
  const Wk = kuerzen({ ...fupa, homeGoal: 2 });
  ok(Lv.fehl.length === 1 && Lv.fehl[0].name === "Max Muster" && Lv.fehl[0].heim && Lv.tore.length === 1, "verschossener Elfmeter getrennt von den Toren");
  gleich(M.ereignisListe(Lv).map(e => e.typ + e.min), ["tor12", "karte30", "fehl55"], "Kasten-Liste: Tor, Karte, verschossener Elfmeter nach Minute");
  for (const k of ["hs", "as", "section", "period", "running", "minute", "minuteAt", "tore", "karten", "fehl", "ticker"])
    ok(JSON.stringify(Wk[k]) === JSON.stringify(liveAus({ ...fupa, homeGoal: 2 }, flf)[k]), "Worker = GitHub-Lauf: " + k);
  ok(M.mitWorker(Lv, Wk).hs === 2 && M.mitWorker(Lv, Wk).h === Lv.h, "Worker-Stand gilt, Namen bleiben aus live.json");
  ok(M.mitWorker(Lv, { ...Wk, slug: "anderes-spiel" }).hs === 1, "Worker zu anderem Spiel wird ignoriert");
  ok(M.mitWorker(Lv, null) === Lv, "ohne Worker gilt GitHub");
  // Ohne GitHub-Lauf: Gerüst aus dem FLF-Spielplan, Worker per Anstoßzeit gefragt.
  const spS = M.liveSpiel(vS, t0);
  ok(spS && spS.id === flf.id, "laufendes Spiel der Seniors 1 aus dem Spielplan");
  ok(M.liveSpiel(M.sicht(D, 45396, t0), t0) === null, "kein Live für U13");
  // Seniors 2/3: nur mit FuPa-Slug aus dem Abruf (der Worker sucht per Anstoß nur Seniors 1).
  const vR = { ...vS, team: { ...vS.team, reiter: "Seniors 2" } };
  ok(M.liveSpiel(vR, t0) === null, "Seniors 2 ohne Slug: kein Live");
  const spR = M.liveSpiel(vR, t0, { [flf.id]: "fc-koeppchen-mr1-x-261018" });
  ok(spR && spR.slug === "fc-koeppchen-mr1-x-261018" && M.liveBasis(null, spR).slug === spR.slug, "Seniors 2 mit Slug: Worker direkt");
  const spT = M.liveSpiel(vR, t0, { [flf.id]: vR.ids.has(flf.h.id) ? "beggen-mr1-fc-koeppchen-mr1-261018" : "fc-koeppchen-mr1-x-261018" });
  ok(spT.h.id === flf.a.id && spT.a.id === flf.h.id, "Heim/Gast bei FuPa andersherum: Seiten getauscht");
  ok(M.liveSpiel({ ...vS, team: { ...vS.team, reiter: "Seniors 4" } }, t0, { [flf.id]: "x" }) === null, "andere Reiter nicht");
  // Endstand von FuPa bleibt, bis die FLF ihr Ergebnis hat (23.10.2026: Seniors 3 um 23 Uhr weg, FLF noch leer).
  {
    const an = Date.parse(flf.d), spaet = an + 200 * 60e3;
    ok(M.liveSpiel(vS, spaet) === null, "nach 180 min ohne Nachfrage-Erlaubnis kein Live-Spiel mehr");
    ok(M.liveSpiel(vS, spaet, {}, () => true)?.id === flf.id, "nach 180 min: Spiel bleibt, wenn der Endstand bekannt ist");
    ok(M.liveSpiel(vS, an + 49 * 3600e3, {}, () => true) === null, "nach 48 h nicht mehr");
    ok(M.liveAnzeige({ ...Lv, section: "POST" }, vS, an + 6 * 3600e3)?.zeit === "Abpfiff", "Endstand laut FuPa auch 6 h nach Anstoß");
    ok(M.liveAnzeige({ ...Lv, section: "POST" }, vS, an + 49 * 3600e3) === null, "Endstand nach 48 h weg");
    ok(M.liveAnzeige({ ...Lv, section: "LIVE" }, vS, an + 6 * 3600e3) === null, "hängender LIVE-Stand bleibt bei 4 h");
    ok(M.liveSpiel(M.sicht(DF, 44831, t0), spaet, {}, () => true) === null, "FLF hat Ergebnis → kein spätes Live-Spiel");
  }
  {
    const sp = (id, d) => ({ id, d, h: { id: 7, n: "FC Koeppchen Wormeldange I" }, a: { id: 8, n: "B" } });
    const DR = { teams: [{ id: 7, reiter: "Seniors 2", klassen: [5] }, { id: 9, reiter: "U13 1", klassen: [5] }],
      klassen: { 5: { n: "R1", typ: "CC", spiele: [sp(1, "2026-10-19T20:00:00+02:00"), sp(2, "2026-12-19T20:00:00+01:00"),
        sp(3, "2026-10-01T20:00:00+02:00"), sp(4, "2026-10-26T19:30:00+01:00")] } } };
    const fsR = [{ kickoff: "2026-10-19T20:00:00+02:00", slug: "fc-koeppchen-mr1-titus-261019" },
                 { kickoff: "2026-10-26T19:30:00+01:00", slug: "fremd-mr1-261026" }];
    const r = reserveSlugs(DR, { "Seniors 2": fsR }, passendesSpiel, Date.parse("2026-10-19T12:00:00+02:00"));
    gleich(r, { 1: "fc-koeppchen-mr1-titus-261019" }, "Reserve-Slugs: nur nahe Spiele, nur Koeppchen-Slugs");
  }
  const b0 = M.liveBasis(null, spS);
  ok(b0.slug === null && b0.flfId === flf.id && b0.h === flf.h.n, "Gerüst ohne live.json");
  ok(M.liveBasis({ ...Lv, flfId: 1 }, spS).slug === null, "live.json vom letzten Spiel gilt nicht");
  const mw = M.mitWorker(b0, { ...Wk, fuer: flf.id });
  ok(mw.hs === 2 && mw.slug === Wk.slug && /fupa\.net\/match\//.test(mw.url), "Worker füllt das Gerüst samt Slug");
  ok(M.mitWorker(b0, { ...Wk, fuer: 999 }).hs === undefined, "Worker-Antwort für ein anderes Spiel zählt nicht");
  ok(M.liveAnzeige(mw, vS, t0) && M.liveAnzeige(b0, vS, t0) === null, "Kasten erst mit Worker-Daten");
  // Unsere Woche
  {
    const di = Date.parse("2026-10-20T12:00:00+02:00");
    gleich(M.wocheTage(di), ["2026-10-19","2026-10-20","2026-10-21","2026-10-22","2026-10-23","2026-10-24","2026-10-25"], "Woche Mo–So um einen Dienstag");
    gleich(M.wocheTage(Date.parse("2026-10-25T21:59:00+02:00"))[0], "2026-10-19", "Sonntag vor 22 Uhr: noch diese Woche");
    gleich(M.wocheTage(Date.parse("2026-10-25T22:00:00+01:00"))[0], "2026-10-26", "Sonntag ab 22 Uhr: nächste Woche (auch über die Zeitumstellung)");
    const w = M.wocheSpiele(D, M.wocheTage(di), di);
    ok(w.filter(sp => sp.d.startsWith("2026-10-24")).length === 1, "Pokalspiel nur einmal, obwohl bei U13 1 und U13 2");
    ok(w.find(sp => sp.d.startsWith("2026-10-24"))?.reiter === "MIN", "Pokal ohne I/II heißt „MIN“");
    ok(!w.some(sp => sp.d.startsWith("2026-10-17")), "Spiel der Vorwoche nicht dabei");
    const bil = M.wocheBilanz([{ gespielt: true, heim: true, hs: 2, as: 1 }, { gespielt: true, heim: false, hs: 2, as: 1 },
      { gespielt: true, heim: true, hs: 1, as: 1 }, { gespielt: true, heim: true, hs: 3, as: 0, erg: false }]);
    gleich(bil, { s: 1, u: 1, n: 1 }, "Bilanz: Heim/Gast richtig, ohne veröffentlichte Ergebnisse (U9/U11) nicht gezählt");
  }
  // Countdown 15 min vor Anpfiff
  {
    const sp = { d: "2026-10-19T20:00:00+02:00" }, um = hm => Date.parse("2026-10-19T" + hm + ":00+02:00");
    gleich([um("19:44"), um("19:45"), um("19:48:30".slice(0, 5)) + 30e3, um("19:59") + 30e3, um("20:00")].map(t => M.minutenBisAnpfiff(sp, t)),
      [null, 15, 12, 1, null], "Countdown: ab 15 min, aufgerundet, beim Anpfiff weg");
    ok(M.minutenBisAnpfiff({ d: "2026-12-05T00:00:01+01:00" }, Date.parse("2026-12-04T23:50:00+01:00")) === null, "Uhrzeit offen: kein Countdown");
  }
  // „Heute Spieltag“
  const morgens = Date.parse("2026-10-18T09:00:00+02:00");
  const hm = M.spieltagHeute(M.sicht(DS, 44831, morgens), morgens);
  ok(hm && hm.sp.id === flf.id && !hm.begonnen, "morgens: Heute Spieltag, noch nicht begonnen");
  const hl = M.spieltagHeute(M.sicht(DS, 44831, t0), t0);
  ok(hl && hl.begonnen, "nach Anstoß: Spiel läuft");
  ok(M.spieltagHeute(M.sicht(DS, 44831, Date.parse("2026-10-17T20:00:00+02:00")), Date.parse("2026-10-17T20:00:00+02:00")) === null, "am Vortag kein Spieltag-Kasten");
  ok(M.spieltagHeute(M.sicht(DS, 44831, Date.parse("2026-10-18T19:30:00+02:00")), Date.parse("2026-10-18T19:30:00+02:00")) === null, "3 h nach Anstoß weg");
  ok(M.spieltagHeute(M.sicht(DF, 44831, t0), t0) === null, "mit FLF-Ergebnis weg");
  gleich(["penalty_foul", "goal_headed", "goal_shoot", "goal_own_goal", "goal_free_kick", "penalty_shootout",
          "goal_scrounger", "goal_distance_shoot", ""].map(M.torArt),
    ["Elfmeter", "Kopfball", "", "Eigentor", "Freistoß", "Elfmeterschießen", "Abstauber", "Fernschuss", ""],
    "Torart mit den echten FuPa-Namen aus 11 Spielen");
  gleich(["card_red", "card_yellow_red", "card_yellow"].map(a => M.kartenArt(a).text), ["Rot", "Gelb-Rot", "Gelb"], "Kartenarten");
  gleich(Lv.karten.map(k => [k.min, k.heim]), [[30, false]], "Karte aus FuPa übernommen, Gast erkannt");
  gleich(M.ereignisListe(Lv).map(e => e.typ + e.min), ["tor12", "karte30", "fehl55"], "Tore, Karten und verschossene Elfmeter nach Minute");
  ok(M.ereignisListe({ tore: Lv.tore }).length === 1, "alte live.json ohne Karten geht");
  ok(M.imLiveFenster(vS, t0) && !M.imLiveFenster(vS, Date.parse("2026-10-19T12:00:00+02:00")), "Abfrage jede Minute nur im Fenster");
}

// BGL Ligue und Nationalteam (Reiter ohne Kalender/Ticker).
{
  const sp = (tag, d, gespielt) => ({ id: tag * 10 + d.length, tag, d, h: { id: 1, n: "A" }, a: { id: 2, n: "B" }, hs: gespielt ? 1 : null, as: gespielt ? 0 : null, gespielt });
  const bgl = { n: "BGL Ligue", tabelle: [], spiele: [
    sp(8, "2026-10-04T16:00:00+02:00", true), sp(9, "2026-10-17T18:00:00+02:00", true), sp(9, "2026-10-18T16:00:00+02:00", false),
    sp(10, "2026-10-25T16:00:00+01:00", false), sp(11, "2026-11-01T16:00:00+01:00", false), sp(12, "2026-11-08T16:00:00+01:00", false),
    sp(5, "2026-12-02T19:00:00+01:00", false) /* verlegt */] };
  const v = M.bglSicht(bgl, Date.parse("2026-10-19T10:00:00+02:00"));
  ok(v.letzter[0] === 9 && v.letzter[1].length === 2, "BGL: letzter Spieltag 9, auch mit offenem Spiel");
  gleich(v.naechste.map(t => t[0]), [10, 11], "BGL: zwei nächste Spieltage");
  const v0 = M.bglSicht({ spiele: bgl.spiele.map(x => ({ ...x, gespielt: false })) }, Date.parse("2026-07-01T10:00:00+02:00"));
  ok(v0.letzter === null && v0.naechste[0][0] === 5, "BGL vor Saisonbeginn: kein letzter Spieltag, ab dem ersten");
  ok(M.bglSicht({ spiele: bgl.spiele.slice(0, 2) }, Date.parse("2026-10-19T10:00:00+02:00")).naechste.length === 0, "BGL Saisonende: keine nächsten");
  const g = (h, a, hs, as) => ({ d: "2026-08-01", h: { id: h, n: h }, a: { id: a, n: a }, hs, as, gespielt: true });
  const erg = [g("A", "B", 2, 0), g("C", "A", 1, 1), g("B", "C", 3, 1)];
  const t1 = M.bglTabelle({ spiele: erg, tabelle: [{ pl: 1, id: "A", n: "A", sp: 1, pkt: 3 }] });
  ok(t1.selbst && t1.flfSp === 1, "BGL: FLF-Tabelle zurück → selbst gerechnet");
  gleich(t1.tabelle.map(r => [r.pl, r.id, r.sp, r.pkt, r.t, r.g]), [[1, "A", 2, 4, 3, 1], [2, "B", 2, 3, 3, 3], [3, "C", 2, 1, 2, 4]], "BGL: eigene Tabelle Punkte/Tore");
  const t2 = M.bglTabelle({ spiele: [{ ...erg[0], d: "2026-08-01" }, { ...erg[1], d: "2026-08-08" }, { ...erg[2], d: "2026-08-15" }],
    tabelle: [{ id: "A", n: "A", sp: 1, pkt: 3 }, { id: "B", n: "B", sp: 1, pkt: -12 }, { id: "C", n: "C", sp: 0, pkt: 0 }] });
  gleich(t2.tabelle.map(r => [r.id, r.pkt, r.abzug]), [["A", 4, 0], ["C", 1, 0], ["B", -9, -12]], "BGL: Punktabzug aus der FLF-Tabelle bleibt");
  const flf = [{ pl: 1, id: "X", n: "X", sp: 2, pkt: 6 }];
  ok(M.bglTabelle({ spiele: erg, tabelle: flf }).tabelle === flf, "BGL: aktuelle FLF-Tabelle gilt");
  const st = (rank, slug, full, m, w, d, l, o, a, p) => ({ rank, matches: m, wins: w, draws: d, defeats: l, ownGoals: o, againstGoals: a, points: p, team: { slug, name: { full } } });
  const ft = fupaTabelleMitFlfNamen([st(1, "a", "FC A-Dorf", 2, 1, 1, 0, 3, 1, 4), st(2, "b", "B-Dorf", 2, 1, 0, 1, 3, 3, -9), st(3, "x", "Unbekannt", 5, 0, 0, 5, 0, 9, 0)], erg, {}, 1);
  gleich(ft.tabelle.map(r => [r.pl, r.id, r.n, r.pkt]), [[1, "A", "A", 4], [2, "B", "B", -9], [3, "x", "Unbekannt", 0]], "BGL: FuPa-Tabelle mit FLF-Namen, Abzug bleibt, Unpassendes behält FuPa-Namen");
  gleich(ft.namen, { a: "A", b: "B" }, "BGL: Zuordnung wird gemerkt");
  ok(fupaTabelleMitFlfNamen([st(1, "a", "FC A-Dorf", 2, 1, 1, 0, 3, 1, 4)], erg).tabelle[0].n === "FC A-Dorf", "BGL: vor dem 3. Spiel keine neue Zuordnung");
  // Saisonanfang: zwei Vereine mit denselben Zahlen → nur das Gedächtnis hilft.
  const gleichAuf = [{ d: "2027-08-01", h: { id: 7, n: "A" }, a: { id: 8, n: "C" }, hs: 1, as: 0, gespielt: true },
                     { d: "2027-08-01", h: { id: 9, n: "B" }, a: { id: 10, n: "D" }, hs: 1, as: 0, gespielt: true }];
  const neuSaison = fupaTabelleMitFlfNamen([st(1, "a", "FC A-Dorf", 1, 1, 0, 0, 1, 0, 3), st(2, "b", "B-Dorf", 1, 1, 0, 0, 1, 0, 3), st(3, "n", "Neuling", 1, 1, 0, 0, 1, 0, 3)], gleichAuf, ft.namen, 1);
  gleich(neuSaison.tabelle.map(r => [r.id, r.n]), [[7, "A"], [9, "B"], ["n", "Neuling"]], "BGL: gemerkte Namen gelten auch bei gleichen Zahlen, Neuling bleibt FuPa");
  // Gemerkt geht vor: passt eine Zeile zufällig auf einen anderen Verein, bleibt der gemerkte Name.
  const verwechselt = fupaTabelleMitFlfNamen([st(1, "a", "FC A-Dorf", 2, 1, 0, 1, 3, 3, 3)], erg, { a: "A" }, 1);
  ok(verwechselt.tabelle[0].n === "A" && verwechselt.namen.a === "A", "BGL: gemerkte Zuordnung wird nicht überschrieben");
  // Kein Name zweimal: der Neue passt auf B, aber B ist schon vergeben → FuPa-Name.
  const doppelt = fupaTabelleMitFlfNamen([st(1, "q", "Quer", 2, 1, 0, 1, 3, 3, 3)], erg, { b: "B" }, 1);
  ok(doppelt.tabelle[0].n === "Quer" && !doppelt.namen.q, "BGL: ein schon vergebener FLF-Name wird nicht doppelt vergeben");
  // FuPa-Seite nicht eindeutig (zwei Zeilen mit gleichen Zahlen) → keine Zuordnung.
  const zwei = fupaTabelleMitFlfNamen([st(1, "a", "X1", 2, 1, 1, 0, 3, 1, 4), st(2, "z", "X2", 2, 1, 1, 0, 3, 1, 4)], erg, {}, 1);
  ok(zwei.tabelle.every(r => r.n.startsWith("X")), "BGL: gleiche Zahlen auf FuPa-Seite → keine Zuordnung");
  gleich(M.extraReiter({ bgl, nati: null }).map(t => t.id), ["bgl", "jk"], "BGL/Roude Léiw nur, wenn Daten da sind; Jugend immer, als letzter");
  // Reiter-Raster: jede Reihe füllt genau 60 Spalten, Handy (4) und Computer (6), für jede Zahl von Reitern.
  for (let n = 1; n <= 30; n++) {
    const b = M.reiterBreiten(n);
    for (const [k, sp] of [[0, 4], [1, 6]]) {
      let reihe = 0, ok = true, volle = 0;
      b.forEach(x => { const w = x[k]; if (!Number.isInteger(w)) ok = false; reihe += w; if (reihe === 60) { reihe = 0; volle++; } else if (reihe > 60) ok = false; });
      if (!ok || reihe !== 0 || volle !== Math.ceil(n / sp)) { gleich([n, sp, b.map(x => x[k])], "volle Reihen", "Reiter-Raster ohne Lücke"); break; }
    }
  }
  gleich(M.reiterBreiten(15).map(x => x[0]).slice(-4), [15, 20, 20, 20], "15 Reiter am Handy: letzte Reihe 3 gleich breite");
  gleich(M.reiterBreiten(15).map(x => x[1]).slice(-4), [10, 20, 20, 20], "15 Reiter am Computer: letzte Reihe 3 gleich breite");
  gleich(M.reiterBreiten(16).map(x => x[0]).slice(-4), [15, 15, 15, 15], "16 Reiter am Handy: alle gleich");

  const r = (typ, slug, title, cat) => ({ type: typ, slug, title, competitionSeason: { slug: "uefa-nations-league", name: "UEFA Nations League", category: { id: cat } } });
  const f = (id, kickoff, section, round) => ({ id, kickoff, section, homeTeam: { name: { full: "Luxemburg" } }, awayTeam: { name: { full: "Estland" } },
    homeGoal: section === "POST" ? 0 : null, awayGoal: section === "POST" ? 1 : null, round });
  const test = { type: "league", slug: "99", competitionSeason: { slug: "testspiele", name: "Testspiele", category: { id: 6 } } };
  const roh = [f(1, "2026-03-26T18:00:00+01:00", "POST", r("cupko", "quali-playoffs", "PlayOff", 4)),
               f(2, "2026-06-03T20:45:00+02:00", "POST", test),
               f(3, "2026-10-06T20:45:00+02:00", "POST", r("cupgroup", "c4", "C4", 4)),
               f(4, "2026-11-13T20:45:00+01:00", "PRE", r("cupgroup", "c4", "C4", 4)),
               f(5, "2027-03-25T20:45:00+01:00", "PRE", { type: "cupgroup", slug: "f", title: "F", competitionSeason: { slug: "wm-quali", name: "WM-Qualifikation", category: { id: 4 } } })];
  gleich(natiGruppe(roh, Date.parse("2026-10-19T12:00:00+02:00")), { comp: "uefa-nations-league", group: "c4", n: "UEFA Nations League · Gruppe C4" }, "Nati: Gruppe des nächsten Pflichtspiels");
  ok(natiGruppe(roh, Date.parse("2026-12-01T12:00:00+01:00")).comp === "wm-quali", "Nati: wechselt von selbst zur Qualifikation");
  ok(natiGruppe(roh.slice(0, 4), Date.parse("2026-12-01T12:00:00+01:00")).group === "c4", "Nati: ohne neues Pflichtspiel bleibt die letzte Gruppe");
  ok(natiGruppe(roh.slice(0, 2), Date.parse("2026-12-01T12:00:00+01:00")) === null, "Nati: Testspiele und K.-o. haben keine Tabelle");
  const ns = natiSpiel(roh[2]);
  ok(ns.h.n === "Luxemburg" && ns.hs === 0 && ns.gespielt && ns.wett === "UEFA Nations League" && ns.runde === "C4", "Nati: Spiel umgerechnet");
  const tab = natiTabelle([{ rank: 4, matches: 4, wins: 1, draws: 0, defeats: 3, ownGoals: 2, againstGoals: 7, points: 3, team: { name: { full: "Luxemburg" } } }]);
  gleich(tab, [{ pl: 4, id: "Luxemburg", n: "Luxemburg", sp: 4, s: 1, u: 0, nl: 3, t: 2, g: 7, pkt: 3 }], "Nati: Tabelle umgerechnet");
  const nv = M.natiSicht({ spiele: roh.map(natiSpiel), gruppe: null }, Date.parse("2026-10-19T12:00:00+02:00"));
  gleich([nv.kommend.map(s => s.id), nv.gespielt.map(s => s.id)], [[4, 5], [3, 2, 1]], "Nati: kommend und Ergebnisse");
  const nvs = M.natiSicht({ spiele: roh.map(m => ({ ...natiSpiel(m), slug: "lux-" + m.id })), gruppe: null }, 0);
  const t4 = Date.parse("2026-11-13T20:45:00+01:00");
  ok(M.natiLiveSpiel(nvs, t4 - 10 * 60e3)?.id === 4 && M.natiLiveSpiel(nvs, t4 + 170 * 60e3)?.id === 4, "Nati live: 15 min vor bis 180 min nach Anstoß");
  ok(M.natiLiveSpiel(nvs, t4 - 20 * 60e3) === null && M.natiLiveSpiel(nvs, t4 + 190 * 60e3) === null, "Nati live: außerhalb des Fensters nichts");
  ok(M.natiLiveSpiel(nvs, t4 + 190 * 60e3, () => true)?.id === 4, "Nati: Endstand bleibt nach dem Fenster, solange kein Ergebnis da ist");
  ok(M.natiLiveSpiel(nvs, t4 + 49 * 3600e3, () => true) === null, "Nati: nach 48 h nicht mehr");
  const nh = M.spieltagHeute(M.natiSicht({ spiele: roh.map(natiSpiel), gruppe: null }, t4 - 8 * 3600e3), t4 - 8 * 3600e3);
  ok(nh && nh.sp.id === 4 && !nh.begonnen, "Nati: Heute-Spieltag-Kasten am Länderspieltag");
}

// Plan B: Worker stößt den FLF-Abruf an (Zeiten in Luxemburger Zeit, Sommer und Winter).
{
  const f = iso => abrufFaellig(Date.parse(iso));
  ok(f("2026-10-24T08:00:00+02:00") && f("2026-10-24T14:45:00+02:00") && f("2026-10-24T22:00:00+02:00"), "Samstag 8–22 Uhr jede Viertelstunde (Sommerzeit)");
  ok(!f("2026-10-24T07:45:00+02:00") && !f("2026-10-24T22:15:00+02:00") && !f("2026-10-24T14:50:00+02:00"), "nicht vor 8, nicht nach 22, nur Viertelstunden");
  ok(f("2026-10-25T08:00:00+01:00") && f("2026-10-25T21:45:00+01:00") && !f("2026-10-25T07:45:00+01:00"), "Sonntag nach der Zeitumstellung: Fenster bleibt 8–22 Uhr");
  ok(f("2026-10-26T22:15:00+01:00") && !f("2026-10-26T21:15:00+01:00") && !f("2026-10-26T22:00:00+01:00"), "Mo–Fr 22:15 Ortszeit, auch im Winter");
  ok(f("2026-10-23T22:15:00+02:00") && !f("2026-10-23T21:15:00+02:00"), "Freitag wie Wochentag, Sommerzeit");
  let tage = 0; for (let t = Date.parse("2026-10-24T00:00:00+02:00"); t < Date.parse("2026-10-31T00:00:00+01:00"); t += 15 * 60e3) tage += abrufFaellig(t);
  ok(f("2026-10-21T23:30:00+02:00") && f("2026-10-31T23:30:00+01:00") && !f("2026-10-21T23:15:00+02:00"), "jeden Abend 23:30 (Sommer und Winter)");
  let minuten = 0; for (let t = Date.parse("2026-10-24T00:00:00+02:00"); t < Date.parse("2026-10-31T00:00:00+01:00"); t += 60e3) minuten += abrufFaellig(t);
  ok(minuten === tage, "Takt jede Minute: FLF-Abruf trotzdem nur zu denselben Zeiten");
  ok(tage === 2 * 57 + 5 + 7 + 7 + 5, "eine Woche: 57 Anstöße je Wochenendtag + 5 Abende + 7× 23:30 + 7× 7:00 + 5× 12:00 unter der Woche, waren " + tage);
  ok(f("2026-10-27T12:00:00+01:00") && f("2026-07-07T12:00:00+02:00") && !f("2026-10-27T12:15:00+01:00"), "Mo–Fr auch 12:00 (Sommer und Winter)");
  ok(f("2026-10-20T07:00:00+02:00") && !f("2026-10-20T07:15:00+02:00") && f("2026-10-27T07:00:00+01:00"), "7:00 Luxemburger Zeit, auch nach der Zeitumstellung");
  // scheduled(): ohne Token nichts, mit Token genau ein POST an GitHub.
  const aufrufe = [], echt = globalThis.fetch;
  globalThis.fetch = async (url, o) => { aufrufe.push([url, o]); return new Response(null, { status: 204 }); };
  const warte = []; const ctx = { waitUntil: p => warte.push(p) };
  await worker.scheduled({ scheduledTime: Date.parse("2026-10-24T10:00:03+02:00") }, {}, ctx);
  ok(aufrufe.length === 0, "ohne GITHUB_TOKEN kein Anstoß");
  await worker.scheduled({ scheduledTime: Date.parse("2026-10-24T10:00:03+02:00") }, { GITHUB_TOKEN: "x" }, ctx);
  await worker.scheduled({ scheduledTime: Date.parse("2026-10-24T03:00:00+02:00") }, { GITHUB_TOKEN: "x" }, ctx);
  await Promise.all(warte);
  // Worker liefert Koeppchen- und Länderspiele, sonst nichts.
  const vorher = aufrufe.length;
  const fremd = await worker.fetch(new Request("https://w/?slug=fc-irgendwer-m1-fc-anderer-m1-261018"));
  ok(fremd.status === 400 && aufrufe.length === vorher, "Worker: fremdes Spiel abgelehnt, FuPa nicht gefragt");
  globalThis.fetch = async () => new Response(JSON.stringify({ slug: "luxemburg-m1-estland-m1-261113", homeGoal: 1, awayGoal: 0, section: "LIVE" }), { status: 200 });
  const lux = await worker.fetch(new Request("https://w/?slug=luxemburg-m1-estland-m1-261113"));
  ok(lux.status === 200 && (await lux.json()).hs === 1, "Worker: Länderspiel Luxemburg erlaubt");
  globalThis.fetch = echt;
  {
    // Eine FuPa-Antwort gilt 60 s, auch über Instanzen hinweg (D1), für Handys und Minuten-Lauf gemeinsam.
    const db = new Map(), D1 = { prepare: q => ({ bind: (...v) => ({
      first: async () => /^SELECT/.test(q) ? db.get(v[0]) || null : null,
      run: async () => { if (/^INSERT/.test(q)) db.set(v[0], { t: v[1], roh: v[2] }); } }), run: async () => {} }) };
    let n = 0, stand = 1;
    globalThis.fetch = async () => { n++; return new Response(JSON.stringify({ homeGoal: stand, awayGoal: 0, section: "LIVE" }), { status: 200 }); };
    const t0 = Date.parse("2026-11-01T16:30:00+01:00"), slug = "fc-koeppchen-m1-test-merken";
    const a1 = await fupaSpiel(slug, D1, t0); stand = 2;
    const a2 = await fupaSpiel(slug, D1, t0 + 30e3), a3 = await fupaSpiel(slug, D1, t0 + 59e3);
    ok(n === 1 && a1.f.homeGoal === 1 && a2.f.homeGoal === 1 && a3.t === t0, "FuPa: innerhalb 60 s nur ein Abruf");
    const a4 = await fupaSpiel(slug, D1, t0 + 61e3);
    ok(n === 2 && a4.f.homeGoal === 2 && db.get(slug).t === t0 + 61e3, "FuPa: nach 60 s neu, Stand in D1 geteilt");
    globalThis.fetch = async () => { n++; return new Response("", { status: 500 }); };
    const a5 = await fupaSpiel(slug, D1, t0 + 200e3);
    ok(n === 3 && a5.f.homeGoal === 2, "FuPa nicht erreichbar: letzter Stand bleibt");
  }
  globalThis.fetch = echt;
  ok(aufrufe.length === 1 && aufrufe[0][0].endsWith("/actions/workflows/fussball.yml/dispatches")
     && aufrufe[0][1].method === "POST" && JSON.parse(aufrufe[0][1].body).ref === "main"
     && aufrufe[0][1].headers.authorization === "Bearer x", "mit Token ein POST an GitHub, nachts keiner");
}


// Anonymer Zähler im Worker, mit nachgebautem D1 (nur die drei Anweisungen, die er braucht).
{
  const tage = new Map(), rei = new Map(), arten = new Map(), std = new Map(), ges = new Map(), erste = new Map(), ich = new Map(), fremd = new Map();
  const st = sql => ({ sql, a: [], bind(...a) { this.a = a; return this; },
    async run() {
      if (sql.startsWith("INSERT INTO tage")) { const [t, h] = this.a, x = tage.get(t) || { tag: t, handys: 0, oeffnungen: 0 }; x.handys += h; x.oeffnungen++; tage.set(t, x); }
      if (sql.startsWith("INSERT INTO reiter")) { const k = this.a.join("|"); rei.set(k, (rei.get(k) || 0) + 1); }
      if (sql.startsWith("INSERT INTO arten")) { const [t, a, h] = this.a, k = t + "|" + a, x = arten.get(k) || { tag: t, art: a, handys: 0, oeffnungen: 0 }; x.handys += h; x.oeffnungen++; arten.set(k, x); }
      if (sql.startsWith("INSERT INTO angesehen")) { const k = this.a.join("|"); ges.set(k, (ges.get(k) || 0) + 1); }
      if (sql.startsWith("INSERT INTO erste")) { const k = this.a.join("|"); erste.set(k, (erste.get(k) || 0) + 1); }
      if (sql.startsWith("INSERT INTO ich")) { const k = this.a.join("|"); ich.set(k, (ich.get(k) || 0) + 1); }
      if (sql.startsWith("INSERT INTO fremd")) { const k = this.a.join("|"); fremd.set(k, (fremd.get(k) || 0) + 1); }
      if (sql.startsWith("INSERT INTO stunden")) { const k = this.a.join("|"); std.set(k, (std.get(k) || 0) + 1); }
    },
    async all() {
      if (sql.startsWith("SELECT tag, handys")) return { results: [...tage.values()].sort((a, b) => b.tag.localeCompare(a.tag)) };
      if (sql.startsWith("SELECT tag, art, n FROM erste")) return { results: [...erste].map(([k, n]) => { const [tag, art] = k.split("|"); return { tag, art, n }; }) };
      if (sql.startsWith("SELECT tag, wer")) return { results: [...fremd].map(([k, n]) => { const [tag, wer] = k.split("|"); return { tag, wer, n }; }) };
      if (sql.startsWith("SELECT tag, was")) return { results: [...ich].map(([k, n]) => { const [tag, was] = k.split("|"); return { tag, was, n }; }) };
      if (sql.startsWith("SELECT tag, art")) return { results: [...arten.values()] };
      const quelle = sql.includes("FROM angesehen") ? ges : sql.includes("FROM stunden") ? std : rei;
      return { results: [...quelle].map(([k, n]) => { const [tag, x] = k.split("|"); return { tag, k: sql.includes("FROM stunden") ? +x : x, n }; }) };
    } });
  const db = { prepare: st, batch: async l => { for (const x of l) await x.run(); } };
  await zaehlen(db, "2026-10-24", true, "U13 1", "app", 16);
  await zaehlen(db, "2026-10-24", false, "U13 1", "app", 16);
  await zaehlen(db, "2026-10-24", true, "Seniors 1", "web", 9);
  await zaehlen(db, "2026-10-24", false, "<script>", "boese", 24);
  gleich(tage.get("2026-10-24"), { tag: "2026-10-24", handys: 2, oeffnungen: 4 }, "Zähler: 2 Handys, 4 Öffnungen");
  ok(rei.get("2026-10-24|U13 1") === 2 && rei.size === 2, "Zähler: Reiter gezählt, Unsinn verworfen");
  ok(arten.get("2026-10-24|app").handys === 1 && arten.get("2026-10-24|app").oeffnungen === 2 && arten.get("2026-10-24|web").handys === 1 && arten.size === 2, "Zähler: App/Browser getrennt, Unsinn verworfen");
  ok(std.get("2026-10-24|16") === 2 && std.get("2026-10-24|9") === 1 && std.size === 2, "Zähler: Stunden gezählt, 24 verworfen");
  ok(stundeLux(Date.parse("2026-10-24T14:30:00Z")) === 16 && stundeLux(Date.parse("2026-10-26T14:30:00Z")) === 15 && stundeLux(Date.parse("2026-10-24T22:10:00Z")) === 0, "Stunde in Luxemburger Zeit (Sommer/Winter, Mitternacht 0)");
  await ansehen(db, "2026-10-24", "U9 1"); await ansehen(db, "2026-10-24", "U9 1"); await ansehen(db, "2026-10-24", "<b>");
  ok(ges.get("2026-10-24|U13 1") === 2 && ges.get("2026-10-24|Seniors 1") === 1 && ges.get("2026-10-24|U9 1") === 2 && ges.size === 3, "Angesehen: Öffnen und Umschalten gezählt, Unsinn verworfen");
  ok(rei.size === 2 && tage.get("2026-10-24").oeffnungen === 4, "Umschalten zählt nicht als Öffnung");
  const seite = await zahlenSeite(db);
  ok(/Reiter angesehen[^]*<td>U9 1<\/td><td>2<\/td>/.test(seite), "Zahlen-Seite zeigt angesehene Reiter");
  ok(seite.includes("<td>Sa 24.10.</td><td>2</td><td>4</td><td>1 / 2</td><td>1 / 1</td>") && seite.includes("U13 1") && seite.includes("<td>16 Uhr</td><td>2</td>") && seite.includes("<td>09 Uhr</td><td>1</td>"), "Zahlen-Seite zeigt Tag, App/Browser, Stunden und Reiter");
  // Je Tag getrennt, darunter alle Tage zusammen.
  await zaehlen(db, "2026-10-25", true, "BGL", "web", 20, true);
  await zaehlen(db, "2026-10-25", true, "Woche", "app", 21, true);
  await zaehlen(db, "2026-10-25", false, "Woche", "app", 21);
  const zwei = await zahlenSeite(db);
  const tag25 = zwei.slice(zwei.indexOf("<summary>So 25.10."), zwei.indexOf("<summary>Sa 24.10."));
  const tag24 = zwei.slice(zwei.indexOf("<summary>Sa 24.10."), zwei.indexOf("Alle 30 Tage"));
  const gesamt = zwei.slice(zwei.indexOf("Alle 30 Tage"));
  ok(tag25.includes("<td>20 Uhr</td><td>1</td>") && tag25.includes("<td>BGL</td><td>1</td>") && !tag25.includes("U13 1"), "Zahlen je Tag: 25.10. nur seine Öffnung");
  ok(tag24.includes("<td>16 Uhr</td><td>2</td>") && !tag24.includes("BGL") && tag24.includes("<td>U9 1</td><td>2</td>"), "Zahlen je Tag: 24.10. ohne den 25.");
  ok(gesamt.includes("<td>BGL</td><td>1</td>") && gesamt.includes("<td>U13 1</td><td>2</td>") && gesamt.includes("<td>20 Uhr</td>"), "Zahlen zusammen: beide Tage");
  ok(erste.get("2026-10-25|web") === 1 && erste.get("2026-10-25|app") === 1 && erste.size === 2, "Neue Nutzer: nur mit erst, je App/Browser");
  ok(zwei.includes("<td>So 25.10.</td><td>2</td><td>3</td><td>1 / 2</td><td>1 / 1</td><td>2</td>") && zwei.includes("<td>Sa 24.10.</td><td>2</td><td>4</td><td>1 / 2</td><td>1 / 1</td><td>0</td>") && zwei.includes("<td>1 / 1</td><td>0</td>") && zwei.includes("Öffnungen, 2 neu (App 1, Browser 1)</summary>"), "Zahlen-Seite: Spalte Neu");
  ok(zwei.indexOf("<details open><summary>So 25.10.") > 0 && !zwei.includes("<details open><summary>Sa 24.10."), "neuester Tag aufgeklappt, ältere zu");
  // Eigenes Gerät: nur in der Tabelle ich, nirgends sonst.
  const vorherT = JSON.stringify([...tage, ...rei, ...arten, ...std, ...ges, ...erste]);
  await worker.fetch(new Request("https://w/?zaehle=1&neu=1&erst=1&art=app&reiter=U13%201&ich=1"), { DB: db });
  await worker.fetch(new Request("https://w/?zaehle=1&neu=0&art=app&reiter=U13%201&ich=1"), { DB: db });
  await worker.fetch(new Request("https://w/?angesehen=1&reiter=BGL&ich=1"), { DB: db });
  ok(JSON.stringify([...tage, ...rei, ...arten, ...std, ...ges, ...erste]) === vorherT && ich.size === 2, "Eigenes Gerät: zählt nirgends mit, nur getrennt");
  const mitIch = await zahlenSeite(db);
  ok([...ich.keys()].every(k => k.endsWith("|oeffnung") ? ich.get(k) === 2 : ich.get(k) === 1) && /Eigene Geräte[^]*<td>2<\/td><td>1<\/td>/.test(mitIch), "Zahlen-Seite: eigene Geräte getrennt (2 Öffnungen, 1 Umschalten)");
  {
    const geloescht = []; const db5 = { prepare: sql => ({ bind: (...a) => ({ sql, a }), sql }), batch: async l => { for (const x of l) if (x.sql?.startsWith("DELETE")) geloescht.push(x.a[0]); } };
    await ichZaehlen(db5, "2026-10-30", "oeffnung");
    ok(geloescht[0] === "2026-10-26", "Eigene Geräte: nur die letzten 5 Tage bleiben (ab 26.10.)");
  }
  // Andere Länder und Roboter: getrennt, nirgends sonst (Scanner am 22.10. aus US, SG, CA, NL).
  const anfrageVon = (q, land, ua = "Mozilla/5.0 (iPhone)", chua = "") => ({ method: "GET", url: "https://w/" + q, cf: land ? { country: land } : undefined,
    headers: new Headers({ "user-agent": ua, ...(chua ? { "sec-ch-ua": chua } : {}) }) });
  const vorherF = JSON.stringify([...tage, ...rei, ...arten, ...std, ...ges, ...erste]);
  await worker.fetch(anfrageVon("?zaehle=1&neu=1&erst=1&art=web&reiter=Woche", "US"), { DB: db });
  await worker.fetch(anfrageVon("?zaehle=1&neu=1&erst=1&art=web&reiter=Woche", "SG"), { DB: db });
  await worker.fetch(anfrageVon("?angesehen=1&reiter=BGL", "US"), { DB: db });
  await worker.fetch(anfrageVon("?zaehle=1&neu=1&erst=1&art=web&reiter=Woche", "LU", "Mozilla/5.0 (iPhone)", '"Chromium";v="138", "HeadlessChrome";v="138"'), { DB: db });
  ok(JSON.stringify([...tage, ...rei, ...arten, ...std, ...ges, ...erste]) === vorherF && fremd.size === 3 && [...fremd.values()].reduce((a, b) => a + b) === 4, "Ausland und Roboter: zählen nicht mit, nur getrennt");
  const f1 = fremd.size;
  await worker.fetch(anfrageVon("?zaehle=1&neu=0&art=app&reiter=U13%201", "LU"), { DB: db });
  await worker.fetch(anfrageVon("?zaehle=1&neu=0&art=app&reiter=U13%201", "FR"), { DB: db });
  await worker.fetch(anfrageVon("?zaehle=1&neu=0&art=app&reiter=U13%201", "BE", "Mozilla/5.0 (Linux; Android 14; Cubot X)"), { DB: db });
  ok(fremd.size === f1 && JSON.stringify([...tage, ...rei, ...arten, ...std, ...ges, ...erste]) !== vorherF, "Luxemburg und Nachbarländer zählen normal");
  const mitFremd = await zahlenSeite(db);
  ok(/Andere Länder und Roboter[^]*US 2, (SG 1, Roboter 1|Roboter 1, SG 1)/.test(mitFremd), "Zahlen-Seite: Ausland und Roboter getrennt mit Land");
  const ohne = await worker.fetch(new Request("https://w/?zaehle=1&neu=1"), {});
  ok(ohne.status === 204, "Zähler ohne D1: still 204");
  ok((await worker.fetch(new Request("https://w/?zahlen"), {})).status === 503, "Zahlen ohne D1: 503 mit Hinweis");
}

// Mitteilungen (Stufe 1): Verschlüsselung, VAPID, Anmelden/Test/Abmelden über den Worker.
{
  const b64 = x => Buffer.from(x).toString("base64url");
  const ua = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const uaPub = new Uint8Array(await crypto.subtle.exportKey("raw", ua.publicKey)), auth = crypto.getRandomValues(new Uint8Array(16));
  const abo = { endpoint: "https://web.push.apple.com/QWER", keys: { p256dh: b64(uaPub), auth: b64(auth) } };
  // Entschlüsseln wie das Handy (RFC 8291) — gegen http_ece einmal von Hand gegengeprüft (21.10.2026).
  const hm = async (k, d) => new Uint8Array(await crypto.subtle.sign("HMAC", await crypto.subtle.importKey("raw", k, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), d));
  const cat = (...t) => Uint8Array.from(t.flatMap(x => [...x]));
  const te = new TextEncoder();
  const ent = async ct => {
    const salz = ct.slice(0, 16), asPub = ct.slice(21, 86), inh = ct.slice(86);
    const g = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", asPub, { name: "ECDH", namedCurve: "P-256" }, false, []) }, ua.privateKey, 256));
    const ikm = await hm(await hm(auth, g), cat(te.encode("WebPush: info\0"), uaPub, asPub, [1]));
    const prk = await hm(salz, ikm);
    const k = await crypto.subtle.importKey("raw", (await hm(prk, cat(te.encode("Content-Encoding: aes128gcm\0"), [1]))).slice(0, 16), "AES-GCM", false, ["decrypt"]);
    const klar = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: (await hm(prk, cat(te.encode("Content-Encoding: nonce\0"), [1]))).slice(0, 12) }, k, inh));
    return { text: new TextDecoder().decode(klar.slice(0, -1)), ende: klar.at(-1), rs: new DataView(ct.buffer, ct.byteOffset).getUint32(16), idlen: ct[20] };
  };
  const e1 = await ent(await verschluesseln(abo, '{"titel":"Tor ⚽ für Koeppchen"}'));
  ok(e1.text === '{"titel":"Tor ⚽ für Koeppchen"}' && e1.ende === 2 && e1.rs === 4096 && e1.idlen === 65, "Push: verschlüsselt, Handy kann es lesen (aes128gcm)");
  // Nachgebautes D1 für Schlüssel und Abos.
  const reihen = { k: null, abos: new Map() };
  const db = { prepare: sql => ({ a: [], bind(...a) { this.a = a; return this; },
    async run() {
      if (sql.startsWith("INSERT OR IGNORE INTO push_schluessel") && !reihen.k) reihen.k = { privat: this.a[0], oeffentlich: this.a[1] };
      if (sql.startsWith("INSERT OR REPLACE INTO abos")) reihen.abos.set(this.a[0], { abo: this.a[1] });
      if (sql.startsWith("DELETE FROM abos")) reihen.abos.delete(this.a[0]);
    },
    async first() { return sql.includes("push_schluessel") ? reihen.k : sql.includes("COUNT(*)") ? { n: reihen.abos.size } : reihen.abos.get(this.a[0]) || null; } }) };
  let envX = {};
  const anfrage = (was, body) => worker.fetch(new Request("https://w/?push=" + was, body === undefined ? {} : { method: "POST", body: JSON.stringify(body) }), { DB: db, ...envX });
  const s1 = await (await anfrage("schluessel")).json(), s2 = await (await anfrage("schluessel")).json();
  ok(s1.schluessel?.length === 87 && s1.schluessel === s2.schluessel, "Push: Worker erzeugt Schlüssel einmal und behält ihn");
  ok((await anfrage("anmelden", { ...abo, endpoint: "https://boese.example/x" })).status === 400 && (await anfrage("anmelden", { endpoint: abo.endpoint })).status === 400 && reihen.abos.size === 0, "Push: fremder Dienst oder Abo ohne Schlüssel abgelehnt");
  ok((await anfrage("anmelden", abo)).status === 200 && reihen.abos.has(abo.endpoint), "Push: Abo angemeldet");
  // Höchstzahl (vom Nutzer: schrittweise freigeben): voll → 409, wer schon drin ist, darf sich neu anmelden.
  envX = { MAX_ABOS: "1" };
  const voll = await anfrage("anmelden", { ...abo, endpoint: "https://web.push.apple.com/NEU" });
  ok(voll.status === 409 && (await voll.json()).fehler === "voll" && !reihen.abos.has("https://web.push.apple.com/NEU") && (await anfrage("anmelden", abo)).status === 200, "Push: Höchstzahl erreicht → 409, Angemeldete bleiben");
  envX = {};
  ok((await anfrage("test", { endpoint: "https://web.push.apple.com/unbekannt" })).status === 404, "Push: Test an unbekanntes Gerät → 404");
  const echt = globalThis.fetch, gesendet = [];
  let antwortStatus = 201;
  globalThis.fetch = async (url, o) => { gesendet.push([url, o]); return new Response("", { status: antwortStatus }); };
  const t1 = await anfrage("test", { endpoint: abo.endpoint });
  const [url, o] = gesendet[0] || [];
  const [, jwt, k] = (o?.headers.authorization || "").match(/^vapid t=([^,]+), k=(.+)$/) || [];
  const [h, c, sig] = (jwt || "..").split(".");
  const pub = await crypto.subtle.importKey("raw", Buffer.from(k || "", "base64url"), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]).catch(() => null);
  const echtSig = pub && await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pub, Buffer.from(sig, "base64url"), te.encode(h + "." + c));
  const nutz = JSON.parse((await ent(new Uint8Array(o.body))).text);
  ok(t1.status === 200 && url === abo.endpoint && o.headers["content-encoding"] === "aes128gcm" && o.headers.ttl && o.headers.urgency === "high" && k === s1.schluessel && echtSig
     && JSON.parse(Buffer.from(c, "base64url")).aud === "https://web.push.apple.com" && /Test-Mitteilung/.test(nutz.titel) && /So sehen/.test(nutz.text), "Push: Test-Mitteilung mit gültiger Unterschrift an Apple");
  ok((await anfrage("test", { endpoint: abo.endpoint })).status === 429 && gesendet.length === 1, "Push: zweiter Test innerhalb 20 s gebremst");
  // Abo beim Dienst weg (410) → Worker vergisst es.
  const abo2 = { ...abo, endpoint: "https://web.push.apple.com/WEG" };
  await anfrage("anmelden", abo2); antwortStatus = 410;
  const t3 = await anfrage("test", { endpoint: abo2.endpoint });
  ok(t3.status === 502 && !reihen.abos.has(abo2.endpoint) && reihen.abos.has(abo.endpoint), "Push: 410 vom Dienst → Abo gelöscht");
  globalThis.fetch = echt;
  ok((await anfrage("abmelden", { endpoint: abo.endpoint })).status === 200 && reihen.abos.size === 0, "Push: abgemeldet");
  ok((await worker.fetch(new Request("https://w/?push=schluessel"), {})).status === 503, "Push ohne D1: 503");
  ok((await worker.fetch(new Request("https://w/?push=test"), { DB: db })).status === 405, "Push: Test nur per POST");
  // Service Worker: jede Nachricht wird sichtbar (iOS-Pflicht), Tippen öffnet die App.
  const lauscher = {}, gezeigt = [], geoeffnet = [];
  const selbst = { addEventListener: (n, f) => lauscher[n] = f, skipWaiting() {}, clients: { claim: async () => {}, matchAll: async () => [], openWindow: async u => geoeffnet.push(u) },
    registration: { scope: "https://fckoeppchen.github.io/", showNotification: async (t, o) => gezeigt.push([t, o]) } };
  new Function("self", fs.readFileSync(path.join(hier, "..", "sw.js"), "utf8"))(selbst);
  const warten = []; const ev = x => ({ ...x, waitUntil: p => warten.push(p) });
  const quittungen = [], echtF = globalThis.fetch;
  globalThis.fetch = async u => { quittungen.push(u); return new Response(null, { status: 204 }); };
  lauscher.push(ev({ data: { json: () => ({ titel: "FC Koeppchen", text: "Heute Spiel um 10:00", q: "heute:103" }) } }));
  lauscher.push(ev({ data: null }));
  lauscher.notificationclick(ev({ notification: { close() {}, data: { url: "./" } } }));
  await Promise.all(warten);
  globalThis.fetch = echtF;
  ok(quittungen.length === 1 && quittungen[0] === "https://fckoeppchen.rjtp6r9s9h.workers.dev/?push=angekommen&id=heute%3A103", "Service Worker: meldet „angekommen“ nur für echte Mitteilungen");
  ok(gezeigt.length === 2 && gezeigt[0][1].body === "Heute Spiel um 10:00" && gezeigt[1][0] === "FC Koeppchen" && geoeffnet[0] === "https://fckoeppchen.github.io/", "Service Worker: zeigt jede Mitteilung, Tippen öffnet die App");
  ok(!lauscher.fetch, "Service Worker hat keinen fetch-Teil (lädt und speichert nichts)");
}

// Mitteilungen Stufe 2: Ereignisse aus dem Vergleich alt/neu (kleine, selbst gebaute Daten).
{
  const K = "FC Koeppchen Wormeldange";
  const sp = (id, d, tag, h, a, hs = null, as = null, x = {}) => ({ id, d, tag, h: { id: h[0], n: h[1] }, a: { id: a[0], n: a[1] }, hs, as, gespielt: hs != null, forfait: false, ...x });
  const neuD = () => ({
    saison: { id: 9 }, fupa: { 503: "fc-avenir-beggen-mr1-fc-koeppchen-mr1-261024" },
    teams: [
      { id: 1, ids: [1], n: K + " I", kat: "U13", reiter: "U13 1", klassen: ["k1"], mit: [] },
      { id: 2, ids: [2], n: K + " I", kat: "Seniors", reiter: "Seniors 2", klassen: ["k2"], mit: [] },
      { id: 3, ids: [3], n: K + " I", kat: "U9", reiter: "U9 1", klassen: ["k3"], mit: [] },
    ],
    klassen: {
      k1: { id: "k1", n: "U13 III", typ: "CC", ergebnisse: true, spiele: [
        sp(101, "2026-10-18T10:00:00+02:00", 5, [1, K + " I"], [11, "FC Mondorf"], 3, 1),
        sp(102, "2026-10-18T10:00:00+02:00", 5, [12, "US Hostert"], [13, "FC Remich"], 2, 2),
        sp(103, "2026-10-24T14:00:00+02:00", 6, [14, "AS Hosingen"], [1, K + " I"], null, null, { ort: "Op der Bleech" }) ],
        tabelle: [{ pl: 1, id: 12, n: "US Hostert", sp: 1, pkt: 11 }, { pl: 2, id: 1, n: K + " I", sp: 1, pkt: 10 }] },
      k2: { id: "k2", n: "Promotion", typ: "CC", ergebnisse: true, spiele: [
        sp(201, "2026-10-19T16:00:00+02:00", 7, [2, K + " I"], [21, "FC Titus"], 2, 1),
        sp(503, "2026-10-24T20:00:00+02:00", 8, [22, "Avenir Beggen"], [2, K + " I"]) ],
        tabelle: [{ pl: 3, id: 2, n: K + " I", sp: 1, pkt: 13 }] },
      k3: { id: "k3", n: "U9", typ: "CC", ergebnisse: false, spiele: [
        sp(301, "2026-10-31T10:00:00+01:00", 3, [3, K + " I"], [31, "US Berdorf"]),
        sp(302, "2026-10-25T09:30:00+01:00", 2, [3, K + " I"], [32, "FC Rodange"]) ], tabelle: null },
    },
    bgl: { spiele: [sp(901, "2026-10-19T16:00:00+02:00", 11, [91, "F91 Dudelange"], [92, "Swift Hesperange"], 1, 0)] },
    nati: { spiele: [{ id: 801, d: "2026-11-13T20:45:00+01:00", slug: "luxemburg-m1-estland-m1-261113", h: { id: "Luxemburg", n: "Luxemburg" }, a: { id: "Estland", n: "Estland" }, hs: 2, as: 1, gespielt: true, wett: "UEFA Nations League" }] },
  });
  const neu = neuD(), alt = neuD();
  // Neue Phase (Klasse k4 neu für U13 1) und ein neues Pokalspiel; Seniors-Uhrzeit vorher 00:00.
  neu.klassen.k4 = { id: "k4", n: "U13 Klasse II", typ: "CC", ergebnisse: true, tabelle: null, spiele: [
    sp(401, "2026-11-07T14:00:00+01:00", 1, [1, K + " I"], [41, "FC Mondorf"]), sp(402, "2026-11-14T10:00:00+01:00", 2, [42, "US Hostert"], [1, K + " I"]) ] };
  neu.klassen.k5 = { id: "k5", n: "Coupe U13", typ: "CUP", ergebnisse: true, tabelle: null, spiele: [sp(501, "2026-11-11T18:00:00+01:00", 1, [51, "FC Wiltz"], [1, K + " I"], null, null, { ort: "Wiltz" })] };
  neu.teams[0].klassen = ["k1", "k5", "k4"];
  alt.klassen.k2.spiele[1].d = "2026-10-24T00:00:00+02:00";
  alt.klassen.k1.spiele[1].hs = alt.klassen.k1.spiele[1].as = null;              // Spieltag 5 war noch offen
  alt.klassen.k1.spiele[0].hs = alt.klassen.k1.spiele[0].as = null;              // Tabelle der Tests passt zu den Ergebnissen
  alt.klassen.k1.tabelle = [{ pl: 1, id: 1, n: K + " I", sp: 0, pkt: 9 }, { pl: 2, id: 12, n: "US Hostert", sp: 0, pkt: 8 }];
  alt.klassen.k2.spiele[0].hs = alt.klassen.k2.spiele[0].as = null;              // Seniors-Ergebnis neu
  alt.klassen.k2.tabelle = [{ pl: 3, id: 2, n: K + " I", sp: 0, pkt: 10 }];
  alt.klassen.k3.spiele[0].d = "2026-10-31T00:00:00+01:00";                       // Uhrzeit war offen
  alt.bgl.spiele[0].hs = alt.bgl.spiele[0].as = null;
  alt.nati.spiele[0].hs = alt.nati.spiele[0].as = null;
  const jetzt = Date.parse("2026-10-20T20:00:00+02:00");
  const m = mEreignisse(alt, neu, null, jetzt), id = x => m.ereignisse.find(e => e.id.startsWith(x));
  ok(id("spieltag:k1:5")?.text === "Spieltag 5 komplett: Koeppchen I 3:1 FC Mondorf · alle Ergebnisse in der App" && id("spieltag:k1:5").titel === "U13 1 · Spieltag", "Mitteilung: Spieltag komplett mit unserem Ergebnis, kurzer Titel");
  ok(id("spieltag:k2:7")?.text === "Spieltag 7 komplett: Koeppchen I 2:1 FC Titus · alle Ergebnisse in der App" && id("spieltag:k2:7").titel === "Seniors 2 · Spieltag", "Mitteilung: Spieltag komplett auch bei den Seniors");
  ok(!id("spieltag:k2:8"), "Mitteilung: Seniors-Spieltag ohne alle Ergebnisse nicht komplett");
  ok(id("tabelle:k1")?.text === "Koeppchen I jetzt 2. Platz (vorher 1.) · 10 Punkte aus 1 Spiel" && id("tabelle:k2")?.text === "Koeppchen I jetzt 3. Platz · 13 Punkte aus 1 Spiel", "Mitteilung: Tabelle mit Platz, vorher nur wenn anders");
  {
    // Tabelle (vom Nutzer, 31.10.2026): nur wenn sich UNSERE Zeile ändert (Platz, Punkte, Spiele), egal ob der Rest nachgezogen ist.
    const halb = neuD(); halb.klassen.k1.tabelle = [{ pl: 1, id: 12, n: "US Hostert", sp: 0, pkt: 8 }, { pl: 2, id: 1, n: K + " I", sp: 1, pkt: 10 }];
    ok(mEreignisse(alt, halb, null, jetzt).ereignisse.some(e => e.id.startsWith("tabelle:k1")), "Tabelle: unsere Zeile geändert → Mitteilung, auch wenn andere noch fehlen");
    ok(!mEreignisse(halb, neu, null, jetzt).ereignisse.some(e => e.id.startsWith("tabelle:k1")), "Tabelle: nur andere Zeilen geändert → keine Mitteilung");
    const gleich7 = neuD(); gleich7.klassen.k1.tabelle = [{ pl: 1, id: 12, n: "US Hostert", sp: 1, pkt: 11 }, { pl: 3, id: 1, n: K + " I", sp: 1, pkt: 10 }];
    ok(mEreignisse(neu, gleich7, null, jetzt).ereignisse.find(e => e.id.startsWith("tabelle:k1"))?.text === "Koeppchen I jetzt 3. Platz (vorher 2.) · 10 Punkte aus 1 Spiel",
      "Tabelle: nur der Platz ändert sich (andere haben gespielt) → Mitteilung");
    // Noch kein eigenes Spiel (14.11.2026, MIN 1): Platz springt durch fremde Ergebnisse → keine Mitteilung.
    const null1 = neuD(); null1.klassen.k1.tabelle = [{ pl: 1, id: 12, n: "US Hostert", sp: 1, pkt: 3 }, { pl: 5, id: 1, n: K + " I", sp: 0, pkt: 0 }];
    const null2 = neuD(); null2.klassen.k1.tabelle = [{ pl: 1, id: 12, n: "US Hostert", sp: 1, pkt: 3 }, { pl: 3, id: 1, n: K + " I", sp: 0, pkt: 0 }];
    ok(!mEreignisse(null1, null2, null, jetzt).ereignisse.some(e => e.id.startsWith("tabelle:k1")), "Tabelle: 0 eigene Spiele, nur Platz anders → keine Mitteilung");
    // Nachts: wartet bis 7:00; eine zweite Änderung in derselben Nacht ersetzt die erste und vergleicht mit dem Stand vom Abend.
    const nacht = Date.parse("2026-10-27T01:38:00+01:00"), sieben = Date.parse("2026-10-27T07:00:00+01:00");
    const n1 = mEreignisse(alt, neu, null, nacht), t1 = n1.ereignisse.find(e => e.id.startsWith("tabelle:k1"));
    ok(t1?.ab === sieben, "Tabelle nachts: wartet bis 7:00");
    const n2 = mEreignisse(neu, gleich7, n1, nacht + 3600e3).ereignisse.filter(e => e.id.startsWith("tabelle:k1"));
    ok(n2.length === 1 && n2[0].text === "Koeppchen I jetzt 3. Platz (vorher 1.) · 10 Punkte aus 1 Spiel" && n2[0].ab === sieben, "Tabelle nachts: zweite Änderung ersetzt die wartende, „vorher“ vom Abend");
    const zurueck = mEreignisse(neu, alt, n1, nacht + 3600e3).ereignisse.filter(e => e.id.startsWith("tabelle:k1"));
    ok(zurueck.length === 0, "Tabelle nachts: zurück auf den Stand vom Abend → keine Mitteilung");
    // Tagsüber zwei Änderungen nacheinander → zwei Mitteilungen.
    const d1 = mEreignisse(alt, neu, null, jetzt), d2 = mEreignisse(neu, gleich7, d1, jetzt + 3600e3).ereignisse.filter(e => e.id.startsWith("tabelle:k1"));
    ok(d2.length === 2, "Tabelle tagsüber: jede Änderung eine Mitteilung");
    // Ein Spiel desselben Spieltags fehlt noch (gleicher Tag, FLF noch nicht eingetragen): weder Spieltag noch Tabelle (vom Nutzer, 25.10.2026).
    const fehlt = neuD(); fehlt.klassen.k1.spiele.push(sp(105, "2026-10-18T15:00:00+02:00", 5, [13, "FC Remich"], [14, "AS Hosingen"]));
    const fehltVor = neuD(); fehltVor.klassen.k1.spiele.push({ ...fehlt.klassen.k1.spiele.at(-1) });
    fehltVor.klassen.k1.tabelle = fehltVor.klassen.k1.tabelle.map(x => ({ ...x, sp: 0 }));   // FLF-Tabelle hing noch hinterher
    const ef = [...mEreignisse(alt, fehlt, null, jetzt).ereignisse, ...mEreignisse(fehltVor, fehlt, null, jetzt).ereignisse];
    ok(!ef.some(e => e.id.startsWith("spieltag:k1:5")), "Mitteilung: Spieltag wartet auf ein fehlendes Spiel vom selben Wochenende");
    // Kommt es nach, gehen beide raus.
    const ek = mEreignisse(fehlt, (() => { const d = neuD(); d.klassen.k1.spiele.push(sp(105, "2026-10-18T15:00:00+02:00", 5, [13, "FC Remich"], [14, "AS Hosingen"], 1, 1));
      d.klassen.k1.tabelle.push({ pl: 3, id: 13, n: "FC Remich", sp: 2, pkt: 2 }, { pl: 4, id: 14, n: "AS Hosingen", sp: 1, pkt: 1 }); return d; })(), null, jetzt).ereignisse;
    ok(ek.some(e => e.id === "spieltag:k1:5"), "Mitteilung: nachgetragenes Spiel → Spieltag komplett");
    // Unser Spiel abgebrochen ohne Wertung → „unser Spiel abgebrochen“ (vom Nutzer, 3.11.2026).
    const ab5 = neuD(); ab5.klassen.k1.spiele.push(sp(107, "2026-10-18T15:00:00+02:00", 5, [13, "FC Remich"], [14, "AS Hosingen"], 2, 0));
    const unser5 = ab5.klassen.k1.spiele.find(x => x.tag === 5 && (x.h.id === 1 || x.a.id === 1));
    Object.assign(unser5, { hs: 0, as: 0, gespielt: false, bem: "Arrêté" });
    const ea = mEreignisse(alt, ab5, null, jetzt).ereignisse.find(e => e.id === "spieltag:k1:5");
    ok(ea?.text.startsWith("Spieltag 5 komplett (1 Spiel abgebrochen): unser Spiel abgebrochen · "), "Mitteilung: unser Spiel abgebrochen — ist " + ea?.text);
    // Verlegtes Spiel mit altem Datum (über 3 Tage her, ohne Ergebnis) hält nicht auf; steht im Titel.
    const vl = neuD(); vl.klassen.k1.spiele.push(sp(106, "2026-10-16T20:00:00+02:00", 5, [13, "FC Remich"], [14, "AS Hosingen"]));
    const ev = mEreignisse(alt, vl, null, jetzt + 2 * 864e5).ereignisse.find(e => e.id === "spieltag:k1:5");
    ok(ev?.text.startsWith("Spieltag 5 komplett (1 Spiel verlegt): "), "Mitteilung: verlegtes Spiel hält nicht auf, „(1 Spiel verlegt)“");
    // Im Voraus gewertetes Forfait (Larochette – Christnach, Termin 2.11.) gehört zum Spieltag und hat schon sein Ergebnis →
    // „Spieltag komplett“ wartet nicht auf das Datum (vom Nutzer, 31.10.2026).
    const fv = spieltagStand([sp(1, "2026-10-30T20:00:00+01:00", 7, [1, "a"], [2, "b"], 1, 2), sp(2, "2026-11-02T00:00:00+01:00", 7, [3, "c"], [4, "d"], 0, 3, { forfait: true })],
      7, Date.parse("2026-10-31T07:00:00+01:00"));
    ok(fv?.komplett, "Spieltag: Forfait mit späterem Datum, Ergebnis steht → komplett");
    // Spiel am Dienstag nach dem Spieltag (Syra – Moutfort) wird abgewartet.
    const st = spieltagStand([sp(1, "2026-10-23T20:00:00+02:00", 6, [1, "a"], [2, "b"], 1, 0), sp(2, "2026-10-24T18:30:00+02:00", 6, [3, "c"], [4, "d"], 2, 2),
      sp(3, "2026-10-27T20:00:00+01:00", 6, [5, "e"], [6, "f"])], 6, Date.parse("2026-10-25T21:00:00+01:00"));
    ok(st && !st.komplett && st.verlegt === 0, "Spieltag: Dienstagsspiel wird abgewartet");
    // Abgebrochen ohne Wertung (3.11.2026, F91 – Walferdange: „Arrêté“, 0:0, nicht gespielt): kein Ergebnis, hält nicht auf, steht im Text.
    const abg = [sp(1, "2026-11-02T20:00:00+01:00", 7, [1, "a"], [2, "b"], 8, 3), { ...sp(2, "2026-11-02T20:00:00+01:00", 7, [3, "c"], [4, "d"], 0, 0), gespielt: false, bem: "Arrêté" }];
    const sa = spieltagStand(abg, 7, Date.parse("2026-11-02T23:00:00+01:00"));
    ok(sa?.komplett && sa.abgebrochen === 1 && sa.verlegt === 0, "Spieltag: abgebrochenes Spiel ohne Wertung hält nicht auf, zählt als abgebrochen");
    ok(!spieltagStand([{ ...abg[1] }], 7, Date.parse("2026-11-02T23:00:00+01:00")).komplett, "… ist aber selbst kein Ergebnis");
    ok(spieltagStand([abg[0], { ...abg[1], gespielt: true }], 7, Date.parse("2026-11-02T23:00:00+01:00")).abgebrochen === 0, "abgebrochen und gewertet = normales Ergebnis");
  }
  ok(id("ende:201")?.text === "Koeppchen I 2:1 FC Titus" && id("ende:201").reiter[0] === "Seniors 2", "Mitteilung: Endstand Seniors von der FLF");
  ok(id("zeit:301")?.text === "Uhrzeit steht fest: Sa., 31.10. um 10:00 gegen US Berdorf" && !id("zeit:503"), "Mitteilung: Uhrzeit steht fest nur bei U9/U11, nie bei den Seniors");
  ok(id("phase:k4:1")?.text === "Spielplan U13 Klasse II ist da: 2 Spiele, erstes Sa., 7.11. um 14:00 gegen FC Mondorf" && !id("neu:401"), "Mitteilung: neue Phase als eine Mitteilung");
  ok(id("neu:501")?.titel === "U13 1 · Neues Spiel" && id("neu:501").text === "Mi., 11.11. um 18:00 gegen FC Wiltz · 📍 Wiltz", "Mitteilung: neues Spiel (Pokal)");
  {
    // Nächste Pokalrunde der U13 ohne I/II (gehört zu MIN 1 und MIN 2): einmal, Titel „MIN“, beide Reiter.
    const mk = () => { const d = neuD();
      d.teams[0] = { ...d.teams[0], kurz: "MIN", mit: [5] };
      d.teams.push({ id: 4, ids: [4], n: K + " II", kat: "U13", kurz: "MIN", reiter: "U13 2", klassen: ["k1"], mit: [5] },
                   { id: 5, ids: [5], n: K, kat: "U13", kurz: "MIN", klassen: ["k6"], mit: [] });
      d.klassen.k6 = { id: "k6", n: "Coupe U13", typ: "CUP", ergebnisse: true, tabelle: null, spiele: [] };
      return d; };
    const a2 = mk(), n2 = mk();
    n2.klassen.k6.spiele.push(sp(601, "2026-11-07T14:00:00+01:00", 2, [61, "FC Rodange"], [5, K], null, null, { ort: "Rodange" }));
    const e = mEreignisse(a2, n2, null, jetzt).ereignisse.filter(x => x.id === "neu:601");
    ok(e.length === 1 && e[0].titel === "MIN · Neues Spiel" && e[0].reiter.includes("U13 1") && e[0].reiter.includes("U13 2"),
       "Mitteilung: nächste Pokalrunde ohne I/II einmal als „MIN · Neues Spiel“, für beide Reiter");
  }
  const umgestellt = neuD(), vorUm = neuD(); vorUm.klassen.k3.spiele[0].d = "2026-10-31T11:00:00+01:00";
  ok(!mEreignisse(vorUm, umgestellt, null, jetzt).ereignisse.length, "Mitteilung: geänderte Uhrzeit (11 → 10 Uhr) meldet nichts");
  ok(id("bgl:9:11") && id("nende:801")?.text === "Luxemburg 2:1 Estland", "Mitteilung: BGL-Spieltag und Länderspiel-Endstand");
  ok(!m.ereignisse.some(e => e.reiter.includes("U9 1") && e.art !== "uhrzeit" && e.art !== "heute"), "Mitteilung: U9 nie Ergebnis, Spieltag oder Tabelle");
  ok(!id("heute:") && m.live.length === 0, "Mitteilung: kein Spiel heute → kein Heute Spiel, keine Live-Kandidaten");
  // Ohne Änderung entsteht nichts Neues; ein zweiter Lauf behält die offenen, ohne sie zu doppeln.
  ok(mEreignisse(neu, neu, null, jetzt).ereignisse.length === 0, "Mitteilung: gleicher Stand → nichts");
  const m2 = mEreignisse(alt, neu, m, jetzt + 60e3);
  ok(m2.ereignisse.length === m.ereignisse.length && m2.ereignisse.every((e, i) => e.ab === m.ereignisse[i].ab), "Mitteilung: zweiter Lauf doppelt nichts");
  ok(mEreignisse(neu, neu, m, jetzt + 25 * 3600e3).ereignisse.every(e => e.bis > jetzt + 25 * 3600e3), "Mitteilung: abgelaufene fallen raus");
  // Heute Spiel und Live am Spieltag; Spiel vor 10 Uhr schon am Vorabend um 19 Uhr.
  const sa = mEreignisse(neu, neu, null, Date.parse("2026-10-24T06:00:00+02:00"));
  {
    // Ohne FuPa-Schnittstelle (Widget): keine Live-Spiele für den Worker, „Heute Spiel“ bleibt.
    FUPA.api = false;
    const w = mEreignisse(neu, neu, null, Date.parse("2026-10-24T06:00:00+02:00"));
    FUPA.api = true;
    ok(w.live.every(c => c.reiter.every(r => r.endsWith(" · live"))) && sa.live.length > 0 && w.ereignisse.length === sa.ereignisse.length, "Widget-Betrieb: Live-Kandidaten nur für „· live“, sonst gleich");
    // „📡 Live von FuPa“ (nur eigener/Familien-Code): eigener Name, 📡 im Titel, eigene ids — der FLF-Endstand („ende:“) bleibt für alle.
    const sn = sa.live.find(c => c.reiter.includes("Seniors 2")), wn = w.live.find(c => c.id === sn?.id);
    ok(wn && wn.reiter[0] === "Seniors 2 · live" && wn.titel === "📡 Seniors 2" && wn.ende === "ende-live:" + sn.id && wn.ticker !== sn.ticker && wn.fupaTeam === "mr1" && !wn.slug && wn.anstoss === sn.d,
       "📡 Live: Kandidat unter „Seniors 2 · live“, eigene ids, Suche per Anstoß (mr1)");
    // Beide Schalter gehören zusammen: App (index.html) und Abruf/Mitteilungen (tools/fupa-modus.mjs).
    const app = /const FUPA_API = (true|false);/.exec(src)?.[1];
    ok(app === String(FUPA_STAND), "FuPa-Schalter in index.html und tools/fupa-modus.mjs gleich");
  }
  const fr = mEreignisse(neu, neu, null, Date.parse("2026-10-23T07:10:00+02:00"));
  const h = fr.ereignisse.find(e => e.id === "heute:103"), u9 = sa.ereignisse.find(e => e.id === "heute:302"), s2 = sa.ereignisse.find(e => e.id === "heute:503");
  ok(h?.titel === "U13 1 · Morgen Spiel" && h.text === "14:00 gegen AS Hosingen · 📍 Op der Bleech" && h.ab === Date.parse("2026-10-23T19:00:00+02:00") && h.bis === Date.parse("2026-10-24T14:00:00+02:00"), "Mitteilung: Kinder am Vorabend um 19 Uhr, bis Anpfiff");
  ok(u9?.titel === "U9 1 · Morgen Spiel" && u9.ab === Date.parse("2026-10-24T19:00:00+02:00") && !fr.ereignisse.some(e => e.id === "heute:503"), "Mitteilung: Seniors nicht am Vorabend");
  ok(s2?.titel === "Seniors 2 · Heute Spiel" && s2.ab === Date.parse("2026-10-24T10:00:00+02:00"), "Mitteilung: Seniors am Spieltag um 10 Uhr");
  const spaet = sa.ereignisse.find(e => e.id === "heute:103");
  ok(spaet?.titel === "U13 1 · Heute Spiel" && spaet.ab === Date.parse("2026-10-24T06:00:00+02:00"), "Mitteilung: Kinderspiel erst am Spieltag bekannt → Heute Spiel sofort");
  ok(s2 && sa.live.length === 1 && sa.live[0].slug === "fc-avenir-beggen-mr1-fc-koeppchen-mr1-261024" && sa.live[0].ende === "ende:503" && !sa.live[0].wirHeim, "Mitteilung: Seniors-Spiel heute als Live-Kandidat");
  const mo = mEreignisse(neu, neu, null, Date.parse("2026-10-25T22:30:00+01:00")).ereignisse.find(e => e.id === "woche:2026-10-26");
  ok(mo?.text === "Diese Woche 1 Spiel, davon 1 zu Hause" && mo.ab === umLux("2026-10-26", 10), "Mitteilung: Unsere Woche, ab So 22 Uhr für Montag 10:00 vorbereitet");
  // Kinder als Altersklasse (23.10.2026): gewählt wird „Minimes U13“, jedes Spiel kommt aber als eigene Mitteilung
  // (vom Nutzer, abends: die Zusammenfassung war zu lang). Alte Zusammenfassungen (heute:601+602) werden respektiert.
  {
    const G = { name: "Minimes U13", datei: "minimes-u13.ics" };
    const zwei = (mit3 = false, nur1 = false) => {
      const d = neuD();
      d.teams = [{ id: 1, ids: [1], n: K + " I", kat: "U13", reiter: "U13 1", klassen: ["g1"], mit: [], gruppe: G },
                 { id: 2, ids: [2], n: K + " II", kat: "U13", reiter: "U13 2", klassen: ["g2"], mit: [], gruppe: G },
                 { id: 3, ids: [3], n: K, kat: "Seniors", reiter: "Seniors 1", klassen: ["g3"], mit: [] }];
      d.klassen = {
        g1: { id: "g1", n: "U13 III", typ: "CC", ergebnisse: true, tabelle: null, spiele: [sp(601, "2026-10-24T10:00:00+02:00", 1, [1, K + " I"], [61, "FC Mondorf"], null, null, { ort: "Koeppchen" })] },
        g2: { id: "g2", n: "U13 VI", typ: "CC", ergebnisse: true, tabelle: null, spiele: nur1 ? [] : [sp(602, "2026-10-24T14:00:00+02:00", 1, [62, "US Hostert"], [2, K + " II"])] },
        g3: { id: "g3", n: "Promotion", typ: "CC", ergebnisse: true, tabelle: null, spiele: [sp(604, "2026-10-24T16:00:00+02:00", 1, [3, K], [63, "FC Titus"])] } };
      if (mit3) d.klassen.g2.spiele.push(sp(603, "2026-10-24T17:00:00+02:00", 2, [2, K + " II"], [64, "FC Remich"]));
      return d;
    };
    const fr7 = Date.parse("2026-10-23T07:10:00+02:00"), heuteM = l => l.ereignisse.filter(e => e.art === "heute" && e.id.startsWith("heute:"));
    const a1 = mEreignisse(zwei(), zwei(), null, fr7), z = heuteM(a1);
    const z1 = z.find(e => e.id === "heute:601"), z2 = z.find(e => e.id === "heute:602");
    ok(z.length === 2 && z1.titel === "U13 1 · Morgen Spiel" && z1.text === "10:00 gegen FC Mondorf · 📍 Koeppchen" && z2.titel === "U13 2 · Morgen Spiel"
       && z1.ab === Date.parse("2026-10-23T19:00:00+02:00") && z2.bis === Date.parse("2026-10-24T14:00:00+02:00"), "Mitteilung: zwei U13-Spiele am Vorabend, je eine Mitteilung");
    ok(passtZu({ je: { "Minimes U13": ["heute"] } }, z1) && passtZu({ je: { "Minimes U13": ["heute"] } }, z2) && passtZu({ je: { "U13 2": ["heute"] } }, z2)
       && !passtZu({ je: { "Minimes U13": ["tabelle"] } }, z1), "Mitteilung: Auswahl „Minimes U13“ bekommt beide (alte „U13 2“ auch)");
    // Alte Zusammenfassung, schon fällig (also verschickt): ihre Spiele kommen nicht noch einmal.
    const zus = { id: "heute:601+602", spiele: [601, 602], reiter: ["U13 1", "U13 2", "Minimes U13"], art: "heute", titel: "Minimes U13 · Morgen 2 Spiele", text: "…",
                  ab: Date.parse("2026-10-23T19:00:00+02:00"), bis: Date.parse("2026-10-24T14:00:00+02:00") };
    const sa6 = mEreignisse(zwei(), zwei(), { ereignisse: [zus] }, Date.parse("2026-10-24T06:00:00+02:00"));
    ok(heuteM(sa6).map(e => e.id).sort().join() === "heute:601+602,heute:604", "Mitteilung: nach alter Zusammenfassung nichts doppelt");
    // Noch nicht fällige Zusammenfassung → fällt weg, dafür Einzelmitteilungen.
    const vor19 = mEreignisse(zwei(), zwei(), { ereignisse: [zus] }, Date.parse("2026-10-23T12:00:00+02:00"));
    ok(heuteM(vor19).map(e => e.id).sort().join() === "heute:601,heute:602", "Mitteilung: wartende Zusammenfassung wird zu Einzelmitteilungen");
    const sp3 = heuteM(mEreignisse(zwei(), zwei(true), sa6, Date.parse("2026-10-24T08:00:00+02:00")));
    ok(sp3.map(e => e.id).sort().join() === "heute:601+602,heute:603,heute:604" && sp3.find(e => e.id === "heute:603").titel === "U13 2 · Heute Spiel", "Mitteilung: später dazugekommenes Spiel einzeln");
    const nach19 = heuteM(mEreignisse(zwei(), zwei(), a1, Date.parse("2026-10-24T06:00:00+02:00")));
    ok(nach19.map(e => e.id).sort().join() === "heute:601,heute:602,heute:604" && nach19.find(e => e.id === "heute:601").titel === "U13 1 · Morgen Spiel",
       "Mitteilung: am Spieltag kein zweites Mal (gleiche id), Seniors einzeln");
  }
  // Live im Worker: Ticker erst mit echtem Inhalt; Endstand nach FLF-Reihenfolge (FuPa hier vertauscht).
  const c = sa.live[0], t0 = Date.parse(c.d) + 30 * 60e3;
  ok(liveEreignisse(c, { section: "LIVE", hs: null, as: null, ticker: null, tore: [] }, t0).length === 0, "Live: FuPas automatisches LIVE ohne Tickerer → nichts");
  const tk = liveEreignisse(c, { section: "LIVE", hs: 0, as: 0, ticker: "Paul", tore: [] }, t0)[0];
  ok(tk?.id === "ticker:503" && tk.text === "Heute tickert FuPa das Spiel gegen Avenir Beggen – live in der App.", "Live: Liveticker läuft");
  const hz = liveEreignisse(c, { section: "LIVE", period: "halftime", slug: c.slug, hs: 1, as: 0, ticker: "Paul", tore: [] }, t0).find(e => e.art === "halbzeit");
  ok(hz?.id === "halbzeit:503" && hz.titel === "Seniors 2 · Halbzeit" && hz.text === "Avenir Beggen 1:0 Koeppchen I"
     && !liveEreignisse(c, { section: "LIVE", period: "secondHalf", slug: c.slug, hs: 1, as: 0, ticker: "Paul", tore: [] }, t0).some(e => e.art === "halbzeit")
     && !liveEreignisse(c, { section: "LIVE", period: "halftime", hs: null, as: null, tore: [] }, t0).length, "Live: Halbzeit nur in der Pause und nur mit Stand");
  const en = liveEreignisse({ ...c, wirHeim: true, h: "Koeppchen I", a: "Avenir Beggen" }, { section: "POST", slug: c.slug, hs: 3, as: 1, tore: [] }, t0)[0];
  ok(en?.text === "Koeppchen I 1:3 Avenir Beggen", "Live: Endstand dreht FuPas Zahlen, wenn FuPa Heim/Gast vertauscht");
  ok(liveEreignisse(c, { section: "POST", slug: c.slug, hs: 3, as: 1, tore: [] }, t0)[0].text === "Avenir Beggen 3:1 Koeppchen I", "Live: Endstand ohne Vertauschen");
  // Verlängerung (7.11.2026): FuPa meldete nach 90 min schon POST 1:1 — ein späterer anderer Endstand kommt mit eigener id.
  const endeL = (hs, as, alt) => liveEreignisse(c, { section: "POST", slug: c.slug, hs, as, tore: [] }, t0, alt).filter(e => e.art === "ende");
  ok(!endeL(1, 1, "Avenir Beggen 1:1 Koeppchen I").length, "Live: gleicher Endstand schon verschickt → nichts");
  const nv = endeL(1, 2, "Avenir Beggen 1:1 Koeppchen I");
  ok(nv.length === 1 && nv[0].id === c.ende + ":1-2" && nv[0].text === "Avenir Beggen 1:2 Koeppchen I", "Live: anderer Endstand nach Verlängerung → eigene Mitteilung — ist " + JSON.stringify(nv));
  // Tore als Mitteilung (vom Nutzer, 23.10.2026): je Tor eine, Stand nach dem Tor in FLF-Reihenfolge, nur frische Tore, keine Karten.
  const hl = [{ id: 11, type: "goal", minute: 42, homeGoal: 1, awayGoal: 0, date: new Date(t0 - 30 * 60e3).toISOString(), primaryRole: { firstName: "Alt", lastName: "Tor" } },
              { id: 12, type: "goal", minute: 50, additionalMinute: 2, homeGoal: 1, awayGoal: 1, date: new Date(t0 - 5 * 60e3).toISOString(), primaryRole: { firstName: "Dario", lastName: "Russo" } },
              { id: 13, type: "card", minute: 55, date: new Date(t0 - 2 * 60e3).toISOString() }];
  const tr = toreRoh({ highlights: hl });
  const torE = l => l.filter(e => e.art === "tor");
  const t1 = torE(liveEreignisse(c, { section: "LIVE", slug: c.slug, hs: 1, as: 1, ticker: "Paul", tore: [], toreRoh: tr }, t0));
  ok(t1.length === 1 && t1[0].id === "tor:503:12" && t1[0].titel === "Seniors 2 · Tor ⚽" && t1[0].text === "Avenir Beggen 1:1 Koeppchen I · 50.+2 Dario Russo",
     "Tor: nur das frische Tor (älter als 20 min nicht), keine Karte, mit Stand und Torschütze");
  const t2 = torE(liveEreignisse({ ...c, wirHeim: true, h: "Koeppchen I", a: "Avenir Beggen" }, { section: "LIVE", slug: c.slug, hs: 1, as: 1, tore: [], toreRoh: [{ ...tr[1], hs: 2, as: 1 }] }, t0));
  ok(t2[0]?.text.startsWith("Koeppchen I 1:2 Avenir Beggen"), "Tor: Stand nach FLF gedreht, wenn FuPa Heim/Gast vertauscht");
  ok(!torE(liveEreignisse(c, { section: "PRE", slug: c.slug, hs: null, as: null, tore: [], toreRoh: tr }, t0)).length, "Tor: vor dem Spiel nichts");
  ok(passtZu({ teams: ["U13 1"], arten: ["heute"] }, h) && !passtZu({ teams: ["U13 2"], arten: ["heute"] }, h) && !passtZu({ teams: ["U13 1"], arten: ["tabelle"] }, h)
     && passtZu({ teams: ["Woche"], arten: [] }, mo) && !passtZu(null, h), "Mitteilung: alte Auswahl (für alle gleich) gilt weiter");
  const tab2 = { ...id("tabelle:k1"), reiter: ["U13 2"] };
  ok(passtZu({ je: { "U13 1": ["heute"], "U13 2": ["tabelle"] } }, h) && passtZu({ je: { "U13 2": ["tabelle"] } }, tab2)
     && !passtZu({ je: { "U13 1": ["tabelle"], "U13 2": ["heute"] } }, h) && !passtZu({ je: { "U13 2": ["heute"] } }, tab2)
     && passtZu({ je: { Woche: ["woche"] } }, mo) && !passtZu({ je: {} }, mo), "Mitteilung: je Mannschaft eigene Arten");

  // Versand im Worker mit nachgebautem D1: gewählt, einmal, nachts nicht, Live aus FuPa.
  const T = { abos: new Map(), gemeldet: new Map(), offen: new Map(), post: new Map(), k: null };
  const db = { prepare: sql => ({ a: [], bind(...a) { this.a = a; return this; },
    async run() {
      const [x, y] = this.a;
      if (sql.startsWith("INSERT OR IGNORE INTO push_schluessel") && !T.k) T.k = { privat: x, oeffentlich: y };
      if (sql.startsWith("INSERT OR IGNORE INTO gemeldet")) T.gemeldet.has(x) || T.gemeldet.set(x, sql.includes("passend") ? { zeit: y, an: 0, passend: this.a[4], text: this.a[5] } : { zeit: y, verpasst: 1 });
      if (sql.startsWith("UPDATE gemeldet SET angekommen")) { const g = T.gemeldet.get(x); if (g) g.angekommen = (g.angekommen || 0) + 1; }
      else if (sql.startsWith("UPDATE gemeldet SET an")) T.gemeldet.get(x).an++;
      if (sql.startsWith("UPDATE gemeldet SET fehler")) { const g = T.gemeldet.get(x); g.fehler = !g.fehler ? y : g.fehler.includes(y) ? g.fehler : g.fehler + ", " + y; }
      if (sql.startsWith("INSERT OR IGNORE INTO offen")) T.offen.has(x) || T.offen.set(x, y);
      if (sql.startsWith("INSERT OR IGNORE INTO postausgang")) { const [id, endpoint, nachricht, bis, prio, zeit] = this.a; T.post.has(id + "|" + endpoint) || T.post.set(id + "|" + endpoint, { id, endpoint, nachricht, bis, prio, zeit }); }
      if (sql.startsWith("DELETE FROM postausgang WHERE id")) T.post.delete(x + "|" + y);
      if (sql.startsWith("DELETE FROM offen")) T.offen.delete(x);
      if (sql.startsWith("DELETE FROM abos")) T.abos.delete(x);
      if (sql.startsWith("INSERT OR REPLACE INTO diag")) (T.diag ||= new Map()).set(x + "|" + y, { handy: x, mid: y, gesendet: this.a[2], angekommen: null });
      if (sql.startsWith("UPDATE diag SET angekommen")) { const d = T.diag?.get(x + "|" + y); if (d && !d.angekommen) d.angekommen = this.a[2]; }
      if (sql.startsWith("DELETE FROM gemeldet")) for (const [k, z] of T.gemeldet) if (z.zeit < x) T.gemeldet.delete(k);
    },
    async first() { if (sql.includes("push_schluessel")) return T.k; if (sql.includes("FROM gemeldet")) return T.gemeldet.has(this.a[0]) ? { id: this.a[0] } : null; return null; },
    async all() {
      if (sql.includes("FROM abos")) return { results: [...T.abos.values()].filter(z => z.wahl) };
      if (sql.includes("FROM offen")) return { results: [...T.offen.values()].map(ereignis => ({ ereignis })) };
      if (sql.includes("FROM postausgang")) return { results: [...T.post.values()].sort((a, b) => (sql.includes("ORDER BY prio") ? a.prio - b.prio : 0) || a.zeit - b.zeit).slice(0, this.a[0]) };
      return { results: [] }; } }),
    batch: async l => { for (const x of l) await x.run(); } };
  const b64 = x => Buffer.from(x).toString("base64url");
  const ua = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const schl = { p256dh: b64(await crypto.subtle.exportKey("raw", ua.publicKey)), auth: b64(crypto.getRandomValues(new Uint8Array(16))) };
  const abo = (e, wahl) => T.abos.set(e, { endpoint: e, abo: JSON.stringify({ endpoint: e, keys: schl }), wahl: wahl && JSON.stringify(wahl) });
  abo("https://web.push.apple.com/U13", { je: { "U13 1": ["heute", "spieltag"], "Seniors 2": ["tabelle"] } });
  abo("https://web.push.apple.com/SEN", { je: { "Seniors 2": ["ticker", "ende"] } });
  abo("https://web.push.apple.com/OHNE", null);
  const echt = globalThis.fetch, an = [];
  let fupa = { slug: c.slug, section: "LIVE", homeGoal: 0, awayGoal: 0, tickerAuthor: { name: "Paul" }, highlights: [] };
  globalThis.fetch = async (url, o) => {
    if (String(url).includes("mitteilungen.json")) return new Response(JSON.stringify(sa));
    if (String(url).includes("api.fupa.net")) return new Response(JSON.stringify(fupa));
    an.push(url.split("/").pop()); return new Response("", { status: 201 });
  };
  const nacht = Date.parse("2026-10-24T06:45:00+02:00"), morgen = Date.parse("2026-10-24T07:30:00+02:00"), spiel = Date.parse("2026-10-24T20:30:00+02:00");
  await mitteilungenSenden(db, nacht);
  ok(an.length === 0, "Versand: nachts nichts (vor 7 Uhr)");
  await mitteilungenSenden(db, morgen);
  ok(an.join() === "U13" && T.gemeldet.has("heute:103") && !T.gemeldet.has("heute:503"), "Versand: Spiel nur an U13, ohne Auswahl nichts, Seniors erst um 10");
  await mitteilungenSenden(db, morgen + 15 * 60e3);
  ok(an.length === 1, "Versand: dasselbe nie zweimal");
  await mitteilungenSenden(db, spiel);
  ok(an.join() === "U13,SEN" && T.gemeldet.has("ticker:503"), "Versand: Liveticker läuft an Seniors 2");
  await mitteilungenSenden(db, spiel + 60e3);
  ok(an.join() === "U13,SEN" && !T.offen.has("ticker:503") && T.gemeldet.get("ticker:503").text.startsWith("Heute tickert FuPa"),
     "Versand: Verschicktes liegt nicht jede Minute neu in der Warteschlange, Text gemerkt");
  fupa = { ...fupa, section: "POST", homeGoal: 1, awayGoal: 4 };
  await mitteilungenSenden(db, Date.parse("2026-10-24T23:00:00+02:00"));   // letzte Minute des Live-Fensters, schon nach 23 Uhr
  ok(an.length === 2 && T.offen.has("ende:503"), "Versand: Endstand nach 23 Uhr wartet");
  ok(tagzeit(Date.parse("2026-10-24T22:59:00+02:00")) && !tagzeit(Date.parse("2026-10-24T23:00:00+02:00")) && !tagzeit(Date.parse("2026-10-26T06:59:00+01:00")) && tagzeit(Date.parse("2026-10-26T07:00:00+01:00")),
     "Versandzeit 7–23 Uhr (vom Nutzer, 23.10.2026), auch im Winter");
  await mitteilungenSenden(db, Date.parse("2026-10-25T07:00:00+01:00"));
  ok(an.join() === "U13,SEN,SEN" && !T.offen.has("ende:503") && T.gemeldet.has("ende:503"), "Versand: Endstand morgens um 7");
  // „📡 Live von FuPa“ (30.10.2026): ohne „· live“-Abo fragt der Worker FuPa gar nicht; mit Abo sucht er das Reservespiel selbst (mr1),
  // schickt nur an dieses Abo, eigene ids (der FLF-Endstand „ende:503“ bleibt frei).
  {
    T.abos.clear(); T.gemeldet.clear(); T.offen.clear(); T.post.clear(); an.length = 0;
    FUPA.api = false; const wl = mEreignisse(neu, neu, null, Date.parse("2026-10-24T06:00:00+02:00")); FUPA.api = true;
    const fragen = [];
    const slug2 = c.slug + "-live";   // eigener Slug, sonst nähme der Worker den gemerkten Stand von oben
    let fp = { slug: slug2, section: "LIVE", homeGoal: 0, awayGoal: 1, tickerAuthor: { name: "Paul" }, highlights: [] };
    globalThis.fetch = async (url, o) => {
      const u = String(url);
      if (u.includes("mitteilungen.json")) return new Response(JSON.stringify(wl));
      if (u.includes("api.fupa.net")) { fragen.push(u); return new Response(JSON.stringify(u.includes("/teams/") ? [{ slug: slug2, kickoff: c.d }] : fp)); }
      an.push(u.split("/").pop()); return new Response("", { status: 201 });
    };
    abo("https://web.push.apple.com/SEN", { je: { "Seniors 2": ["heute", "ticker", "halbzeit", "ende"] } });
    await mitteilungenSenden(db, spiel);
    ok(fragen.length === 0 && an.length === 0, "📡 Live: ohne „· live“-Abo keine einzige FuPa-Anfrage, nichts verschickt");
    abo("https://web.push.apple.com/LIVE", { je: { "Seniors 2 · live": ["ticker", "halbzeit", "tor", "ende"] } });
    await mitteilungenSenden(db, spiel + 60e3);
    ok(fragen.some(u => u.includes("/teams/fc-koeppchen-mr1-2026-27/matches")) && fragen.some(u => u.endsWith("/matches/" + slug2)) && an.join() === "LIVE"
       && T.gemeldet.has("lticker:503") && !T.gemeldet.has("ticker:503"), "📡 Live: Worker sucht das Reservespiel selbst, Ticker nur ans „· live“-Abo");
    const vorher = fragen.length;
    await mitteilungenSenden(db, spiel + 90e3);
    ok(fragen.length === vorher, "📡 Live: Spiel gemerkt, FuPa höchstens einmal pro Minute");
    fp = { ...fp, section: "POST", homeGoal: 1, awayGoal: 2 };
    await mitteilungenSenden(db, spiel + 3 * 60e3);
    const g = T.gemeldet.get("ende-live:503");
    ok(g && g.passend === 1 && !T.gemeldet.has("ende:503") && an.filter(x => x === "SEN").length === 0, "📡 Live: Endstand mit eigener id nur an „· live“, der FLF-Endstand bleibt frei");
    ok(WAHL_OK.test("Seniors 3 · live") && WAHL_OK.test("Roude Léiw · live") && WAHL_OK.test("Minimes U13") && !WAHL_OK.test("x<script>"), "📡 Live: Worker nimmt „· live“ in der Auswahl an");
    globalThis.fetch = echt;
  }

  // Postausgang (vom Nutzer, 23.10.2026): viele Handys in kleinen Paketen, Live zuerst, Zähler stimmen.
  T.abos.clear(); T.gemeldet.clear(); T.offen.clear(); T.post.clear();
  for (let i = 0; i < 23; i++) abo("https://web.push.apple.com/W" + i, { je: { Woche: ["woche"], "Seniors 1": ["ende"] } });
  abo("https://fcm.googleapis.com/fcm/send/G1", { je: { Woche: ["woche"] } });
  abo("https://web.push.apple.com/WEG", { je: { Woche: ["woche"] } });
  const p0 = Date.parse("2026-10-26T10:00:00+01:00");
  const wo = { id: "woche:2026-10-26", reiter: ["Woche"], art: "woche", titel: "Unsere Woche", text: "…", ab: p0, bis: p0 + 12 * 3600e3 };
  const endEv = { id: "ende:9", reiter: ["Seniors 1"], art: "ende", titel: "Seniors 1 · Endstand", text: "2:1", ab: p0 + 60e3, bis: p0 + 18 * 3600e3 };
  let datei = { ereignisse: [wo], live: [] };
  const koepfe = new Set(); let gesamt = 0;
  globalThis.fetch = async (url, o) => {
    if (String(url).includes("mitteilungen.json")) return new Response(JSON.stringify(datei));
    gesamt++; koepfe.add(o.headers.authorization);
    return new Response("", { status: String(url).endsWith("/WEG") ? 410 : 201 });
  };
  const r1 = await mitteilungenSenden(db, p0);
  ok(r1.gesendet === PAKET && T.post.size === 25 - PAKET && T.gemeldet.get(wo.id).passend === 25 && T.gemeldet.get(wo.id).an === PAKET,
     `Postausgang: 25 Handys passend, erste Minute nur ${PAKET} verschickt, Rest wartet`);
  ok(mittStatus(wo, T.gemeldet.get(wo.id), p0, T.post.size) === `⏳ wird verschickt: ${PAKET} von 25 Handys, ${25 - PAKET} warten`, "Übersicht: zeigt, dass noch verschickt wird");
  datei = { ereignisse: [wo, endEv], live: [] };
  const vorEnde = gesamt;
  await mitteilungenSenden(db, p0 + 60e3);
  const nachEnde = [...T.post.values()].filter(z => z.id === "ende:9").length;
  ok(nachEnde === 23 - PAKET && T.gemeldet.get("ende:9").an === PAKET && T.gemeldet.get(wo.id).an === PAKET, "Postausgang: Endstand (Live) überholt die Woche");
  for (let m = 2; m < 10 && T.post.size; m++) await mitteilungenSenden(db, p0 + m * 60e3);
  const gw = T.gemeldet.get(wo.id), ge = T.gemeldet.get("ende:9");
  ok(T.post.size === 0 && gw.an === 24 && gw.passend === 25 && gw.fehler === "Handy abgemeldet (410)" && ge.an === 23 && !T.abos.has("https://web.push.apple.com/WEG"),
     "Postausgang: am Ende alle verschickt, 410 gezählt und Abo gelöscht");
  ok(koepfe.size === 2, "VAPID: eine Unterschrift je Push-Dienst (Apple, Google), nicht je Handy");
  ok(/^(✓|⚠️)/.test(mittStatus(wo, gw, p0 + 9 * 60e3, 0)) && mittStatus(wo, { ...gw, angekommen: 20 }, 0, 0).includes("· angekommen auf 20 · Fehler: Handy abgemeldet (410)"), "Übersicht: verschickt, angekommen und Fehler");
  // Nachts bleibt der Postausgang liegen; abgelaufene Zeilen zählen als Fehler, nicht als verschickt.
  T.post.set(wo.id + "|https://web.push.apple.com/W1", { id: wo.id, endpoint: "https://web.push.apple.com/W1", nachricht: "{}", bis: p0 + 24 * 3600e3, prio: 1, zeit: p0 });
  const vorher2 = gesamt;
  await mitteilungenSenden(db, Date.parse("2026-10-26T23:00:00+01:00"));
  ok(gesamt === vorher2 && T.post.size === 1, "Postausgang: nachts wird nichts verschickt");
  T.post.clear(); T.post.set(wo.id + "|https://web.push.apple.com/W1", { id: wo.id, endpoint: "https://web.push.apple.com/W1", nachricht: "{}", bis: p0 + 60e3, prio: 1, zeit: p0 });
  await mitteilungenSenden(db, p0 + 11 * 60e3);
  ok(gesamt === vorher2 && T.post.size === 0 && T.gemeldet.get(wo.id).fehler.includes("abgelaufen"), "Postausgang: abgelaufen → nicht senden, als Fehler vermerkt");
  const q1 = await worker.fetch(new Request("https://w/?push=angekommen&id=" + encodeURIComponent(wo.id)), { DB: db });
  await worker.fetch(new Request("https://w/?push=angekommen&id=" + encodeURIComponent(wo.id)), { DB: db });
  await worker.fetch(new Request("https://w/?push=angekommen&id=gibts-nicht"), { DB: db });
  ok(q1.status === 204 && T.gemeldet.get(wo.id).angekommen === 2 && !T.gemeldet.has("gibts-nicht"), "Empfangsbestätigung: zählt je Mitteilung, Unbekanntes nicht");
  void vorEnde;
  globalThis.fetch = echt;
  // Übersicht: geplant, verschickt (an wie viele), nachts wartend, verpasst.
  const e0 = { id: "x", titel: "T", ab: Date.parse("2026-10-23T19:00:00+02:00") };
  ok(mittStatus(e0, null, Date.parse("2026-10-23T12:00:00+02:00")) === "⏳ wartet"
     && mittStatus(e0, null, Date.parse("2026-10-23T23:00:00+02:00")) === "🌙 wartet bis 7 Uhr"
     && mittStatus(e0, { zeit: e0.ab, an: 1, passend: 1 }, 0) === "✓ Fr., 23.10., 19:00 an 1 von 1 Handys"
     && mittStatus(e0, { zeit: e0.ab, an: 0, passend: 0 }, 0).includes("niemand hat es angehakt")
     && mittStatus(e0, { zeit: e0.ab, an: 0, passend: 1, fehler: "Push-Dienst 403" }, 0).endsWith("Fehler: Push-Dienst 403")
     && mittStatus(e0, { zeit: e0.ab, an: 2, passend: 2, angekommen: 2 }, 0).startsWith("✓✓ ")
     && mittStatus(e0, { zeit: e0.ab, an: 2, passend: 2, angekommen: 1 }, 0).startsWith("✓ ")
     && mittStatus(e0, { zeit: e0.ab, an: 1, passend: 2 }, 0).startsWith("⚠️ ")
     && mittStatus(e0, { zeit: e0.ab, an: 0, passend: 0 }, 0).startsWith("– ")
     && mittStatus(e0, { verpasst: 1, ab: Date.parse("2026-10-23T23:00:00+02:00") }, 0) === "✗ nicht verschickt (abgelaufen, war nachts fällig)", "Übersicht: Stand je Mitteilung");
  const seite = await mitteilungenStand({ prepare: sql => ({ async all() {
    if (sql.includes("FROM abos")) return { results: [{ wahl: '{"je":{"U13 2":["tabelle"],"Seniors 1":["ticker","ende"]}}' }, { wahl: '{"je":{"U13 2":["tabelle","heute"]}}' }] };
    if (sql.includes("FROM gemeldet")) return { results: [{ id: "heute:103", zeit: Date.parse("2026-10-23T19:00:00+02:00"), an: 1, passend: 1, titel: "U13 1 · Morgen Spiel" },
      { id: "ende:9", zeit: Date.parse("2026-10-23T21:58:00+02:00"), an: 1, passend: 1, titel: "Seniors 3 · Endstand", text: "Avenir Beggen 2:2 Koeppchen II" }] };
    return { results: [] }; } }) }, sa, Date.parse("2026-10-24T08:00:00+02:00"));
  ok(seite.includes("2 Handys angemeldet, davon 2 mit Auswahl") && seite.includes("<td>U13 2</td><td class=\"st\">Tabelle 2 · Spiel steht an 1</td>") && seite.includes("Ticker 1 · Endstand 1") && seite.includes("✓ Fr., 23.10., 19:00 an 1 von 1 Handys") && seite.includes("Heute mit Liveticker") && seite.includes("⏳ wartet")
     && seite.includes("Seniors 3 · Endstand<br><small>Avenir Beggen 2:2 Koeppchen II</small>"), "Übersicht: Seite mit Abos, Live und Stand, Text auch nach dem Versand");
  // Je Tag aufklappbar: grün = alles ✓✓ (oder niemand angehakt), rot = etwas fehlt, ohne Farbe solange etwas wartet.
  const tagSeite = gemeldet => mitteilungenStand({ prepare: sql => ({ async all() {
    if (sql.includes("FROM gemeldet")) return { results: gemeldet }; return { results: [] }; } }) }, { ereignisse: [] }, Date.parse("2026-10-24T08:00:00+02:00"));
  const gg = (id, tag, x) => ({ id, zeit: Date.parse(`2026-10-${tag}T19:00:00+02:00`), ab: Date.parse(`2026-10-${tag}T19:00:00+02:00`), titel: id, ...x });
  const ts1 = await tagSeite([gg("a", 23, { an: 2, passend: 2, angekommen: 2 }), gg("b", 23, { an: 0, passend: 0 }), gg("c", 22, { an: 2, passend: 2, angekommen: 1 }), gg("d", 24, { an: 1, passend: 1, angekommen: 1 })]);
  const ts2 = await tagSeite([gg("a", 23, { an: 2, passend: 2, angekommen: 2 }), gg("e", 23, { an: 1, passend: 2 })]);
  const ts3 = await mitteilungenStand({ prepare: sql => ({ async all() { return { results: [] }; } }) }, { ereignisse: [{ id: "w", titel: "W", ab: Date.parse("2026-10-24T19:00:00+02:00") }] }, Date.parse("2026-10-24T08:00:00+02:00"));
  ok(ts1.includes('<summary class="tagmitt ok2">Fr., 23.10. · 2 Mitteilungen') && ts1.includes('<summary class="tagmitt">Do., 22.10. · 1 Mitteilung<')
     && ts2.includes('<summary class="tagmitt warn">Fr., 23.10.') && ts3.includes('<summary class="tagmitt">Sa., 24.10.')
     && ts1.includes('<details open><summary class="tagmitt ok2">Sa., 24.10.') && ts1.includes('<details><summary class="tagmitt ok2">Fr., 23.10.'), "Übersicht: je Tag aufklappbar, grün, rot nur bei Fehler, sonst ohne Farbe, heute offen");
}
// BAM (Bambinis U7) aus den FLF-PDFs: Wörter wie aus `pdftotext -bbox`, nachgebaut (vier Spalten).
{
  const zelle = (x, y, t) => { const w = []; for (const teil of t.split(" ")) { w.push({ x0: x, x1: x + teil.length * 3.5, y, t: teil }); x += teil.length * 3.5 + 2; } return w; };
  const zeile = (y, ...zellen) => zellen.flatMap((t, i) => t ? zelle([18, 152, 287, 429][i], y, t) : []);
  const tag = (y0, j, datum, orte, reihen) => [...zelle(18, y0, `Journée ${j} – ${datum}`), ...zeile(y0 + 10, ...orte), ...reihen.flatMap((r, i) => zeile(y0 + 22 + 12 * i, ...r))];
  const seite = [...zelle(152, 14, "Bambinis série 6"),
    ...tag(42, 5, "24/10/26", ["Am Ga (Wormeldange, synth.) 9h30", "Terrain Munsbach (synth.)", "Terrain 2 (Mensdorf, synth.)", "Terrain au Parc (Mertert, synth.)"],
      [["FC Koeppchen Wormeldange I", "FC Munsbach", "ENT Mensdorf/Canach", "Union Mertert-Wasserbillig"],
       ["CS Grevenmacher I", "ENT Biwer/Berbourg II", "Daring Echternach I", "CS Grevenmacher II"],
       ["US Berdorf-Consdorf 01", "US Sandweiler II", "ENT Biwer/Berbourg I", "Daring Echternach II"],
       ["US Moutfort-Medingen", "Victoria Rosport", "FC Koeppchen Wormeldange II", "-"]]),
    ...zelle(152, 160, "Bambinis série 7"),
    ...tag(180, 5, "24/10/26", ["Platz A", "Platz B", "Platz C", "Platz D"], [["A1", "B1", "C1", "D1"], ["A2", "B2", "C2", "D2"], ["A3", "B3", "C3", "D3"], ["A4", "B4", "C4", "D4"]])];
  const kopf = zelle(100, 2, "Coup d'envoi 10.30 hrs, (sauf modification)");
  const t = turniere([[...kopf, ...seite]]);
  ok(t.length === 2 && t[0].ort === "Am Ga (Wormeldange, synth.)" && t[0].zeit === "09:30" && t[0].teams.length === 4 && t[0].serie === 6 && t[0].datum === "2026-10-24",
     "BAM: Turnier BAM 1 mit Platz, eigener Uhrzeit (9h30) und vier Mannschaften");
  ok(t[1].ort === "Terrain 2 (Mensdorf, synth.)" && t[1].zeit === "10:30" && t[1].teams.join("|") === "ENT Mensdorf/Canach|Daring Echternach I|ENT Biwer/Berbourg I|FC Koeppchen Wormeldange II",
     "BAM: BAM 2 in Spalte 3, Uhrzeit aus dem Kopf, fremde Série übergangen");
  const plan = turniere([seite.filter(w => w.t !== "9h30")]);   // Gesamtplan: ohne Uhrzeiten
  ok(plan[0].zeit === null, "BAM: Gesamtplan ohne Uhrzeit");
  const d = bamDaten(plan, t);
  const sp1 = d.klassen["bam-6"].spiele.find(x => x.h.id === 9000701);
  ok(d.teams.map(x => x.reiter).join() === "BAM 1,BAM 2" && sp1.d === "2026-10-24T09:30:00+02:00" && sp1.bam.zeitSicher && sp1.a.n.startsWith("Mini-Spieltag mit CS Grevenmacher I"),
     "BAM: Wochenprogramm schlägt Gesamtplan, Heim in Wormeldange, Gegner im Namen");
  ok(bamDaten(plan, []).klassen["bam-6"].spiele.every(x => x.d.endsWith("T10:30:00+02:00") && !x.bam.zeitSicher), "BAM: ohne Wochenprogramm 10:30, als unsicher markiert");
  ok(isoLux("2026-11-14", "10:30") === "2026-11-14T10:30:00+01:00" && isoLux("2027-03-28", "10:30") === "2027-03-28T10:30:00+02:00", "BAM: Uhrzeit mit Sommer-/Winterzeit");
  ok(zeitAusOrt("Millewiss (Bastendorf) 11h00").zeit === "11:00" && zeitAusOrt("Terrain Ralingen (synth.)").zeit === null, "BAM: Uhrzeit hinter dem Platz");
  // Lieber nichts als etwas Falsches: ein Spieltag mit Koeppchen, dem eine Zeile fehlt, bricht ab.
  const kaputt = seite.filter(w => w.y !== 100);
  let geworfen = false; try { turniere([kaputt]); } catch (e) { geworfen = true; }
  ok(geworfen, "BAM: unklarer Spieltag mit Koeppchen → Abbruch (alter Stand bleibt)");
  ok(pdfListe('x {"url":"https://s3/a.pdf","mime":"application/pdf","name":"20261024 Bambinis.pdf","size":1}').map(p => p.name).join() === "20261024 Bambinis.pdf", "BAM: PDF-Liste aus der Seite");
  // Einhängen und Rückfall: BAM hinter die U9, alter Stand wieder herausziehbar.
  const D0 = { teams: [{ kat: "Seniors", id: 1 }, { kat: "U9", id: 2 }, { kat: "Seniors", id: 3, plus: 1 }], klassen: {} };
  bamDazu(D0, d);
  ok(D0.teams.map(x => x.kat).join() === "Seniors,U9,U7,U7,Seniors" && D0.klassen["bam-6"], "BAM: hinter den U9 eingehängt");
  const zur = bamAus(D0);
  ok(zur.teams.length === 2 && zur.klassen["bam-6"].spiele.length === 2, "BAM: alter Stand für den Rückfall");
  // Mitteilungen für BAM (vom Nutzer, 25.10.2026): „Morgen Spiel“ am Vorabend, „Uhrzeit steht fest“ mit dem Wochenprogramm.
  const altB = { saison: { id: 9 }, ...bamDaten(plan, []) }, neuB = { saison: { id: 9 }, ...bamDaten(plan, t) };
  const freitag = Date.parse("2026-10-23T12:00:00+02:00");
  const mb = mEreignisse(altB, neuB, null, freitag).ereignisse;
  const morgen1 = mb.find(e => e.id === "heute:9202610241"), zeit1 = mb.find(e => e.art === "uhrzeit" && e.id.startsWith("zeit:9202610241"));
  ok(morgen1?.titel === "BAM 1 · Morgen Spiel" && morgen1.text === "09:30 · Mini-Spieltag · 📍 Am Ga (Wormeldange, synth.)" && morgen1.reiter.includes("Bambinis U7"),
     "BAM: Morgen-Mitteilung mit Uhrzeit, Mini-Spieltag und Platz, für die Gruppe Bambinis U7");
  ok(zeit1?.text === "Uhrzeit steht fest: Sa., 24.10. um 09:30 · Mini-Spieltag · 📍 Am Ga (Wormeldange, synth.)", "BAM: Uhrzeit steht fest, sobald das Wochenprogramm da ist");
  ok(!mEreignisse(neuB, neuB, null, freitag).ereignisse.some(e => e.art === "uhrzeit"), "BAM: keine Uhrzeit-Mitteilung, wenn sie schon sicher war");
  ok(mEreignisse(altB, altB, null, freitag).ereignisse.find(e => e.id === "heute:9202610241")?.text.startsWith("10:30 (sauf changement)"), "BAM: ohne Wochenprogramm „sauf changement“");
  bamDazu(D0, null);
  ok(D0.teams.length === 5, "BAM: ohne BAM-Daten bleibt alles, wie es ist");
}
// LALUX Indoor Cup (vom Nutzer, 23.11.2026): Gruppen aus den FLF-PDFs (tools/lalux.mjs).
{
  const zelle = (x, y, t) => { const w = []; for (const teil of t.split(" ")) { w.push({ x0: x, x1: x + teil.length * 4, y, t: teil }); x += teil.length * 4 + 3; } return w; };
  // Drei Spalten, jede Zelle mittig um 100/300/500 (wie im PDF: zentriert).
  const z3 = (y, ...t) => t.flatMap((s, i) => s ? zelle([100, 300, 500][i] - s.length * 2, y, s) : []);
  const seite1 = [...zelle(150, 10, "U13 MINIMES - 1er tour ( 73 équipes) - répartitions régionales"), ...z3(30, "FC Koeppchen Wormeldange", "Red Boys Aspelt", "Avenir Beggen")];
  const seite2 = [...zelle(180, 10, "Tournois du weekend du 02/01/2027"),
    ...z3(30, "Groupe A (6)", "Groupe B (6)", "Groupe C (6)"),
    ...z3(42, "TANDEL - 03/01 09.00", "CONSDORF - 13.12. 14.00", "WEILER-LA-TOUR 02/01 09.00"),
    ...z3(54, "FC Bastendorf 47", "Victoria Rosport", "Yellow Boys Weiler-la-Tour"),
    ...z3(66, "Orania Vianden", "US Sandweiler", "FC Mondercange"),
    ...z3(78, "Entente Heiderscheid/Feulen/Grevels", "FC Koeppchen Wormeldange", "UNA Strassen"),
    ...z3(90, "Sporting Mertzig", "Swift Hesperange", "Red Star Merl-Belair"),
    ...z3(110, "Groupe D (6)", "Groupe E (6)", "Groupe F (6)"), ...z3(122, "X - 04/01 09.00", "Y - 04/01 09.00", "Z - 04/01 09.00"),
    ...z3(134, "A1", "B1", "C1"), ...z3(146, "A2", "B2", "C2"), ...z3(158, "A3", "B3", "C3")];
  const seite3 = [...zelle(150, 10, "U13 MINIMES - 2e tour (36 équipes)"), ...zelle(150, 30, "Tournois du weekend du 16/01/2027"), ...z3(50, "Groupe A", "Groupe C", "Groupe E")];
  const g = laluxGruppen([seite1, seite2, seite3], 2026);
  gleich(g, [{ runde: 1, gruppe: "B", datum: "2026-12-13", zeit: "14:00", halle: "Consdorf", teams: ["Victoria Rosport", "US Sandweiler", "FC Koeppchen Wormeldange", "Swift Hesperange"] }],
    "LALUX: unsere Gruppe mit Halle, Termin (Dezember im Jahr davor), Mannschaften; Verteilliste und leere 2. Runde übergangen");
  ok(halleTermin("DIFFERDANGE 05/12 09.00")?.halle === "Differdange" && halleTermin("WEILER-LA-TOUR - 12/12 09.00")?.halle === "Weiler-la-Tour"
     && halleTermin("ESCH/ALZETTE - 13/12 09.00")?.halle === "Esch/Alzette" && halleTermin("REMICH - 03/01")?.zeit === null && halleTermin("Orania Vianden") === null,
     "LALUX: Halle und Termin in allen Schreibweisen, ohne Uhrzeit null, Mannschaftsname ist kein Termin");
  // Lieber nichts als etwas Falsches: Halle/Termin unserer Gruppe nicht lesbar → Abbruch.
  let geworfen = false; try { laluxGruppen([seite1, seite2.map(w => w.t === "13.12." ? { ...w, t: "bald" } : w)], 2026); } catch (e) { geworfen = true; }
  ok(geworfen, "LALUX: unklare Gruppe mit Koeppchen → Abbruch (alter Stand bleibt)");
  // Halle/Termin noch gar nicht eingetragen (nur Mannschaften, so U9 2e tour Gruppe D am 28.12.2026): Gruppe übersprungen, kein Abbruch.
  const ohneHalle = seite2.filter(w => w.y !== 42 || w.x0 < 200 || w.x0 > 400);
  const g2 = laluxGruppen([seite1, ohneHalle], 2026);
  ok(Array.isArray(g2) && g2.length === 0, "LALUX: Gruppe mit Koeppchen ohne Halle/Termin → vorerst übersprungen, Rest läuft weiter");
  // Einhängen: bei jeder Mannschaft der Altersklasse (MIN 1 und MIN 2), aber als ein Spiel (gleiche id).
  const D1 = { saison: { id: 9 }, klassen: {}, teams: [
    { id: 45396, ids: [45396], n: "FC Koeppchen Wormeldange", kat: "U13", reiter: "MIN 1", kurz: "MIN", klassen: [], datei: "u13-1.ics", gruppe: { name: "Minimes U13", datei: "minimes-u13.ics" } },
    { id: 45397, ids: [45397], n: "FC Koeppchen Wormeldange II", kat: "U13", reiter: "MIN 2", kurz: "MIN", klassen: [], datei: "u13-2.ics", gruppe: { name: "Minimes U13", datei: "minimes-u13.ics" } },
    { id: 45400, ids: [45400], n: "FC Koeppchen Wormeldange I", kat: "U11", reiter: "POU 1", kurz: "POU", klassen: [], datei: "u11-1.ics", gruppe: { name: "Poussins U11", datei: "poussins-u11.ics" } },
    { id: 45401, ids: [45401], n: "FC Koeppchen Wormeldange II", kat: "U11", reiter: "POU 2", kurz: "POU", klassen: [], datei: "u11-2.ics", gruppe: { name: "Poussins U11", datei: "poussins-u11.ics" } }] };
  laluxDazu(D1, [{ kat: "U13", ...g[0] }, { kat: "U11", runde: 1, gruppe: "K", datum: "2026-12-13", zeit: "09:00", halle: "Rosport", teams: ["FC Koeppchen Wormeldange II", "B", "C"] }]);
  const m1 = eigeneSpiele(D1, D1.teams[0]), m2 = eigeneSpiele(D1, D1.teams[1]), p1 = eigeneSpiele(D1, D1.teams[2]), p2 = eigeneSpiele(D1, D1.teams[3]);
  ok(m1.length === 1 && m2.length === 1 && m1[0].id === m2[0].id && m1[0].d === "2026-12-13T14:00:00+01:00" && m1[0].ort === "Consdorf"
     && m1[0].lalux.mannschaften === "MIN" && m1[0].h.n === "LALUX Indoor Cup · Gruppe B" && m1[0].a.id === 45396 && m1[0].lalux.mit.length === 3 && !m1[0].erg,
     "LALUX: ein Turnier bei MIN 1 und MIN 2 mit derselben id, Gegner = Gruppe, ohne Ergebnis");
  ok(p1.length === 0 && p2.length === 1 && p2[0].h.id === 45401 && !p2[0].lalux.mannschaften, "LALUX: „… II“ nur bei der II, als Gastgeber (zuerst genannt) heim");
  const kal = icsGruppe(D1, D1.teams[0].gruppe);
  ok((kal.match(/BEGIN:VEVENT/g) || []).length === 1 && kal.includes("Koeppchen MIN · LALUX Indoor in Consdorf") && kal.includes("DTEND:20261213T160000Z") && kal.includes("Gruppe B"),
     "LALUX: im Gruppen-Kalender einmal, mit Halle im Titel, 3 Stunden, Gruppe in der Beschreibung");
  const me = mEreignisse(D1, D1, null, Date.parse("2026-12-12T12:00:00+01:00")).ereignisse.find(e => e.id === "heute:" + m1[0].id);
  ok(me?.titel === "MIN · Morgen Spiel" && me.text === "14:00 · LALUX Indoor Cup in Consdorf (1. Runde, Gruppe B)", "LALUX: „Morgen Spiel“ für die Minimes mit Halle, Runde und Gruppe");
  ok(!mEreignisse({ ...D1, klassen: { x: { id: "x", n: "x", typ: "CC", spiele: [] } }, teams: D1.teams.map(t => ({ ...t, klassen: ["x"] })) }, D1, null, Date.parse("2026-12-01T12:00:00+01:00")).ereignisse.some(e => e.art === "neu"),
     "LALUX: kein „Neues Spiel“");
  laluxDazu(D1, [{ kat: "U13", ...g[0] }]);
  ok(eigeneSpiele(D1, D1.teams[0]).length === 1, "LALUX: zweimal eingehängt bleibt ein Spiel");
  // Trainer-Turnier am selben Tag wie LALUX (vom Nutzer, 1.12.2026: der Verein teilt die Mannschaft auf) → beide stehen da,
  // auch wenn beide „Cup“ heißen.
  coachDazu(D1, [{ id: 5, reiter: "MIN 1+MIN 2", art: "Hallenturnier", datum: "2026-12-13", zeit: "09:00", gegner: "Koeppchen Christmas Youth Cup", heim: true, ort: "Am Ga (Wormeldange, synth.)", abgesagt: false }]);
  ok(!D1.coachDoppelt.includes(5) && eigeneSpiele(D1, D1.teams[0]).some(s => s.coach) && eigeneSpiele(D1, D1.teams[0]).some(s => s.lalux),
     "LALUX: Trainer-Turnier am selben Tag bleibt neben dem LALUX-Turnier stehen");
  // Spielplan je Gruppe (vom Nutzer, 12.12.2026): eigenes PDF „Poussins - 1er Tour“, Text aus pdftotext -layout.
  const blatt = (kat, gr, datum, halle, zeilen) => `
                                     Catégorie                        ${kat}
                                     Saison                           2026-2027
                                     Tour                             1er
                                     Groupe                           ${gr}
                                     Date                             ${datum} (Dimanche)
                                     Début du tournoi                 09.00
                                     Hall                             ${halle}
                                     Durée des matchs                 12 min.
                         Programme des matchs
  Heures                   Team A                                 Team B                  Résultat                 Arbitre
${zeilen.map(([z, a, b]) => `   ${z}           ${a}                ${b}`).join("\n")}
            Classement final
   1.
FEDERATION LUXEMBOURGEOISE DE FOOTBALL`;
  const sechs = ["Victoria Rosport", "Union Sportive Hostert", "FC Kopstal ‘33", "Entente Biwer/Berbourg", "Swift Hesperange", "FC Koeppchen Wormeldange"];
  const plan = [["09.00", sechs[0], sechs[1]], ["09.15", sechs[2], sechs[3]], ["09.30", sechs[4], sechs[5]], ["09.45", sechs[0], sechs[2]], ["10.15", sechs[3], sechs[5]]];
  const txt = "Kopf\n" + blatt("POUSSINS", "J", "13/12/2026", "Mondorf", plan.map(([z, a, b]) => [z, a.replace(/.*Koeppchen.*/, "Avenir Beggen"), b.replace(/.*Koeppchen.*/, "Avenir Beggen")]))
    + blatt("POUSSINS", "K", "13/12/2026", "Rosport", plan) + blatt("POUSSINES", "M", "13/12/2026", "Rosport", plan) + blatt("PUPILLES", "L", "13/12/2026", "Consdorf", plan.slice(0, 2));
  const pr = programmAus(txt);
  ok(pr.liste.length === 1 && pr.liste[0].kat === "U11" && pr.liste[0].gruppe === "K" && pr.liste[0].runde === 1 && pr.liste[0].datum === "2026-12-13"
     && pr.liste[0].zeit === "09:00" && pr.liste[0].halle === "Rosport" && pr.liste[0].plan.dauer === 12 && pr.liste[0].teams.length === 6,
     "LALUX-Spielplan: nur unser Blatt, Kopf richtig gelesen (fremde Gruppe, Mädchen und Blatt ohne uns übergangen)");
  gleich(pr.liste[0].plan.spiele[2], ["09:30", "Swift Hesperange", "FC Koeppchen Wormeldange"], "LALUX-Spielplan: Spielzeile mit Uhrzeit und beiden Mannschaften");
  const pr2 = programmAus(blatt("PUPILLES", "L", "13/12/2026", "Consdorf", [["14.15", "Tricolore Gasperich", "FC Koeppchen Wormeldange"], ["14.30", "A", "B"]]));
  ok(pr2.liste.length === 0 && pr2.fehler.length === 1, "LALUX-Spielplan: zu wenig Spiele → Blatt fällt weg, gemeldet");
  const ue = [{ kat: "U11", runde: 1, gruppe: "K", datum: "2026-12-13", zeit: "09:00", halle: "Rosport", teams: sechs }, { kat: "U13", runde: 1, gruppe: "K", datum: "2027-01-03", zeit: "14:00", halle: "Rosport", teams: sechs }];
  const neuRunde = { ...pr.liste[0], runde: 2, gruppe: "C", datum: "2027-01-24" };
  const mp = mitPlan(ue, [pr.liste[0], neuRunde]);
  ok(mp.length === 3 && mp[0].plan?.spiele.length === 5 && !mp[1].plan && mp[2].gruppe === "C" && !ue[0].plan,
     "LALUX-Spielplan: zur Gruppe gelegt, andere ohne; neue Runde nur im Spielplan kommt dazu; Überblick nicht verändert");
  const D3 = { teams: [{ id: 45395, n: "FC Koeppchen Wormeldange I", kat: "U11", reiter: "POU 1", kurz: "POU", klassen: [] }], klassen: {} };
  laluxDazu(D3, mp.slice(0, 1));
  gleich(D3.klassen["lalux-45395"].spiele[0].lalux.plan?.spiele.length, 5, "LALUX-Spielplan: steht am Spiel (sp.lalux.plan)");
}
// Coach, Stufe 1 (vom Nutzer, 27.10.2026): Trainer-Spiele vom Worker → Klassen wie BAM.
{
  const mk = () => ({ saison: { id: "2026-2027", n: "Saison 2026-2027" }, klassen: { 1: { id: 1, n: "U13 Minimes Cl. III", typ: "CC", ergebnisse: true, tabelle: null, spiele: [
      { id: 50, d: "2026-11-21T10:00:00+01:00", tag: 1, h: { id: 45396, n: "FC Koeppchen Wormeldange I" }, a: { id: 9, n: "Remich" }, hs: null, as: null, gespielt: false }] } },
    teams: [{ id: 45396, ids: [45396], n: "FC Koeppchen Wormeldange I", kat: "U13", reiter: "MIN 1", kurz: "MIN", klassen: [1], datei: "u13-1.ics", gruppe: { name: "Minimes U13", datei: "minimes-u13.ics" } },
            { id: 44831, ids: [44831], n: "FC Koeppchen Wormeldange", kat: "Seniors", reiter: "Seniors 1", klassen: [], datei: "seniors-1.ics" }] });
  const liste = [
    { id: 1, reiter: "MIN 1", art: "Turnier", datum: "2026-11-07", zeit: "10:00", ende: "15:00", gegner: "FC Mondercange", heim: false, ort: "Mondercange", bem: "Trikots weiß", abgesagt: false },
    { id: 2, reiter: "MIN 1", art: "Freundschaftsspiel", datum: "2026-11-07", zeit: "14:00", ende: null, gegner: "Remich", heim: true, ort: null, bem: null, abgesagt: true },
    { id: 3, reiter: "MIN 1", art: "Freundschaftsspiel", datum: "2026-11-14", zeit: null, ende: null, gegner: "Grevenmacher", heim: true, ort: null, bem: null, abgesagt: false },
    { id: 4, reiter: "Seniors 1", art: "Freundschaftsspiel", datum: "2026-11-08", zeit: "15:00", ende: null, gegner: "Mondorf", heim: true, ort: null, bem: null, abgesagt: false },
    { id: 5, reiter: "Gibt es nicht", art: "Turnier", datum: "2026-11-08", zeit: "15:00", gegner: "X", heim: true } ];
  const D = mk(); coachDazu(D, liste);
  const k = D.klassen["coach-45396"];
  ok(k && k.typ === "FM" && !k.ergebnisse && k.spiele.length === 3 && D.teams[0].klassen.includes("coach-45396"), "Coach: eigene Klasse je Mannschaft, ohne Ergebnisse");
  ok(!Object.values(D.klassen).some(x => x.spiele.some(sp => sp.id === COACH_ID + 5)), "Coach: unbekannte Mannschaft wird übergangen");
  const t1 = k.spiele.find(sp => sp.id === COACH_ID + 1), t3 = k.spiele.find(sp => sp.id === COACH_ID + 3);
  ok(t1.d === "2026-11-07T10:00:00+01:00" && t1.a.id === 45396 && t1.h.n === "Turnier: FC Mondercange" && t1.coach.ende === "15:00", "Coach: Turnier auswärts, Uhrzeit Winterzeit, Ende");
  ok(t3.d === "2026-11-14T00:00:00+01:00" && t3.h.id === 45396 && t3.a.n === "Grevenmacher" && t3.ort === "Am Ga (Wormeldange, synth.)", "Coach: Uhrzeit offen = 00:00, zu Hause ohne Platz = Am Ga");
  // Rückfall BAM darf Coach-Klassen nicht mitnehmen (sonst doppelt)
  const DB2 = { teams: [{ kat: "U7", id: 9000701, reiter: "BAM 1", klassen: ["bam-6", "coach-9000701"] }], klassen: { "bam-6": { spiele: [] }, "coach-9000701": { spiele: [1] } } };
  ok(bamAus(DB2).teams[0].klassen.join() === "bam-6" && !bamAus(DB2).klassen["coach-9000701"], "Coach: BAM-Rückfall ohne Coach-Klassen");
  // App: Reiter zeigt sie, Abgesagtes nicht im Morgen-Kasten
  const fr = Date.parse("2026-11-06T18:00:00+01:00"), v = M.sicht(D, 45396, fr);
  ok(v.kommend.filter(sp => sp.coach).length === 3 && M.aufteilen(D).tabs.length === 1, "Coach: in Nächste Spiele, kein eigener Reiter");
  ok(M.spieltagMorgen(v, fr)?.sp.id === COACH_ID + 1, "Coach: Morgen-Kasten fürs Turnier");
  const sa = Date.parse("2026-11-07T13:00:00+01:00"), v2 = M.sicht(D, 45396, sa);
  ok(!M.spieltagHeute(v2, sa) || M.spieltagHeute(v2, sa).sp.id !== COACH_ID + 2, "Coach: abgesagtes Spiel nicht im Heute-Kasten");
  ok(M.artText(t1) === "Turnier" && M.artText({ typ: "FM" }) === "Freundschaftsspiel" && M.coachZusatz(t1) === "bis ca. 15:00 · Trikots weiß", "Coach: Schild und Zusatz");
  const sen = M.sicht(D, 44831, Date.parse("2026-11-08T15:30:00+01:00"));
  ok(M.liveSpiel(sen, Date.parse("2026-11-08T15:30:00+01:00")) === null && !M.imLiveFenster(sen, Date.parse("2026-11-08T15:30:00+01:00")), "Coach: kein Ticker für Seniors-Trainerspiele");
  // Kalender
  const kal = ics(D, D.teams[0]).replace(/\r\n /g, "");
  ok(kal.includes("SUMMARY:⚽ Turnier: FC Mondercange – Koeppchen MIN 1") && kal.includes("DTEND:20261107T140000Z") && kal.includes("bis ca. 15:00\\nTrikots weiß"), "Coach: Kalender mit Ende und Bemerkung");
  ok(kal.includes("SUMMARY:ABGESAGT: ⚽ Koeppchen MIN 1 – Remich (Freundschaftsspiel)") && kal.includes("STATUS:CANCELLED"), "Coach: abgesagt im Kalender");
  ok(kal.includes("Grevenmacher (Freundschaftsspiel) · Uhrzeit offen"), "Coach: Uhrzeit offen im Kalender");
  // Mitteilungen: Morgen Spiel ja (Turnier-Text), abgesagt nein, kein „Neues Spiel“ (kommt mit Stufe 2)
  const alt = mk(), neu = mk(); coachDazu(neu, liste);
  const me = mEreignisse(alt, neu, null, fr).ereignisse;
  const m1 = me.find(e => e.id === "heute:" + (COACH_ID + 1));
  ok(m1?.titel === "MIN 1 · Morgen Spiel" && m1.text === "10:00 · Turnier: FC Mondercange · 📍 Mondercange", "Coach: Morgen-Mitteilung fürs Turnier");
  ok(!me.some(e => e.id === "heute:" + (COACH_ID + 2)), "Coach: abgesagt → keine Morgen-Mitteilung");
  ok(!me.some(e => e.art === "neu"), "Coach: kein „Neues Spiel“ in Stufe 1");
  const so = Date.parse("2026-11-08T09:00:00+01:00");
  ok(!mEreignisse(alt, neu, null, so).live.some(x => x.id === COACH_ID + 4), "Coach: Seniors-Trainerspiel nicht in der Live-Liste");

  // Stufe 2: Mitteilungen „neu, geändert, abgesagt“ (eigener Haken trainer), 10 min nach der letzten Änderung.
  const t0 = Date.parse("2026-11-01T12:00:00+01:00"), iso = ms => new Date(ms).toISOString();
  const sp = (o = {}) => ({ id: 7, reiter: "MIN 1", art: "Freundschaftsspiel", datum: "2026-11-14", zeit: "10:00", ende: null, gegner: "Remich", heim: true, ort: null, bem: null, abgesagt: false, geaendert: iso(t0), ...o });
  const stand = l => { const d = mk(); d.coach = l; coachDazu(d, l); return d; };
  const tr = (a, b, vor, now) => mEreignisse(a, b, vor, now).ereignisse.filter(e => e.art === "trainer");
  let e1 = tr(stand([]), stand([sp()]), null, t0 + 60e3);
  ok(e1.length === 1 && e1[0].titel === "MIN 1 · Neues Spiel" && e1[0].text === "Sa., 14.11. um 10:00 · gegen Remich · 📍 Am Ga (Wormeldange, synth.)" && e1[0].ab === t0 + 10 * 60e3 && e1[0].reiter.includes("Minimes U13"),
     "Trainer: neues Spiel, 10 min nach dem Eintragen, für MIN 1 und Minimes U13");
  // 3 min später vertippt korrigiert: eine Mitteilung, weiter „Neues Spiel“, neuer Text, neue Wartezeit
  const w1 = { ereignisse: mEreignisse(stand([]), stand([sp()]), null, t0 + 60e3).ereignisse, live: [] };
  let e2 = tr(stand([sp()]), stand([sp({ zeit: "11:00", geaendert: iso(t0 + 3 * 60e3) })]), w1, t0 + 4 * 60e3);
  ok(e2.length === 1 && e2[0].titel === "MIN 1 · Neues Spiel" && e2[0].text.includes("um 11:00") && e2[0].ab === t0 + 13 * 60e3, "Trainer: gleich korrigiert → eine Mitteilung, neue Wartezeit");
  // Eingetragen und gleich wieder gelöscht: nichts
  const w2 = { ereignisse: mEreignisse(stand([]), stand([sp()]), null, t0 + 60e3).ereignisse, live: [] };
  ok(tr(stand([sp()]), stand([]), w2, t0 + 2 * 60e3).length === 0, "Trainer: eingetragen und gleich gelöscht → nichts");
  // Nach dem Versand geändert: „Geändert“ mit vorher
  const nach = t0 + 3600e3;
  let e3 = tr(stand([sp()]), stand([sp({ zeit: "14:00", datum: "2026-11-15", geaendert: iso(nach) })]), null, nach + 60e3);
  ok(e3.length === 1 && e3[0].titel === "MIN 1 · Geändert" && e3[0].text === "Jetzt So., 15.11. um 14:00 · gegen Remich · 📍 Am Ga (Wormeldange, synth.) (vorher Sa., 14.11. um 10:00)", "Trainer: geändert mit vorher");
  let e4 = tr(stand([sp()]), stand([sp({ heim: false, ort: "Remich", geaendert: iso(nach) })]), null, nach + 60e3);
  ok(e4[0]?.text.endsWith("📍 Remich (vorher 📍 Am Ga (Wormeldange, synth.))"), "Trainer: Platz geändert");
  ok(tr(stand([sp()]), stand([sp({ bem: "Trikots weiß", geaendert: iso(nach) })]), null, nach + 60e3).length === 0, "Trainer: nur Bemerkung geändert → keine Mitteilung");
  // Zurückgeändert, bevor es raus war: nichts
  const w3 = { ereignisse: mEreignisse(stand([sp()]), stand([sp({ zeit: "14:00", geaendert: iso(nach) })]), null, nach + 60e3).ereignisse, live: [] };
  ok(tr(stand([sp({ zeit: "14:00", geaendert: iso(nach) })]), stand([sp({ geaendert: iso(nach + 2 * 60e3) })]), w3, nach + 3 * 60e3).length === 0, "Trainer: zurückgeändert vor dem Versand → nichts");
  // Abgesagt, findet statt, gestrichen
  let e5 = tr(stand([sp()]), stand([sp({ abgesagt: true, geaendert: iso(nach) })]), null, nach + 60e3);
  ok(e5[0]?.titel === "MIN 1 · Abgesagt" && e5[0].text.endsWith("fällt aus"), "Trainer: abgesagt");
  let e6 = tr(stand([sp({ abgesagt: true })]), stand([sp({ geaendert: iso(nach) })]), null, nach + 60e3);
  ok(e6.length === 0, "Trainer: wieder angesetzt → keine Mitteilung");
  let e7 = tr(stand([sp()]), stand([]), null, nach);
  ok(e7[0]?.titel === "MIN 1 · Abgesagt" && e7[0].text.endsWith("fällt aus") && e7[0].ab === nach + 10 * 60e3, "Trainer: gelöscht nach Ankündigung → Abgesagt");
  ok(tr(stand([sp({ abgesagt: true })]), stand([]), null, nach).length === 0, "Trainer: abgesagtes Spiel gelöscht → nichts mehr");
  // Für morgen neu eingetragen: kein „Neues Spiel“ (dafür kommt Morgen Spiel)
  const fr13 = Date.parse("2026-11-13T12:00:00+01:00");
  const e8 = mEreignisse(stand([]), stand([sp({ geaendert: iso(fr13) })]), null, fr13 + 60e3).ereignisse;
  ok(!e8.some(e => e.art === "trainer") && e8.some(e => e.art === "heute" && e.titel === "MIN 1 · Morgen Spiel"), "Trainer: für morgen nur Morgen Spiel");
  // Geändert 5 min vor Anpfiff: gleich
  const kurz = Date.parse("2026-11-14T09:55:00+01:00");
  const e9 = tr(stand([sp()]), stand([sp({ ort: "Platz 2", geaendert: iso(kurz) })]), null, kurz);
  ok(e9[0]?.ab === kurz && e9[0].bis === Date.parse("2026-11-14T10:00:00+01:00"), "Trainer: kurz vor dem Spiel → sofort");
  // Ein Spiel für beide Mannschaften (MIN 1+MIN 2, vom Nutzer 27.10.2026)
  const mk2 = () => { const d = mk(); d.teams.splice(1, 0, { id: 45397, ids: [45397], n: "FC Koeppchen Wormeldange II", kat: "U13", reiter: "MIN 2", kurz: "MIN", klassen: [1], datei: "u13-2.ics", gruppe: { name: "Minimes U13", datei: "minimes-u13.ics" } }); return d; };
  const beide = sp({ id: 9, reiter: "MIN 1+MIN 2", gegner: "Bous" });
  const DBB = mk2(); DBB.coach = [beide]; coachDazu(DBB, [beide]);
  const fr2 = Date.parse("2026-11-10T12:00:00+01:00");
  ok(M.sicht(DBB, 45396, fr2).kommend.some(x => x.id === COACH_ID + 9) && M.sicht(DBB, 45397, fr2).kommend.some(x => x.id === COACH_ID + 9), "Beide Mannschaften: in MIN 1 und MIN 2");
  ok(M.coachName("MIN 1+MIN 2") === "MIN 1+2" && M.coachName("MIN 1+SCO") === "MIN 1 + SCO", "Beide: Name MIN 1+2");
  const wo = M.wocheSpiele(DBB, ["2026-11-14"], fr2).filter(x => x.id === COACH_ID + 9);
  ok(wo.length === 1 && wo[0].reiter === "MIN 1+2", "Beide: in der Woche einmal als MIN 1+2");
  const kalG = icsGruppe(DBB, DBB.teams[0].gruppe).replace(/\r\n /g, "");
  ok((kalG.match(/Bous/g) || []).length === 1 && kalG.includes("Koeppchen MIN 1+2 – Bous"), "Beide: im Gruppen-Kalender einmal, als Koeppchen MIN 1+2");
  const mb = mEreignisse(mk2(), DBB, null, Date.parse("2026-11-13T12:00:00+01:00")).ereignisse.find(e => e.id === "heute:" + (COACH_ID + 9));
  ok(mb?.titel === "MIN 1+2 · Morgen Spiel" && mb.reiter.includes("MIN 1") && mb.reiter.includes("MIN 2"), "Beide: eine Morgen-Mitteilung für beide, als MIN 1+2");
  const alt2 = mk2(); alt2.coach = [];
  const nb = tr(alt2, DBB, null, t0 + 60e3);
  ok(nb[0]?.titel === "MIN 1+2 · Neues Spiel" && nb[0].reiter.includes("MIN 2") && nb[0].reiter.includes("Minimes U13"), "Beide: Neues Spiel als MIN 1+2");
  // Morgen-Mitteilung geplant, dann Spiel gelöscht/abgesagt/verlegt, bevor sie raus ist (27.10.2026, gesehen): fällt weg bzw. stimmt
  const mi = Date.parse("2026-11-13T12:00:00+01:00");
  const vor = { ereignisse: mEreignisse(stand([]), stand([sp()]), null, mi).ereignisse, live: [] };
  ok(vor.ereignisse.some(e => e.id === "heute:" + (COACH_ID + 7) && e.ab > mi), "Morgen Spiel geplant (19 Uhr)");
  ok(!mEreignisse(stand([sp()]), stand([]), vor, mi + 3600e3).ereignisse.some(e => e.id === "heute:" + (COACH_ID + 7)), "Gelöscht vor 19 Uhr: Morgen Spiel fällt weg");
  ok(!mEreignisse(stand([sp()]), stand([sp({ abgesagt: true })]), vor, mi + 3600e3).ereignisse.some(e => e.id === "heute:" + (COACH_ID + 7)), "Abgesagt vor 19 Uhr: Morgen Spiel fällt weg");
  ok(mEreignisse(stand([sp()]), stand([sp({ zeit: "11:00" })]), vor, mi + 3600e3).ereignisse.find(e => e.id === "heute:" + (COACH_ID + 7))?.text.startsWith("11:00"), "Uhrzeit geändert vor 19 Uhr: Morgen Spiel mit neuer Zeit");
  const nach19 = Date.parse("2026-11-13T19:05:00+01:00"), vor2 = { ereignisse: mEreignisse(stand([]), stand([sp()]), null, nach19).ereignisse, live: [] };
  ok(mEreignisse(stand([sp()]), stand([sp({ zeit: "11:00" })]), vor2, nach19 + 60e3).ereignisse.find(e => e.id === "heute:" + (COACH_ID + 7))?.text.startsWith("10:00"), "Schon fällig (verschickt): bleibt, wie es war");
  // Nachholspiel und FLF zieht nach (vom Nutzer, 28.10.2026): dasselbe Spiel nur einmal
  ok(gegnerPasst("UMW", "Union Mertert-Wasserbillig I") && gegnerPasst("Remich", "Union Remich/Bous") && gegnerPasst("FC Mondercange", "FC Mondercange")
     && !gegnerPasst("Bous", "US Hostert") && !gegnerPasst("FC Schifflange", "FC Mondercange"), "Gegner passt: Wort oder Anfangsbuchstaben");
  const mkF = () => { const d = mk(); d.klassen[1].spiele.push({ id: 77, d: "2026-10-31T10:00:00+01:00", tag: 2, h: { id: 45396, n: "FC Koeppchen Wormeldange I" }, a: { id: 9, n: "Union Mertert-Wasserbillig I" }, hs: null, as: null, gespielt: false }); return d; };
  const nachS = { id: 20, reiter: "MIN 1", art: "Nachholspiel", datum: "2026-10-31", zeit: "10:00", gegner: "UMW", heim: true };
  const DF = mkF(); coachDazu(DF, [nachS]);
  ok(!(DF.klassen["coach-45396"]?.spiele || []).length && DF.coachDoppelt.includes(20), "Nachholspiel: FLF hat es jetzt → nur FLF-Spiel, Hinweis im Coach-Bereich");
  const DO = mk(); coachDazu(DO, [nachS]);
  ok(DO.klassen["coach-45396"].spiele.length === 1 && !DO.coachDoppelt.length && DO.klassen["coach-45396"].spiele[0].a.n === "UMW", "Nachholspiel: FLF hat es noch nicht → Trainer-Spiel, „gegen UMW“");
  const DF2 = mkF(); coachDazu(DF2, [{ ...nachS, art: "Turnier", gegner: "Hallenturnier Bettembourg" }]);
  ok(DF2.klassen["coach-45396"].spiele.length === 1, "Anderes Spiel am selben Tag (Turnier, anderer Name) bleibt");
  ok(ics(DO, DO.teams[0]).includes("UMW (Nachholspiel)"), "Nachholspiel im Kalender");
  // Ohne alten Coach-Stand (erster Lauf): nichts
  const ohne = mk(); ok(tr(ohne, stand([sp()]), null, t0 + 60e3).length === 0, "Trainer: erster Lauf ohne alten Stand → nichts");
}

// Events von der Vereins-Homepage (tools/vereins-events.mjs, Anzeige in „Unsere Woche“), 31.10.2026.
{
  const jetzt = Date.parse("2026-10-31T10:00:00+01:00");
  // Datum: das späteste auf der Seite (Texte wie am 31.10. auf fckoeppchen.lu)
  gleich(eventDatum("De 19. Juni 2027 gëtt de Stade … Umeldung bis 19.06.2027", jetzt), "2027-06-19", "Event-Datum: Monatsname (lb)");
  gleich(eventDatum("Bestellung bis den 29.11.2026 … liwwert den 04.12.2026 … on 04.12.2025 … until 29.11.2026", jetzt), "2026-12-04", "Event-Datum: spätestes, nicht Bestellschluss/Tippfehler");
  gleich(eventDatum("YOUTH CUP 2026 – 12/9/2026 … Registration 12.09.2026 … 2003 RWDM Brussels", jetzt), "2026-09-12", "Event-Datum: 12/9/2026, Jahreszahlen allein zählen nicht");
  gleich(eventDatum("Le 1er décembre 2026 et le 24 octobre 2026", jetzt), "2026-12-01", "Event-Datum: französisch mit „1er“");
  gleich(eventDatum("am 4. Dezember 2062 (Tippfehler) und 5.12.2026", jetzt), "2026-12-05", "Event-Datum: mehr als 2 Jahre voraus zählt nicht");
  gleich(eventDatum("Samschdeg, den 4. Dezember — kee Joer", jetzt), null, "Event-Datum: ohne Jahr → keins");
  gleich(eventDatum("31.11.2026 gibt es nicht, 30.11.2026 schon", jetzt), "2026-11-30", "Event-Datum: unmögliches Datum zählt nicht");
  // Menü aus dem eingebetteten JSON (wie auf der Seite, mit \" escaped)
  const menue = JSON.stringify({ x: [{ children: [{ children: [], id: 1, name: "Teams A", type: "page", url: "a-1v4" }], id: 9, name: "Teams", icon: "Menu.svg", position: 3, type: "drop-down" },
    { children: [{ children: [], id: 2, name: "Dodge op der Koepp", type: "page", url: "dodge-993027v4" }, { children: [], id: 3, name: " X-Mas Bamverkaaf ", type: "page", url: "x-mas-86047v4" }], id: 114035, name: "Events", icon: "Menu.svg", position: 4, type: "drop-down" }] });
  gleich(eventMenue("<script>self.__next_f.push([1,\"" + menue.replace(/"/g, '\\"') + "\"])</script>"),
    [{ t: "Dodge op der Koepp", url: "https://www.fckoeppchen.lu/dodge-993027v4" }, { t: "X-Mas Bamverkaaf", url: "https://www.fckoeppchen.lu/x-mas-86047v4" }], "Event-Menü: nur die Seiten unter „Events“");
  let wurf = false; try { eventMenue("<html>nichts</html>"); } catch { wurf = true; }
  ok(wurf, "Event-Menü fehlt → Fehler (alter Stand bleibt)");
  gleich(seitenBilder('<img src="https://d28kyj1r8oju1l.cloudfront.net/4965/logo/x.png"><img alt="" src="https://clubee-websites-prod.s3.eu-central-1.amazonaws.com/4965/files/image/AB.png"><img src="https://clubee-websites-prod.s3.eu-central-1.amazonaws.com/4965/files/image/AB.png">'),
    ["https://clubee-websites-prod.s3.eu-central-1.amazonaws.com/4965/files/image/AB.png"], "Event-Bilder: nur hochgeladene, einmal");
  const png = Buffer.alloc(24); png[0] = 0x89; png[1] = 0x50; png.writeUInt32BE(1254, 16);
  const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 17, 8, 0, 101, 0, 200, 3, 0, 0]);
  ok(bildBreite(png) === 1254 && bildBreite(jpg) === 200 && bildBreite(Buffer.from("GIF89a....")) === 0, "Bildbreite aus PNG/JPEG-Kopf");
  gleich(seitenText("<style>.a{}</style><p>Den&nbsp;4.12.2026</p><script>x=1</script>").trim(), "Den 4.12.2026", "Seitentext ohne Skripte");
  ok(eventsFaellig(null, jetzt) && eventsFaellig({ liste: [] }, Date.parse("2026-11-02T07:00:20+01:00"))
    && !eventsFaellig({ liste: [] }, Date.parse("2026-11-02T12:00:00+01:00")) && !eventsFaellig({ liste: [] }, Date.parse("2026-11-02T06:59:00+01:00")), "Events: einmal am Tag (7-Uhr-Stunde) oder wenn noch nichts da");
  // Anzeige: Woche 26.10.–1.11. bzw. 30.11.–6.12.
  const liste = [{ t: "Oktoberfest", tag: "2026-10-24" }, { t: "Bamverkaaf", tag: "2026-12-04" }, { t: "Dodge", tag: "2027-06-19" }, { t: "Ohne", tag: null }, { t: "Fest", tag: "2026-10-31" }, { t: "Gestern", tag: "2026-10-30" }];
  const w1 = M.wocheTage(jetzt);
  gleich(M.eventsWoche(liste, w1, jetzt).map(e => e.t), ["Fest"], "Events: in dieser Woche nur heute und später (gestern weg)");
  gleich(M.eventsSpaeter(liste, w1, jetzt).map(e => e.t), ["Bamverkaaf", "Dodge", "Ohne"], "Events: unten nach Datum, ohne Datum zuletzt, vergangene weg");
  const mi = Date.parse("2026-12-02T10:00:00+01:00"), w2 = M.wocheTage(mi);
  gleich(M.eventsWoche(liste, w2, mi).map(e => e.t), ["Bamverkaaf"], "Events: Bamverkaaf steht in seiner Woche am Tag");
  gleich(M.eventsSpaeter(liste, w2, mi).map(e => e.t), ["Dodge", "Ohne"], "Events: und unten nicht mehr");
  gleich([M.eventBis("2026-10-31", jetzt), M.eventBis("2026-11-01", jetzt), M.eventBis("2026-11-30", jetzt), M.eventBis("2026-12-01", jetzt), M.eventBis("2026-12-04", jetzt)],
    ["heute", "morgen", "in 30 Tagen", "", ""], "Events: „in n Tagen“ nur bis 30 Tage");
  // So 22:30 → nächste Woche; ein Event am Sonntag selbst steht dann unten mit „heute“
  const so = Date.parse("2026-11-01T22:30:00+01:00"), w3 = M.wocheTage(so);
  gleich([M.eventsWoche([{ t: "So", tag: "2026-11-01" }], w3, so).length, M.eventsSpaeter([{ t: "So", tag: "2026-11-01" }], w3, so).length], [0, 0], "Events: Sonntagabend nach Wochenwechsel — Event von heute weder oben noch unten");
}

// Events aus dem Clubee-Kalender (Rubrik „Evenementer“) und Zusammenführen mit den Menü-Seiten (31.10.2026).
{
  const esc2 = o => JSON.stringify(o).replace(/"/g, '\\"');   // so steht es eingebettet in der Seite
  const obj = (id, title, typ, start) => ({ id, title, start_date: start, end_date: start, information: "", club: { id: 4965, tags: [] }, type: typ, recurrent: typ === "training", cancelled: false });
  const kal = "<script>self.__next_f.push([1,\"" + esc2({ a: [obj(2951607, "Training Minimes/U13", "training", "2026-11-02T17:45:00+00:00"), obj(3041019, "Kleeschen & Kreschtbamverkaf", "event", "2026-12-04T17:00:00+00:00"), obj(3041019, "Kleeschen & Kreschtbamverkaf", "event", "2026-12-04T17:00:00+00:00"), obj(7, "Spill", "game", "2026-11-01T16:00:00+00:00")] }) + "\"])</script>";
  gleich(kalenderIds(kal), ["3041019"], "Kalender: nur Einträge vom Typ event, jeder einmal");
  gleich(kalenderAdresse('x' + esc2({ page: { id: 57201, system_page: { id: 23, type: "calendar", route: "/calendar" }, type: "calendar", system: true, customizable: false, navigation: true }, url: "kalenner-57201v4" })), "https://www.fckoeppchen.lu/kalenner-57201v4", "Kalender-Adresse aus dem Menü");
  const ld = { "@context": "https://schema.org", "@type": "Event", location: { "@type": "Place", name: "Terrain Koeppchen" }, name: "Kleeschen &amp; Kreschtbamverkaf",
    startDate: "2026-12-04T17:00:00+00:00", endDate: "2026-12-04T21:00:00+00:00", description: "Den FC KOEPPCHEN WORMER verkeeft a liwwert Kr&euml;schtbeem (Nordmann) den 04.12.2026 an den Gemengen WORMER, FLUESSWEILER, LENNENG a STADTBREDIMUS<br />Bestellung bis den 29.11.2026" };
  const evSeite = (typ, cancelled) => `<script type="application/ld+json">${JSON.stringify(ld)}</script><script>self.__next_f.push([1,"` + esc2({ event: { id: 3041019, title: "x", club: { id: 4965, tags: [] }, type: typ, recurrent: false, cancelled, picture: "https://clubee-websites-prod.s3.eu-central-1.amazonaws.com/4965/files/image/6V.png" } }) + `"])</script>`;
  const k = kalenderEvent(evSeite("event", false), "3041019");
  gleich([k.t, k.tag, k.von, k.bis, k.ort, k.abgesagt, k.url, k.bildUrl.endsWith("6V.png")], ["Kleeschen & Kreschtbamverkaf", "2026-12-04", "17:00", "21:00", "Terrain Koeppchen", false, "https://www.fckoeppchen.lu/events/3041019", true],
    "Kalender-Event: Titel, Ortszeit wie angezeigt (nicht +00:00 umgerechnet), Ort, Bild");
  ok(k.text.includes("Krëschtbeem"), "Kalender-Text: HTML-Zeichen (&euml;) richtig");
  ok(kalenderEvent(evSeite("event", true), "3041019").abgesagt, "Kalender-Event: abgesagt erkannt");
  ok(kalenderEvent(evSeite("training", false), "3041019") === null, "Kalender: Training ist kein Event");
  // Dasselbe Event?
  ok(titelGleich("Kleeschen & Kreschtbamverkaf", "X-Mas Bamverkaaf"), "Titel: gemeinsames Wortstück (Bamverka)");
  ok(!titelGleich("Assemblée générale FC Koeppchen", "Koeppchen YOUTH CUP"), "Titel: nur der Vereinsname zählt nicht");
  const seiteText = "XMAS Tree by FC Koeppchen Den FC KOEPPCHEN WORMER verkeeft a liwwert Krëschtbeem (Nordmann) den 04.12.2026 an den Gemengen WORMER, FLUESSWEILER, LENNENG a STADTBREDIMUS Bestellung bis den 29.11.2026 iwwer Facebook";
  ok(textGleich(k.text, seiteText) && !textGleich(k.text, "Dodge op der Koepp Völkerball Festival Teamgeescht Spaass Musek Kompetitioun ganzen Dag zesummen Equippen"), "Text: großteils gleich ja, anderer Text nein");
  const seiten = [{ t: "X-Mas Bamverkaaf", url: "S1", tag: "2026-12-04", bild: "b1", text: seiteText }, { t: "Dodge op der Koepp", url: "S2", tag: "2027-06-19", bild: "b2", text: "Dodge" }];
  const kGv = { t: "Generalversammlung", url: "K2", tag: "2027-01-15", von: "19:30", bis: null, ort: "Buvette", abgesagt: false, bild: null, text: "Alle Mitglieder sind eingeladen zur jährlichen Versammlung mit Bericht und Wahlen" };
  const z = zusammenfuehren([{ ...k, bild: "bk" }, kGv], seiten);
  gleich(z.map(e => [e.t, e.url, e.tag, e.von || null, e.ort || null, e.bild, e.quelle]), [
    ["Kleeschen & Kreschtbamverkaf", "S1", "2026-12-04", "17:00", "Terrain Koeppchen", "b1", "beide"],
    ["Generalversammlung", "K2", "2027-01-15", "19:30", "Buvette", null, "kalender"],
    ["Dodge op der Koepp", "S2", "2027-06-19", null, null, "b2", "seite"]], "Zusammenführen: beide → Kalender-Daten + Seite (Link, Bild); nur Kalender; nur Seite");
  // Gleicher Tag, aber verschiedene Events → getrennt
  const kAnders = { ...kGv, t: "Generalversammlung", tag: "2026-12-04", url: "K3" };
  const z2 = zusammenfuehren([kAnders], [seiten[0]]);
  gleich(z2.map(e => e.quelle), ["kalender", "seite"], "Gleicher Tag, anderes Event (Titel und Text verschieden) → zwei Zeilen");
}

// RTL Live Arena (tools/rtl.mjs, 31.10.2026): RTL-Nummer je Spiel der Seniors 1, nur unsere Spiele, nur mit Video.
{
  const liste = { matches: [
    { id: 13932, date: "2026-10-31", has_video: true, home_team: { name: "FC Koeppchen" }, visitor_team: { name: "FC Monnerech" } },
    { id: 13931, date: "2026-10-31", has_video: true, home_team: { name: "SC Beetebuerg" }, visitor_team: { name: "Avenir Beggen" } },
    { id: 13758, date: "2026-08-14", has_video: false, home_team: { name: "Jeunesse Kanech" }, visitor_team: { name: "FC Koeppchen" } } ] };
  gleich(unsereRtlSpiele(liste), [{ id: 13932, tag: "2026-10-31" }], "RTL: nur Koeppchen-Spiele mit Video");
  const sp = (id, d, h, a) => ({ id, d, h: { id: h, n: String(h) }, a: { id: a, n: String(a) } });
  const D = { teams: [{ id: 1, ids: [1], reiter: "Seniors 1", klassen: ["k"] }], klassen: { k: { spiele: [
    sp(10, "2026-10-31T18:00:00+01:00", 1, 2), sp(11, "2026-10-31T18:00:00+01:00", 3, 4),   // fremdes Spiel am selben Tag
    sp(12, "2026-10-25T16:00:00+01:00", 5, 1), sp(13, "2026-08-23T16:00:00+02:00", 1, 6),
    { ...sp(14, "2026-11-01T10:00:00+01:00", 1, 7), coach: { art: "Freundschaftsspiel" } } ] } } };
  const jetzt = Date.parse("2026-10-31T18:30:00+01:00");
  gleich(rtlZuordnen(D, [{ id: 13932, tag: "2026-10-31" }], { 12: 13925, 13: 13767 }, jetzt), { 10: 13932, 12: 13925 },
    "RTL: unser Spiel über den Tag, fremde Spiele nicht, gemerkte bleiben, älter als 30 Tage weg");
  gleich(rtlZuordnen(D, [{ id: 1, tag: "2026-10-31" }, { id: 2, tag: "2026-10-31" }], null, jetzt), {}, "RTL: zwei Treffer am selben Tag → lieber keiner");
  ok(rtlFaellig(D, null, jetzt) && rtlFaellig(D, { wettbewerbe: [475] }, jetzt) && !rtlFaellig(D, { wettbewerbe: [475] }, Date.parse("2026-10-28T12:00:00+01:00"))
    && rtlFaellig(D, { wettbewerbe: [475] }, Date.parse("2026-10-28T07:10:00+01:00")), "RTL: erstes Mal, Spieltag ±1 und 7 Uhr — sonst nicht");
  // Pokal immer mitsuchen (7.11.2026: gemerkte Liga fand immer etwas, Pokalspiel mit Video blieb ohne Knopf).
  const Dp = { teams: [{ id: 1, ids: [1], reiter: "Seniors 1", klassen: ["k", "p"] }], klassen: { k: { spiele: [sp(10, "2026-10-31T18:00:00+01:00", 1, 2)] },
    p: { spiele: [sp(20, "2026-11-07T18:30:00+01:00", 8, 1)] } } };
  const rtlM = (id, date) => ({ id, date, has_video: true, home_team: { name: "FC Koeppchen" }, visitor_team: { name: "X" } });
  const RTL = { "sports/1": { current_season_id: 9 }, "seasons/9/competitions": [{ id: 475, name: "Éierepromotioun" }, { id: 487, name: "Coupe de Luxembourg" }, { id: 488, name: "Coupe des Dames" }],
    "competitions/475/results/current?lang=lu": { matches: [rtlM(13932, "2026-10-31")] },
    "competitions/487/results/current?lang=lu": { matches: [rtlM(15800, "2026-11-07")] } };
  const abfragen = [];
  const hol = async p => { abfragen.push(p); if (!(p in RTL)) throw new Error("unbekannt " + p); return RTL[p]; };
  const jetzt2 = Date.parse("2026-11-07T21:00:00+01:00");
  const r1 = await rtlHolen(Dp, { wettbewerbe: [475], spiele: {} }, jetzt2, hol);
  gleich(r1, { saison: 9, wettbewerbe: [475], pokal: 487, spiele: { 10: 13932, 20: 15800 } }, "RTL: alter Stand nur mit Liga → Pokal wird gefunden und mitgesucht");
  abfragen.length = 0;
  const r2 = await rtlHolen(Dp, r1, jetzt2, hol);
  ok(r2.spiele[20] === 15800 && !abfragen.includes("seasons/9/competitions") && abfragen.includes("competitions/487/results/current?lang=lu"),
    "RTL: danach Pokal ohne Saisonliste — Abfragen " + JSON.stringify(abfragen));
}

// ---- Mitteilung „Neues Event“ (vom Nutzer, 1.11.2026): nur wenn eins dazukommt ----
{
  const jetzt = Date.parse("2026-11-02T12:00:00+01:00"), nacht = Date.parse("2026-11-02T23:30:00+01:00");
  const leer = ev => ({ teams: [], klassen: {}, events: ev && { liste: ev } });
  const a = { t: "Bamverkaf", url: "u/a", tag: "2026-12-04", von: "17:00", bis: "21:00", ort: "Terrain" };
  const b = { t: "Dodge", url: "u/b", tag: "2027-06-19" };
  const evs = (alt, neu, t = jetzt) => mEreignisse(alt, neu, null, t).ereignisse.filter(e => e.art === "event");
  const m = evs(leer([a]), leer([a, b]));
  ok(m.length === 1 && m[0].id === "event:u/b" && m[0].titel === "Neues Event" && m[0].reiter.includes("Woche") && m[0].ab === jetzt, "Event: neues Event → eine Mitteilung");
  ok(evs(leer([]), leer([a]))[0]?.text === "Bamverkaf\nFr., 4.12.2026 · 17:00–21:00\n📍 Terrain", "Event: Text mit Datum, Uhrzeit, Ort — ist " + JSON.stringify(evs(leer([]), leer([a]))[0]?.text));
  ok(!evs(leer([a, b]), leer([a])).length, "Event: eins fällt weg → nichts");
  ok(!evs(leer([a]), leer([{ ...a, von: "18:00" }])).length, "Event: geändert → nichts");
  ok(!evs(leer([a]), leer([{ ...a, url: "u/a2" }])).length, "Event: andere Adresse am selben Tag (zusammengelegt) → nichts");
  ok(!evs(leer(null), leer([a])).length, "Event: erster Lauf ohne alte Liste → nichts");
  const okt = { t: "Oktoberfest", url: "u/okt", tag: "2026-10-24" };
  const m2 = evs(leer([a, okt]), leer([a, { ...okt, tag: "2027-10-02" }]));
  ok(m2.length === 1 && m2[0].id === "event:u/okt:2027-10-02" && /2\.10\.2027/.test(m2[0].text), "Event: vergangenes Event, Seite auf nächstes Jahr umgeschrieben → neue Ausgabe, eine Mitteilung — ist " + JSON.stringify(m2));
  ok(!evs(leer([a, { ...okt, tag: "2026-11-20" }]), leer([a, { ...okt, tag: "2026-11-27" }])).length, "Event: noch kommendes Event verschoben → nichts");
  ok(!evs(leer([a, { ...okt, tag: "2027-10-02" }]), leer([a, { ...okt, tag: "2027-10-02", von: "18:00" }])).length, "Event: neue Ausgabe danach geändert → nichts");
  ok(!evs(leer([]), leer([{ ...b, tag: "2026-10-01" }])).length && !evs(leer([]), leer([{ ...b, abgesagt: true }])).length, "Event: vergangen oder abgesagt → nichts");
  ok(evs(leer([]), leer([b]), nacht)[0]?.ab === Date.parse("2026-11-03T07:00:00+01:00"), "Event: nachts gefunden → ab 7 Uhr");
  ok(passtZu({ je: { Woche: ["woche", "event"] } }, { reiter: ["Woche"], art: "event" }) && !passtZu({ je: { Woche: ["woche"] } }, { reiter: ["Woche"], art: "event" }), "Event: nur mit Haken");
  ok(MITT_ARTEN.includes("event"), "Event: Worker speichert den Haken (sonst fiele er bei ?push=wahl weg)");
  ok(DRINGLICHKEIT === "high", "Push: Dringlichkeit high (7-Uhr-Mitteilungen kamen mit normal nicht an)");
}
// ---- Pokal mit Verlängerung/Elfmeterschießen (vom Nutzer, 7.11.2026, Rodange – Koeppchen) ----
{
  const jetzt = Date.parse("2026-11-07T22:00:00+01:00");
  const D = (hs, as, bem, typ = "CUP") => ({ teams: [{ id: 1, ids: [1], reiter: "Seniors 1", kat: "Seniors", klassen: ["p"] }],
    klassen: { p: { id: "p", n: "Coupe", typ, ergebnisse: true, spiele: [{ id: 9, d: "2026-11-07T18:30:00+01:00", tag: 1, h: { id: 2, n: "FC Rodange 91" },
      a: { id: 1, n: "FC Koeppchen Wormeldange" }, hs, as, gespielt: hs != null, bem }] } } });
  const ende = (alt, neu) => mEreignisse(alt, neu, null, jetzt).ereignisse.filter(e => e.art === "ende");
  ok(!ende(D(null, null), D(1, 1)).length, "Pokal: 1:1 nach 90 min ohne Endergebnis → kein Endstand");
  const nv = ende(D(1, 1), D(8, 7, "t.a.b. 8 - 7"));
  ok(nv.length === 1 && nv[0].id === "ende:9:final" && nv[0].text === "FC Rodange 91 8:7 Koeppchen · nach Elfmeterschießen",
    "Pokal: Endergebnis nachgereicht → Endstand mit eigener id — ist " + JSON.stringify(nv));
  ok(ende(D(0, 0), D(2, 0, "a.p. 2 - 0"))[0]?.text.endsWith("· nach Verlängerung"), "Pokal: nach Verlängerung");
  ok(ende(D(null, null), D(2, 1))[0]?.id === "ende:9", "Pokal ohne Verlängerung: Endstand wie immer");
  ok(ende(D(null, null), D(1, 1, undefined, "CC"))[0]?.id === "ende:9", "Liga: Unentschieden = Endstand wie immer");
  const lv = mEreignisse(null, D(1, 1), null, Date.parse("2026-11-07T20:30:00+01:00")).live;
  ok(lv.length === 1 && lv[0].pokal, "Pokal: 1:1 von der FLF während der Verlängerung → bleibt Live-Kandidat, mit pokal");
  // Worker: FuPa meldet POST bei Gleichstand → Verlängerung / Elfmeterschießen statt Endstand; danach Endstand getrennt.
  const c = { id: 9, reiter: ["Seniors 1 · live"], titel: "📡 Seniors 1", d: "2026-11-07T18:30:00+01:00", h: "FC Rodange 91", a: "Koeppchen", wirHeim: false,
    fupaWir: "fc-koeppchen", ticker: "lticker:9", halbzeit: "lhalbzeit:9", ende: "ende-live:9", pokal: true };
  const t0 = Date.parse("2026-11-07T20:20:00+01:00");
  const T = (id, min, hs, as, elf) => ({ id, min, plus: 0, hs, as, zeit: 0, elf: !!elf });
  const k = (hs, as, tore, minute) => ({ section: "POST", slug: "fc-rodange-91-m1-fc-koeppchen-m1-x", hs, as, tore: [], toreRoh: tore, minute });
  const e1 = liveEreignisse(c, k(1, 1, [T(1, 55, 0, 1), T(2, 72, 1, 1)], 90), t0).filter(e => e.art === "ende");
  ok(e1.length === 1 && e1[0].id === "ende-live:9:nv" && e1[0].text === "FC Rodange 91 1:1 Koeppchen nach 90 Minuten – es geht in die Verlängerung", "FuPa Pokal: 1:1 nach 90 → Verlängerung — ist " + JSON.stringify(e1));
  const e2 = liveEreignisse(c, k(3, 3, [T(1, 55, 0, 1), T(2, 72, 1, 1), T(3, 94, 2, 1), T(4, 110, 2, 2), T(5, 115, 3, 2), T(6, 118, 3, 3)], 120), t0).filter(e => e.art === "ende");
  ok(e2.length === 1 && e2[0].id === "ende-live:9:elfer", "FuPa Pokal: 3:3 nach Verlängerung → Elfmeterschießen");
  const anp = Date.parse(c.d);
  const e0 = (min) => liveEreignisse(c, k(1, 1, [T(1, 55, 0, 1), T(2, 72, 1, 1)], null), anp + min * 60e3).filter(e => e.art === "ende")[0]?.id;
  ok(e0(112) === "ende-live:9:nv" && e0(145) === "ende-live:9:elfer", "FuPa Pokal: torlose Verlängerung über die Zeit seit Anpfiff erkannt (1 h 52 → Verlängerung, 2 h 25 → Elfmeter)");
  const tore = [T(1, 55, 0, 1), T(2, 72, 1, 1), T(3, 94, 2, 1), T(4, 110, 2, 2), T(5, 115, 3, 2), T(6, 118, 3, 3), T(7, 121, 4, 3, 1), T(8, 121, 8, 7, 1)];
  const e3 = liveEreignisse(c, k(8, 7, tore, 121), t0).filter(e => e.art === "ende");
  ok(e3.length === 1 && e3[0].id === "ende-live:9" && e3[0].text === "FC Rodange 91 3:3 Koeppchen nach Verlängerung · im Elfmeterschießen 5:4",
    "FuPa Pokal: Endstand mit Verlängerung und Elfmeterschießen getrennt — ist " + JSON.stringify(e3));
  ok(liveEreignisse({ ...c, pokal: undefined }, k(1, 1, [T(1, 55, 0, 1), T(2, 72, 1, 1)], 90), t0).filter(e => e.art === "ende")[0]?.id === "ende-live:9", "FuPa Liga: 1:1 = Endstand wie immer");
  ok(toreRoh({ highlights: [{ id: 1, type: "goal", minute: 121, subtype: "penalty_shootout", homeGoal: 4, awayGoal: 3 }, { id: 2, type: "goal", minute: 95, homeGoal: 2, awayGoal: 1 }] }).map(t => t.elf).join() === "true,false", "toreRoh: Elfmeterschießen erkannt");
}
// ---- Adressen der Plätze (vom Nutzer, 7.11.2026) ----
{
  ok(strasse("RUE JOS. MOSCARDO") === "Rue Jos. Moscardo" && strasse("RUE DE L'ECOLE") === "Rue de l'Ecole" && strasse("NEIE WEE") === "Neie Wee"
    && strasse("RUE JEAN-PIERRE BAUSCH") === "Rue Jean-Pierre Bausch" && strasse("D'GENNERWISS") === "D'Gennerwiss" && strasse("RUE DE LA GARE") === "Rue de la Gare",
    "Adresse: Großbuchstaben der FLF lesbar");
  ok(strasse("SCHULLSTROOSS") === "Schoulstrooss" && strasse("RUE SCHULLSTROOSSER") === "Rue Schullstroosser",
    "Adresse: bekannter FLF-Schreibfehler berichtigt (nur ganzes Wort)");
  const felder = [{ id: 1, name: "Stade Jos Philippart (Rodange)", sportComplex: { id: 10 } }, { id: 2, name: "Terrain 2", sportComplex: { id: 11 } },
    { id: 3, name: "Terrain 2", sportComplex: { id: 12 } }, { id: 4, name: "Am Ga (Wormeldange, synth.)", sportComplex: { id: 13 } }];
  const anlagen = [{ id: 10, houseNumber: "9", street: "RUE JOS. MOSCARDO", cityId: 1 }, { id: 11, houseNumber: "", street: "A" }, { id: 12, houseNumber: "", street: "B" },
    { id: 13, houseNumber: "", street: "DREIBORN" }, { id: 14, houseNumber: "33", street: "33, RUE D'UEBERSYREN" }];
  felder.push({ id: 5, name: "Terrain 2 (Mensdorf, synth.)", sportComplex: { id: 14 } });
  gleich(adressenAus(felder, anlagen, new Set(["Stade Jos Philippart (Rodange)", "Terrain 2", "Am Ga (Wormeldange, synth.)", "Unbekannt", "Terrain 2 (Mensdorf, synth.)"]),
      [{ id: 1, name: "Rodange", postalCode: "4840" }]),
    { "Stade Jos Philippart (Rodange)": "9, Rue Jos. Moscardo, L-4840 Rodange", "Am Ga (Wormeldange, synth.)": "Dreiborn", "Terrain 2 (Mensdorf, synth.)": "33, Rue d'Uebersyren" },
    "Adresse: je Platzname, mehrdeutige und unbekannte weg, Hausnummer nicht doppelt");
}
ok(ortName("Esch-sur-alzette") === "Esch-sur-Alzette" && ortName("Brouch (boevange-sur-attert)") === "Brouch" && ortName("Luxembourg") === "Luxembourg"
  && ortName("Mondorf-les-bains") === "Mondorf-les-Bains" && ortName("Weiler-la-tour") === "Weiler-la-Tour", "Adresse: Ortsnamen der FLF lesbar");
gleich(adressenAus([{ id: 1, name: "P", sportComplex: { id: 2 } }, { id: 4, name: "Q", sportComplex: { id: 5 } }],
  [{ id: 2, houseNumber: "", street: "B.P., RUE AUGUSTE LUMIERE", cityId: 3 }, { id: 5, houseNumber: "B.P.", street: "RUE AUGUSTE LUMIERE", cityId: 3 }], new Set(["P", "Q"]),
  [{ id: 3, name: "Luxembourg", postalCode: "L-1950" }]), { P: "Rue Auguste Lumiere, L-1950 Luxembourg", Q: "Rue Auguste Lumiere, L-1950 Luxembourg" }, "Adresse: „B.P.“ (Postfach) weg, in Straße oder Hausnummer");
// ---- Form des Gegners im Pokal aus den Spielen seines Vereins (vom Nutzer, 7.11.2026) ----
{
  const g = { id: 7, name: "FC Rodange 91" };
  const M = (d, h, a, hs, as, typ = "CC", f) => ({ match: { matchDate: d, homeScore: hs, awayScore: as, finalHomeScore: f?.[0] ?? null, finalAwayScore: f?.[1] ?? null },
    matchType: { id: typ }, homeTeam: h, awayTeam: a });
  const x = { id: 9, name: "X" }, zwei = { id: 8, name: "FC Rodange 91 II" }, pok = { id: 77, name: "FC Rodange 91" };
  const l = [M("2026-10-04", g, x, 2, 3), M("2026-10-11", x, g, 2, 0), M("2026-10-18", g, x, 2, 2), M("2026-10-20", x, g, 0, 0, "FM"),
    M("2026-10-25", x, g, 1, 5), M("2026-10-26", zwei, x, 9, 0), M("2026-10-28", pok, x, 1, 1, "CUP"), M("2026-10-31", g, x, 4, 0),
    M("2026-11-01", pok, x, 2, 2, "CUP", [3, 2]), M("2026-11-09", g, x, 1, 0)];
  gleich(gegnerForm(l, g, "2026-11-07"), ["n", "u", "s", "s", "s"],
    "Form Gegner: letzte 5 vor dem Spiel, ohne Freundschaft, ohne zweite Mannschaft, Pokal-Gleichstand ohne Endergebnis nicht, Endergebnis zählt, Pokal-Nummer über den Namen");
}
// ---- Wetter zum Anpfiff (vom Nutzer, 8.11.2026) ----
{
  gleich(ortAus("Rue d'Athus, L-4711 Petange"), { land: "LU", plz: "4711", name: "Petange" }, "Wetter: Ort aus der Adresse");
  gleich(ortAus("Camping Ralingen, D-54310 Ralingen"), { land: "DE", plz: "54310", name: "Ralingen" }, "Wetter: Ort in Deutschland");
  const jetzt = Date.parse("2026-11-13T19:00:00+01:00");
  const adr = { "Stade Municipal (Pétange)": "Rue d'Athus, L-4711 Petange", "Ohne": "Rue X" };
  const S = (id, d, ort, x = {}) => ({ id, d, ort, h: { id: 1 }, a: { id: 2 }, ...x });
  const spiele = [S(1, "2026-11-14T19:30:00+01:00", "Stade Municipal (Pétange)"), S(2, "2026-11-14T00:00:01+01:00", "Stade Municipal (Pétange)"),
    S(3, "2026-11-16T15:00:00+01:00", "Stade Municipal (Pétange)"), S(4, "2026-11-14T15:00:00+01:00", "Ohne"),
    S(5, "2026-11-13T20:00:00+01:00", "Stade Municipal (Pétange)", { abgesagt: true }), S(6, "2026-11-13T20:00:00+01:00", "Stade Municipal (Pétange)")];
  gleich(wetterSpiele(spiele, adr, jetzt).map(x => x.id), [1, 6], "Wetter: nur heute/morgen, Uhrzeit fest, mit Adresse, nicht abgesagt");
  const std = { time: ["2026-11-14T19:00", "2026-11-14T20:00"], temperature_2m: [8.6, 7.4], precipitation_probability: [57, 64], weather_code: [61, 63], wind_speed_10m: [18.9, 23] };
  gleich(wetterZu(std, "2026-11-14T19:30:00+01:00"), { c: 63, t: 7, r: 60, w: 25 }, "Wetter: Anstoß 19:30 → Stunde 20:00, gerundet");
  gleich(wetterZu(std, "2026-11-14T19:20:00+01:00"), { c: 61, t: 9, r: 60, w: 20 }, "Wetter: Anstoß 19:20 → Stunde 19:00");
  const abfragen = [];
  const hol = async u => { abfragen.push(u.split("?")[0]); return u.includes("geocoding") ? { results: [{ latitude: 49.5, longitude: 5.9, postcodes: ["4711"] }] }
    : { hourly: { time: ["2026-11-13T20:00", "2026-11-14T19:00", "2026-11-14T20:00"], temperature_2m: [5, 8.6, 7.4], precipitation_probability: [0, 57, 64], weather_code: [3, 61, 63], wind_speed_10m: [5, 18.9, 23] } }; };
  const r = await wetterHolen(spiele, adr, {}, jetzt, hol);
  ok(r.wetter[1]?.t === 7 && r.wetter[6]?.t === 5 && !r.wetter[2] && r.orte["LU-4711 Petange"]?.[0] === 49.5 && abfragen.length === 2,
    "Wetter: ein Ort = eine Ortssuche + eine Vorhersage für beide Spiele — ist " + JSON.stringify([r, abfragen]));
  abfragen.length = 0;
  await wetterHolen(spiele, adr, r.orte, jetzt, hol);
  ok(abfragen.length === 1 && abfragen[0].includes("forecast"), "Wetter: gemerkter Ort ohne neue Ortssuche");
}
// ---- Kalender „Events des Vereins“ (vom Nutzer, 8.11.2026) ----
{
  const t = icsEvents({ events: { liste: [{ t: "Kleeschen", url: "u/k", tag: "2026-12-04", von: "17:00", bis: "21:00", ort: "Terrain" },
    { t: "Dodge", url: "u/d", tag: "2027-06-19" }, { t: "Ohne Datum", url: "u/o" }, { t: "Fest", url: "u/f", tag: "2026-11-20", abgesagt: true }] } });
  ok(t.includes("DTSTART:20261204T160000Z") && t.includes("DTEND:20261204T200000Z") && t.includes("DTSTART;VALUE=DATE:20270619") && t.includes("DTEND;VALUE=DATE:20270620")
    && !t.includes("Ohne Datum") && t.includes("STATUS:CANCELLED") && t.includes("SUMMARY:ABGESAGT: 🎉 Fest") && (t.match(/BEGIN:VEVENT/g) || []).length === 3 && t.includes("\r\n"),
    "Kalender Events: Uhrzeit in Ortszeit, ganztägig ohne Uhrzeit, ohne Datum weg, abgesagt markiert");
  ok(icsEvents({}).includes("BEGIN:VCALENDAR") && !icsEvents({}).includes("VEVENT"), "Kalender Events: ohne Events leere Datei");
}
// ---- Vereinslogos (vom Nutzer, 18.11.2026) ----
{
  const v = vereineAus([{ homeTeam: { id: 1, clubId1: 500 }, awayTeam: { id: 2, clubId1: 600 } }, { homeTeam: { id: 3, clubId1: 500 }, awayTeam: null }]);
  ok(JSON.stringify(v) === JSON.stringify({ 1: 500, 2: 600, 3: 500 }), "Logos: Mannschaft → Verein aus den FLF-Spielen");
  const dir = fs.mkdtempSync(path.join((await import("os")).tmpdir(), "logos-"));
  const ordner = new URL("file://" + dir + "/");
  fs.writeFileSync(path.join(dir, "600.png"), "x");
  const geholt = [];
  const holen = async c => { geholt.push(c); if (c === 700) throw new Error("HTTP 404"); return Buffer.from("<svg/>"); };
  const umrechnen = (svg, ziel) => fs.writeFileSync(ziel, "png");
  const r = await logosHolen({ ...v, 4: 700, 5: 1003703 }, { ordner, holen, umrechnen, eigen: 1003703 });
  ok(geholt.join() === "500,700" && r.neu === 1 && r.fehler.length === 1 && JSON.stringify(r.logos) === JSON.stringify({ 1: 500, 2: 600, 3: 500, 5: 1003703 }),
    "Logos: nur fehlende geholt (einmal je Verein), Fehler → ohne Logo, eigener Verein ohne Abruf — ist " + JSON.stringify([geholt, r]));
  geholt.length = 0;
  const r2 = await logosHolen(v, { ordner, holen, umrechnen });
  ok(geholt.length === 0 && Object.keys(r2.logos).length === 3, "Logos: zweiter Lauf holt nichts neu");
  fs.rmSync(dir, { recursive: true, force: true });
}
// ---- Statistiken der Seniors, neue Ansicht (vom Nutzer, 19.11.2026) ----
{
  const T = (id, n) => ({ id, n });
  const W = T(1, "FC Koeppchen Wormeldange"), A = T(2, "FC Mamer 32"), B = T(3, "CS Fola"), C = T(4, "US Feulen");
  const g = (id, tag, d, h, a, hs, as) => ({ id, tag, d, h, a, hs, as, gespielt: hs != null });
  const k = { id: 9, typ: "CC", spiele: [
    g(1, 1, "2026-09-01T16:00:00+02:00", W, A, 3, 0), g(2, 1, "2026-09-01T16:00:00+02:00", B, C, 1, 1),
    g(3, 2, "2026-09-08T16:00:00+02:00", B, W, 2, 2), g(4, 2, "2026-09-08T16:00:00+02:00", C, A, 0, 4),
    g(5, 3, "2026-09-15T16:00:00+02:00", W, C, 1, 2), g(6, 3, "2026-09-15T16:00:00+02:00", A, B, 1, 0),
    g(7, 4, "2026-09-22T16:00:00+02:00", A, W, null, null) ] };
  const st = M.saisonStats(k, new Set([1]));
  ok(st.verlauf.map(x => x.platz).join() === "1,1,2" && st.verlauf[0].von === 4, "Statistik: Tabellenverlauf Platz je Spieltag — ist " + JSON.stringify(st.verlauf));
  ok(st.alle.p === 4 && st.alle.t === 6 && st.alle.g === 4 && st.heim.sp === 2 && st.heim.p === 3 && st.aus.p === 1 && st.zuNull === 1,
    "Statistik: Bilanz gesamt, zu Hause, auswärts, ohne Gegentor — ist " + JSON.stringify([st.alle, st.heim, st.aus, st.zuNull]));
  ok(st.hoechsterSieg.f === 3 && st.hoechsterSieg.geg === "FC Mamer 32" && st.toreich.f + st.toreich.g === 4 && st.serie === 2,
    "Statistik: höchster Sieg, torreichstes Spiel, längste Serie ohne Niederlage");
  ok(M.aktuellerSpieltag(k) === 3 && M.aktuellerSpieltag({ spiele: [g(1, 1, "2026-09-01T16:00:00+02:00", W, A, null, null)] }) === 1, "Statistik: aktueller Spieltag = zuletzt gespielter");
{ const vor = { spiele: [g(1, 1, "2026-09-01T16:00:00+02:00", W, A, 2, 1), g(2, 2, "2026-09-08T16:00:00+02:00", W, A, null, null), g(3, 9, "2027-05-03T00:00:01+02:00", W, A, 3, 0)] };
  ok(M.aktuellerSpieltag(vor, Date.parse("2026-09-10T12:00:00+02:00")) === 1, "Liga: Forfait im Voraus (Spieltag 9 im Mai) zählt nicht als aktueller Spieltag"); }
  const hist = historieAus([
    { match: { matchDate: "2025-10-05T16:00:00+02:00", homeScore: 1, awayScore: 2, finalHomeScore: null }, homeTeam: { name: W.n }, awayTeam: { name: A.n }, matchType: { id: "CC" } },
    { match: { matchDate: "2025-08-31T16:00:00+02:00", homeScore: 2, awayScore: 0 }, homeTeam: { name: W.n }, awayTeam: { name: C.n }, matchType: { id: "CC" } },
    { match: { matchDate: "2026-01-20T19:00:00+01:00", homeScore: 5, awayScore: 0 }, homeTeam: { name: A.n }, awayTeam: { name: W.n }, matchType: { id: "FM" } },
    { match: { matchDate: "2025-09-07T16:00:00+02:00", homeScore: null, awayScore: null }, homeTeam: { name: B.n }, awayTeam: { name: W.n }, matchType: { id: "CC" } },
    { match: { matchDate: "2025-11-01T16:00:00+01:00", homeScore: 1, awayScore: 1, finalHomeScore: 3, finalAwayScore: 1 }, homeTeam: { name: A.n }, awayTeam: { name: W.n }, matchType: { id: "CUP" } } ], "20252026");
  ok(hist.length === 4 && hist.find(x => x.typ === "CUP").hs === 3, "Historie: ohne Ergebnis weg, Endergebnis vor 90-min-Stand");
  const sp = g(99, 5, "2026-11-22T16:00:00+01:00", W, A, null, null);
  const du = M.duelle(sp, new Set([1]), { 9: k }, hist);
  ok(du.length === 3 && du[0].d.startsWith("2026-09-01") && du[0].e === "s" && du.map(x => x.e).join() === "s,n,n" && !du.some(x => x.hs === 5),
    "Direkter Vergleich: Liga + Pokal aus Saison und Historie, ohne Freundschaftsspiel, neueste zuerst — ist " + JSON.stringify(du));
  const vj = M.vorjahrPunkte(hist, W.n, 2, "20262027");
  ok(vj && vj.p === 3 && vj.saison === 20252026 && M.vorjahrPunkte(hist, W.n, 5, "20262027") === null, "Vorjahr: Punkte nach n Ligaspielen, zu wenig Spiele → nichts — ist " + JSON.stringify(vj));
}
// Turnierpläne von meinturnierplan.de (vom Nutzer, 11.12.2026): Suche lesen, Trainer-Turnier über Altersklasse und Tag zuordnen.
{
  const TP = await import("../tools/turnierplan.mjs");
  const li = (id, t, d1, d2) => `<li class="result-item page-1 " data-tournament-id="1"><h4><a class="result-item-link" href="/showit.php?id=${id}">
 ${t} </a></h4><div class="result-item-dates"><svg></svg> ${d1} - ${d2} </div></li>`;
  const html = `<ul>${li("aaa111", "Koeppchen Cup 2026 - Minimes", "13.12.2026", "13.12.2026")}${li("bbb222", "Koeppchen Cup &amp; Co - Bambinis", "12.12.2026", "12.12.2026")}${li("ccc333", "Hallenturnier ohne Klasse", "12.12.2026", "12.12.2026")}</ul>`;
  const tl = TP.turniereAus(html);
  ok(tl.length === 2 && tl[0].id === "aaa111" && tl[0].kat === "U13" && tl[0].von === "2026-12-13" && tl[1].kat === "U7" && tl[1].t === "Koeppchen Cup & Co - Bambinis",
    "Turnierplan: Suche gelesen, ohne Altersklasse weg — ist " + JSON.stringify(tl));
  const k = (id, spiele) => ({ id, n: "x", typ: "FM", spiele });
  const sp = (id, d, extra = {}) => ({ id, d, h: { id: 1, n: "FC Koeppchen" }, a: { id: 9, n: "Turnier" }, ...extra });
  const D = { teams: [{ id: 1, ids: [1], kat: "U13", klassen: ["c1", "f1"], mit: [] }, { id: 2, ids: [2], kat: "U11", klassen: ["c2"], mit: [] }],
    klassen: { c1: k("c1", [sp(8e9 + 1, "2026-12-13T14:30:00+01:00", { coach: { art: "Hallenturnier" } }), sp(8e9 + 2, "2026-12-14T10:00:00+01:00", { coach: { art: "Turnier" } }),
                            sp(8e9 + 3, "2026-12-13T09:00:00+01:00", { coach: { art: "Turnier" }, abgesagt: true })]),
               f1: k("f1", [sp(55, "2026-12-13T10:00:00+01:00")]),
               c2: k("c2", [{ ...sp(8e9 + 4, "2026-12-13T14:30:00+01:00", { coach: { art: "Turnier" } }), h: { id: 2, n: "FC Koeppchen" } }]) } };
  const z = TP.turnierplanZu(D, tl, eigeneSpiele);
  ok(Object.keys(z).length === 1 && z[8e9 + 1]?.url === "https://www.meinturnierplan.de/showit.php?id=aaa111",
    "Turnierplan: nur Trainer-Turnier gleicher Altersklasse am selben Tag (nicht FLF-Spiel, anderer Tag, abgesagt, andere Altersklasse) — ist " + JSON.stringify(z));
  const a1 = TP.aufbauAus('<div data-group="0"></div><div data-group="1"></div><div data-group="0"></div><tr data-cp-final-match-row>');
  ok(a1.g === 2 && a1.f === true, "Turnierplan: zwei Gruppen und Finalrunde erkannt — ist " + JSON.stringify(a1));
  const a2 = TP.aufbauAus("<div>ohne Gruppen</div>");
  ok(a2.g === 0 && a2.f === false, "Turnierplan: ohne Gruppen/Finale — ist " + JSON.stringify(a2));
  ok(TP.idAus("https://www.meinturnierplan.de/showit.php?id=ab12cd") === "ab12cd", "Turnierplan: Id aus der Adresse");
  {
    const neuSeite = st => `<script>\n    window.preloadedState = ${JSON.stringify({ lang: "de", tournaments: { 7: { id: "7", data: st } } })};\n</script>`;
    const n1 = TP.aufbauAus(neuSeite({ showGroups: true, groups: [{ displayId: "A" }, { displayId: "B" }, { displayId: "C" }], finalMatches: [{ gameId: "13" }] }));
    ok(n1.g === 3 && n1.f === true, "Turnierplan: neue Seite (preloadedState) drei Gruppen + Finale — ist " + JSON.stringify(n1));
    const n2 = TP.aufbauAus(neuSeite({ showGroups: false, groups: [], finalMatches: [] }));
    ok(n2.g === 0 && n2.f === false, "Turnierplan: neue Seite ohne Gruppen — ist " + JSON.stringify(n2));
    const echt = globalThis.fetch;
    globalThis.fetch = async () => ({ ok: true, text: async () => "<div>ganz neue Seite</div>" });
    const u = "https://www.meinturnierplan.de/showit.php?id=zz9";
    const h = await TP.aufbauHolen({ 1: { url: u, t: "x" } }, { 1: { url: u, t: "x", g: 2, f: true } });
    globalThis.fetch = echt;
    ok(h[1].g === 2 && h[1].f === true, "Turnierplan: plötzlich 0 Gruppen gelesen → alter Stand bleibt — ist " + JSON.stringify(h[1]));
  }
  {
    const sp = (id, d, extra = {}) => ({ id, d, coach: { art: "Hallenturnier" }, ...extra });
    const DD = { klassen: { c: { spiele: [sp(1, "2026-12-12T09:00:00+01:00"), sp(2, "2026-12-01T09:00:00+01:00"), sp(3, "2026-12-12T09:00:00+01:00", { abgesagt: true }), { id: 4, d: "2026-12-12T09:00:00+01:00" }] } } };
    const alt = { 1: { url: "a" }, 2: { url: "b" }, 3: { url: "c" }, 4: { url: "d" }, 5: { url: "e" } };
    const b = TP.turnierplanBehalten({ 9: { url: "neu" } }, alt, DD, Date.parse("2026-12-13T18:00:00+01:00"));
    ok(Object.keys(b).sort().join() === "1,9", "Turnierplan: nach dem Turnier bleibt der Link 8 Tage (nicht alt, abgesagt, gelöscht, FLF)");
    ok(TP.turnierplanBehalten({ 1: { url: "x" } }, alt, DD, Date.parse("2026-12-13T18:00:00+01:00"))[1].url === "x", "Turnierplan: neuer Eintrag geht vor");
  }
}
console.log(fehler ? `${fehler} von ${n} Prüfungen fehlgeschlagen` : `alle ${n} Prüfungen grün`);
process.exit(fehler ? 1 : 0);
