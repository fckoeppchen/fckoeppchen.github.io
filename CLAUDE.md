# fckoeppchen.github.io — App „FC Koeppchen“

Nutzer: Laurent (Luxemburg). Deutsch, Du-Form, einfache Sprache, Widerspruch erwünscht. Änderungen
direkt auf `main`, keine Pull Requests. **Entwürfe, die der Nutzer erst sehen will** (Bildschirmfoto vor dem Live-Gang), liegen auf einem eigenen Branch
`entwurf-<name>` (gespeichert, nicht live); auf sein „live“ nach `main` holen (vom Nutzer, 8.11.2026: „mach weiter so mit den Branches“).
**Nur, wenn er ausdrücklich erst sehen will** (z. B. „zeig mir erst“, Varianten zur Auswahl). Kleine Dinge, die er einfach haben will (z. B. Morgen-Kasten auch für Seniors),
gleich auf `main` (vom Nutzer, 8.11.2026: „Wieso werden jetzt selbst für solche Sachen Entwürfe gemacht???“). Kleine Korrekturen gleich auf `main`. Branches auf GitHub löschen kann Claude von hier nicht (403) — der Nutzer räumt sie selbst auf. Alles zur App steht in dieser Datei und in `IDEEN.md`.

## Umzug (22.10.2026, vom Nutzer)

Die App lag bis zum 22.10.2026 als `fussball.html` im Repo `strakekine/panini-wm-2026`
(Adresse `strakekine.github.io/panini-wm-2026/fussball.html`). Anlass: Der Verein will die App im
eigenen Newschannel verteilen, die alte Adresse war zu lang. Neu: GitHub-**Organisation**
`fckoeppchen` (kein zweites Konto — GitHub erlaubt nur eines je Person), Repo
`fckoeppchen.github.io`, Adresse **https://fckoeppchen.github.io/**. Kopie der alten App, dabei geändert:

- Dateinamen: `fussball.html` → **`index.html`**, `fussball-sw.js` → **`sw.js`** (Scope `./`),
  `fussball.webmanifest` → **`app.webmanifest`**, `IDEEN-fussball.md` → **`IDEEN.md`**.
  In den Abschnitten unten (aus der alten CLAUDE.md übernommen) stehen noch die alten Namen —
  gemeint sind diese Dateien.
- **Home-Icon** in Vereinsfarben (vom Verein: Logo auf weiß-schwarz-grünen Streifen, Vorlage als Bild
  vom Nutzer): `apple-touch-icon` (180 px) und `bilder/icon-192.png`, `-512.png` (purpose `any`), dazu für Android `bilder/icon-maskable-192.png`,
  `-512.png` (purpose `maskable`): Logo auf 58 % verkleinert, damit Androids runde Maske die Streifen
  stehen lässt und das Logo nicht anschneidet (Vorschau mit 80- und 72-%-Kreis geprüft). **Erstes Android-Gerät, 23.10.2026:** installierte App, der Launcher nahm das `any`-Symbol rund ausgeschnitten (Logo fast voll, rechts schmaler schwarz-grüner Rand), nicht das maskable — vom Nutzer: „es ist gut so“, nicht ändern. In der App selbst
  steht weiter das Logo ohne Streifen (`LOGO` kommt jetzt aus `rel="icon"`, nicht mehr aus dem Home-Icon).
  **Seit 31.10.2026 (Fassung neu d) als Datei** `bilder/apple-touch-icon.png` (+ Kopie `apple-touch-icon.png` im Hauptordner, dort sucht iOS von selbst) statt
  `data:`-Adresse: bei einem Freund (iPhone 14) kam nach dem Installieren nur Apples Ersatz-Symbol (grau mit „F“). Wer so ein Symbol hat: App löschen, neu hinzufügen. **Am iPhone des Freundes (iOS 27.0.1) geprüft: nach Neuinstallation Logo da.**
- **Eigener Worker „fckoeppchen“** (`https://fckoeppchen.rjtp6r9s9h.workers.dev/`), eigene D1-Datenbank
  → Statistik und Mitteilungen fangen neu an (vom Nutzer: „komplett neue Statistik“). Stößt dieses
  Repo an (`REPO`), liest `data/mitteilungen.json` von hier. Der alte Worker `koeppchen-live` bleibt
  unverändert für die alte App.
- **Beide 5×-Schalter fragen beim Einschalten nach einem Code** (vom Nutzer genannt; steht bewusst nicht hier, das Repo ist öffentlich), Groß/klein
  egal. Steht nur als SHA-256 in der Datei (`CODE_HASH`, `codeStimmt`) — hält Neugierige ab, kein echter
  Schutz (dem Nutzer so gesagt, „ja“). Ausschalten ohne Code. Die Statistik-Seite `?zahlen` bleibt ohne
  Code (vom Nutzer). **Zweiter Code nur fürs Logo/Mitteilungen** (vom Nutzer, 23.10.2026, Fassung neu k, für 1–2 Tester;
  `TEST_HASH`, `codeStimmt(frage, true)`): schaltet nur die Mitteilungen ein, **nicht** „eigenes Gerät“ in der Statistik —
  das bleibt beim ersten Code (Tester zählen also normal mit). Wortlaut beider Codes nur beim Nutzer, nie in eine Datei.
- **5×-Schalter bleiben vorerst drin** (vom Nutzer, 11.11.2026: „dadurch können wir immer wieder Sachen testen“) — nicht mehr von selbst zum Ausbau vorschlagen.
- Fassungen dieser Kopie heißen „… neu a“, „… neu b“ usw.
- **Fassung neu b** (vom Nutzer, 22.10.): Kalender-Knopf (`.kal`) und Mannschafts-Schilder in „Unsere Woche“
  (`.pill.wteam`) grün (`--accentT`, dunkles Türkis aus dem Logo) statt schwarz; Fußzeile „Gemacht von
  Laurent R. für den FC Koeppchen“ (5×-Schalter `#von` unverändert).
- **Koeppi** (Maskottchen, vom Verein angeregt, Plan in `IDEEN.md`, Fassung neu c, 22.10.2026): Bilder vom Nutzer
  (freigestellt) in `bilder/koeppi/`, verkleinert (160 px hoch, 128 Farben, 7–9 KB) als `bilder/k-<name>.png`,
  angezeigt 64×72 (`koeppiBild`, `koeppiZeile`). **Nur Kinder-Reiter** (`istKinder`: U9, U11, U13, U15) und
  „Unsere Woche“; nie Seniors, BGL, Roude Léiw, nie im Live-Kasten (vom Nutzer). Vortag: neuer Kasten
  „Morgen Spieltag! ⚽“ (`spieltagMorgen`, `tagNach`, `morgenHtml`) mit Fuß-auf-Ball + „Trinkflasche nicht
  vergessen! 😉“; Spieltag vor Anpfiff (und Uhrzeit offen) dasselbe im Heute-Kasten; ab Countdown
  Trinkflasche + „Viel Spaß und viel Glück! 💪“, im Spiel „Daumen drücken! 🤞“ (diese zwei Sätze von Claude,
  dem Nutzer gesagt). Streifen über den Ergebnissen (`nachDemSpiel`): U13/U15 nur nach Sieg „Gewonnen! 🎉
  7:1 gegen …“, U9/U11 nach jedem Spiel „Super gemacht, U9 1! 💪 Nächstes Spiel: …“ — höchstens 7 Tage
  (Claudes Grenze, sonst stünde er die Winterpause durch), weg sobald Vortag/Spieltag des nächsten. Ruhiger
  Koeppi rechts im Kasten „neue Klasse noch nicht eingetragen“ und bei „Noch keine Termine“. Woche-Kopf:
  Fahne, nach dem Wochenende bei mehr Siegen als Niederlagen Ball-und-Faust, ohne Spiele ruhig. Tests:
  Logik mit eigenen kleinen Daten, Gegenprobe; Browser mit gestellter Uhr (alle Fälle, Seniors ohne Koeppi).
- **Fassung neu e — Wunsch des Vereins** (22.10.2026): **keine Ergebnisse hervorheben**, Kinder nicht für Siege
  loben, keine Bilanz. Darum: Streifen nach **jedem** Kinderspiel (U9–U15) gleich, „Super gemacht, U13 1! 💪“ +
  ein Spruch des Vereins (`SPRUECHE`, reihum: Zahl der gespielten Spiele + Versatz je Reiter (feste Reihenfolge der 7 Jugend-Reiter), vom Nutzer neu h — nächstes Spiel = nächster Spruch, Reiter fangen verschieden an; seit neu i 8 Sprüche — 5 vom Verein, 3 vom Nutzer aus Claudes Vorschlägen; jeder Reiter startet bei einem eigenen) + „Nächstes Spiel: …“; kein „Gewonnen“, kein
  Ergebnis. „Unsere Woche“: **Fahnen-Koeppi**, Woche ohne Spiele der ruhige (vom Nutzer, neu g). **Es geht nur um Koeppi** (vom Nutzer,
  Fassung neu f): Wochenbilanz-Text, farbige Ergebnisse, „Aufstieg … 🎉“, Mitteilungen bleiben wie sie waren
  — damit waren nur diese drei Punkte gemeint; die **Wochenbilanz ist raus** (vom Verein „ohne Bilanz“; in neu f irrtümlich zurückgeholt, seit 23.10. neu c wieder weg, Kopf immer „n Spiele, davon m zu Hause“; `wocheBilanz` nur noch im Test). **Neu f, Bilder getauscht** (vom Nutzer): Morgen-Kasten
  `trinkflasche.png`, Heute vor Anpfiff `fuss-auf-ball.png`, ab Countdown und im Spiel `ball-faust.png`.
- **Motto #mirvunderkoeppchen** (vom Nutzer, 23.10.2026, Fassung 23.10. neu a): grüne Zeile (`MOTTO`, `.motto`) unten im
  „Morgen Spieltag!“- und „Heute Spieltag!“-Kasten aller Mannschaften (auch Seniors), nicht bei Roude Léiw.
  Bei den Kindern (neu d, vom Nutzer) direkt unter dem Koeppi-Satz statt ganz unten.
  „Unsere Woche“ (neu b, vom Nutzer gewählt): im Wochen-Kopf unter „n Spiele, davon m zu Hause“ neben dem Koeppi.
- **„FuPa“ im Heute-Kasten als Link** (vom Nutzer, 23.10.2026, Fassung 23.10. neu e): Hinweis „Liveticker, wenn
  verfügbar — sobald bei FuPa jemand tickert“ verlinkt FuPa schon vor dem Ticker (`fupaLink`): Spiel per
  `D.fupa[id]` bzw. `live.json`, Roude Léiw per `sp.slug`, sonst `fupa.net/club/fc-koeppchen`.
- **Gemeinsamer Kalender je Kinder-Altersklasse** (vom Nutzer, 23.10.2026, Fassung 23.10. neu f): die Kinder werden
  jede Woche neu auf 1/2 verteilt — getrennte Abos würden sie auseinanderdividieren. U13 1+2 → „Minimes U13“
  (`minimes-u13.ics`), U11 → „Poussins U11“, U9 → „Pupilles U9“ (Schreibweise vom Nutzer, `GRUPPEN` in
  `tools/fussball.mjs`, `t.gruppe` in der JSON, `icsGruppe`). Beide Reiter zeigen denselben Knopf „📅 Minimes U13
  im Kalender abonnieren“; im Kalender bleibt „Koeppchen U13 1/2“ im Titel (vom Nutzer: man muss wissen, wann
  welche spielt), Pokal einmal. Reiter bleiben getrennt. Einzel-`.ics` (u13-1 …) werden weiter geschrieben
  (bestehende Abos), sind aber nicht mehr verlinkt. Seniors unverändert. **Neu g** (vom Nutzer): auch U15 →
  „Scolaires U15“; Kinder-Kalender heißen **immer** nach der Altersklasse, auch bei nur einer Mannschaft — so bleibt
  das Abo gültig, wenn eine Mannschaft dazukommt oder wegfällt. Neue Altersklasse (U17) = Zeile in `AGES` + `GRUPPEN`.
- **Mitteilungen: Kinder als Altersklasse** (vom Nutzer, 23.10.2026, Fassung neu h, „im Einklang mit dem Verein“): im Zahnrad
  „Minimes U13“, „Scolaires U15“, „Poussins U11“, „Pupilles U9“ statt U13 1/U13 2 usw. (`mReiter`, Name aus `t.gruppe`), Seniors
  einzeln. Alte Auswahl je Mannschaft wird beim Öffnen umgeschrieben (`mGruppiert`, Arten zusammen). Jedes Ereignis in
  `mitteilungen.json` trägt in `reiter` zusätzlich den Gruppennamen (`mitGruppe`) — **Worker unverändert**, `passtZu` passt so.
  Titel nennen weiter die Mannschaft („U13 2 · Tabelle“). Spieltag komplett/Tabelle bleiben je Mannschaft (eigene Klassen,
  kommen zu verschiedenen Zeiten). **Morgen/Heute Spiel zusammengefasst (am selben Abend zurückgenommen, siehe unten):** alle Spiele einer Altersklasse am selben Tag in
  einer Mitteilung („Minimes U13 · Morgen 2 Spiele“, je Zeile „U13 1: 10:00 gegen …“), id `heute:<id>+<id>`, Feld `spiele`;
  ein Spiel allein wie bisher `heute:<id>`. Noch nicht fällige (ab > jetzt) werden mit neuen Spielen neu gebaut, schon fällige
  decken ihre Spiele ab; ein später bekanntes Spiel kommt einzeln. Tests mit Gegenprobe.
- **Versand für viele Handys** (vom Nutzer, 23.10.2026, Fassung neu j, „Los“; Plan in `IDEEN.md`): **Postausgang** in D1
  (`postausgang`: id, endpoint, nachricht, bis, prio, zeit). Fällige Mitteilung → `gemeldet` (an 0, passend n) + je passendem
  Handy eine Zeile; jeder Minuten-Lauf schickt höchstens **`PAKET` = 10** (vom Nutzer: klein und sicher; erst nach Messung im
  Dashboard erhöhen), Live (ticker/halbzeit/ende) zuerst, nur 7–23 Uhr; `an` zählt je Erfolg hoch, Fehler je Art einmal in
  `fehler` (410 löscht das Abo, seine übrigen Zeilen laufen als „Handy abgemeldet“ durch; `bis` vorbei → „abgelaufen“).
  `?zahlen`: „⏳ wird verschickt: 10 von 25 Handys, 15 warten“. **Höchstzahl** (vom Nutzer, „Lösung 2“): `?push=anmelden`
  nimmt neue Handys nur bis `MAX_ABOS` (Cloudflare-Variable, ohne sie 50) → 409 `voll`, App löst dann das Abo wieder und sagt
  „Mitteilungen gibt es bald für alle – im Moment sind alle Plätze vergeben …“. **Empfangsbestätigung** (vom Nutzer): `sw.js`
  meldet nach dem Anzeigen `?push=angekommen&id=` (Feld `q` in der Nachricht, nicht bei der Test-Mitteilung), `gemeldet.angekommen`,
  „· angekommen auf 47“; zählt nur bekannte ids, ohne Kennung des Handys. Rechenzeit: Schlüssel und VAPID-Kopf (je Push-Dienst,
  6 h) bleiben im Speicher (`SCHLUESSEL`, `KOEPFE`). Tests: 25 nachgebaute Handys, Pakete, Vorrang, 410, nachts, abgelaufen,
  Höchstzahl, Quittung; Gegenproben gemacht. Mit altem Worker harmlos (Quittung → 405, kein 409).
- **Kinder-Namen vom Verein** (23.10.2026, Fassung neu m): Reiter, Mitteilungen, Kalender-Titel und „Unsere Woche“ heißen
  **SCO, MIN 1, MIN 2, POU 1, POU 2, PUP 1, PUP 2** (Pokal ohne I/II: „MIN“, „SCO“) statt U15, U13 1 … (`kurz` in `AGES`,
  `reiter(t)`; `reiter(t, true)` gibt den alten Namen). Einzel-Kalender behalten ihren Dateinamen (`u13-1.ics`), Gruppen
  („Minimes U13“ …) bleiben. `istKinder` geht jetzt nach der Altersklasse (vorher Name mit „U…“ — sonst wäre Koeppi weg gewesen),
  die Spruch-Reihenfolge (`fest`) mit den neuen Namen in alter Reihenfolge. Statistik zählt ab da unter den neuen Namen.
- **Kinder wieder je Spiel eine Mitteilung** (vom Nutzer, 23.10.2026 abends): „Pupilles U9 · Morgen 2 Spiele“ war auf dem
  Sperrbildschirm abgeschnitten. Jetzt wieder `heute:<Spiel>` je Spiel („PUP 1 · Morgen Spiel“), gewählt wird weiter die
  Altersklasse. Schon fällige alte Zusammenfassungen (`heute:a+b`) decken ihre Spiele ab, wartende fallen weg (Tests, Gegenprobe).
- **Tore als Mitteilung** (vom Nutzer, 23.10.2026 abends, Fassung neu n; nur Tore, keine Karten): Worker macht im Live-Fenster aus
  FuPas `highlights` (type goal) je Tor eine Mitteilung „Seniors 1 · Tor ⚽“ / „Avenir Beggen 1:1 Koeppchen II · 50. Dario Russo“
  (`toreRoh`, id `tor:<Spiel>:<FuPa-id>`, Stand nach dem Tor, FLF-Reihenfolge, nur Tore der letzten 20 min, Vorrang wie Live).
  Art `tor` nur sichtbar mit **eigenem Code**: der Logo-Merker `fussball_v1_mtest` ist jetzt `"pro"` oder `"test"` (alte `"1"`
  zählen wie test → Nutzer meldet sich einmal ab und mit eigenem Code wieder an); `mTore()`. Beim Anhaken der Mannschaft ist
  „Tore“ **nicht** mit an (vom Nutzer: bewusst wählen). Für alle freischalten: `mTore` → true. Worker neu einfügen nötig.
- **Verschossene Elfmeter im Live-Kasten** (vom Nutzer, 23.10.2026, Fassung neu o): FuPa-`highlights` type `penaltyfail` →
  Feld `fehl` (Worker `kuerzen` und `liveAus`, beide gleich, Test), Zeile „❌ 55. Name · Elfmeter verschossen (Mannschaft)“.
  Keine Mitteilung dafür. FuPa liefert **keine Vorlagengeber und keine Gelben Karten** (am 23.10. in 7 Spielen geprüft).
- **Text verschickter Mitteilungen gemerkt** (23.10.2026 abends, vom Nutzer): `gemeldet.text`, damit `?zahlen` auch beim Endstand den
  Text zeigt (vorher nur, solange eine Kopie in `offen` lag). Live-Ereignisse, die schon verschickt sind, legt der Worker nicht mehr
  jede Minute neu in `offen` (sparte nur Schreibzugriffe). Liste auf `?zahlen`: 7 Tage, höchstens 50; `gemeldet` 30 Tage.
- **Live-Kasten nimmt den frischeren Stand** (23.10.2026, Fassung neu p): bei einem Tester stand im Reiter noch „Halbzeit“,
  in der Woche schon die 82. (zwei getrennte Abrufe: `W` für den offenen Reiter — ruht, während die Woche offen ist —, `WS` für alle
  Spiele). `wFrisch(sp)` nimmt den mit dem neueren `abgerufen`, für Kasten, Minutentakt und Woche.
- **FuPa-Endstand bleibt bis zum FLF-Ergebnis** (vom Nutzer, 23.10.2026, Fassung neu r): Seniors 3 spielte um 20:00, um 23:00
  (Ende des Live-Fensters, 180 min) waren Kasten und Stand in der Woche weg, die FLF noch leer. Jetzt bleibt ein Spiel ohne
  FLF-Ergebnis bis 48 h (`ENDE_FRIST`) Live-Kandidat, wenn der Endstand (POST) bekannt ist oder in dieser Sitzung noch nicht
  nachgefragt wurde (`liveSpiel(…, spaet)`, `SPAET_VERSUCHT`): **einmal je App-Öffnung eine Worker-Frage**, mit Endstand gar keine
  mehr. Endstände liegen in localStorage (`fussball_v1_ende`), überstehen also das Schließen. Kasten „Endstand laut FuPa“ bis zum
  FLF-Ergebnis (`liveAnzeige`: POST 48 h, LIVE weiter 4 h); nach Abpfiff kein Minutentakt mehr. Browser-Test mit gestellter Uhr
  (23:16, eine Worker-Anfrage in 5 min, nach Neuladen ohne Worker noch da), Gegenprobe gemacht.
  **Roude Léiw genauso** (Fassung neu s, `natiLiveSpiel(…, spaet)`): bleibt, bis der FLF-Abruf das FuPa-Ergebnis in die Daten
  holt (z. B. Anpfiff 18:00 an einem Wochentag → Kasten sonst 21:00 weg, Ergebnis erst 22:15). Nach Abpfiff steht im Kasten
  kein „fast live“/„bis zu 7 min Verzögerung“ mehr.
- **FuPa höchstens einmal pro Minute je Spiel** (vom Nutzer, 24.10.2026, für den Text an FuPa): `fupaSpiel(slug, db, now)` im
  Worker merkt eine Antwort 60 s (`MERKEN_MS`, vorher 20 s), erst im Speicher der Instanz, dann in D1 (`fupa_spiel`, 7 Tage),
  gemeinsam für Handy-Anfragen (`?slug=`) und den Minuten-Lauf der Mitteilungen (vorher fragte der extra). FuPa weg → letzter
  Stand. `abgerufen` = Zeit des FuPa-Abrufs. Stand in der App dadurch bis ~2 min alt. Test mit Zählung der Abrufe, Gegenprobe.
  **Worker neu einfügen nötig.**
- **U9/U11 einheitlich „gespielt“, Ergebnisse nicht gespeichert** (vom Nutzer, 24.10.2026, Fassung 24.10. neu c): vorher
  „gespielt“ nur, wenn die FLF den Spielbericht hatte, sonst „–“ (PUP 2 seit 3.10. ohne Bericht). Jetzt ab 3 h nach Anpfiff
  (Uhrzeit offen: ab dem Tag danach, `istVorbei`) immer „gespielt“. Die FLF-Schnittstelle liefert die versteckten Ergebnisse
  mit; `spiel()` speichert bei `showResult: false` keine `hs`/`as` mehr (Wunsch des Vereins). Test mit Gegenprobe.
- **Abgebrochene Spiele** (24.10.2026, Fassung 24.10. neu d): U15–Oberkorn stand im Extranet „2 - 0“, in der App ohne
  Ergebnis — die FLF führte es mit `isPlayed` false, aber Endergebnis und Bemerkung „Arrêté“ (kommt als „Arr\uFFFDt\uFFFD“).
  `spiel()`: Endergebnis (ohne Forfait) = gespielt; `bemerkung()` repariert „Arrêté“; App schreibt „abgebrochen, gewertet“.
- **Koeppi-Kasten mit dem Spiel** (vom Nutzer, 25.10.2026, Fassung 25.10. neu a): Solange „Super gemacht“ steht
  (`nachDemSpiel`), steht das Spiel unten im grünen Kasten (`.streifenbox`, `ergZeile`) statt in der Liste darunter —
  gleich dargestellt wie in der Liste, nicht größer (Vereinswunsch: Ergebnis nicht hervorheben). Bei 390 px geprüft.
- **Fassung 25.10. neu b** (vom Nutzer): aufklappbare Karten mit grünem Kopf, weißer Schrift, Knopf „Anzeigen ▾“ weiß
  (grüne Schrift), offen „Zuklappen ▴“ schwarz. **Spruch je Woche** statt je Spielzahl (`nachDemSpiel`: Woche des Spiels +
  Platz in `fest`) — am 24.10. hatten MIN 1 (mit Pokal ein Spiel mehr) und MIN 2 denselben Spruch. Test mit Gegenprobe.
- **U9/U11 auch Freundschaftsspiele ohne Ergebnis** (vom Nutzer, 25.10.2026, Fassung 25.10. neu c): die Klasse „Amicaux“
  hat `showResult: true`, darum stand bei PUP 1 „– · Ergebnis noch nicht eingetragen“. `KEINE_ERG` (tools/fussball.mjs):
  `aufbereiten` löscht `hs`/`as` aller Spiele mit einer U9/U11-Mannschaft von uns (fremde bleiben), `eigeneSpiele` und
  `sicht` setzen `erg: false` → „gespielt“. Test mit Gegenprobe.
- **BAM (Bambinis U7)** (vom Verein über den Nutzer, 24./25.10.2026, Fassung 25.10. neu d; vom Nutzer: gleich sichtbar, nur zwei
  Nutzer bisher): nicht im Extranet, nur als PDF auf www.flf.lu. `tools/bambini.mjs`: PDF-Listen aus dem JSON der Seiten
  „Programmes généraux“ (`U7…Bambini…`, ganze Tour, ohne Uhrzeit) und „Programme hebdomadaire“ (`…Bambinis.pdf`, mit Uhrzeit,
  „9h30“ hinter dem Platz, sonst „Coup d'envoi 10.30“ im Kopf); `pdftotext -bbox` (Lage jedes Worts), je Seite die vier
  Spaltenanfänge, je Spieltag die letzten vier Zeilen = Mannschaften, davor der Platz. Nur Turniere mit Koeppchen; passt ein
  solcher Spieltag nicht ins Muster → Fehler → **alter BAM-Stand** (`bamAus`), Rest des Abrufs läuft (vom Nutzer: „wir würden dann
  reparieren“). `bamDaten` baut Mannschaften (`kat` U7, `kurz` BAM, ids 9000701/9000702, Reiter BAM 1/2 hinter den PUP, Kalender
  `u7-1/2.ics` + Gruppe „Bambinis U7“) und eine Klasse `bam-<Série>` (typ CC, ohne Ergebnisse/Tabelle) im Format von `aufbereiten`
  — Reiter, Woche, Kalender, Koeppi, Morgen-Kasten laufen ohne Sonderweg. Spiel = Mini-Spieltag (vom Nutzer 25.10.: nicht „Turnier/Tournoi“, klingt nach Wettkampf): Gegnerseite „Mini-Spieltag mit …“,
  `sp.bam = {mit, zeitSicher}`, Heim = Platz in Wormeldange, Wochenprogramm schlägt Gesamtplan, ohne es 10:30. Kalender-Titel
  „Koeppchen BAM 1 · Mini-Spieltag in Mensdorf“, Gegner in der Beschreibung. **Mitteilungen für BAM** (vom Nutzer, 25.10., Fassung neu f; im Zahnrad
  „Bambinis U7“): „BAM 1 · Morgen Spiel“ am Vorabend 19:00 („09:30 · Mini-Spieltag · 📍 …“, ohne Wochenprogramm „10:30 (sauf
  changement)“) und „Uhrzeit steht fest“, sobald das Wochenprogramm die Zeit bringt (`bam.zeitSicher` false → true). `KEINE_ERG` hat U7. Spruch: `fest` jetzt 9 Teams bei 8 Sprüchen — BAM 2 und MIN 1 können am selben
  Wochenende denselben haben (dem Nutzer gesagt, ein 9. Spruch löst es). Workflow installiert poppler-utils, falls pdftotext fehlt.
  Am 25.10. gegen beide PDFs geprüft (16 Turniere, 8 Spieltage), Tests mit nachgebauten Wörtern, Gegenprobe.
- **Fassung 25.10. neu g:** (1) **Kalender: Uhrzeit offen auch bei 00:00:01** (am selben Tag vom Nutzer geändert: **keine Ganztagstermine** mehr, Termin um 00:00 mit „· Uhrzeit offen“ im Titel — „dann wissen die Leute, dass es noch gesetzt werden muss“) — die FLF schreibt „offen“ inzwischen als 00:00:01,
  `ics()` prüfte auf „ 00:00:00“ → 88 Spiele (U9/U11 ab 14.11.) standen 0:00–1:30 nachts statt ganztägig; jetzt Stunde:Minute
  (App und Mitteilungen prüften schon so). Test mit Gegenprobe. (2) **BAM „ca. 10:30“** (vom Nutzer) solange das Wochenprogramm
  fehlt: `wann(sp)` nimmt auch ein Spiel und setzt „ca.“ bei `sp.bam.zeitSicher` false (Reiter, Woche, Morgen-/Heute-Kasten).
  Im Kalender bleiben es 10:30 mit Hinweis in der Beschreibung (ganztägig wäre schlechter).
- **Reiter „Jugendkommission“ + flexibles Raster** (vom Nutzer, 25.10.2026, Fassung 25.10. neu h): letzter Reiter immer `jk`
  (`extraReiter`, Knopf = Logo der Jugendkommissioun auf weißem Feld, `bilder/jk-logo-klein.png`; Statistik-Name „Jugend“).
  Inhalt (`jkHtml`): großes Logo (`bilder/jk-logo.png`), Foto der Jugendkommission (`bilder/jugendkommissioun.jpg`, 900 px;
  Originale in `bilder/jk/`), YouTube-Video `JK_VIDEO` über `youtube-nocookie.com` (spielt in der App), darunter **alle
  Kalender-Abos** (`alleKalender`: Kinder als Altersklasse, je einmal, Reiter-Reihenfolge; `kalKnopf` auch in den Mannschafts-Reitern).
  **Raster:** 60 Spalten (`reiterBreiten`): volle Reihen normal (Handy 4, ab 600 px 6), die **letzte Reihe teilt sich die Breite
  gleichmäßig** (vom Nutzer gewählt statt „nur der letzte Knopf breit“) — nie eine Lücke, egal wie viele Mannschaften dazukommen
  oder wegfallen. Test prüft 1–30 Reiter für Handy und Computer, Gegenprobe gemacht. Bei 390 und 1000 px angesehen.
- **Datenschutz-Hinweis** (vom Nutzer, 25.10.2026, Fassung neu i, **ohne Kontaktangabe**): aufklappbar in der Fußzeile (`#datenschutz`,
  `DS_OFFEN` hält ihn bei Takten offen, Reiterwechsel klappt ihn zu wie alles andere — vom Nutzer): anonyme Zählung, Push-Adresse + Auswahl nur bei Mitteilungen, Rest bleibt auf dem Handy,
  Daten von FLF/FuPa, Video von YouTube. Bei neuen Datenflüssen (z. B. Facebook) mitändern.
  **Seit 26.10. (Fassung neu e, vom Nutzer) mit Kontakt** `koeppchenapp@hotmail.com` (mailto-Link) — vorher bewusst ohne.
- **„Spieltag komplett“ auch für Seniors 1–3** (vom Nutzer, 25.10.2026, Fassung neu k): wenn alle Spiele des Spieltags der Klasse
  eingetragen sind, mit unserem Ergebnis; danach wie bisher „Tabelle“. Im Zahnrad neuer Haken bei den Seniors (wer Seniors schon
  gewählt hat, muss ihn selbst anhaken). Kinder bleiben: keine Mitteilung nur für unser Spiel (Vereinswunsch).
- **„Tabelle“ erst, wenn die ganze Tabelle nachgezogen ist** (vom Nutzer, 25.10.2026): vorher kam sie, sobald nur unsere
  Zeile ein Spiel mehr hatte — Platz konnte falsch sein. Jetzt `tabelleFertig(k)`: jede Zeile hat so viele Spiele wie Ergebnisse
  in der Klasse. War unsere Zeile schon vorher neu, ohne „(vorher …)“. **Nur Spiele bis jetzt zählen**: im Voraus gewertete
  Forfaits (Larochette zog sich zurück, Termine bis Mai mit 0:3) zählt die FLF erst ab dem Datum — die erste Fassung hielt
  Réserves Cl3 S2 darum fälschlich für „nicht fertig“. Am 25.10. abends: alle 6 Klassen fertig. Kinder und Seniors gleich.
  Tests mit Gegenprobe.
- **Spieltag komplett / Tabelle nach Spieltag** (vom Nutzer, 25.10.2026 abends, Fassung neu l): `spieltagStand(spiele, tag, now)` in
  `tools/mitteilungen.mjs`: Haupttermin = mittlerer Termin; ein Spiel ohne Ergebnis gilt als **verlegt** (hält nicht auf), wenn es
  > 7 Tage vom Haupttermin weg ist oder sein Termin > 3 Tage vorbei ist (FLF lässt beim Verlegen das alte Datum stehen, Koeppchen II –
  Syra 3.10.); ein Dienstagsspiel nach Freitag wird abgewartet. „Spieltag komplett“ dann, Titel „(1 Spiel verlegt)“, ist unser Spiel
  verlegt „unser Spiel noch offen“. **„Tabelle“ erst, wenn der Spieltag unseres letzten Spiels komplett ist und `tabelleFertig`**
  (Anlass: Seniors 1 bekam „11. Platz“, zwei Spiele des Spieltags fehlten, danach 12.). Alter Stand wird zu `alt.stand` beurteilt;
  nur Spieltage der letzten 10 Tage. BGL genauso. Später vielleicht beide zu einer Meldung zusammenlegen, wenn sie meist gleichzeitig
  kommen (vom Nutzer: erst beobachten). **App:** in „Alle Spiele der Klasse“ hat jedes offene Spiel seinen Termin (am Spieltag-Tag
  nur Uhrzeit), alte offene „noch nicht gespielt (verlegt)“, gespielte an anderem Tag das Datum; Kopf = mittlerer Termin.
- **Kurze Titel** (vom Nutzer, 25.10.2026, Bild vom Sperrbildschirm: „Seniors 1 · Spieltag 1…“): iOS zeigt vom Titel nur ~22 Zeichen,
  den Text ganz. Darum „… · Spieltag“ (Text „Spieltag 10 komplett: …“), „… · Uhrzeit“ (Text „Uhrzeit steht fest: …“), „Roude Léiw ·
  Heute“ (Text „Länderspiel um …“). Neue Titel: Mannschaft + ein Wort.
- **Workflows: Checkout `ref: main`, Rebase `-X theirs` + `rebase --abort`** (25.10.2026, nach einem roten Lauf in
  fussball-vereine: ein wartender Lauf arbeitete mit altem Stand → Konflikt in data/fussball.json). Bei uns noch nie rot,
  aber dieselbe Lage (Worker-Anstoß und verspäteter GitHub-Zeitplan gleichzeitig, z. B. 23:30 → sonst erst 7:00 wieder).
  `fussball-live.yml` auch `ref: main`. `bgl.namen` geht dabei nicht verloren (jeder Lauf liest den neuesten Stand).
- **Reiter beim Runterscrollen weg** (vom Nutzer, 26.10.2026, Fassung 26.10. neu a; 16 Knöpfe nahmen ~¼ des Bildschirms): Reiter
  in eigener sticky-Leiste `#leiste` unter dem Kopf (`--kopfH` = Höhe des Kopfs, `kopfHoehe`). Nach 24 px Runterscrollen schiebt sie
  sich per `transform` hinter den Kopf (Klasse `weg`, grüner Strich bleibt), Hochscrollen, ganz oben oder Tippen auf den Kopf
  holen sie zurück. Nur transform, kein Höhenwechsel — sonst springt der Inhalt (iOS hat kein Scroll-Anchoring).
  **Neu b nach dem iPhone-Test des Nutzers:** weg nach 30 px runter schon ab 60 px von oben (vorher erst ab ~230 px — „dauert am
  Anfang zu lang“), zurück erst nach 90 px hoch (vorher 24 — „zu schnell zurück“), letzte 80 px vor dem Ende zählen nicht (unten
  flackerte es beim Nachfedern, die Überschrift verschwand kurz; dazu `translateZ(0)` am Kopf, eigene Ebene über der Leiste),
  Bewegung 0,35 s weich statt 0,22 s („flüssiger“). Oben federn war schon in Ordnung.
  **Neu c** (zweiter iPhone-Test): Anfang gut; zurück erst nach 150 px; Bewegung 0,7 s weich ein und aus („springt zu viel“);
  unten flackerte es weiter → **Nachfedern ganz aus** (`overscroll-behavior-y:none` an html/body, iOS ab 16).
  **Neu d** (vom Nutzer: Flackern war nur unten, oben zum Neuladen lassen; „ein klein wenig langsamer“): `overscroll-behavior` wieder
  raus, stattdessen fängt ein `touchmove`-Lauscher (passive: false) am Seitenende das Weiterziehen nach oben ab — CSS kann nicht nur
  eine Richtung; ein Wischen mit Schwung kann unten trotzdem kurz federn. Bewegung 0,85 s.
  **Neu e** (vom Nutzer): nur-unten federte die Überschrift unter die Reiter → wieder **oben und unten aus** (`overscroll-behavior-y:none`),
  Lauscher raus; Neuladen im Browser über dessen Knopf. Bewegung bleibt 0,85 s.
  **Neu f** (vom Nutzer): Zeile unter „FC Koeppchen“ mit Mannschaftsnummer aus dem FLF-Namen („U13 Minimes 1 · 2026-2027“,
  „Seniors Réserves 2“), damit man es auch bei weggeschobenen Reitern sieht; ohne I/II (SCO, Seniors 1) unverändert.
  **27.10. neu a** (vom Nutzer): grüner Strich unter den Reitern 5 px statt 3 px (fällt beim Einfahren besser auf); `weg` schiebt um 100 % − 5 px.
- **Coach, Stufe 1** (vom Nutzer, 27.10.2026, Fassung 27.10. neu b; Plan und Entscheidungen in `IDEEN.md` „COACH-Reiter“): Trainer tragen
  Freundschaftsspiele/Turniere ein. **📋 neben dem Zahnrad** (`#coachknopf`, nur mit Merker `fussball_v1_coach` = {schluessel, name, rolle,
  teams}), Bereich wie das Zahnrad (`COACH_OFFEN`, `#coach`, bei Takten nicht neu gebaut — iPhone-Tippen). **Eingang 5× Logo, ein Feld für
  alle Codes** (`codeArt`): eigener Code → Mitteilungen (pro) **und** Coach-Verwalter, Tester-Code → nur Mitteilungen, sonst fragt die App den
  Worker (`?coach=einloesen`) = Trainer-Code, **nur in der installierten App** (`istApp`, sonst wäre der Einmal-Code in Safari verbraucht).
  **Leer lassen + OK** schaltet Mitteilungen-Test und Coach auf dem Gerät aus (vorher: 5× ohne Code = aus). **Worker** (`coachAnfrage`, D1-Tabellen
  `coach_trainer`, `coach_geraet`, `coach_spiel`, `coach_stand`, legt er selbst an): Codes „ABCD-2345“ **gelten einmal**, gespeichert nur als
  SHA-256; Einlösen gibt dem Handy einen geheimen Schlüssel (auch nur als Hash gespeichert) und meldet ein früheres Handy desselben Trainers ab.
  Verwalter = Gerät mit `trainer_id` 0, angemeldet mit dem Code zu `ADMIN_HASH` (= `CODE_HASH`). Trainer: nur eigene Spiele, nur eigene
  Mannschaften; Verwalter alles, sieht Namen, legt Trainer an („✓ Code genutzt am …“), „Neuer Code“ (alter Code + Handy ungültig). Beim Start
  fragt die App `?coach=ich` — 401 (gesperrt/neuer Code) → 📋 weg. 10 falsche Codes je 10 min und Adresse → Pause. Speichern/Löschen stößt
  den FLF-Abruf **sofort** an (höchstens 1×/min, sonst `coach_stand.nachholen` im nächsten Takt). **Abruf:** `tools/fussball.mjs` holt
  `?coach=spiele` (öffentlich, ohne Namen, ab 60 Tagen zurück; Fehler → `alt.coach`), `coachDazu` baut je Mannschaft eine Klasse
  `coach-<id>` (typ FM, ohne Ergebnisse, n „Vom Trainer eingetragen“), Spiel-ID `8e9 + id`, Gegner „Turnier: FC Mondercange“ bei
  Nicht-Freundschaftsspielen, `sp.coach = {art, gegner, ende?, bem?}`, `sp.abgesagt`. Uhrzeit offen = 00:00 wie bei der FLF. `bamAus`
  lässt Coach-Klassen weg (sonst doppelt). **App:** Schild = Art (`artText`), Zusatz „bis ca. 15:00 · Bemerkung“ (`coachZusatz`), abgesagt
  steht mit „abgesagt“ da, nicht im Heute-/Morgen-Kasten, nicht bei „Super gemacht“; kein Ticker für Coach-Spiele. **Kalender:** Ende vom
  Trainer, abgesagt = „ABGESAGT:“ + `STATUS:CANCELLED`. **Mitteilungen:** „Morgen/Heute Spiel“ wie jedes Spiel (Turnier: „10:00 · Turnier: …“),
  abgesagte nicht, nicht in „Neue Woche“-Zahl, **kein „Neues Spiel“** (kommt mit Stufe 2, eigener Haken). Tests: `node test/coach.mjs`
  (Worker mit echter SQLite, `node:sqlite`; **nicht in der Action**, weil experimentell) und Abschnitt Coach in `test/fussball.mjs`; Browser-Test
  mit dem echten Worker-Code hinter `page.route` (Verwalter → Trainer anlegen → Browser lehnt Code ab → App löst ein → Formular, Tippen ohne
  Fokusverlust, Speichern, Kopie, Absagen → Reiter zeigt Turnier → Neuer Code wirft das alte Handy raus). Gegenproben gemacht. **Worker neu einfügen nötig.**
  **Neu c** (vom Nutzer): kleines dunkelgrünes „COACH“ (`coachZeichen`, `.coachz`) vor Datum/Zeile in Nächste Spiele, Ergebnissen, Woche und
  im Kopf von Heute-/Morgen-Kasten — sofort erkennbar, dass es kein FLF-Spiel ist. Bei 390 px angesehen.
  **Neu d** (vom Nutzer): „Zu Hause“ trägt gleich **Am Ga (Wormeldange, synth.)** ein (`HEIMPLATZ`; auswärts leert es wieder, Abruf nimmt
  es auch, wenn der Platz fehlt). Uhrzeit und Ende als **zwei Auswahlfelder 00–23 / Minuten in 5er-Schritten** (`zeitWahl`) statt
  `type=time` — das zeigte je nach Handysprache AM/PM. Datum bleibt das Handy-Datumsfeld, darunter auf Deutsch („→ Samstag, 31. Oktober 2026“).
  **Stufe 2** (vom Nutzer, 27.10.2026, Fassung 27.10. neu e): **Rollen** — `chef` (Laurent, Gerät mit person 0, eigener Code), `admin` = Verwalter
  (alle Spiele, Trainer anlegen/ändern/entfernen, **keine Verwalter** — die legt nur der Chef an und entfernt sie), `trainer`. `darfPerson` im
  Worker, die App zeigt Knöpfe nur bei `p.darf`. **Mehrere Codes je Person** (Tabelle `coach_code`, je Gerät einer, jeder gilt einmal; der
  Stufe-1-Code aus `coach_trainer.code_hash` zieht beim ersten Start einmal um): „+ Code für weiteres Gerät“ (andere Geräte bleiben),
  offenen Code „zurückziehen“, „Alle Geräte abmelden“ (Handy verloren; offene Codes fallen mit weg), „Entfernen“ (Person, Codes, Geräte weg,
  ihre Spiele bleiben mit „eingetragen von …“), „Mannschaften ändern“. Liste zeigt „📱 auf n Geräten angemeldet“, offene Codes, zuletzt
  eingelöst. **Codes auch am Computer/Android im Browser** (vom Nutzer: Desktop) — gesperrt ist nur iPhone-Safari (`IOS && !istApp`,
  getrennter Speicher). **Verlauf** (`coach_verlauf`, 1 Jahr, letzte 60 in der App, nur Chef/Verwalter): neu/geändert/abgesagt/gelöscht,
  Personen angelegt/geändert/entfernt, Codes gemacht/eingelöst/zurückgezogen. **Mitteilungen** (Art `trainer`, Haken „Trainer: neu, geändert,
  abgesagt“ bei jeder Mannschaft gleich nach „Spiel steht an“, beim Anhaken an; bestehende Auswahl muss ihn selbst anhaken): in
  `tools/mitteilungen.mjs` aus `alt.coach`/`neu.coach` (öffentliche Liste hat jetzt `geaendert`) — **Neues Spiel**, **Geändert** („Jetzt … (vorher
  …)“, nur Datum/Uhrzeit/Gegner/Art/Platz/Mannschaft, nicht Bemerkung/Ende), **Abgesagt** (auch wenn es nach der Ankündigung gelöscht
  wird). Vom Nutzer gestrichen: „Findet statt“ (wieder angesetzt meldet nichts — „die Kinder sind ja da“), „Gestrichen“ (= Abgesagt). `ab` = Änderung + 10 min; ändert er in der Zeit nochmal, ersetzt das neue Ereignis das wartende und behält dessen `basis` (Stand,
  den die Eltern kennen) — vertippt = eine Mitteilung, zurückgeändert/gleich gelöscht = keine. Neue Spiele für heute/morgen nicht extra (dafür
  „Morgen/Heute Spiel“). Kurz vor Anpfiff geändert → sofort. Erster Lauf ohne `alt.coach` → nichts. Tests: `test/coach.mjs` 51 (Rollen, Codes,
  Geräte, Entfernen, Verlauf, Umzug Stufe 1), `test/fussball.mjs` 374 (Trainer-Mitteilungen, Gegenprobe), Browser: Chef → Verwalter am Computer
  → Trainer, iPhone-Safari lehnt ab, iPhone-App nimmt an, zweiter Code am Computer, Mannschaften ändern, Verlauf, Geräte abmelden, Entfernen.
  **Worker neu einfügen nötig.**
  **Fassung 27.10. neu g** (vom Nutzer): (1) **Trainer sehen und bearbeiten alle Trainer-Spiele ihrer Mannschaften**, auch von anderen eingetragene
  (mit „eingetragen von …“), inkl. Löschen (Worker `darf`/`liste` nach `coachTeile(reiter)` ∩ `teams`). (2) **Ein Spiel für mehrere Mannschaften**:
  `reiter` = „MIN 1+MIN 2“ (Auswahl `mannschaftOptionen`: jede einzeln + je Altersklasse „MIN 1 + 2 (beide)“); `coachDazu` legt je Mannschaft
  eine Kopie mit derselben id an (beide Reiter), `sp.coach.mannschaften` = „MIN 1+2“ (`coachName`) → Woche einmal als „MIN 1+2“, Gruppen-Kalender
  einmal „Koeppchen MIN 1+2 – …“, „Morgen Spiel“ und Trainer-Mitteilungen einmal als „MIN 1+2 · …“ (überall derselbe Name, vom Nutzer). Ändern: neue Mannschaften nur eigene, schon
  dabei gewesene dürfen bleiben. (3) **Nachfrage bei doppeltem Spiel** (`gleicherTag`): gleiche Mannschaft am selben Tag schon ein Trainer- oder
  FLF-Spiel → „Am … steht schon: … Trotzdem speichern?“ (Liste wird vorher frisch geholt). Tests: coach.mjs 60, fussball.mjs 381, Browser.
  **Worker neu einfügen nötig.**
- **Tabellen-Mitteilung: id mit Spieltag** (28.10.2026): `tabelle:<Klasse>:<Team>:<Spiele>:<Spieltag>`. Seniors 2/3 bekamen nach „Spieltag
  komplett“ keine Tabelle — ihre alte id (nur Spielzahl) war schon vor der Spieltag-Regel (24./27.10.) einmal verschickt, der Worker schickt
  jede id nur einmal.
- **Nachholspiel** (vom Nutzer, 28.10.2026, Fassung 28.10. neu a; Anlass PUP 1 – UMW vom 24.10. auf 31.10. verlegt, bei der FLF noch am alten
  Datum, nicht gespielt): neue Coach-Art „Nachholspiel“ (wie Freundschaftsspiel „gegen …“, `mitGegner`/`coachMitGegner`, Kalender „(Nachholspiel)“).
  **Doppelt mit der FLF:** `coachDazu` lässt ein Trainer-Spiel weg, sobald die FLF für dieselbe Mannschaft am selben Tag ein Spiel hat und der
  Gegner passt (`gegnerPasst`: ein Wort gleich oder Anfangsbuchstaben „UMW“ = „Union Mertert-Wasserbillig“; beim Nachholspiel reicht der Tag),
  `D.coachDoppelt` = ids → im Coach-Bereich „✓ Steht jetzt auch bei der FLF … kannst diesen Eintrag löschen“. Tests mit Gegenprobe.
  Offen: das alte FLF-Spiel (24.10.) steht bei U9/U11 nach dem Termin als „gespielt“, obwohl es ausfiel — die FLF sagt es nicht anders.
**Worker neu einfügen nötig** (Art im Worker).
- **„Morgen/Heute Spiel“ wird bis zum Versand jedes Mal neu gebaut** (27.10.2026, vom Nutzer gesehen: ein mittags eingetragenes und gleich
  gelöschtes Trainer-Spiel für MIN 2 kam um 19:00 trotzdem als „Morgen Spiel“): noch nicht fällige `heute`-Ereignisse (ab > jetzt) fallen
  aus `vorher` weg und entstehen aus den aktuellen Daten neu — gelöscht/abgesagt/verlegt → weg, geänderte Uhrzeit → neuer Text (gleiche id).
  Galt auch für FLF-Spiele (verlegtes Spiel behielt den alten Text). Schon fällige bleiben (verschickt). Test mit Gegenprobe.
- **FuPa-Widget statt Schnittstelle** (vom Nutzer, 29.10.2026, Fassung 29.10. neu a; FuPa hat auf die Anfrage nicht geantwortet, Paul Krier
  von FuPa Luxemburg sieht eher ein rechtliches Problem → Mail an FuPa Deutschland, **vom Nutzer verschickt am 29.10.2026**: Nutzung wie bisher? sonst wenigstens Halbzeit-/Endstand). **Letzter Stand mit Schnittstelle: Commit `8485948`.**
  **Schalter statt Ausbau:** `FUPA_API` in `index.html` und `FUPA.api` in `tools/fupa-modus.mjs` (beide `false`; der Test prüft, dass sie
  gleich stehen). Zurück = beide auf `true`, sonst nichts (Worker unverändert). **Aus:** kein Live-Kasten, kein Stand in „Unsere Woche“
  (`liveKandidaten` leer), keine Worker-/live.json-Abfragen, keine FuPa-Slugs der Reserven (`neu.fupa` leer), `fussball-live.mjs` startet
  nicht, `mitteilungen.mjs` gibt dem Worker keine `live`-Spiele → keine Mitteilungen Ticker/Halbzeit/Tor; **Endstand kommt aus den
  FLF-Daten** (Seniors) bzw. aus den Roude-Léiw-Daten. Im Zahnrad verschwinden die Haken (`mArtenFuer`, `mAufraeumen` räumt). **Bleibt von
  FuPa** (vom Nutzer: Tabellen sind Tatsachen): BGL-Tabelle, Roude Léiw (Spiele, Ergebnisse, Tabelle). **Widget:** „Team-Liveticker“, im
  Widget-Builder vom Nutzer unter koeppchenapp@hotmail.com angelegt, nur für https://fckoeppchen.github.io/ (`FUPA_WIDGET`, ids je Reiter
  Seniors 1/2/3; für die Nationalmannschaft gibt es keins → im Heute-Kasten nur der Link „Liveticker auf FuPa“). Am Spieltag unter dem
  Heute-Kasten (`fupaWidgetHtml`), nicht bei Trainer-Spielen. **Erst nach Zustimmung** („Liveticker anzeigen“, `fussball_v1_fupaOk` = ja;
  FuPa-Bedingungen: das Handy spricht dann direkt mit FuPa), zurücknehmen im Datenschutz-Hinweis (lädt die Seite neu). Das Widget-Element
  bleibt über alle Neuaufbauten dasselbe (`FUPA_EL`, `fupaEinsetzen` nach jedem `render`): FuPas `widget.js` beobachtet die Seite
  (MutationObserver) und füllt ein schon gefülltes Element nicht neu. Browser-Test mit echter Adresse (Seite per `page.route` unter
  fckoeppchen.github.io) und echtem Widget: vor Zustimmung 0 FuPa-Anfragen, danach Ticker da, Neuaufbau lädt keine Daten neu, Uhrzeit in
  Ortszeit richtig. Kosmetik (Schrift, Farben) im Widget-Builder.
  **FuPas Antwort (11.11.2026, Marco vom FuPa-Team):** keine offizielle API, keine individuellen Zugänge; die Endpunkte sind intern,
  FuPa „rät dringend ab“ (ändern sich ohne Ankündigung), empfiehlt die Widgets. Kein ausdrückliches Verbot. **Nachfrage vom Nutzer am 11.11. verschickt:**
  nur Halbzeit- und Endstand Seniors 1–3 (auch als Mitteilung, mit „Quelle: FuPa“ + Link), dazu Nationalmannschaft (einmal am Tag Spielplan/
  Ergebnisse/Tabelle, Halbzeit/Endstand an Spieltagen), zentral über den Worker, Risiko bei uns, Abschalten auf Zuruf. **Antwort abwarten.**
  Bei Nein: Roude Léiw umbauen (FLF-Startseite verlinkt nächstes/letztes Länderspiel, `/games/<id>` mit schema.org; Liste und Tabelle lädt flf.lu
  erst im Browser von Clubee → nicht nutzbar; Sofascore-Widgets frei, aber je Wettbewerb ein Code; API-Football hat die Nati, kostenlos nur alte
  Saisons, ~19 $/Monat) und „📡 Live“ abschalten. UEFA/FIFA verworfen (interne Schnittstellen, strengere Bedingungen).
  **Stand 11.11. für Roude Léiw bei Nein** (mit dem Nutzer besprochen, Entscheidung erst nach FuPas Antwort): (1) selbst eintragen (z. B. über den
  Coach-Bereich, Tabelle rechnet die App), kostenlos, ~12 Spiele je Wettbewerb; (2) **TheSportsDB** (Team-Id 136458, Nations League = Liga 4490,
  „2026-2027“): kostenloser Schlüssel nur „für Entwicklungsprojekte“, liefert nur 1 nächstes/1 letztes Spiel, Saisonliste nach 15 Spielen abgeschnitten,
  keine Tabelle für die Nations League → Abo „Single Developer“ 9 $/Monat nötig, Tabelle selbst rechnen (am 11.11. geprüft, Host freigegeben);
  (3) flf.lu-Startseite: nur Ticket-Leiste mit kommenden Spielen (auch andere Auswahlen), keine Ergebnisse, keine Tabelle. RTL-Sportdaten führen die
  Nationalmannschaft nicht (nur 10 Luxemburger Wettbewerbe). Liveticker Nati ggf. Sofascore-Widget (frei, je Spiel/Wettbewerb ein Code).
  **Neigung des Nutzers (11.11.):** bei Nein von FuPa den Reiter Roude Léiw eher ganz weglassen („mal schauen“) — dann noch einmal fragen, nicht von selbst ausbauen.
  **Kopf des Widget-Kastens hellgrün wie der Heute-Kasten** (vom Nutzer, Fassung 30.10. neu e, `.fupakarte`), seit neu f auch mit grünem Rahmen. **Seit neu g alle Karten so** (vom Nutzer): `.card` 2 px grüner Rahmen, `.chead` hellgrün (#e6f6f2); aufklappbare Karten behalten den dunkelgrünen Kopf, der LIVE-Kasten seinen roten Rahmen. **Neu h** (vom Nutzer): Heute-/Morgen-Kasten und der heutige Tag in „Unsere Woche“ (alle `.heute`) mit **dunkelgrünem** Kopf, weißer Schrift, Rahmen dunkelgrün — das Aktuelle fällt sofort auf.
  **Widget aktualisiert sich nicht selbst** (30.10.2026 im FuPa-Skript nachgesehen: kein Takt, nur Knopf ↻ `.fp-liveticker-view-refresh-button`).
  Darum tippt die App ihn an (vom Nutzer, Fassung 30.10. neu o, `fupaAktualisieren`): jede Minute und sofort beim Zurückkommen in die App,
  nur sichtbar und nur 15 min vor bis 3 h nach Anpfiff (`data-anstoss` am Platzhalter). Mit echtem Widget im laufenden Spiel geprüft:
  1 Abruf beim Laden, +1 nach einer Minute, +1 beim Zurückkommen.
  **Neu p:** auch beim Zurückwechseln auf den Reiter mit dem Widget sofort (`FUPA_ZULETZT`); Neuaufbauten im selben Reiter lösen nichts aus (geprüft).
  **Neu q** (vom Nutzer): rote Rahmen um die Spielminute im Widget weg (`.fupaplatz .match-header-caption.live`, `.fp-caption-text.live`, `border:0!important`), grüner Balken bleibt.
  **„Unsere Woche“** (vom Nutzer, Fassung 29.10. neu b): bei Seniors-Spielen mit Widget 15 min vor bis 3 h nach Anpfiff „🔴 läuft ·
  **Liveticker von FuPa im Reiter**, falls jemand tickt“ (ob jemand tickt, weiß die App ohne Schnittstelle nicht). Bei 390 px angesehen.
  **Fassung 29.10. neu c** (vom Nutzer): im Widget-Kasten „Tore aufs Handy? Mit der FuPa-App dem FC Koeppchen folgen.“ (Link zur
  Mannschaftsseite bei FuPa, `FUPA_TEAM` m1/mr1/mr2 ohne Saison — FuPa leitet auf die aktuelle weiter; neu d) — Tor-Mitteilungen gibt es ohne Schnittstelle nicht.
  **BGL-Tabelle wieder von der FLF** (vom Nutzer, 29.10.2026: FLF-Tabelle wieder aktuell, 11 Spiele, mit Swifts −12; FuPa für die BGL ganz
  raus): `FUPA.bgl` in `tools/fupa-modus.mjs` = false. Hinkt die FLF-Tabelle nach, rechnet die App selbst (`bglTabelle`, Punktabzug aus der
  FLF-Tabelle). FuPas Begründungstext zum Abzug entfällt. Roude Léiw bleibt bei FuPa (FLF fragen: vom Nutzer nicht gewollt, sonst stünde
  auch das Extranet zur Frage; die FLF-Webseite lädt die Länderspiele von Clubee nach — gleiche Lage wie FuPa, nicht genutzt).
- **Mitteilungen für alle — seit 5.11.2026 an** (vom Nutzer, Fassung 5.11. neu f; in neu b kurz eingeschaltet, sofort zurück, Texte erst abgestimmt). `MAX_ABOS` 30, 7 Handys waren schon angemeldet.
  Zurück = `MITT_FUER_ALLE` false: Handys ohne Code melden sich beim nächsten Öffnen selbst ab; Code-Geräte bleiben. **Neu d** (vom Nutzer): Hinweis oben
  zusätzlich „Kleiner Hinweis: Die Mitteilungen kommen über den Browser … ab und zu … nicht ankommt. In der App steht aber immer alles.“; im Zahnrad vor
  „Mitteilungen erlauben“ und (neu e, vom Nutzer) auch unter „✓ Mitteilungen sind … erlaubt“ „Gut zu wissen: Unsere App ist eine Web-App … dort ist alles aktuell.“ (`M_GUT_ZU_WISSEN`). Freischalten erst auf sein Go. Vorbereitet 30.10.2026 (Fassung 30.10. neu a): `MITT_FUER_ALLE` in `index.html`
  (war false). Auf sein Go → true: alle sehen das Zahnrad (`mitt()` statt `mtest()` in `zahnradZeigen` und beim Start-Aufräumen — sonst
  räumte `swAufraeumen` die Abos normaler Nutzer weg; leerer Code beim 5×-Logo schaltet dann nur Test/Coach aus, nicht das Abo), Tore und
  Coach bleiben beim eigenen Code (`mTore`, `coachDa`). Einmaliger Hinweis oben „🔔 Neu: Mitteilungen … nach und nach frei …“ mit ✕
  (`mittHinweis`, `fussball_v1_mhinweis`; Text vom Nutzer abgenommen), im Browser mit Link „so installierst du sie“ → Zahnrad mit
  Anleitung. **Phasen über `MAX_ABOS`** bei Cloudflare (erst ~30–35, die Tester-Handys zählen mit; dann ~100; ab mehreren hundert `PAKET`
  hoch nach Blick auf die Rechenzeit, ggf. Bezahlplan 5 $). Browser-Test: aus = wie vorher (normal kein Zahnrad, Tester schon), an =
  Zahnrad + Hinweis, Link öffnet Anleitung, ✕ bleibt auch nach Neuladen weg.
- **Hinweis „🔔 Neu: Mitteilungen“ raus** (vom Nutzer, 7.11.2026, Fassung 7.11. neu a): zwei Nutzer fanden das ✕ nicht und hatten den Kasten
  immer noch oben. `mittHinweis` samt CSS und Klick ganz entfernt (verschwindet bei allen mit der Selbst-Aktualisierung); die Begrüßung (mit
  grünem „Los geht's“) bleibt für Neue, danach nur das Zahnrad. Der „Kleine Hinweis“ steht weiter im Zahnrad. Browser: neu → Begrüßung, danach nichts; alt → nichts.
- **Begrüßung beim ersten Öffnen — seit 31.10.2026 an** (Umzug, vom Nutzer; Fassung 31.10. neu b; vorbereitet in Fassung 30.10. neu b, Plan und Texte in IDEEN.md): `BEGRUESSUNG` in
  `index.html` (false), Kasten oben mit Koeppi-Fahne, DE/FR/EN-Knöpfe (vorausgewählt nach `navigator.language`), „Los geht's“ →
  `fussball_v1_willkommen`. Solange er steht, kommt der Mitteilungen-Hinweis nicht (`willkommen() || mittHinweis()`), danach schon.
  **`?reiter=<id>`** in der Adresse setzt einmal den Reiter und wird gleich wieder entfernt (`history.replaceState`) — für die
  Umzugsseite der alten App; sonst landete er in der Home-Bildschirm-Adresse. Browser-Test: Sprachwechsel bleibt bei Takten, „Los
  geht's“ bleibt nach Neuladen weg, danach Mitteilungen-Hinweis, `?reiter=45404` → Seniors 3 und Adresse ohne Parameter.
- **Haken in der Mitteilungs-Liste auf `?zahlen`** (vom Nutzer, 31.10.2026): `mittStatus` setzt vorn **✓** = an alle passenden Handys
  verschickt, **✓✓** (grün) = auch überall angekommen (Quittung `angekommen` ≥ `passend`), **⚠️** (rot) = nicht an alle (Fehler), „–“ =
  niemand hat es angehakt; Text dahinter wie vorher. Test mit Gegenprobe. **Worker neu einfügen nötig.**
  **Je Tag aufklappbar** (vom Nutzer, 30.10.2026): Mitteilungen nach dem Tag von „fällig ab“ gruppiert (`<details>`, heute offen, 7 Tage,
  höchstens 300). Datum **grün** = alles ✓✓ (oder „–“, niemand angehakt), **rot** nur bei einem Fehler (⚠️, ✗; vom Nutzer: „solange keine Fehlermeldung
  dasteht, ist alles ok“), sonst ohne Farbe (✓ ohne volle Empfangsbestätigung, oder es wartet noch). **Eigene Geräte nur 5 Tage** (`ICH_TAGE`): jedes Zählen löscht ältere Zeilen in `ich`. Tests mit Gegenprobe.
- **Neue Fassung von selbst laden** (vom Nutzer, 30.10.2026, Fassung 30.10. neu l, **ohne Hinweis**): iOS lädt die App beim App-Wechsel nicht
  neu, Eltern blieben tagelang auf alten Fassungen. `neueFassung()`: nach ≥ 30 min im Hintergrund (`UPDATE_PAUSE`) beim Zurückkommen `HEAD`
  auf die eigene Adresse (`cache: no-store`); ist der ETag als „unsere Fassung“ gemerkt (`fussball_v1_etag`), nichts. Sonst die Datei holen,
  `FASSUNG` herauslesen, anders → `location.reload()` (Reiter bleibt in localStorage). Nicht bei offenem Zahnrad/Coach, nicht unter file://,
  dieselbe neue Fassung höchstens einmal je Stunde (`fussball_v1_neuGeladen`, gegen Schleifen, falls ein Zwischenspeicher die alte liefert).
  Daten-Commits der Action ändern index.html nicht → kein Neuladen. GitHub Pages bis 10 min Verzug. Browser-Test mit nachgebautem Server
  (10 min nichts, 40 min HEAD+GET, dann nur HEAD, Coach offen nichts, neue Fassung lädt neu mit Reiter, alter Zwischenspeicher keine Schleife).
  **Wirkt erst ab dieser Fassung** — wer noch eine ältere offen hat, muss einmal ganz schließen.
  **Neu m** (30.10. nachmittags, vom Nutzer gesehen: iOS öffnete die App aus einem alten Zwischenspeicher, ohne die grünen Kästen,
  erst ganz schließen half): Prüfung **auch 5 s nach jedem Start**, und **nur vorwärts** (`fassungWert`: Datum + Buchstaben a…z, aa…;
  unbekanntes Format → nie neu laden) — eine ältere Fassung vom Server lädt nie. Browser-Test: alte Kopie geöffnet → lädt neue, Server
  älter → bleibt.
  **Neu t** (vom Nutzer, 30.10. abends: nach kurzem App-Wechsel lief noch die alte Fassung): Prüfung **bei jedem Zurückkommen**, höchstens
  alle 5 min (`UPDATE_PAUSE`, `UPDATE_GEPRUEFT`), statt erst nach 30 min Hintergrund; dieselbe neue Fassung höchstens alle 10 min neu laden.
- **„📡 Live von FuPa“ nur für eigene Geräte** (vom Nutzer, 30.10.2026, Fassung 30.10. neu n; Bauplan in IDEEN.md): App bleibt für alle gleich
  (`FUPA_API` false), nur Live-Mitteilungen kommen zurück — für Geräte mit eigenem Code („pro“) oder **Familien-Code** (`FAM_HASH`, Merker
  `"familie"`: Mitteilungen + 📡, kein Coach, kein „eigenes Gerät“; Wortlaut nur beim Nutzer). Zahnrad: gestrichelter Kasten „📡 Nur für dich:
  Live von FuPa“ (`liveKasten`, `.livekasten`), Haupt-Haken „Live-Mitteilungen an“ (`fussball_v1_livean`; aus → „· live“-Auswahl geht nicht
  zum Worker), Seniors 1–3 + Roude Léiw mit Ticker/Halbzeit/Tor/Endstand, Auswahl unter `"Seniors 1 · live"` (`LIVE_ZUSATZ`). Abruf
  (`tools/mitteilungen.mjs`, `LIVE_TEAM`): bei `FUPA.api` false Live-Kandidaten mit `reiter: ["… · live"]`, Titel „📡 Seniors 1“, ids
  `lticker:`/`lhalbzeit:`/`ende-live:` (Nati `lnticker:`/`lnhalbzeit:`/`nende-live:`) — der FLF-Endstand `ende:` bleibt für alle (bei ihm
  kommt der Endstand also zweimal, vom Nutzer so gewollt). **Worker:** `liveGewollt(abos, c)` — FuPa nur, wenn ein Abo für den Kandidaten
  eine Live-Art gewählt hat; `slugZu(anstoss, kurz)` sucht jetzt auch `mr1`/`mr2` (live_slug-Schlüssel `mr1|<anstoss>`). `reserveHolen`
  bleibt aus. Tests (fussball.mjs 400): ohne Abo 0 FuPa-Anfragen, Suche mr1, nur ans „· live“-Abo, eigene Endstand-id; Gegenproben.
  Browser: Kasten mit Familien- und eigenem Code, nicht mit Tester-Code, Auswahl/Haupt-Haken richtig zum Worker. **Worker neu einfügen nötig.**
- **Kasten „Letztes Spiel“ oben** (vom Nutzer, 30.10.2026, Fassung 30.10. neu r, `letztesHtml`): nach dem Spiel bis zum Vortag des nächsten
  (Heute-/Morgen-Kasten übernimmt), höchstens 7 Tage. **Seniors 1–3:** „Letztes Spiel · Endstand“, Datum + Spieltag, Ergebnis groß in Grün
  (`.letztes .gross`), darunter Klasse und „jetzt n. Platz“ (kein Sieg/Niederlage — vom Nutzer: sieht man am Ergebnis), nur mit FLF-Ergebnis,
  keine Trainer-Spiele. **Jugend:** „Letztes Spiel“ (bis neu w „Letzter Spieltag“, vom Nutzer vereinheitlicht, auch Bambinis) mit Koeppi (ball-faust), „Super gemacht“ + Spruch (`nachDemSpiel`), Spiel klein wie in
  der Liste (`spielZeile`; U7/U9/U11 „gespielt“), Bambinis ohne Gegnerzeile („Mini-Spieltag in Wormeldange mit …“, `ortKurz`), nächstes Spiel.
  Der grüne Koeppi-Streifen in „Unsere Ergebnisse“ ist dafür weg, das Spiel steht dort wieder normal. Browser mit gestellter Uhr (Seniors 1/3,
  MIN 1, PUP 2, BAM 1, keine Fehler).
  **Neu w** (vom Nutzer): Hinweis „Phase … ist beendet“ (Platz, Auf-/Abstieg, neue Klasse fehlt) wieder ganz oben, über Heute-/Morgen-/Letztes-Kasten.
  **Neu v** (vom Nutzer): bei der Jugend steht beim nächsten Spiel auch der Platz („📍 …“ in neuer Zeile), wie schon bei den Bambinis. Das gespielte Spiel bleibt ohne Platz (Stadion nur bei kommenden Spielen); Bambinis haben ihn, weil dort der Gegner fehlt.
  **Neu u** (vom Nutzer bemerkt): Seniors haben keinen „Morgen Spieltag!“-Kasten (nur Kinder) — „Letztes Spiel“ verschwand am Vortag trotzdem, dann stand dort nichts. Jetzt bleibt er bei den Seniors bis zum Heute-Kasten; Kinder unverändert. Browser mit gestellter Uhr, Gegenprobe.
  **31.10. neu h** (vom Nutzer: nach dem Spiel gegen Mondercange stand noch Bettemburg da): Seniors nehmen das zuletzt gespielte Spiel auch
  ohne FLF-Ergebnis („Ergebnis folgt“, „–:–“, „Ergebnis kommt, sobald die FLF es einträgt.“, ohne Platz, RTL-Knopf schon da) — ohne Ergebnis nur
  bis 48 h nach Anpfiff (verlegte Spiele behalten bei der FLF das alte Datum), danach wieder das letzte mit Ergebnis. Browser mit gestellter Uhr.
  **Neu s** (vom Nutzer): Platz erst, wenn die FLF-Tabelle nachgezogen ist (`tabelleFertig` in der App, gleiche Regel wie die Mitteilung „Tabelle“), sonst nur die Klasse; Bambinis mit vollem Platz „📍 Am Ga (Wormeldange, synth.)“ statt nur Ort. Browser: Tabelle hinkt → ohne Platz.
- **Events des Vereins in „Unsere Woche“** (vom Nutzer, 31.10.2026, Fassung 31.10. neu a; Idee des Jugendkoordinators, Präsident einverstanden —
  der Verein hat die Rechte bei Clubee; Plan in IDEEN.md). `tools/vereins-events.mjs`: Startseite www.fckoeppchen.lu (Clubee) → Menü „Events“
  (`eventMenue`, Kinder-Liste im eingebetteten Menü-JSON), je Seite **Datum = spätestes Datum im Text** (`eventDatum`: 19.06.2027, 12/9/2026,
  „24. Oktober 2026“, „1er décembre 2026“, de/lb/fr/en; nur bis 2 Jahre voraus, ohne Jahr → null) und **erstes Bild ≥ 600 px** (kleinere sind
  Sponsoren) → `bilder/events/<name>.jpg` 192×192 per ImageMagick `convert` (Workflow installiert es, falls es fehlt; ohne → Vereinslogo),
  ungenutzte Bilder weg (`.gitkeep` bleibt). **Einmal am Tag** (`eventsFaellig`: 7-Uhr-Stunde oder noch nichts da; `EVENTS=1` erzwingt), Fehler
  → alter Stand. `D.events = {liste: [{t, url, tag, bild}]}`. **App** (`eventsWoche`, `eventsSpaeter`, `eventBis`, `evZeile`, `evKasten`): Event
  dieser Woche (ab heute) an seinem Tag zwischen den Spielen mit Schild „Event des Vereins“, auch an einem Tag ohne Spiel; Kopf „… · 1 Event“;
  unten Kasten „Nächste Events des Vereins“ (nach Datum, ohne Datum zuletzt) mit „📅 Fr., 4.12.2026“ und **„· in n Tagen“ nur bis 30 Tage**
  („morgen“/„heute“); keins → „Im Moment sind keine Events geplant.“ Vergangene weg. Link „Mehr auf fckoeppchen.lu ›“ direkt auf die Seite.
  Datenschutz-Hinweis nennt die Homepage. Weg B (Clubee-Kalender „Evenementer“, füllt der Präsident) noch offen → dann sauberes Datum, ggf.
  Mitteilungen. Tests (fussball.mjs 420) mit Gegenprobe; Browser mit gestellter Uhr (31.10., 2.12., 4.12., 20.11.).
  **Weg B dazu (Fassung 31.10. neu c, vom Nutzer):** der Präsident hat ein Test-Event in den Clubee-Kalender gesetzt. Der Abruf liest die
  Kalender-Seite (`kalenderAdresse`: Menüpunkt mit system_page „calendar“, sonst `kalenner-57201v4`), nimmt die Einträge mit `"type":"event"`
  (`kalenderIds`; Trainings sind "training"), je Event `/events/<id>` mit schema.org-JSON (`kalenderEvent`: Titel, Start/Ende, Ort, Text; dazu
  `cancelled` und `picture` aus Clubees Objekt). **Clubee schreibt die Ortszeit mit „+00:00“** — Uhrzeit wird so genommen, wie sie dasteht (17:00,
  nicht 18:00). **Zusammenführen** (`zusammenfuehren`) nur bei gleichem Tag UND (Text großteils gleich `textGleich` ODER Titel mit gemeinsamem
  Wortstück ≥ 5 Buchstaben ohne Vereinsnamen `titelGleich`) — vom Nutzer: im Zweifel getrennt (lieber doppelt als eins unsichtbar). Zusammengelegt:
  Titel/Datum/Uhrzeit/Ort aus dem Kalender, Link und Bild von der Seite; nur Kalender: Link auf /events/<id>, Bild aus dem Kalender; nur Seite: wie
  bisher. App: „📅 Fr., 4.12.2026 · 17:00–21:00“, darunter „📍 Ort“, in der Woche Schild + Uhrzeit, nach Uhrzeit sortiert, abgesagt rot (zählt nicht
  im Kopf). Offen: die Kalender-Seite zeigt unter „Events“ vielleicht nur die nächsten paar („Méi uweisen“) — prüfen, wenn mehr eingetragen sind.
  Tests (431) mit Gegenprobe; Browser mit gestellter Uhr.
- **Tabelle: eine einzige Regel** (vom Nutzer, 31.10.2026, Fassung 31.10. neu e; **ersetzt** „Tabelle erst, wenn ganz nachgezogen“, „nach
  Spieltag komplett“, `tabelleFertig` und die id mit Spieltag): Mitteilung „Tabelle“ **immer, wenn sich in der FLF-Tabelle bei uns etwas ändert —
  Platz, Punkte oder Spielzahl** (U13/U15/Seniors gleich). Anlass: Seniors 3 bekam „5. Platz“, obwohl Christnach am 2.11. per Forfait (im Voraus
  gewertet, zählt erst ab dem Datum) vorbeizieht — die vielen Sonderregeln wurden unübersichtlich. Gezählt 22.–31.10.: 13 Tabellenänderungen
  bei den Seniors, davon 6 mit Änderung bei uns. Text „Koeppchen II jetzt 6. Platz (vorher 5.) · 10 Punkte aus 6 Spielen“ („vorher“ nur bei
  anderem Platz). id `tabelle:<Klasse>:<Team>:<Spiele>:<Punkte>:<Platz>:<Tag>`. **Nachts (23–7 Uhr) `ab` = 7:00**; eine weitere Änderung in
  derselben Nacht ersetzt die wartende und behält deren `basis` (Stand vom Abend); zurück auf genau diesen Stand → nichts. „Spieltag komplett“
  bleibt wie es war (ein im Voraus gewertetes Forfait mit späterem Datum hat sein Ergebnis → zählt, vom Nutzer). App: „Letztes Spiel“ zeigt den
  Platz immer aus der aktuellen FLF-Tabelle (ohne Prüfung). Tests (436) mit Gegenprobe (ohne Nachtregel 3 rot). **Ausnahme seit 14.11.2026** (vom Nutzer gemeldet: MIN 1 bekam vor dem ersten Phase-2-Spiel „5. Platz“, dann „3. Platz · 0 Punkte aus 0 Spielen“ — die FLF ordnet Mannschaften ohne Spiel beliebig ein): **keine Tabellen-Mitteilung, solange unsere Zeile 0 Spiele hat** (`r.sp > 0` beim Anlegen; eine nachts wartende wird trotzdem ersetzt/verworfen). Test mit Gegenprobe.
- **RTL Live Arena: Link „Live-Video · RTL“** (vom Nutzer, 31.10.2026, Fassung 31.10. neu f; Prüfung und Bauplan in IDEEN.md): RTL überträgt die
  Seniors 1 (Éierepromotioun) als Video, live und danach als ganzes Spiel (9 von 10 Saisonspielen abrufbar). **Nur Link** auf die Spielseite
  `play.rtl.lu/live-arena/<id>` (seit neu g, vom Nutzer: `www.rtl.lu/live-arena/match?m=<id>` zeigte nur ein Standbild, erst Play öffnete diese Seite) — das Video in der App abzuspielen ginge technisch (offene HLS-Adresse), braucht aber RTLs Okay. Knöpfe
  (rot wie RTL, `.rtlbtn`, `rtlKnopf`) **nur** im „Heute“-Kasten („📺 Live-Video ab Anpfiff · RTL“ / ab Anpfiff „🔴 Live-Video · RTL“) und im Kasten
  „Letztes Spiel“ („▶ Ganzes Spiel ansehen · RTL“); keine Replay-Knöpfe in der Ergebnisliste (vom Nutzer: „keiner geht so weit zurück“).
  `tools/rtl.mjs`: RTL-Schnittstelle `api-gate.rtl.lu/sport/v4/` (für RTLs eigene Seite), Wettbewerbe der Saison (Liga + Coupe de Luxembourg),
  gemerkt in `D.rtl.wettbewerbe`; je Wettbewerb aktuelle + vorige Runde, Koeppchen-Spiele mit `has_video` → über den Tag einem FLF-Spiel der
  Seniors 1 zugeordnet (nur unsere Spiele, bei zwei Treffern am Tag keins) → `D.rtl.spiele` (FLF-Id → RTL-Id, 30 Tage). Gefragt beim ersten Mal,
  um 7 Uhr und an Tagen ±1 um ein Spiel der Seniors 1; Fehler → alter Stand. Datenschutz-Hinweis nennt den Knopf. Tests (440) mit Gegenprobe;
  Browser mit gestellter Uhr (vor/nach Anpfiff, Letztes Spiel, Seniors 2 ohne Knopf).
  **Pokal immer mitsuchen** (7.11.2026, vom Nutzer bemerkt: Rodange – Koeppchen im Pokal ohne Knopf, RTL hatte das Video): gemerkt war nur
  die Liga, und weil die immer etwas fand, wurde der Pokal nie durchsucht. Jetzt merkt `D.rtl` auch `saison` und `pokal` (Id der Coupe de
  Luxembourg) und fragt den Pokal bei jedem Lauf mit (2 Abfragen mehr); neue RTL-Saison → alles neu suchen. Test mit nachgebauter RTL, Gegenprobe.
- **Reiter Seniors 1 brach ab** (7.11.2026, Fassung 7.11. neu b, vom Nutzer gemeldet): `letztesHtml` rief bei einem Pokalspiel `art(sp)` auf,
  das es nur in `renderInnen` gibt → ReferenceError, ganzer Reiter leer. Jetzt steht dort der Klassenname („Coupe de Luxembourg - 1/16 de Finale“).
  Browser: alle Reiter durchgeklickt, keine Fehler. Die FLF hat für Verlängerung/Elfmeterschießen kein Feld (am 7.11. geprüft: 1:1 als Endstand).
- **Pokal: Verlängerung und Elfmeterschießen** (vom Nutzer, 7.11.2026, Fassung 7.11. neu c; Rodange – Koeppchen 3:3 n. V., 5:4 i. E.):
  Die FLF trägt im Pokal zuerst den **Stand nach 90 Minuten** ein (`homeScore`, hier 1:1) und reicht das Endergebnis später nach
  (`finalHomeScore` + `finalScoreComment` „a.p. 2 - 0“ = nach Verlängerung, „t.a.b. 8 - 7“ = Elfmeter **mitgezählt**). 2025-26 und 2026-27: kein
  einziges Pokal-Unentschieden als Endergebnis, 24 Spiele mit a.p./t.a.b. **FLF-Mitteilung** (`tools/mitteilungen.mjs`, `pokalOffen`, `fertig`):
  Pokal + Gleichstand ohne Bemerkung = noch nicht fertig → kein Endstand; mit Endergebnis Endstand id `ende:<id>:final` (eigene id, kommt also auch,
  wenn der 90-min-Stand schon raus war — so bei 13611) und Zusatz „· nach Verlängerung“ / „· nach Elfmeterschießen (Elfmeter mitgezählt)“. Liga
  unverändert. Live-Kandidat bleibt, solange `!fertig` (FLF-1:1 während der Verlängerung beendet den Ticker nicht), mit `pokal: true`.
  **FuPa (📡, Worker `liveEreignisse`):** Pokal + POST bei Gleichstand ohne Elfmetertor → statt Endstand „· Verlängerung“ („1:1 nach 90 Minuten – es geht
  in die Verlängerung“, id `<ende>:nv`) bzw. nach einem Tor nach der 90. oder > 2 h 10 nach Anpfiff „· Elfmeter“ (Minute geht nicht: nach POST schickt FuPa keinen live-Block, am 7.11. nachgesehen) (id `<ende>:elfer`); Endstand nach dem
  Elfmeterschießen getrennt: „3:3 nach Verlängerung · im Elfmeterschießen 5:4“ (`toreRoh.elf` = subtype `penalty_shootout` oder Minute > 120).
  Tore im Elfmeterschießen kommen weiter einzeln (vom Nutzer gewollt). **App:** „Letztes Spiel“ bei offenem Pokal-Gleichstand Schild „nach 90 Minuten“
  und „Stand nach 90 Minuten. Das Spiel ging in die Verlängerung. Der Endstand wird nachgereicht, sobald die FLF ihn einträgt.“; mit Endergebnis
  „nach Verlängerung“/„nach Elfmeterschießen“ (neu e, vom Nutzer: ohne „Elfmeter mitgezählt“), auch in „Unsere Ergebnisse“ und (neu d) in „Unsere Woche“ („nach 90 Min., Endstand folgt“ fett). Tests (495) mit Gegenprobe (8 rot). **Worker neu einfügen nötig.**
- **Straße des Platzes bei Auswärtsspielen** (vom Nutzer, 7.11.2026, Fassung 7.11. neu f; Anlass urb.lu): die FLF führt öffentlich alle
  Sportanlagen mit Straße/Hausnummer (`sportComplexes{ id houseNumber street }`, `sportFields{ id name sportComplex{ id } }`; Schiedsrichter
  `refereeInformation` und Trainer `coaches` gibt es nur angemeldet → UNAUTHORIZED, am 7.11. geprüft). `tools/fussball.mjs`: `adressenAus` → `D.adressen`
  = {Platzname (= sp.ort): „9, Rue Jos. Moscardo“} nur für Plätze unserer Spiele, mehrdeutige Namen weg; `strasse()` macht die Großbuchstaben lesbar
  (de/du/la/l'… klein). Abfrage nur, wenn ein Platz noch keine Adresse hat, und um 7 Uhr; Fehler → alter Stand. Am 7.11.: 52 von 52 Plätzen.
  App: `adresseZeile` klein und grau unter dem 📍 **nur im Heute-/Morgen-Kasten und nur auswärts** (vom Nutzer: nicht zu viel Text, Listen unverändert).
  Bekannte Schreibfehler der FLF, die Google nicht findet, berichtigt `STRASSE_FEHLER` in `strasse()` (3.12.2026, vom Nutzer: Berbourg „Schullstrooss“ → „Schoulstrooss“). Ort/Postleitzahl liefert die FLF so nicht (steht meist im Platznamen). Tests (498) mit Gegenprobe; Browser mit gestellter Uhr (Pétange, Rosport, Heimspiel ohne).
- **Knopf „🧭 Weg zum Platz“** (vom Nutzer, 7.11.2026, Fassung 7.11. neu h; Entwurf auf Branch `entwurf-weg`; Adresse seit neu h mit PLZ und Ort aus der FLF-Ortsliste `cities{ id name postalCode }` über `cityId` der Anlage, alle 231 Plätze geprüft): unter der Straße im Heute-/Morgen-Kasten
  (nur auswärts, nur mit Adresse) ein grüner Knopf → Google Maps (`wegUrl`: seit 8.11. neu e `google.com/maps/dir/?api=1&destination=` — vom Nutzer, am iPhone kam mit `maps/search` eine Trefferliste statt der Route; Platzname ohne Klammer, Straße, Ort aus
  der Klammer ohne „synth.“). Öffnet die Google-Maps-App, sonst die Webseite. Datenschutz-Hinweis nennt den Knopf. **Klasse `wegk`, nicht `weg`**: `#leiste.weg` ist die weggeschobene Reiterleiste, `.weg` machte sie in neu h zur runden Pille (neu i behoben). Abruf: Hausnummer nicht doppelt, wenn die
  FLF sie schon in der Straße hat (Mensdorf „33, 33, …“). 5 von 52 Plätzen ohne Ort in der Klammer (Cents, Fr. Trausch, Munsbach, Ralingen, Hollerich) —
  Suche über Name + Straße. Ortsnamen lesbar (`ortName`: „Esch-sur-alzette“ → „Esch-sur-Alzette“, Klammer weg), „B.P.“ (Postfach) in Hausnummer/Straße weg. OSM-Prüfung (Nominatim, 155 Adressen): 142 im richtigen Ort, 4 Nachbarort, 9 nicht gefunden (FLF-Abkürzungen wie „Rue Jos. Moscardo“). Früher (20.10.) als „Gimmick“ verworfen, weil es nur den Platznamen gab.
- **Wetter zum Anpfiff** (vom Nutzer, 8.11.2026, Fassung 8.11. neu a; Varianten als Muster gezeigt, gewählt: **A, eine Zeile, mittig** unter der
  Anstoßzeit — „Anstoß“ steht mittig, `.heute .wann{text-align:center}`): im Heute- und Morgen-Kasten aller Mannschaften „🌧️ 7 °C · Regen möglich ·
  💨 Wind 20 km/h“ (`wetterText`, `wetterZeile`; Wind erst ab 20 km/h, Regen/Schnee ab 30 %, „wahrscheinlich“ ab 60 %, nachts 🌙/„klar“). Daten:
  **Open-Meteo** (frei, ohne Schlüssel) über den Abruf, nicht vom Handy (`tools/wetter.mjs`: `wetterSpiele` = heute/morgen, Uhrzeit fest, Adresse
  bekannt, nicht abgesagt; Ort aus PLZ + Ort der Adresse, Koordinaten über die Ortssuche von Open-Meteo, gemerkt in `D.wetterOrte`; Wert zur
  Anstoßstunde, gerundet gegen Commit-Flut) → `D.wetter[Spiel-Id] = {c, t, r, w}`. Fehler → alter Stand. Datenschutz-Hinweis nennt Open-Meteo. Hosts
  `api.open-meteo.com`, `geocoding-api.open-meteo.com` in der Umgebung freigegeben. Offene Uhrzeit → kein Wetter. Tests mit nachgebauter Open-Meteo, Gegenprobe.
- **Kalender im Reiter Jugendkommission** (vom Nutzer, 8.11.2026): **neu b** — `alleKalender` sortiert Seniors 1, 2, 3, dann U15, U13, U11, U9, U7
  (`KAL_REIHE`), am Ende „Events des Vereins“ (nur mit Events mit Datum); `tools/fussball.mjs` `icsEvents` → `kalender/events.ics` (immer geschrieben,
  auch leer; mit Uhrzeit Termin in Ortszeit, sonst ganztägig, ohne Datum nicht, abgesagt `STATUS:CANCELLED`, UID aus Adresse + Tag). Bestehende Abos
  unverändert. **Neu c** (Vorbild urb.lu): Überschrift „📅 Spiele in deinem Kalender abonnieren“, Text „Tipp an, was dich interessiert. Dein Kalender
  (iPhone, Android, Outlook, Google) bleibt dann von selbst auf dem neuesten Stand: neue Spiele, verlegte Anstoßzeiten und Ergebnisse.“ (`.kalintro`),
  Kasten über dem Video. **Verworfen** (vom Nutzer): ein Kalender nach eigener Auswahl wie bei urb.lu (ginge über den Worker als Mischer).
  Zwei Karten-Knöpfe (Google + Apple) liegen fertig auf Branch `entwurf-karten`, falls „Weg zum Platz“ am iPhone nicht gut aufgeht.
- **„Morgen Spieltag!“ auch bei den Seniors** (vom Nutzer, 8.11.2026, Fassung 8.11. neu d; Entwurf auf Branch `entwurf-morgen`): Morgen-Kasten für alle Mannschaften (`morgenHtml(…, koeppi)`), bei den Seniors ohne Koeppi/Trinkflasche, mit Motto; Anstoß, Wetter, Platz, Adresse, „Weg zum Platz“. „Letztes Spiel“ verschwindet jetzt bei allen am Vortag (ersetzt „neu u“). Mitteilungen unverändert: Seniors „Heute Spiel“ am Spieltag, Kinder „Morgen Spiel“ am Vorabend. Form seit neu f (vom Nutzer) auch im Morgen-Kasten der Seniors (gleiche Regel wie im Heute-Kasten). Browser mit echten Daten (Seniors 2 vor Bissen).
- **„Morgen Spieltag!“ auch bei Roude Léiw** (vom Nutzer, 12.11.2026, Fassung 12.11. neu a): `natiHtml` zeigt am Vortag `morgenHtml(…, koeppi false, form false, motto false)` — Anstoß, Gegner, Stadion; ohne Koeppi, Motto, Wetter (keine Adresse), Weg-Knopf. Browser mit echten Daten (Estland 13.11.).
- **Form im Heute-Kasten der Seniors** (vom Nutzer, 7.11.2026, Fassung 7.11. neu g; nach urb.lu; Entwurf auf Branch `entwurf-form`, Go vom Nutzer am selben Abend → main):
  `formHtml` — beide Mannschaften, letzte 5 Spiele mit Ergebnis vor diesem Spiel (S grün, U grau, N schwarz — seit 20.11. neu e wie die Spiellisten, vorher rot; neuestes rechts), aus allen Klassen in
  unseren Daten außer Freundschaftsspielen, Gegner über den Namen (Pokal-Nummer weicht ab); Pokal-Gleichstand ohne Endergebnis zählt nicht; unter 2
  Spielen keine Zeile. Nur Seniors (Verein: bei Kindern keine Ergebnisse hervorheben), nicht bei Trainer- und Freundschaftsspielen. **Pokalgegner aus
  anderer Liga** (`tools/fussball.mjs`, `gegnerForm`): für Pokalspiele der Seniors in den nächsten 3 Tagen, deren Gegner in keiner unserer Ligaklassen
  steht (Name), holt der Abruf einmal die Spiele seines Vereins (`clubId1`, gleiche Altersklasse) → `D.gegnerForm[Spiel-Id]`, gemerkt, um 7 Uhr neu.
  Elfmeterschießen zählt als S/N (FLF-Endergebnis mit Elfmetern; vom Nutzer so bestätigt). Tests (499) mit Gegenproben; Browser mit gestellter Uhr.
- **Mitteilung „Neues Event“** (vom Nutzer, 1.11.2026, Fassung 1.11. neu b): Art `event` unter „Unsere Woche“ im Zahnrad (Woche hat jetzt zwei
  Haken: „Neue Woche (montags 10 Uhr)“, „Neues Event des Vereins“; beim Anhaken beide an, bestehende Woche-Auswahl muss ihn selbst anhaken).
  `tools/mitteilungen.mjs`: nur wenn ein Event **dazukommt** — neu = weder Adresse noch Tag standen in `alt.events.liste` (Kalender-Event, das
  später mit einer Seite zusammengelegt wird, wechselt die Adresse am selben Tag); weggefallen/geändert/abgesagt/vergangen → nichts, erster Lauf
  ohne alte Liste → nichts. Titel „Neues Event“, Text Titel / „Fr., 4.12.2026 · 17:00–21:00“ / „📍 Ort“, id `event:<url>`, nachts ab 7:00.
  Worker: `event` in `MITT_ARTEN` (sonst fällt der Haken bei `?push=wahl` weg). Tests (450) mit Gegenprobe, Zahnrad im Browser. **Worker neu einfügen nötig.**
  **Nächste Ausgabe** (vom Nutzer, 6.11.2026; Oktoberfest: 8. Ausgabe 24.10.2026, dieselbe Seite danach auf den 2.10.2027 umgeschrieben —
  kam nicht als neu): stand die Adresse vorher nur mit vergangenem Tag in der Liste und hat jetzt einen späteren, ist es ein neues Event,
  id `event:<url>:<Tag>`. Ein noch kommendes Event, das verschoben wird, bleibt „geändert“ (nichts). Tests (480) mit Gegenprobe.
- **Verlängerung im Pokal** (7.11.2026, Rodange – Koeppchen): FuPa meldete nach 90 min POST 1:1, der Worker schickte „Endstand“ und fragte
  danach nie mehr — Tore der Verlängerung und der wirkliche Endstand fehlten. Jetzt fragt er nach dem Endstand noch 75 min weiter (`NACH_ENDE_MS`,
  im 180-min-Fenster), ein anderer Endstand geht mit id `<ende>:<h>-<a>` noch einmal raus (`liveEreignisse(…, endeText)` mit dem Text aus
  `gemeldet`). Test mit Gegenprobe. **Worker neu einfügen nötig.**
- **Pokal: Heute-Kasten/Widget 3½ h statt 3 h** (vom Nutzer, 14.11.2026, Fassung 14.11. neu a): `istVorbei` gibt Pokalspielen (`typ` CUP)
  3½ h ab Anpfiff — mit Verlängerung und Elfmeterschießen ~2 h 45, 3 h ließen kaum Puffer. Gilt auch fürs Rutschen in die Ergebnisse. Test mit Gegenprobe.
- **Vereinslogos** (vom Nutzer, 18.11.2026, Fassung 18.11. neu a; Muster vorher gezeigt): das Extranet liefert je **Verein** (nicht je Mannschaft)
  ein SVG unter `/api/export/clublogo/<clubId1>` (gefunden im Angular-Code, `fileService.getLogo`). `tools/logos.mjs`: `vereineAus` sammelt
  Mannschaft → Verein aus allen geholten FLF-Spielen (Vereinsspiele, alle Klassen, BGL), `logosHolen` holt nur fehlende, rechnet mit
  `rsvg-convert` auf höchstens 128×128 PNG um (`bilder/logos/<Verein>.png`, ~10–20 KB; Workflow installiert librsvg2-bin), `D.logos` =
  {Mannschaft: Verein}. Logos werden **nie neu geholt** (ändert ein Verein sein Logo: Datei löschen). Fehler → ohne Logo; leeres PNG (< 600 Byte)
  zählt als Fehler. Swift Hesperange hat „data:img/png“ statt „data:image/png“ im SVG → wird beim Holen repariert. ENT: Logo des ersten Vereins.
  Unser Verein: `LOGO` der App (ist dasselbe Logo). **App:** groß (64 px, `.lgg`) im Heute-/Morgen-Kasten und „Letztes Spiel“ (Seniors und
  Kinder, `spielZeile(…, true)`), **nur wenn beide Seiten eins haben** (`beideLogos` — Trainer-Spiele, Bambini), klein (20 px, `.lgk`) in jeder
  Tabelle (fehlt eins: Platzhalter), 16 px in der Form-Zeile. **Nicht** in Spiellisten (auch nicht BGL-Spieltage; vom Nutzer). **Roude Léiw ohne**
  (`logos` false in heuteHtml/morgenHtml/tabelleHtml: FuPa-Nummern könnten zufällig FLF-Nummern treffen), BGL-Tabelle nur bei Quelle FLF.
  **Neu b** (vom Nutzer: bei zweizeiligem Namen stand das Logo höher): `.m:has(.lgg)` richtet oben aus, Ergebnis auf Höhe der Logo-Mitte.
  Erster Lauf: 97 Vereine, 400 Mannschaften, 1,4 MB. Tests (515) mit Gegenprobe; Browser bei 390 px (Seniors 1, MIN 1, SCO, BGL, Roude Léiw).
- **U7/U9/U11: kein „verlegt“ mehr in „Alle Spiele der Klasse“** (vom Nutzer gemeldet, 19.11.2026, Fassung 19.11. neu a): dort stand „gespielt“ und
  darunter „noch nicht gespielt (verlegt)“, weil `offenMeta` fehlendes Ergebnis + Termin > 3 Tage vorbei als verlegt las — in Klassen ohne Ergebnisse
  fehlt es immer, und viele Vereine melden den Spielbericht nicht. `offenMeta(…, ohneErg)` (`k.ergebnisse === false`): vorbei = gespielt. Browser PUP 1:
  vorher 19× „verlegt“, jetzt 0; SCO/Seniors unverändert.
- **Neue Ansicht: Auswahl oben, Leiste unten — hinter Schalter** (vom Nutzer, 19.11.2026, Fassung 19.11. neu b; Bauplan in `IDEEN.md`
  „Neue Ansicht“). `NEUE_ANSICHT` (false) — bis dahin nur Geräte mit Merker `fussball_v1_mtest` „pro“ oder „test“ (`neuAn`); „Mehr → Alte Ansicht“
  (`fussball_v1_altansicht`) und in der Fußzeile „Neue Ansicht testen“ zurück. `body[data-neu]` blendet `#leiste`, Zahnrad und 📋 aus; `#nv` (Auswahl
  „Mannschaft · SCO ▾“ bzw. Titel), `#unten` (Woche · Spiele · Liga · Früher/Team · Mehr, roter Punkt bei Spiel heute/morgen), `#sheet` (Auswahl / Mehr,
  `SHEET`). Zustand `ST.knopf` (spiele|liga|vier), `ST.mann` (zuletzt gewählte Mannschaft). `renderInnen` baut die Teile getrennt (`h` Spiele, `tab`,
  `erg`, `alleSp`, `frueher`): alte Ansicht alles untereinander wie vorher; neu je Knopf. Liga: Kinder Tabelle + alle Spieltage aufgeklappt,
  Seniors Tabelle + `spieltagBlaettern` (‹ ›, `SPIELTAG`, Start `aktuellerSpieltag`). Früher aufgeklappt. **Team** (Seniors, `teamHtml`): Saison in Zahlen,
  Tabellenverlauf (SVG, `saisonStats` — selbst gerechnet), Kader/Spieler-Statistik (`FUPA_KADER`/`FUPA_STATISTIK`, FuPa-Widgets je Mannschaft; Seniors 1 seit 19.11. neu d/e, Seniors 2/3 seit 20.11. neu g; seit 20.11. neu a am Ende, Statistik über Kader, beide zuklappbar, offen bleibt offen über `FUPA_AUF`, gemerkt beim Tippen auf summary; nach 5 min ohne Tippen/Scrollen oder ≥ 5 min im Hintergrund wieder zu, `fupaZuklappen`, neu b). **Neu c** (vom Nutzer): Mannschaft wechseln (Auswahl oben oder Tippen in der Woche) → immer Knopf „Spiele“, **Neu f/g** (vom Nutzer): Mannschafts-Auswahl als Pille rechts neben „FC Koeppchen“ (ohne „Mannschaft ·“), graue Unterzeile `#sub` bleibt (einzeilig, sonst „…“); bei Mitteilungen/Coach/Jugendkommission rechts nichts.
  Heim/Auswärts, Rekorde, Vergleich Vorsaison (`vorjahrPunkte`), Pokal. **Direkter Vergleich** (`duelle`, `vergleichHtml`; seit 20.11. neu d nur die letzten 2, Farben wie die Spiellisten grün/grau/schwarz, vom Nutzer) unter der Form im
  Heute-/Morgen-Kasten, nur neue Ansicht. Daten: `D.historie` (tools/fussball.mjs `historieAus`, Seniors der zwei Vorsaisons, um 7 Uhr). Kinder:
  ~~`einladungHtml` „Unsere Erste spielt!“~~ seit 20.11. neu f raus (vom Nutzer: interessiert die Eltern nicht). BGL/Roude Léiw/Jugendkommission: ganze Seite, Leiste „Mehr“.
  Tests (522) mit Gegenprobe; Browser bei 390 px mit und ohne Code (ohne Code unverändert), Alte Ansicht hin und zurück, keine Fehler.
  **Neu c** (Bildschirmfoto vom Nutzer, installierte App): der Home-Balken lag über den Beschriftungen — iOS meldet ohne viewport-fit=cover keinen
  Sicherheitsabstand (env = 0), legt die Seite unten aber trotzdem darunter. In der installierten App (`body[data-app]`, `istApp`) 30 px Abstand unten;
  Symbole in fester Höhe (☰ bei „Mehr“ stand höher als die Emojis). Am iPhone erneut prüfen.
- **Countdown „Nächstes Spiel“ + Computer-Kopf (Variante B)** (vom Nutzer, 20.11.2026, Fassung 20.11. neu h; nur neue Ansicht): `naechstesSpiel(v, now)` (Logik)
  — Spieltag und Tag danach nur „Letztes Spiel“, ab dem 2. Tag nach dem letzten Spiel (Sa → Mo, So → Di; letztes Spiel nach **Tag**, im Voraus gewertete
  Forfaits mit späterem Tag zählen nicht) bis 2 Tage vorher Kasten „Nächstes Spiel“ (`naechstesHtml`, Kopf hellgrün, `.naechstes`, groß „noch n Tage“,
  Datum + Anstoß, Logos, Platz, auswärts Adresse + „Weg zum Platz“; **kein** Wetter/Form/Vergleich — bleibt bei Morgen/Heute, vom Nutzer), darunter
  „Letztes Spiel“ (bei der Jugend ohne Zeile „Nächstes Spiel: …“, `letztesHtml(…, ohneNaechstes)`); Vortag Morgen, Spieltag Heute. Englische Woche So/Mi →
  kein Countdown. > 14 Tage (`COUNTDOWN_TAGE`) → nur Datum ohne Zähler. Listen „Nächste Spiele“/„Unsere Ergebnisse“ bleiben vollständig (vom Nutzer).
  **Computer** ab 900 px: dieselben Knöpfe oben im Kopf (`#kopftabs`, gleiches Markup wie `#unten`, Klick über `data-knopf`), Leiste unten weg, Kopf 1000 px
  breit; Handy unverändert. Tests (536) mit Gegenprobe (4 rot); Browser mit gestellter Uhr Sa–Sa für Seniors 1, MIN 1, PUP 1, auswärts (Fola), ohne Code
  unverändert, Computer 1280 px.
  **Neu i** (vom Nutzer): „Mehr → Kalender abonnieren“ springt zum ganzen Kasten samt Überschrift (Abstand um die Kopfhöhe), JK-Logo mit fester Größe (verschob beim Nachladen).
  **Neu j** (vom Nutzer): Mannschafts-Pille immer sichtbar, auch unter Mehr (Jugendkommission, Mitteilungen, Coach: zeigt die zuletzt gewählte Mannschaft); BGL/Roude Léiw ohne Knopf „Früher/Team“; **neu k** dort auch ohne Spiele/Liga (nur Woche · Mehr, zurück über die Pille). **Neu l:** Platz, Adresse und Weg-Knopf im Countdown mittig, Adresse/Weg-Knopf auch in Heute/Morgen ohne Einzug. **Neu m** (vom Nutzer): Pille mit festem grünem Ring im Koeppchen-Grün (`--accent`, leichtes Leuchten).
- **Auf-/Abstieg Seniors in den Tabellen** (vom Nutzer, 20.11.2026, Fassung 20.11. neu n; Quelle: FLF-Spielreglement Art. 4 „Descente et montée“,
  PDF vom Nutzer, Stand Juli 2025): `REGELN_SENIORS`/`tabellenZonen` (nur Tabelle, Saisonabschluss bleibt bei `zonen`) — **Promotion d'Honneur** 1.–2.
  hoch, 3.–4. Barrage gegen 13./14. der BGL Ligue, 13.–14. Barrage gegen die Zweiten der 1. Division, 15.–16. runter; **BGL Ligue** 13.–14. Barrage,
  15.–16. runter; nur bei 16 Mannschaften. Barrage hellgrün/hellrot (`--goodB`/`--badB`, `aufb`/`abb`). **Réserves nicht** (FLF legt die Regeln jedes
  Jahr neu fest, „publiées chaque année par le Conseil d'Administration“) — erst mit dem Rundschreiben. Tests (540) mit Gegenprobe.
- **Hinweis „Neu: aufgeräumt! ✨“** (vom Nutzer, 20.11.2026, Fassung 20.11. neu o): `neuHinweis()` oben in `main`, sobald die neue Ansicht an ist (`neuAn`, also jetzt
  schon bei eigenem/Tester-Code, später für alle), **nur wer die alte kannte** (`KANNTE_ALT`: beim Start schon Begrüßung gesehen oder Daten der App).
  **Genau einmal:** beim ersten Zeigen sofort gemerkt (`fussball_v1_neuhinweis`), steht in dieser Sitzung bis „Alles klar 👍“; beim nächsten Öffnen
  (Neustart oder ≥ 30 min im Hintergrund) weg. Ganz Neue (Begrüßung) bekommen ihn nie. DE/FR/EN wie die Begrüßung (`NH_TEXT`, `WLANG`), Pille
  leuchtet stärker, solange er steht (`body[data-neuhin]`). „Unten“/„Oben“ je nach Handy/Computer. Browser: Tester, Alles klar, neu, ohne Code, 1280 px.
- **Neue Ansicht für alle an** (vom Nutzer, 20.11.2026: „Go“, Fassung 20.11. neu p): `NEUE_ANSICHT = true`; `neuAn()` dann immer true (alter Merker
  `fussball_v1_altansicht` zählt nicht mehr, Menüpunkt „Alte Ansicht“ weg). **Zurück = false**, sonst nichts. Alte Ansicht erst nach ein paar ruhigen
  Tagen ausbauen (Claudes Vorschlag) — vorher den Nutzer fragen. Browser: alter Nutzer → neue Ansicht + Hinweis einmal, ganz neu → Begrüßung ohne Hinweis.
- **Fassung 20.11. neu q** (vom Nutzer): (1) Liga der Seniors öffnet beim Spieltag des letzten Spiels **bis jetzt** (`aktuellerSpieltag(k, now)`) — bei
  Seniors 3 sprang sie wegen der im Voraus gewerteten Larochette-Forfaits (Ergebnis bis Mai) auf den letzten Spieltag. (2) Kein Duell gefunden → Zeile
  „Direkter Vergleich: kein Duell in den letzten zwei Saisons“ statt nichts. Test mit Gegenprobe (541).
- **Fassung 20.11. neu r** (vom Nutzer, Muster vorher gezeigt): **Morgen-Kasten** (`morgenHtml`, Klasse `morgenk`) — Kopf = Datum („Samstag, 21. November“),
  im Kasten groß und grün „Morgen Spieltag! ⚽“ (`.mgross`, Bebas, `clamp(24px,8.4vw,34px)`, einzeilig bis 320 px), darunter kleiner fett „Anstoß 18:30“ (`.mzeit`).
  Anlass: „Anstoß 18:30“ groß las sich wie heute. Heute-Kasten unverändert. **Mehr → „Datenschutz / Kontakt“**, ebenso der Kopf des Abschnitts in der Fußzeile.
- **LALUX Indoor Cup automatisch** (vom Nutzer, 23.11.2026, Fassung 23.11. neu a): `tools/lalux.mjs` liest die PDFs der Seite
  www.flf.lu/lalux-indoor-84127v4 („2026-2027 LALUX MINIMES/POUSSINS/PUPILLES.pdf“; Mädchen und Kalender nicht) mit `pdftotext -bbox`.
  Je Runde („1er tour“, „2e tour“, „3e tour“, „Finale“) Gruppen in drei Spalten: Kopf „Groupe K (6)“, darunter Halle + Termin
  (`halleTermin`: „ROSPORT - 03/01 14.00“, auch ohne Strich, „13.12.“, ohne Uhrzeit → offen), darunter die Mannschaften (die erste ist
  Gastgeber → heim). Jahr aus „Tournois du weekend du …/2027“, sonst aus dem Dateinamen. Jedes Wort zur nächsten Gruppen-Mitte (lange Namen
  laufen über). Die späteren Runden stehen als leere Gerüste im selben PDF — sie füllen sich von selbst, sobald die FLF sie einträgt.
  Gruppe mit Koeppchen nicht lesbar → Fehler → alte Liste (`D.lalux`), Rest des Abrufs läuft. Am 23.11. alle 36 Gruppen der 1. Runde
  gelesen: U11 Gruppe K Rosport 13.12. 09:00, U9 Gruppe L Consdorf 13.12. 14:00, U13 Gruppe K Rosport 3.1. 14:00.
  `laluxDazu`: je Mannschaft der Altersklasse eine Klasse `lalux-<id>` (typ FM, ohne Ergebnisse) mit demselben Spiel (id `7<Datum><Kat>`) —
  die FLF meldet eine Mannschaft je Altersklasse, die Kinder werden jede Woche neu verteilt; meldet sie „… I/II“, nur dort. Name „MIN“/„POU“/
  „PUP“ (`lalux.mannschaften`, wie bei Coach „MIN 1+2“), Gegner „LALUX Indoor Cup · Gruppe K“, Schild „LALUX Indoor“ (`pillArt`, `artText`),
  darunter „1. Runde · mit …“ (`coachZusatz`). Kalender (Gruppen-Kalender einmal) „⚽ Koeppchen MIN · LALUX Indoor in Rosport“, 3 Stunden,
  Gruppe und Gegner in der Beschreibung. Mitteilung „MIN · Morgen Spiel“ („14:00 · LALUX Indoor Cup in Rosport (1. Runde, Gruppe K)“),
  kein „Neues Spiel“. Trainer-Turnier am selben Tag bleibt neben dem LALUX-Turnier stehen (vom Nutzer, 1.12.2026: der Verein teilt
  die Mannschaft auf; vorher „nur das der FLF“, und `gegnerPasst` hielt „Christmas Youth Cup“/„LALUX Indoor Cup“ wegen „Cup“ für gleich) — LALUX ist aus `coachDoppelt` ganz raus. Koeppi, Morgen-/Heute-Kasten,
  Woche, „Letztes Spiel“ ohne Sonderweg. Tests (548) mit Gegenproben; Browser mit gestellter Uhr (MIN 1, POU Vortag, PUP Spieltag, Woche, danach).
  **Spielplan je Gruppe** (vom Nutzer, 12.12.2026, Fassung 12.12. neu a): die FLF stellt je Runde eigene PDFs auf dieselbe Seite („Poussins - 1er Tour.pdf“,
  „Pupilles - 1er Tour.pdf“; je Gruppe ein Blatt mit Catégorie/Tour/Groupe/Date/Début/Hall/Durée und „Programme des matchs“). Der Abruf liest **alle**
  übrigen PDFs der Seite (außer Kalender, Anmeldungen, Reglement), erkannt am Inhalt (`programmAus`, `pdftotext -layout`, Spalten mit ≥ 2 Leerzeichen),
  nur Blätter mit Koeppchen, Mädchen nicht — neue Runden und die Minimes kommen so von selbst. `mitPlan` legt den Plan an die Gruppe aus dem Überblick
  (Altersklasse + Tag + Gruppe); steht eine Gruppe nur im Spielplan, kommt sie dazu. Blatt nicht lesbar → nur dieses fällt weg; fehlt ein PDF, bleibt
  der Plan aus `alt.lalux`. Am Spiel `sp.lalux.plan = {dauer, spiele: [[zeit, a, b]]}`. Résultat ist leer (Papierbogen) → keine Ergebnisse.
  **App:** Zeile mit Plan nur „1. Runde · Gruppe K“ (ohne „mit …“, vom Nutzer), darunter Knopf „⚽ Unsere 5 Spiele ›“ (`laluxKnopf`, in Nächste Spiele,
  Nächstes Spiel, Morgen, Heute) → Kasten mit unseren Spielen (Uhrzeit, Gegner, „je 12 Min.“) und darin „Ganzer Spielplan der Gruppe ▾“ (unsere fett).
  Offen gemerkt je Stelle und Spiel (`LX_OFFEN`, `LX_GANZ`), übersteht die Takte. Tests (559) mit Gegenprobe; Browser mit echten PDFs (POU, PUP, MIN ohne Plan).
  **Gruppe ohne Halle/Termin** (28.12.2026, vom Nutzer bemerkt: Minimes-Spielplan fehlte): in der U9-Übersicht stand die 2. Runde Gruppe D mit
  Koeppchen nur mit Mannschaften, ohne Halle/Datum → `gruppen` warf, und der ganze LALUX-Abruf blieb seit ~23.12. beim alten Stand (auch POU 2. Runde
  fehlte). Jetzt: Gruppe ohne jede Datumsangabe wird übersprungen (Log „Halle/Termin noch offen“), kommt von selbst, sobald die FLF sie füllt; steht
  irgendeine Zahl wie ein Termin drin, aber unlesbar, bleibt der Abbruch. Test mit Gegenprobe.
- **Zwei Spiele direkt hintereinander: Kästen oben mit Pfeilen** (vom Nutzer, 12.12.2026, Fassung 12.12. neu b; Bilderreihen vorher gezeigt; **nur Jugend**,
  Seniors nicht): jedes Spiel hat seinen eigenen Kasten (`kastenListe`): Vortag „Morgen“, Spieltag „Heute“ bis 3 h nach Anpfiff, danach „Letztes Spiel“
  (höchstens 7 Tage; weg am Vortag eines späteren Spiels — **außer** das kommt am selben oder nächsten Tag). Gelten zwei oder mehr gleichzeitig, steht oben
  **ein** Kasten mit „Spiel 1 von 2 ‹ ›“ (`.pager`, `KB_IDX` je Mannschaft und Lage), er öffnet beim Spiel, das dran ist (`kastenStart`: Heute, sonst Morgen,
  sonst das zuletzt gespielte); „Super gemacht“/Spruch je Spiel (`nachDemSpiel(…, festSp)`, `letztesHtml(…, festSp)`). Countdown „Nächstes Spiel“ bleibt
  darüber, wenn nur Letztes-Kästen blättern (vom Nutzer: zwei Kästen übereinander wie bisher). Normalfall (ein Spiel, Sa + Mi) unverändert — der Test
  prüft Wochenrhythmus und Sa/Mi Stunde für Stunde (nie mehr als ein Kasten), Sa+So, selber Tag, abgesagt, Seniors; Gegenproben. Browser mit gestellter
  Uhr (Sa-Turnier + So-LALUX, danach Spiel am Sa) und echten Daten vom 12.12. (MIN 1 Sa Liga + So Turnier, POU/PUP So zwei Turniere), keine Fehler.
  **Neu c** (vom Nutzer): LALUX-Kästen („Unsere 5 Spiele“, „Ganzer Spielplan“) gehen zu wie alles andere — beim Wechsel von Mannschaft oder Knopf
  unten (`lxZu`) und nach 5 min Ruhe/Hintergrund (`nachRuhe`); dort springen auch die Pfeile oben wieder aufs Spiel, das dran ist (`KB_IDX` leer).
  Browser mit laufender Uhr: nach 1 min noch offen, Liga → Spiele zu, nach 5 min 20 s zu und Pfeile zurück.
- **Turnierplan-Knopf (meinturnierplan.de)** (vom Nutzer, 11.12.2026, Fassung 11.12. neu a; Muster A/B/C gezeigt, gewählt A — B, die eingebettete Ansicht, „blöd in der Ansicht“, auch als eigener Bildschirm verworfen):
  der Verein plant eigene Turniere (Koeppchen Christmas Indoor Cup) auf meinturnierplan.de. `tools/turnierplan.mjs`: bei jedem Abruf die öffentliche Suche
  `/suche/koeppchen` (`turniereAus`: Titel, Tag(e), Altersklasse aus dem Wort im Titel Bambini/Pupille/Poussin/Minime/Scolaire), `turnierplanZu` ordnet
  jedes **Trainer-Spiel** (Coach, nicht abgesagt) unserer Mannschaften über Altersklasse + Tag zu → `D.turnierplan[Spiel-Id] = {url, t}`; Fehler → alte Liste
  (`D.turniere`). App: `turnierKnopf` „🏆 Spielplan & Ergebnisse live ›“ (+ „auf meinturnierplan.de“) in Nächstes Spiel, Morgen, Heute und „Spiel läuft“;
  nur Links auf www.meinturnierplan.de. Keine fremden Daten in der App, Datenschutz-Hinweis nennt den Knopf. Host in der Umgebung freigegeben.
  Turniere anderer Vereine (andere Suchbegriffe, Link im Coach-Formular) und Variante C (nur unsere Spiele lesen) noch nicht gebaut.
  Tests (551) mit Gegenproben; Browser mit gestellter Uhr (Nächstes PUP/POU, Morgen BAM, Heute POU, läuft MIN, Seniors ohne Knopf).
  **Turnier-Bildschirm (Fassung 11.12. neu b, vom Nutzer; Muster vorher gezeigt):** der Knopf öffnet jetzt einen eigenen Bildschirm in der App (`#tplanv`,
  `position:fixed` über allem, von `render()` nie angefasst, `TP`, `tpOeffnen`/`tpBauen`/`tpLaden`/`tpSchliessen`, Zurück-Taste über `history.pushState`)
  mit den offiziellen Widgets `displayTable.php`/`displayMatches.php?id=…&gr=<Gruppe>`. Pfeile ‹ › je Gruppe, dazu „Alle Spiele & Finale“ (Spiele ohne `gr`,
  dort stehen Spiel um Platz 3 und Finale), Zahl der Gruppen `g` und Finalrunde `f` liest der Abruf von der Turnierseite (`aufbauAus`: `data-group`,
  `data-cp-final-match-row`). **Handy hochkant:** nur Hinweis „Bitte Handy quer drehen“ (+ Ausrichtungssperre, Link zur Turnierseite) — hochkant fehlt den
  Spielen die Ergebnis-Spalte; **quer (< 900 px):** Umschalter Tabelle/Spiele (nebeneinander war zu eng, TD/Pkt abgeschnitten); **ab 900 px** beides
  untereinander. Ausgeblendet wird mit Höhe 0, nicht `display:none` (Widget behält die Breite). **Höhe** meldet das Widget per postMessage
  (`iframeSizeMtpTable`/`…Matches`) als max(Inhalt, eigene Höhe) — darum exakt übernehmen (ein Zuschlag schaukelte sich auf 600 px hoch), neue Frames klein
  anfangen, beim Drehen neu laden. **Auffrischen:** das Widget kann es nicht selbst — jede Minute, beim Zurückkommen und mit „↻ Aktualisieren“ wird ein zweites
  iframe unsichtbar geladen und dann getauscht (kein Blinken), „Stand HH:MM“. Selbst-Neuladen der App (`neueFassung`) wartet, solange der Bildschirm offen ist.
  Datenschutz-Hinweis: Handy lädt direkt von meinturnierplan.de. Browser-Test mit echtem Widget (hochkant, quer, Umschalten, Gruppe B, Finale, Aktualisieren,
  1280 px, ‹ und Zurück-Taste, keine Fehler).
  **Kleiner Knopf in „Nächste Spiele“** (vom Nutzer, Fassung 11.12. neu c, `turnierKlein`, `.tplank`): „🏆 Spielplan & Ergebnisse ›“ unter der Zeile jedes kommenden
  Turniers mit Plan — MIN hatte vor dem Turnier noch ein Ligaspiel, der große Knopf kam erst im Morgen-Kasten. Öffnet denselben Bildschirm.
  **Auch im Kasten „Letztes Spiel“** (vom Nutzer, 12.12.2026, Fassung 12.12. neu d): „🏆 Spielplan & Ergebnisse ›“ (ohne „live“) unter dem Spiel. Der
  Abruf behält den Link 8 Tage nach dem Turnier, auch wenn die Suche es nicht mehr findet (`turnierplanBehalten`: altes Trainer-Spiel noch da, nicht
  abgesagt). Test mit Gegenprobe; Browser mit echten Daten (PUP 1 nach dem Blättern, MIN 1, BAM 1).
  **Neue Turnierseite** (12.12.2026, vom Nutzer gemeldet: „bei Koeppchen Cup fehlt manchmal eine Gruppe“): meinturnierplan stellt die Seiten
  nach und nach um (`showit.php` leitet auf `/c/<…>/<name>/` um, Daten als JSON in `window.preloadedState`, kein `data-group` mehr) → der
  Abruf las 0 Gruppen, der Bildschirm zeigte nur eine Seite. `aufbauAus` liest jetzt beide Fassungen (`groups`, `finalMatches`); liest er
  plötzlich 0, wo vorher ≥ 2 standen, bleibt der alte Stand. Widgets (`display…php?gr=`) unverändert. Test mit Gegenprobe.
  **Nicht gebaut** (vom Nutzer: „lass mal, ist ja nur 1× im Jahr“): Turnier ohne Trainer-Eintrag automatisch als Spiel anlegen. Die Suche auf
  meinturnierplan findet nur Name/Ort, **nicht teilnehmende Mannschaften** (am 11.12. geprüft) — fremde Turniere gingen nur über einen Link im Coach-Formular.
- **Leiste der Spieltage in „Unsere Woche“** (vom Nutzer, 22.11.2026, Fassung 22.11. neu a; Muster A/B/C gezeigt, gewählt B + Knopf „Woche“ links):
  unter dem Kasten „Unsere Woche“ eine wischbare Leiste (`wocheLeiste`, `.kstrip`, `.kc`): ganz links „🗓️ Woche · alle Spiele“ (Standard, Ansicht wie
  bisher), dann jeder Tag der nächsten 21 Tage (`LEISTE_TAGE`) mit Spielen oder Events („Sa 28.11. · 6 Spiele“, „Fr 4.12. · 1 Event“, heute „Heute“).
  Antippen (`data-wtag`, `WOCHE_TAG`) zeigt nur diesen Tag, auch aus späteren Wochen (`wocheHtml(…, leiste)`), ohne „Nächste Events“. Zurück auf „Woche“
  beim Tippen auf „Woche“ (links oder unten) und beim Verlassen von „Unsere Woche“. Wischstand bleibt über die Takte, der gewählte Tag rutscht ins Bild
  (`WOCHE_ZEIGEN`). **Neu b** (vom Nutzer): nach 5 min ohne Tippen/Scrollen oder ≥ 5 min im Hintergrund zurück auf „Woche“ und Leiste ganz nach links (`nachRuhe`, neu c; gleicher Takt wie das Zuklappen der FuPa-Widgets). Nur neue Ansicht. Browser mit gestellter Uhr (Mo 23.11.: Woche, Sa, Takt, zurück, 5.12., Event-Tag 4.12., Spiele → Woche), keine Fehler.
- **FLF nicht erreichbar → still, Mail erst nach 2 h** (vom Nutzer, 19.12.2026, nach zwei Mails „Fussball-Daten: All jobs have failed“):
  seit 20.11. 13 rote Läufe, alle `ConnectTimeoutError` zu extranet.flf.lu, der nächste Lauf ging jedes Mal. Erster Versuch (5 Wiederholungen
  über ~2½ min) half nicht: am 19.12. 16:15 UTC scheiterten alle fünf, während die FLF von hier sofort antwortete → vermutlich sperrt die FLF
  einzelne GitHub-Rechner (Adresse je Lauf anders). Jetzt: `gq` 3 Versuche (15/30 s), danach Exit-Code 3 (`flfWeg`, nur bei „fetch failed“/HTTP 5xx).
  `fussball.yml` (Schritt `abruf`): Code 3 → Warnung, kein Commit, Lauf grün. Rot erst, wenn **zweiter Lauf in Folge UND seit > 2 h kein Kontakt**
  (unter der Woche mit Lücken 22:15 → 7:00 reicht ein einzelner Fehlschlag nicht). Stand „zuletzt erreicht + Fehlschläge in Folge“ in `.flf-stand`
  im Actions-Cache (`flf-stand-<run_id>`, gelesen der jüngste über `restore-keys`). Andere Fehler (Code 1) bleiben sofort rot.
- **Push mit Dringlichkeit „high“** (vom Nutzer, 2.11.2026): die nachts aufgehobenen Tabellen-Mitteilungen (So/Mo 7:00) gingen „an 4 von 4“,
  aber „angekommen auf 3“ — beim Nutzer nie angezeigt, auch nicht in der Mitteilungszentrale; alle sofort verschickten kamen an. Vermutung (nicht
  bewiesen): iOS verschiebt „normal“ im Stromsparschlaf und verwirft es bei Web-Apps. `DRINGLICHKEIT = "high"` in `pushSenden` (Apple empfiehlt es
  für sichtbare Mitteilungen; Fokus/Schlafmodus bleiben wirksam). Test prüft den Kopf, Gegenprobe. **Worker neu einfügen nötig.** Beim nächsten 7-Uhr-Versand nachsehen.
- **Täglicher Abgleich der Mitteilungen** (vom Nutzer, 2.11.2026, Fassung 2.11. neu a): Anlass — beim Nutzer fehlten einzelne Mitteilungen
  („an 5 von 5, angekommen auf 4“); vermutlich ein altes Abo nach Neuinstallation mit anderer Auswahl. `mAbgleich()`: einmal am Tag
  (`fussball_v1_abgleich` = Tag) 8 s nach dem Start bzw. beim Zurückkommen schickt die App `?push=wahl` mit Adresse + Auswahl
  (`wahlFuerWorker`, gleiche Regel wie `mWahlSenden`); 404 (Worker kennt die Adresse nicht) → still `?push=anmelden` (Höchstzahl gilt) und
  nochmal `wahl`. Nur mit `mitt()`, Erlaubnis und vorhandenem Abo — legt nie ein neues an. Worker unverändert. Tote Adressen räumt weiter
  nur Apple weg (410); „zuletzt gesehen“ je Abo bewusst nicht gebaut (vom Nutzer besprochen: verwirrt, App-Öffnen ≠ lebt). Browser-Test
  mit nachgebautem Worker: normal 1 Aufruf, 404 → wahl/anmelden/wahl, am selben Tag kein zweiter, ohne Code/Erlaubnis/Abo nichts.
- **Nur noch eine Mannschaft je Altersklasse** (vom Nutzer, 3.11.2026, Fassung 3.11. neu a; gilt bis Saisonende, 2027-28 bauen sich die
  Reiter aus den neuen Daten von selbst neu): (1) neue Mannschaft → neuer Reiter (wie immer). (2) Nennt die FLF in einer neuen Phase die
  Mannschaft ohne „I“ („FC Koeppchen Wormeldange“, so 2025-26), geht sie in `aufbereiten` im Reiter der „I“ auf (ids, Klassen; Nummer,
  Name „MIN 1“, Kalender `u13-1.ics` bleiben — Trainer-Spiele und -Rechte hängen am Namen). Nur mit eigenem Ligaspiel; reiner Pokal ohne I/II
  hängt sich weiter an (`mit`). (3) Mannschaft ohne neue Phase (`status.keinePhase` in `sicht`: Klasse fertig, keine neue, und eine andere
  derselben Altersklasse hat eine Ligaklasse, die nach unserem letzten Spiel beginnt): Reiter bleibt (Phase 3 vielleicht wieder gemeldet),
  oben Kasten „… ist beendet. Platz n. Für MIN 2 ist im Moment keine neue Phase vorgesehen.“ + Motto, Kinder mit ruhigem Koeppi; kein
  Auf-/Abstieg. Kommt sie wieder, verschwindet der Kasten von selbst. Tests (461) beide Fälle, Gegenproben; Browser bei 390 px.
  **Neu (5.11.2026, Fassung 5.11. neu a, vom Nutzer: „ist ja eine frühere Phase“):** eigener größerer Kasten „Keine neue Phase“ (`.keinephase`,
  großer ruhiger Koeppi 96×108, Satz fett 18 px, Motto); Tabelle, „Unsere Ergebnisse“ und „Alle Spiele der Klasse“ entfallen, die Phase steht
  zugeklappt unter „Früher“; „Nächste Spiele“ mit Kalender-Knopf bleibt (ohne zweiten Koeppi). Browser mit echten Daten (MIN 2) bei 390 px.
- **Trainer-Rechte je Altersklasse** (vom Nutzer, 3.11.2026, Fassung 3.11. neu b): ein Trainerteam je Altersklasse — Rechte „MIN“, „SCO“, „POU“,
  „PUP“, „BAM“ gelten für **alle** Mannschaften der Klasse, auch später dazugekommene (MIN 3) und solche ohne neue Phase (Reiter MIN 2 bleibt
  auswählbar, solange es ihn gibt). Seniors 1/2/3 einzeln. `teamPasst(rechte, reiter)` im Worker und in der App gleich (Recht ohne Zahl am Ende =
  Gruppe). Formular „Mannschaften ändern“/„Neuer Trainer“ zeigt die Gruppen mit ihren Mannschaften in Klammern (`rechteGruppen`, `rechtGruppe` = `kurz`
  aus D.teams); alte Rechte „MIN 1“ gelten weiter nur für MIN 1, im Formular ist dann „MIN“ angehakt → einmal Speichern macht daraus „MIN“.
  Tests coach.mjs 67 (Gegenprobe), Browser: Formular und gespeicherte Rechte. **Worker neu einfügen nötig.**
  **Neu c** (vom Nutzer): Auswahl beim Spiel: jede Mannschaft einzeln + je Altersklasse „Minimes – alle (MIN 1 + 2)“ (Name aus `gruppe`), keine Teilmengen wie 2+3.
- **Abgebrochen ohne Wertung** (3.11.2026, Fassung 3.11. neu d; F91 Dudelange – Walferdange am 2.11.: FLF „Arrêté“, 0:0 ohne Endergebnis,
  `isPlayed` false): zählt in `tools/mitteilungen.mjs` nicht als Ergebnis (`abgebrochen`, `hatErgebnis`), hält „Spieltag komplett“ aber nicht auf —
  Text „Spieltag 7 komplett (1 Spiel abgebrochen): …“ (`verlegtText`); ist es unser Spiel: „… unser Spiel abgebrochen · …“ (vom Nutzer). App: in „Alle Spiele der Klasse“ „abgebrochen, Wertung offen“ (`offenMeta`).
  Die schon wartende Mitteilung vom 3.11. (`spieltag:18918:7`) von Hand in data/mitteilungen.json nachgetragen. Tests (464) mit Gegenprobe.
- **Phase 2 U13 kam so** (4.11.2026, Fassung 4.11. neu a): die FLF hat die I selbst umbenannt (gleiche Nummer 45396, jetzt „FC Koeppchen
  Wormeldange“ ohne I, auch in Phase-1-Spielen) — das Zusammenlegen griff darum nicht, und der Reiter hieß kurz „MIN“ (Fehler von Claude, Nutzer:
  „abgemacht war MIN 1“). **Seit neu c:** ohne I/II neben einer II derselben Altersklasse (`erste`) heißt sie **„MIN 1“** (Reiter, Mitteilungen,
  Coach, Statistik), Kopfzeile „U13 Minimes 1“. Ohne II (neue Saison) „MIN“. Die Mitteilung „MIN · Neue Phase“ vom 4.11. ging noch unter „MIN“ raus. MIN 2 (nicht in Phase 2) zeigt „keine neue Phase“; der Pokal (gleicher Name) gehört jetzt nur zu MIN.
  Kalender bleibt `u13-1.ics` (`erste` in `aufbereiten`: ohne I/II neben einer II = erste Mannschaft; sonst wurde daraus u13.ics und u13-1.ics
  verschwand — der Kalender-Spiegel im alten Repo hing daran). Spruch-Reihenfolge: „MIN“ = Platz von MIN 1. Coach-Auswahl gruppiert nach `kurz`
  („Minimes – alle (MIN + MIN 2)“). **Auf-/Abstieg nach Phase 2 U13** in `REGELN` (`PHASE2_2026_U13`, PDF „Répartition U13 Minimes … Phase 2“
  vom Nutzer): I 5./6. runter, II/III 1. hoch 5./6. runter, IV 1./2. hoch 5./6. runter, V 1./2. hoch 4.–6. runter, VI nicht markiert. **U15 Phase 2**
  (PDF vom Nutzer, neu b): I–IV gleich, V = letzte Klasse, nicht markiert. **Pokal** heißt seit der Umbenennung „MIN 1“ und steht nur dort (gleicher Name wie die
  Pokalmannschaft → eine Mannschaft; vom Nutzer: so lassen). **Phase 3 mit neuer „… I“** (andere Nummer): sie geht in den bestehenden Reiter, der
  seine Nummer 45396 behält (wer zuerst da war, gibt die Id); MIN 2 mit Phase 3 → Kasten weg. Test mit Gegenprobe. Tests (470) mit Gegenprobe; Browser mit echten Daten (MIN, MIN 2 mit Kasten, Coach-Auswahl).
- **AUSGEBAUT 21.11.2026** (Test lief ab; sein Test in fussball.mjs prüfte gegen das echte Datum und hielt ab 20.11. 23:30 jeden FLF-Abruf auf → Lehre: Tests nie gegen `Date.now()` mit Ablaufdatum). Worker löscht `diag` beim Öffnen von `?zahlen` (`diagWeg`), Quittungen mit „~nummer“ zählen weiter bei der Mitteilung. **Worker neu einfügen nötig.** Auswertung nicht gesichert (Tabelle beim ersten `?zahlen` nach Ablauf gelöscht). Alter Eintrag: **Test „Empfang je Handy“, nur bis 19.11.2026** (vom Nutzer am 5.11. von 12.11. verlängert) (vom Nutzer, 5.11.2026: fehlt immer dasselbe Handy oder mal dieses, mal jenes? Bewusst
  **nicht** im Zahnrad und **nicht** im Datenschutz-Hinweis — eine Woche Test unter den 7 Test-Handys, danach wieder anonym wie vorher). Worker:
  `handyNr(endpoint)` (4 Zeichen FNV aus der Push-Adresse; Nutzers Handy = `MEIN_HANDY` „1707“, auf ?zahlen „📱 dein Handy“), Quittung trägt `<id>~<nr>` (`mitNr`, sw.js unverändert), Tabelle `diag` (handy, mid,
  gesendet, angekommen), auch die Test-Mitteilung (mid „test“: so erkennt der Nutzer sein Handy). `?zahlen`: Abschnitt „Test: Empfang je Handy“
  (bestätigt n von m, spät > 10 min, zuletzt, Test, was fehlt). Nach `DIAG_BIS` merkt er nichts mehr, löscht die Tabelle, Abschnitt weg —
  **danach den Code wieder ausbauen** (`DIAG_BIS`, `handyNr`, `TAB_DIAG`, `diagGesendet`, `mitNr`, `diagHtml`, Quittung-Split, Test in fussball.mjs).
  Tests (474) mit Gegenproben. **Worker neu einfügen nötig.**
- **Kein Doppeltipp-Zoom** (vom Nutzer, 1.11.2026, Fassung 1.11. neu a): schnelles 5× aufs Logo zoomte am iPhone manchmal → `html{touch-action:manipulation}`; Zoomen mit zwei Fingern geht weiter.
- **Pokal bei den Kindern: keine Ergebnis-Mitteilung** (vom Nutzer, 22.10.2026, „so lassen“): „Spieltag komplett“
  und „Tabelle“ gibt es nur für Ligaklassen (CC), Pokal/Freundschaft lösen nur „Morgen/Heute Spiel“ aus.
- **Fassung neu j — Durchsicht 22.10.2026** (auf Wunsch des Nutzers, mit zweiter unabhängiger Prüfung): (1) Spiele mit
  **Uhrzeit offen (00:00)** galten ab 3 Uhr morgens am Spieltag als gespielt (kein Heute-Kasten, Spiel unter
  „Bisherige Spiele“, „Super gemacht“ schon vor dem Spiel) — betraf alle U9/U11-Spiele ab 14.11. (14 Spiele).
  Jetzt `istVorbei`: offen → erst am Tag danach, sonst 3 h nach Anpfiff (in `sicht`, `spieltagHeute`).
  (2) `wocheTage` rechnete in 24-h-Schritten: in der Woche der Frühjahrsumstellung (22.–27.3.2027, 23–24 Uhr)
  fehlte der Sonntag — jetzt Kalendertage (`tagPlus`). (3) `bisDahin` („morgen“/„in 2 Tagen“) nahm die
  Zeitzone des Handys statt Luxemburg (`tageZwischen`). Tests mit Gegenprobe. **Neu k:** bei offener Uhrzeit stand ab
  Mitternacht „Spiel läuft“ — `begonnen` jetzt nie bei Uhrzeit offen (Browser-Gegenkontrolle).
- **Fassung neu d** (22.10.): Woche ohne Spiele, Hinweis „Nächstes Spiel: … gegen …“ nannte bei Auswärtsspielen
  Koeppchen als Gegner (`heim` gab es dort nicht) — jetzt über `wir`. Gesehen beim Koeppi-Bild für den Nutzer.
- **Andere Länder und Roboter zählen getrennt** (vom Nutzer, 22.10.2026): Am ersten Tag öffneten 8 Scanner
  die neue Adresse (Cloudflare-Log: Amazon mit „HeadlessChrome“, Google, Palo Alto, Singapur, Toronto,
  Amsterdam), drei davon direkt nachdem der Nutzer sie im Staatsnetz (CTIE) geöffnet hatte — Firmennetze
  prüfen neue Adressen selbst. `fremdGrund(req)`: `user-agent`/`sec-ch-ua` mit HeadlessChrome/bot/crawler/
  spider oder `cf.verifiedBotCategory` → „Roboter“; Land (`cf.country`) außer LU, DE, FR, BE → das Land.
  Solche `zaehle`/`angesehen` gehen nur in die Tabelle `fremd` (tag, wer, n), Abschnitt „Andere Länder und
  Roboter“ auf `?zahlen`. Ohne `cf` (Test) zählt normal. `ich=1` geht vor. Die 9 Einträge vom 22.10.
  (8 Scanner + 1 Nutzer vor dem Code) stehen noch in den Hauptzahlen — **vor dem Start beim Verein
  Statistik auf null setzen** (D1-Konsole: Tabellen tage, reiter, arten, stunden, angesehen, erste leeren).

**Parallelbetrieb** (vom Nutzer: ein paar Tage beide vergleichen, bevor der Verein den Link verschickt).
In der Zeit **Änderungen nur hier**, die alte App bleibt stehen (nur bei echtem Defekt dort nachziehen).
**Danach** im alten Repo: `fussball.html` wird eine Umzugsseite (Logo, Text „umgezogen, damit sie für
den ganzen Verein leichter erreichbar ist“, Knopf zur neuen Adresse mit dem gewählten Reiter, Anleitung
alte App löschen / neue installieren); `fussball.yml` wird ein **Kalender-Spiegel** (kopiert die `.ics`
von hier, damit alte Abos weiterlaufen) **bis Ende 2026**, mit Hinweis „bitte neu abonnieren“ als
eigener Termin an den nächsten Spieltagen **und** in jedem Spiel (vom Nutzer: beides); Live-Action dort
aus. Koeppi (Maskottchen) erst nach dem Umzug (vom Nutzer), dafür ein Bild ohne Hintergrund vom Verein.
Vor „Mitteilungen für alle“ / dem Newschannel noch: FuPa fragen (am besten der Verein), ein Satz
Datenschutz in der App, ~~Versand in Pakete aufteilen~~ (gebaut 23.10., neu j), Worker-Grenze (100 000 Abrufe/Tag gratis; Live
seit 23.10. jede Minute je Handy) anschauen.

## Start beim Verein — Zeitplan (vom Nutzer, 22.10.2026: Montag 26.10. rausgeben)

- Do 22.10.: 22:25 Worker-Anstoß prüfen (Token/Cron). Statistik vom Nutzer auf null gesetzt (erledigt).
- Fr 23.10.: 18:00 Heim/Gast Beggen–Koeppchen II bei FuPa ansehen, danach Live-Kasten auf FLF-Reihenfolge
  (nur neue App). Abends erster echter „Morgen Spieltag!“ mit Koeppi; 19:00 Mitteilung „Morgen Spiel“ doppelt.
- Sa 24.10.: Kinderspiele (U13 Pokal 14:00). QR-Code für die neue Adresse machen.
- So 25.10.: Seniors. Abends nach dem „Go“ vom Nutzer: alte `fussball.html` → Umzugsseite, alte
  `fussball.yml` → Kalender-Spiegel mit Hinweis, alte Live-Action aus; Statistik prüfen, ggf. null.
  (Zeitumstellung in der Nacht 24./25.10. — Uhrzeiten in App, Kalender, Worker dabei mit ansehen.)
- Mo 26.10.: Verein verschickt Link + Einladungstext (4 Sprachen) + QR-Code + Koeppi-Text im Newschannel.
  **Verschoben** (vom Nutzer, 25.10.2026 abends): der Verein wartet erst FuPas Antwort ab. Bis zum „Go“ des Vereins bleibt die alte
  App unverändert (kein Umzug, kein Kalender-Spiegel); direkt vor dem Start Statistik prüfen/auf null.
- **Sa 31.10.2026: Umzug gemacht** (Go vom Verein über den Nutzer): Statistik vom Nutzer am 30.10. genullt, Begrüßung an (neu b),
  im alten Repo `umzug-vorbereitet` nach `main` (Merge 7de192a): Umzugsseite, Kalender-Spiegel (erster Lauf grün, 10 Kalender mit
  „(alt – bitte neu abonnieren)“), Live-Action aus. Als Nächstes verschickt der Verein den Link. Mitteilungen für alle: erst später (`MITT_FUER_ALLE`).
- Danach: erste Woche Statistik und Worker-Last beobachten; FuPa (Nutzer: „später“); Mitteilungen für alle
  erst mit Versand in Paketen; 5×-Schalter ausbauen (vorher fragen); Android-Test; Kalender-Spiegel Ende 2026 aus.

**Erinnerung Phase 2** (vom Nutzer, 22.10.2026): geplante Aufgabe „Phase 2 Rundschreiben prüfen“ (jeden Montag
8:31): sobald U13/U15 eine neue Ligaklasse haben und in `REGELN` nichts dafür steht, den Nutzer ums Foto vom
neuen FLF-Rundschreiben bitten; danach die Aufgabe abschalten.
**U13 in Phase 2 vielleicht nur ein Team** (vom Nutzer, 23.10.2026): Ein Reiter bleibt heute die ganze Saison, sobald
die Mannschaft ein Ligaspiel hatte. 2025-26 hatte die U13 in Phase 1 „FC Koeppchen Wormeldange“ + „II“, ab Phase 2 nur
noch das erste (ohne I). Dieses Jahr heißt es „… I“ — fällt das I weg, gäbe es einen dritten Reiter „U13“, sonst bleibt
„U13 2“ mit nur Phase 1 stehen. **Nicht vorab bauen** (vom Nutzer: „schauen wir uns zusammen an, wenn es soweit ist“, ein,
zwei Tage falsch ist nicht schlimm). **Dann eine Logik für beide Fälle bauen** (I bleibt / I fällt weg), damit es in künftigen
Saisons von selbst stimmt (vom Nutzer). Die Montags-Aufgabe „Phase 2 Rundschreiben prüfen“ erinnert daran. Vorgeschlagene Regel, falls nötig: Reiter weg, sobald eine andere Mannschaft derselben
Altersklasse eine neuere Ligaklasse begonnen hat; alte Spiele unter „frühere Phasen“ beim verbliebenen Reiter.

## Fußball (`fussball.html`) — Stand und Regeln

Nutzer: Laurent; seine Kinder spielen bei den **U13 Minimes des FC Koeppchen Wormeldange**
(Luxemburg). App-Name „FC Koeppchen“, Logo vom Nutzer (eingebettet als PNG, 180 px, 32 Farben).
**Vereinsfarben**: weiss, schwarz, ein bisschen Grün (Türkis aus dem Logo) — vom Nutzer so
gewünscht, darum hell und nicht dunkel wie die anderen Apps. Zeigt ohne Suchen: nächste Spiele,
Tabelle, eigene Ergebnisse, alle Spiele der Klasse, frühere Phasen aufklappbar (aufklappbare Karten mit Knopf „Anzeigen ▾“/„Zuklappen ▴“, vom Nutzer, Fassung m; Spieltag-Zeilen darin grün und fett mit Linie, `.tag`, Fassung n). Einzeldatei,
iPhone-Regeln der Pizza-App.

**Mannschaften** (vom Nutzer, 18.10.2026; **seit 23.10. U15 vor U13**, vom Nutzer): Reiter in dieser Reihenfolge **Seniors 1, U15, U13 1, U13 2,
U11 1, U11 2, U9 1, U9 2, Seniors 2, Seniors 3**, dann BGL, Roude Léiw (Platz der Altersklasse = `reihe` in `AGES`; der Index in `AGES` bleibt, Tests und `ak` hängen daran) (Seniors 2/3 = Réserves I/II). Beim allerersten Öffnen steht die App auf „Unsere Woche“, danach auf dem zuletzt gewählten Reiter (vom Nutzer, 20.10.2026, Fassung l; vorher U13 1). Beschriftung arabisch
(„U13 1“, nicht „Mannschaft I“). Reihenfolge und Auswahl stehen in `AGES` in
`tools/fussball.mjs` (ageCategoryId: U13 4, U15 11, U11 7, U9 5, Seniors 1). Réserves sind bei der FLF eine
eigene Kategorie (9999, „Seniors (R)“). Bewusst nicht dabei: U7 (zwei Bambini-Teams gemeldet, aber noch kein Spiel — bei
keinem Verein; letzte Saison ab Mitte Dezember), Mädchen/Dames (spielen als ENT
Wormeldange/Munsbach/Hostert). Weitere Mannschaften: Eintrag in `AGES`, sonst nichts.
**U9 und U11: die FLF veröffentlicht weder Ergebnisse noch Tabelle** (`showResult`/`showRanking`
false). Die App zeigt dort nur Termine und blendet Ergebnisse auch dann aus, wenn die
Schnittstelle eins liefern sollte. Freundschaftsspiele (FM) liegen landesweit in einer Klasse
„Amicaux 1/2“ — davon nur die eigenen, keine fremden abrufen. „Nächste Spiele“ zeigt höchstens
fünf (Seniors hätten sonst die halbe Saison dort).
**BGL League und Roude Léiw** (vom Nutzer, 19.10.2026; „BGL League“ vom Nutzer — die FLF schreibt
„BGL Ligue“, unter diesem Namen wird die Klasse gesucht). **Reiter: „BGL“ und das FLF-Logo**
(`FLF_LOGO`, vom Nutzer als Bild, 55×72; Knöpfe in alter Größe, längere Texte passten nicht).
Bei den BGL-Spielen steht das Stadion (`ort`). Beide Reiter schwarz wie alle (grün ausprobiert, vom Nutzer verworfen: „sieht nicht gut aus“). **Roude Léiw** hat den
„Heute Spieltag“-Kasten (`heuteHtml`, gemeinsam mit den Mannschaften; Stadion per Einzelabruf
`matches/<slug>` für die nächsten drei Spiele, die Liste hat keins) und einen **Liveticker** (vom
Nutzer, 19.10.2026): FuPa tickert die Länderspiele (z. B. Yann Ferreira). `natiSpiel` bringt den
FuPa-`slug` mit, `natiLiveSpiel` (Fenster wie Seniors 1), `liveBasis` baut das Gerüst mit Slug, die
App fragt den Worker direkt — **kein GitHub-Lauf, keine live.json**; ohne Worker kein Ticker, das
Ergebnis kommt dann mit dem nächsten Abruf. Der Worker lässt dafür Slugs mit `luxemburg-m1` durch
(**neu einfügen nötig**). `liveHtml` ist gemeinsam; fett steht die eigene Seite (`wir`), vorher war
bei den Seniors immer die Heimmannschaft fett — falsch bei Auswärtsspielen. zwei Reiter hinter den Mannschaften
(`extraReiter`, `id` „bgl“/„nati“ als Text), ohne Kalender, Ticker, Spieltag-Kasten. **BGL**:
Spiele aus der FLF (`bglHolen`, Klasse per Name, Nummer wechselt je Saison), zuletzt gespielter
Spieltag (`bglSicht`, auch angefangen) und die **zwei** nächsten (vom Nutzer). **Tabelle von FuPa**
(`standings?competition=nationaldivision`, ohne Saison = aktuelle; vom Nutzer: das Original statt
selbst gerechnet), weil die FLF-Tabelle hinterherhinkt (19.10.: nach 8 Spielen, gespielt 10). FuPa
führt Punktabzüge samt Begründung (`text`, Swift Hesperange −12, wird angezeigt). FuPa schreibt
deutsch („Differdingen“) — `fupaTabelleMitFlfNamen` gibt jeder Zeile den FLF-Namen der Mannschaft
mit denselben Zahlen (Sp/S/U/N/Tore) aus den FLF-Ergebnissen, am 19.10. alle 16 eindeutig. Jede Zuordnung
wird **gemerkt** (`bgl.namen`, FuPa-`teamId` → FLF-Name, in data/fussball.json): am Saisonanfang
haben viele dieselben Zahlen, dann gilt das Gedächtnis (vom Nutzer). **Absicherungen** (vom Nutzer):
gemerkt wird nie überschrieben (Umbenennung von Hand in `bgl.namen`), neu zugeordnet nur bei
eindeutigen Zahlen auf beiden Seiten und ab 3 Spielen, kein FLF-Name zweimal — schlimmstenfalls
steht ein deutscher Name da, nie ein falscher. Gegenprobe gemacht. **Zieht die FLF mit ihrer Tabelle
irgendwann zeitnah nach, zurück auf die FLF-Tabelle umstellen** (vom Nutzer) — dann entfällt das. FuPa weg
→ FLF-Tabelle; hinkt die, rechnet `bglTabelle` in der App selbst (letzter Rückfall, mit Hinweis).
**Roude Léiw** von FuPa (`natiHolen`,
`luxemburg-m1-<Jahr>` für Vorjahr/Jahr/Folgejahr, `flavor` past+current); Tabelle über
`GET api.fupa.net/v1/standings?competition=<slug>&group=<round.slug>` (ohne Saison = aktuelle).
`natiGruppe` nimmt die Gruppe des nächsten Pflichtspiels (Gruppenrunde/Liga, kein Testspiel
= Kategorie 6, kein K.-o.), sonst des letzten — **Wechsel Nations League → Qualifikation von
selbst, aber noch nie echt gesehen**: beim ersten Qualifikationsspiel nachsehen, ob FuPa die
Gruppe genauso führt. Ergebnisse: die letzten acht. Fällt einer der Abrufe aus, bleibt der
alte Stand (der FLF-Abruf der Mannschaften läuft trotzdem durch).
**Heute-Spieltag-Kasten** (vom Nutzer, 18.10.2026): an jedem Reiter oben „Heute Spieltag! ⚽ Anstoß HH:MM“
mit Gegner und Ort (`spieltagHeute`, Tag in Luxemburger Zeit), ab Anstoß „Spiel läuft“; weg, sobald
die FLF ein Ergebnis hat oder 3 h nach Anstoß. Steht der LIVE-Kasten da, entfällt er. Der LIVE-Kasten kommt erst mit Stand, Tickerer oder Tor — FuPa setzt ab Anpfiff von selbst „LIVE“, auch ohne Tickerer (19.10., Fassung s). Ohne Tickerer heißt es ab Anpfiff „erscheint hier, falls bei FuPa jemand tickert“, ab 15 min danach „Bisher tickert niemand … Ergebnis kommt, sobald die FLF es einträgt“ (vom Nutzer, Fassung t). Stadion überall mit 📍 davor, nur bei kommenden Spielen (vom Nutzer, 20.10., Fassung a/b). BGL-Reiter bewusst anders als die Mannschaften: Tabelle, zuletzt gespielter Spieltag, nächste Spieltage (vom Nutzer, 20.10.: einheitlich ausprobiert, Tabelle zuerst ist besser). Datum im Spieltag-Kopf größer (`.tagdatum`, 15 px). **Ideen und Vorgemerktes stehen in `IDEEN-fussball.md`** (Mitteilungen „Spieltag komplett“/„Tabelle aktualisiert“ u. a.). Forfait mit Termin in der Zukunft (Larochette gegen Koeppchen II, 5.12. und 3.5., von der FLF schon gewertet) heißt „Forfait, im Voraus gewertet“ und bleibt oben in den Ergebnissen (vom Nutzer, Fassung d). **Unsere Woche** (vom Nutzer, 20.10.2026, Fassung f): breiter Knopf über allen Reitern
(`.seg button.woche`, `grid-column:1/-1`, Vereinslogo links/rechts) mit „· n Spiele“, „· heute n Spiele“
oder „· 🔴 n Spiele gerade LIVE“. Reiter `"woche"`: alle Spiele aller Koeppchen-Reiter Mo–So
(`wocheTage`, ab So 22 Uhr die nächste Woche), je Spiel einmal (`wocheSpiele`, Pokal ohne I/II heißt
„U13“), nach Tagen; Zeile = `spielZeile` mit Schild der Mannschaft (`.pill.wteam`, 14 px, vom Nutzer: größer, Fassung k), 🏠/✈️, Uhrzeit oder „läuft“/
„🔴 LIVE · Minute“ (rot), 📍 Stadion bis die FLF ein Ergebnis hat; Tippen öffnet den Reiter
(`data-gehe`). Kopf: Zeitraum, „n Spiele, davon m zu Hause“, nach dem Wochenende die Bilanz
(`wocheBilanz`). „gleichzeitig mit …“ bei < 90 min Abstand und anderem Platz. Live: `liveKandidaten`/
`holenWorkerAlle` fragen den Worker **seit 23.10. (Fassung neu i, vom Nutzer) jede Minute** (vorher 20 s; 100 000 Aufrufe/Tag gratis, der Ticker war der Hauptverbraucher) für jedes Spiel im Live-Fenster (Seniors 1–3), egal
welcher Reiter offen ist; `WS` = Stand je FLF-Spiel. Bei vertauschtem FuPa-Spiel dreht die Woche die
**Zahlen** (FLF-Namen bleiben), der Live-Kasten im Reiter noch die **Namen** — vom Nutzer entschieden:
auch der Kasten bekommt die FLF-Reihenfolge, **aber erst nach dem Blick am Fr 23.10.** — **Blick gemacht, nicht umgebaut** (vom Nutzer, 23.10.: FuPa hatte das Spiel bis 18 Uhr selbst richtiggestellt; „wird sicher während einem getickerten Spiel korrigiert sein“). Kasten bleibt bei FuPas Reihenfolge, Woche/Endstand drehen weiter die Zahlen (67 von 68
FuPa-Spielen der Saison haben dieselbe Reihenfolge wie die FLF, nur Beggen–Koeppchen II nicht).
Vereins-Zusätze (Platzbelegung, Woche teilen, Heimspiel-Kalender) zurückgestellt → `IDEEN-fussball.md`.
Reiter-Raster: Handy 4 je Reihe, ab 600 px 6 je Reihe; letzte Reihe teilt sich die Breite (`reiterBreiten`, seit 25.10. neu h).
**Anonymer Zähler** (vom Nutzer, 20.10.2026): App meldet `WORKER_URL?zaehle=1&neu=0|1&reiter=…` nach
dem ersten Laden und nach ≥ 30 min im Hintergrund; `neu` merkt sich nur das Handy
(`fussball_v1_gezaehlt` = Tag). Worker schreibt in **D1** (Binding `DB`, Tabellen `tage`, `reiter`, legt
sie selbst an), ohne Binding still 204. Ansehen: `WORKER_URL?zahlen` (30 Tage; seit 21.10. auch je Tag aufklappbar mit Uhrzeit, angesehenen Reitern und Reitern beim Öffnen, vom Nutzer — Worker neu einfügen nötig). **Neue Nutzer** (vom Nutzer, 21.10., Fassung 21.10. a): beim allerersten Öffnen `erst=1` (`fussball_v1_erst`), Tabelle `erste` je App/Browser, Spalte „Neu“. Wer schon Daten der App hat (`fussball_v1`, `_data`, `_gezaehlt`), wird still als „vorher“ markiert und zählt nicht. Safari → Home-Bildschirm zählt dort noch einmal neu (getrennte Speicher). **Eingerichtet vom Nutzer am 20.10.2026** (D1 `koeppchen-zahlen`, Binding `DB`, Code neu
eingefügt, damit auch 22:15 Ortszeit); geprüft: zaehle 204, zahlen 200, fremder Slug 400. Ein Testaufruf von
Claude zählt am 20.10. als eine Öffnung. **Seit Fassung h** (vom Nutzer): `art=app|web` (Home-Bildschirm/Browser, je Handys / Öffnungen; Safari und Home-Bildschirm haben getrennte Speicher, wer beides nutzt, zählt doppelt) und die Stunde in Ortszeit (`stundeLux`, nimmt der Worker selbst), Tabellen `arten`, `stunden`. **Seit Fassung i** (vom Nutzer): `?angesehen=1&reiter=…` bei jedem Umschalten auf einen anderen Reiter (Knopf oder Tippen in der Woche, derselbe zweimal hintereinander zählt einmal), Tabelle `angesehen`; der Reiter beim Öffnen zählt dort mit. Zählt nicht als Öffnung; hin und zurück (Seniors 1 → U9 1 → Seniors 1) zählt zweimal, so gewollt (vom Nutzer: „passt so“). **Worker eingefügt vom Nutzer am 20.10., geprüft.** **Fassung j:** am Computer zählte jedes Öffnen doppelt (vom Nutzer gemeldet; im Testbrowser nur einmal — vermutlich Vorladen von Chrome/Edge beim Tippen der Adresse). Darum: bei `document.prerendering` erst beim Anzeigen zählen, nur sichtbar, und höchstens eine Öffnung je Minute (`fussball_v1_zuletztGezaehlt`). Vom Nutzer am Computer bestätigt: zählt jetzt einfach. Test mit nachgebautem D1, Gegenprobe gemacht.
**Versteckte 5×-Tipp-Schalter — später beide wieder ausbauen** (vom Nutzer, 21.10.2026): (1) „Gemacht von Laurent R.“ = eigenes Gerät in der Statistik (unten), (2) Vereinslogo oben = Mitteilungen testen (geplant, `IDEEN-fussball.md`, Stufe 1/2). Wenn die Mitteilungen für alle kommen bzw. der Nutzer nicht mehr baut: beide Schalter samt Merker (`fussball_v1_ich`, Test-Merker) aus der App nehmen, beim Statistik-Schalter auch `ich` im Worker und den Abschnitt „Eigene Geräte“ — **vorher den Nutzer fragen**.
**Mitteilungen Stufe 1 gebaut** (vom Nutzer, 21.10.2026, Fassung 21.10. c; Plan in `IDEEN-fussball.md`). **Letzter Stand ohne Mitteilungen: Commit `260fc72`** (Fassung 21.10. b) — dorthin zurück, falls etwas schiefgeht. 5× aufs Vereinslogo oben → Merker `fussball_v1_mtest` → Zahnrad ⚙️ rechts im Kopf → Kasten `#mitt` über `main` (nicht in `main`, das wird ständig neu gebaut): Hinweis „nur vom Home-Bildschirm“ (`istApp`), „App neu anlegen“ ohne `PushManager`, „in Einstellungen erlauben“ bei `denied`, sonst „Mitteilungen erlauben“ → `Notification.requestPermission()` **zuerst, direkt im Tippen** (iOS), dann `fussball-sw.js` mit `scope: "./fussball.html"` (andere Apps im Repo unberührt), Schlüssel vom Worker (`?push=schluessel`), `pushManager.subscribe`, `?push=anmelden`. Danach „Test-Mitteilung senden“ (`?push=test`) und „Abmelden“. **Rückweg:** ohne Merker räumt die App beim Start Abo und Service Worker ab (`swAufraeumen`). `fussball-sw.js` hat nur `push` (zeigt immer eine Mitteilung — iOS-Pflicht) und `notificationclick`, **kein `fetch`**. `fussball.webmanifest` (`display: standalone`; iOS nimmt weiter das apple-touch-icon) — nur für neu angelegte Home-Bildschirm-Apps wirksam. **Worker:** `?push=schluessel|anmelden|test|abmelden` (POST als Text, kein Preflight), VAPID-Schlüssel erzeugt er beim ersten Mal selbst in D1 (`push_schluessel`), Abos in `abos` (`test` = 1), nur Push-Dienste von Apple/Google/Mozilla/Microsoft, Test höchstens alle 20 s, 404/410 löscht das Abo. Verschlüsselung RFC 8291 (`verschluesseln`), VAPID RFC 8292 (`vapidKopf`, `sub` = App-Adresse); **gegen `http_ece` gegengeprüft** (fremde Umsetzung entschlüsselt unsere Nachricht), Test entschlüsselt selbst und prüft die Unterschrift, Gegenprobe (vertauschte Schlüssel) bricht ab. Browser-Test mit Webserver, nachgebautem PushManager und Erlaubnis. **Am iPhone geprüft (21.10.2026, 14:23):** Test-Mitteilung kam an, mit Vereinslogo. iOS schreibt darunter selbst „from FC Koeppchen“ — der Titel „FC Koeppchen“ doppelt sich also; echte Mitteilungen bekommen darum einen eigenen Titel (z. B. „U13 1 · Heute Spiel“).
**Mitteilungen Stufe 2 gebaut** (vom Nutzer, 21.10.2026: „alle sofort einbauen“, Fassung 21.10. d; weiterhin nur für ihn hinter dem 5×-Logo). **Ablauf:** der FLF-Abruf (`tools/fussball.mjs` → `tools/mitteilungen.mjs`, `ereignisse(alt, neu, vorher, now)`) vergleicht alten und neuen Stand und schreibt `data/mitteilungen.json` (`ereignisse` mit `id`, `reiter[]`, `art`, `titel`, `text`, `ab`, `bis`; `live` = Seniors- und Länderspiele von heute). Der Worker (`scheduled`, **seit Fassung h jede Minute**, Cron `* * * * *` (**vom Nutzer am 21.10. bei Cloudflare umgestellt, „Every minute“ bestätigt**) — vom Nutzer: „Ticker läuft“ soll gleich kommen, nicht erst nach 15 min; `abrufFaellig` stößt den FLF-Abruf weiter nur zu den Viertelstunden an, Test prüft es Minute für Minute; `mitteilungenSenden`) liest die Datei über raw (bis 5 min Cache, also bis ~6 min Verzug nach dem FLF-Abruf), prüft die Live-Kandidaten selbst bei FuPa (`liveEreignisse`: Ticker erst mit Stand/Tickerer/Tor und `LIVE`; Endstand bei `POST`, Zahlen nach FLF gedreht, wenn FuPa Heim/Gast vertauscht) und schickt an Abos mit passender `wahl` (`passtZu`: Mannschaft angehakt und Art angehakt; „Woche“ nur über den Mannschafts-Haken). **Jede id nur einmal** (Tabelle `gemeldet`, erst eintragen, dann senden), Live-Ereignisse warten in `offen`. **Nur 7–23 Uhr** (`tagzeit`; bis 23.10.2026 7–22, vom Nutzer verlängert, damit Endstände der Abendspiele noch am Abend kommen; Hinweis im Zahnrad und auf `?zahlen` mitgeändert), sonst wartet es bis `bis`. Arten und Texte: Spiel steht an (vom Nutzer, Fassung f: **Kinder am Vorabend 19:00 „Morgen Spiel“, Seniors und Roude Léiw am Spieltag 10:00 „Heute Spiel“**, Seniors-Anstoß vor 11 Uhr 7:30; Kinderspiel erst am Spieltag bekannt → „Heute Spiel“ ab 7:30, gleiche id), Spieltag komplett (U13, U15, BGL; mit unserem Ergebnis), Tabelle (U13, U15, Seniors; wenn unsere Zeile mehr Spiele hat: „jetzt 2. Platz (vorher 3.)“), Uhrzeit steht fest (**nur U9/U11**, nur 00:00 → echte Zeit; geänderte Uhrzeiten nie, Seniors nie — vom Nutzer: die Zeit gibt der Trainer durch), Neue Phase / neues Spiel (**U13, U15**, vom Nutzer: neue Ligaklasse = eine Mitteilung „Spielplan … ist da“, sonst je neues Spiel, ab 4 auf einmal zusammengefasst; Spieltag und Tabelle prüfen alle Ligaklassen, damit beim Phasenwechsel nichts verloren geht), Liveticker läuft, **Halbzeit** (vom Nutzer, Fassung h: FuPa-`period` „halftime“ mit Stand, nur bei echtem Ticker) und Endstand (Seniors 1–3 über FuPa bzw. FLF, Roude Léiw über FuPa; gleiche id, also nur einmal), Unsere Woche (Mo 10:00, vom Nutzer). U9/U11 nie Ergebnisse. In der App unter dem Zahnrad **je Mannschaft eigene Arten** (vom Nutzer, Fassung 21.10. j: „bei U13 2 nur die Tabelle“): Mannschaft anhaken → darunter klappen genau ihre Arten auf (`mArtenFuer`: U13/U15 Spiel/Neu/Spieltag/Tabelle, U9/U11 Spiel/Uhrzeit, Seniors Spiel/Tabelle/Ticker/Halbzeit/Ende, BGL Spieltag, Roude Léiw Spiel/Ticker/Halbzeit/Ende, Woche nur der eine Haken), beim Anhaken erst alle an. Gespeichert als `{ je: { "U13 2": ["tabelle"] } }` (`_mwahl`, `?push=wahl`); die alte Form `{teams, arten}` liest die App um und `passtZu` versteht sie weiter. Haken, die es bei einer Mannschaft nicht mehr gibt, räumt die App beim Öffnen des Zahnrads weg und speichert einmal neu (`mAufraeumen`, Fassung l). Titel ohne „FC Koeppchen“ (iOS schreibt den App-Namen selbst dazu). **Zahnrad = eigener Reiter** (vom Nutzer, Fassung 21.10. e): `MITT_OFFEN` zeigt `#mitt` in `main`, das bei den Takten nicht neu gebaut wird; Reiter-Knöpfe und Tippen in der Woche schließen ihn, der Mannschafts-Reiter bleibt gemerkt. **Außerhalb der App** (vom Nutzer): iPhone in Safari → Anleitung „bitte installieren“ (Teilen → Zum Home-Bildschirm), Computer → Anleitung für iPhone und Android mit Adresse (`installHtml`), Android → Anleitung „App installieren“ (auch im Teilen-Text, Fassung 22.10. a; vom Nutzer, Fassung g: **Mitteilungen auf jedem Gerät nur in der installierten App, in jedem Browser nur die Anleitung**). Dafür hat `fussball.webmanifest` Symbole (`bilder/fussball-192.png`, `-512.png`, aus dem Vereinslogo, weißer Rand für Androids runde Maske), sonst legt Chrome nur ein Lesezeichen an, das im Browser aufgeht (`istApp` bliebe falsch). Auf Android nicht ausprobiert. **Zahnrad sehen weiterhin nur Geräte mit 5×-Logo** — für alle erst mit Stufe 3. Erster Lauf der Action mit Mitteilungen am 21.10. grün. Tests mit eigenen kleinen Daten (nicht den echten, die ändern sich), Versand mit nachgebautem D1 und Uhrzeiten; Gegenprobe gemacht. **Übersicht auf `?zahlen`** (vom Nutzer, 21.10.: „nicht nur was rausging, sondern ob alles rausging“): Abschnitt „Mitteilungen“ unten — Handys angemeldet/mit Auswahl, „Gewählt“ je Mannschaft und Art (bei mehreren Handys mit Anzahl, nie wer; vom Nutzer), heutige Live-Spiele, jede geplante Mitteilung (Datei + `offen` + `gemeldet` der letzten 7 Tage) mit Stand (`mittStatus`): ⏳ wartet, 🌙 wartet bis 7 Uhr, ✓ Zeit an n von m Handys (m = wer es angehakt hat, mit Fehlergrund), ✗ nicht verschickt (abgelaufen). Dafür hat `gemeldet` die Spalten titel, ab, an, passend, fehler, verpasst (`gemeldetSpalten`, legt der Worker selbst an). Ob das iPhone sie angezeigt hat, sieht der Worker nicht. **Grenze für Stufe 3:** Cloudflare gratis ~50 Abrufe je Takt, jede Mitteilung je Handy einer — für viele Nutzer muss der Versand aufgeteilt werden. **Worker neu einfügen nötig.**
**Eigenes Gerät** (vom Nutzer, 21.10.2026, Fassung 21.10. b: sein iPhone verfälscht beim Bauen die Zahlen): 5× innerhalb von 4 s auf „Gemacht von Laurent R.“ tippen → Nachfrage → `fussball_v1_ich`; dann gehen `zaehle` und `angesehen` mit `&ich=1`, der Worker schreibt nur in die Tabelle `ich` (`tag, was = oeffnung|umschalten`) und zeigt sie unten auf `?zahlen` getrennt. **Zahlen-Seite fürs Handy** (vom Nutzer, 21.10.: Haupttabelle zu breit): Tag als „Mi 21.10.“, „Öffn.“, Neu nur als Zahl (vor dem 21.10. „–“), App/Browser der Neuen im aufklappbaren Tag; bei 390 px geprüft. Fußzeile sagt „Dieses Gerät zählt nicht in der Statistik mit.“, nochmal 5× schaltet zurück. Safari und Home-Bildschirm einzeln einschalten. Was vorher gezählt wurde, bleibt drin (keine Kennung, nicht trennbar). **Worker neu einfügen nötig.**
Fußzeile nennt die Abrufzeiten genau (vom Nutzer): täglich 7:00, 12:00 (seit 27.10.2026, vom Nutzer) und 23:30, Mo–Fr 22:15, Sa/So 8–22
alle 15 min. Dafür rechnet der Worker den Wochentags-Abend seit 20.10. in Ortszeit (vorher 20:15 UTC).
**Karten-Link am 📍: geprüft und vom Nutzer verworfen** (20.10., „nur ein Gimmick“): FLF-`sportField` hat nur `id` und `name`; FuPa-`venue` hat lat/long und Adresse, aber nur Seniors/Nati und falsch, wenn FuPa das Spiel falsch führt. **Countdown** (vom Nutzer, 19.10.2026, alle
Reiter): 15 min vor Anpfiff wird daraus „Gleich geht's los! ⚽ · Anpfiff in n Minuten“
(`minutenBisAnpfiff`, aufgerundet, nicht bei Uhrzeit 00:00); ein 10-s-Takt führt die Minuten nach
und baut zum Beginn des Countdowns und beim Anpfiff neu (`UMSCHALT`). Bei Reitern mit Ticker steht
vorher „Liveticker, wenn verfügbar — sobald bei FuPa jemand tickert.“ (nicht mehr „startet mit dem
Anpfiff“: bei den Reserven tickert nicht immer jemand).

**Quelle:** Hinter https://extranet.flf.lu/match steckt `https://extranet.flf.lu/api/graphql`
(Angular-App), antwortet **ohne Anmeldung**, schickt aber **keine CORS-Freigabe** — der Browser
kann sie nicht direkt fragen. Darum: `tools/fussball.mjs` (Node, keine Abhängigkeiten) holt die
Daten. **Takt (Plan B, vom Nutzer 19.10.2026):** Der Cloudflare-Worker (`scheduled`, Cron
`*/15 * * * *`, `abrufFaellig()`) stößt `fussball.yml` per `workflow_dispatch` an — Sa/So 8–22 Uhr
Luxemburger Zeit jede Viertelstunde, Mo–Fr 22:15 Ortszeit (bis 20.10. 20:15 UTC), **jeden Tag 23:30** (vom Nutzer: Länderspiele
um 20:45 sind sonst erst am nächsten Morgen drin). **Und jeden Tag 7:00** (vom Nutzer, 20.10.: die FLF trug Seniors 2 vom 19.10. erst nach dem 23:30-Lauf ein; geholt hat es dann GitHubs Reserve um 00:56 statt 00:37). **Eingefügt vom Nutzer am 20.10., geprüft: Anstoß 7:00:23, Lauf grün.** GitHubs eigener Zeitplan bleibt als Reserve:
Sa/So stündlich (:17 UTC 6–20), Mo–Fr 19:17 UTC, täglich 22:37 UTC. Doppelte Läufe schaden nicht (`concurrency`,
Commit nur bei Änderung). Abwechseln GitHub/Cloudflare im Viertelstundentakt hat der Nutzer
vorgeschlagen, abgeraten: GitHub kommt ~20 min zu spät oder gar nicht, das gäbe Lücken.
Der Worker braucht das Secret `GITHUB_TOKEN` (Fine-grained, nur dieses Repo, Actions: Read and
write). **Eingerichtet vom Nutzer am 19.10.2026: Token ohne Ablaufdatum („No expiration“), Secret
unter „Runtime variables and secrets“, Cron Trigger „every 15 minutes“, neuer Code eingefügt**
(Länderspiel-Slug geprüft: 200). Wird das Token je gelöscht oder widerrufen, meldet der Worker
401 im Log und nur die Reserve läuft; dann neues Token anlegen und im Worker ersetzen. Ein „Neu laden“, das die Action startet, ginge nur mit einem GitHub-Schlüssel in der
öffentlichen Datei — abgelehnt; live ginge nur über einen eigenen Vermittler (Cloudflare Worker),
dem Nutzer als zu viel Aufwand vorgeschlagen. Einen „Neu laden“-Knopf gibt es darum nicht mehr
(hätte nur die Datei neu gelesen; das passiert beim Öffnen und bei `visibilitychange` ohnehin).
Die Action committet `data/fussball.json` nur bei inhaltlicher Änderung. Die App liest von
`raw.githubusercontent.com` (CORS `*`, 5 min Cache, wartet nicht auf GitHub Pages), Rückfall
`data/fussball.json` relativ, letzter Stand in localStorage (`fussball_v1_data`) für offline.
Achtung beim lokalen Arbeiten: Die Action committet auf `main` — vor dem Push `git pull --rebase`.
Unten in der App steht „Gemacht von Laurent R.“ mit dem Vereinslogo (vom Nutzer so gewünscht,
kein Fußball-Emoji). Darüber „App teilen“ (vom Nutzer): `navigator.share` mit seinem
Einladungstext (`TEILEN_TEXT`, Link darin). **Nur `text`, kein `url`** — mit `url` ließ iMessage
den Text weg (am iPhone gemeldet), WhatsApp nicht. Ohne Teilen-Leiste in die Zwischenablage.
**Fassung:** `FASSUNG` steht ganz unten — bei jeder Änderung an `fussball.html` hochzählen; am
iPhone läuft nach einem Push oft noch die alte Datei (Zwischenspeicher), erst Fassung prüfen lassen.

**Liveticker auch für Seniors 2 und 3** (vom Nutzer, 19.10.2026, Fassung q). FuPa tickert die Réserves
regelmäßig (2026-27: Seniors 2 4 von 6 Pflichtspielen, Seniors 3 alle 8; wechselnde Tickerer, oft
der Gegner). FuPa-Teams `fc-koeppchen-mr1-<Saison>` = Réserves I, `mr2` = Réserves II. **Worker
unverändert** (sucht per `?anstoss=` nur Seniors 1): Der FLF-Abruf holt die FuPa-Slugs vorab
(`reserveHolen`/`reserveSlugs`, Spiele gestern bis +3 Wochen, über `passendesSpiel`) nach
`D.fupa` (FLF-Spiel-ID → Slug); die App fragt den Worker damit direkt (`liveSpiel(v, now, fupa)`).
Ohne Slug (FuPa führt das Spiel noch nicht) kein Ticker. Kein GitHub-Lauf, keine live.json für die
Reserven. **Heim/Gast**: FuPa führte Beggen–Koeppchen II (23.10.) andersherum als die FLF (FLF
stimmt, Stadion in Beggen) — der Kasten nimmt dann FuPas Reihenfolge, sonst stünde der Stand
verkehrt (Slug beginnt mit der Heimmannschaft). Im Browser mit nachgebautem Worker geprüft.

**Live-Ticker Seniors 1 (gebaut 18.10.2026, vom Nutzer gewünscht).** Test am 18.10. gegen Beggen:
**die FLF trägt während des Spiels nichts ein** (alle Felder leer), **FuPa liefert live** Stand,
Minute, Halbzeit und Torschützen, sobald jemand am Platz tickert (am 18.10. Paul Krier, CEO von FuPa Luxemburg — sonst wechselnd: 2026-27 bei Seniors 1 zwölf verschiedene Tickerer in 19 Spielen, oft vom Gegner; Stand 22.10.). FuPa Luxemburg = Luxembourg Sports Network (LSN) sàrl, luxemburg@fupa.net; Mutter FuPa GmbH, Fürstenstein bei Passau.
`tools/fussball-live.mjs --wache` + `.github/workflows/fussball-live.yml`: **startet nur 4× am
Tag** (11:23, 14:23, 17:23, 19:23 Winterzeit; der letzte für Abendspiele bis ~22:40). Liegt in den nächsten 170 min ein Anstoß des Reiters
„Seniors 1“ (aus `data/fussball.json`), bleibt der Lauf an, wartet bis 15 min vorher, fragt dann
alle 2 min und committet selbst, bis 180 min nach Anstoß (oder Abpfiff + 2 Abfragen). 170 + 180
min < 6 h Laufzeitgrenze. 180 statt 150, weil Pokal mit Verlängerung und Elfmeterschießen 155–165
min ab Anpfiff dauert (vom Nutzer gefragt); ein Start steigt auch in ein laufendes Spiel ein.
`liveZeit` kennt Verlängerung/Elfmeter nur über Wortteile im FuPa-`period` (gesehen bisher nur
started/halftime/secondHalf) — beim ersten echten Pokalspiel mit Verlängerung nachsehen. Statt 288 Läufen alle 5 min — vom Nutzer so gewollt; ein Zeitplan, der
sich selbst umstellt, geht nicht (GITHUB_TOKEN darf keine Workflow-Dateien ändern). Anstöße der
Seniors 2025–27: 14:00 bis 20:00, meist So 16:00; ein Anstoß vor 11:30 oder nach ~22:40 fiele
durch. Ohne `--wache` fragt das Skript einmal ab (für Hand-Tests). **Push in jedem Takt**
(`sync()`): Am 18.10. ging der Abpfiff verloren — Rebase ohne Git-Namen scheiterte (Name hing nur
per `-c` am Commit), danach hielt der Lauf die lokale Datei für gespeichert. Jetzt `git config`
einmal, und jeder Takt schiebt nach, was noch nicht oben ist. Sonst FuPa-Teamslug aus https://www.fupa.net/club/fc-koeppchen
(`fc-koeppchen-m1-<2026-27>`), Spiel per gleichem Anstoß aus `window.REDUX_DATA` von
`/team/<slug>/matches` (Slug wird in `live.json` gemerkt), dann
`GET https://api.fupa.net/v1/matches/<slug>` (ohne Anmeldung, keine CORS-Freigabe): `homeGoal`,
`awayGoal`, `section` PRE/LIVE/POST, `live.{minute, period started|halftime|secondHalf, running,
lastTimestamp}`, `highlights[type=goal]` mit `primaryRole` und `team.teamSlug`. Geschrieben wird
`data/live.json` **nur bei inhaltlicher Änderung** (`gleich()` ignoriert `minute`/`minuteAt`) —
die App zählt die Minute selbst weiter (`liveZeit`, gedeckelt „45+“/„90+“), sonst gäbe es einen
Commit je 5 min. App: LIVE-Kasten oben im Reiter (`liveAnzeige`), nur bei LIVE/POST, weg sobald
die FLF ein Ergebnis hat oder 4 h nach Anstoß; holt `live.json` jede Minute, solange ein Spiel
im Fenster ist, und baut dann nur die Minute neu (`#liveZeit`), damit Aufgeklapptes offen bleibt.
Grenzen, dem Nutzer gesagt: leer ohne Tickerer, GitHub startet geplante Läufe oft verspätet.
**raw.githubusercontent hält Dateien bis 5 min** (`max-age=300`, am 18.10. geprüft: `?t=` hilft
**nicht**, zweiter Abruf mit anderem `t` war ein Cache-HIT) — über GitHub also 2–7 min Verzögerung.
**Schneller Weg: Cloudflare Worker** (`tools/cloudflare-worker.js`, vom Nutzer gewünscht): App
fragt `WORKER_URL?slug=<FuPa-Slug aus live.json>` jede Minute (bis 23.10. alle 20 s) — **oder, wenn live.json fürs laufende
Spiel noch nichts hat, `?anstoss=<FLF-Anstoß>`**: Dann sucht der Worker selbst (`GET api.fupa.net/v1/teams/
fc-koeppchen-m1-<2026-27>/matches?flavor=current`, Rückfall `past` → `passendesSpiel`, dritte
Kopie, Test prüft). **Nicht über die Webseite**: die gab dem Worker bei Cloudflare am 18.10.
„nicht gefunden“, lokal ging es. Gültige `flavor`: current, past (all/next/upcoming… → 422).
Der GitHub-Lauf sucht seitdem genauso (`fupaSpiele()`), die Webseite wird nirgends mehr gelesen; Saison aus dem Datum, ab Juli neu; nur
±36 h um jetzt; Fund 6 h gemerkt). `liveSpiel()` nimmt das Spiel aus dem FLF-Spielplan, nur für
Reiter „Seniors 1“; `liveBasis()` baut daraus ein Gerüst, `mitWorker()` füllt es (`W.fuer` =
FLF-Spiel-ID). Damit hängt der Kasten nicht mehr am pünktlichen Start des GitHub-Laufs (vom
Nutzer gefragt); der Lauf bleibt Rückfall. Der Worker fragt FuPa der Worker fragt FuPa höchstens
alle 20 s je Spiel (egal wie viele zuschauen), schickt CORS `*`, nur Koeppchen-Slugs. `mitWorker()`
legt seinen Stand über `live.json`; welches Spiel es ist, kommt weiter aus `live.json` (GitHub-
Lauf). Worker weg → GitHub-Stand. Karten im Kasten (`kartenArt`, `ereignisListe`, vom Nutzer gewünscht): FuPa führt sie in
`highlights` als `type: "card"` (gesehen: `card_red` gegen Mersch 11.10.); ob Gelb dort kommt, ist
offen. Seit Fassung h reicht der Worker `karten` mit durch — **neu einfügen nötig** (der alte gibt
nur `tore`; `mitWorker` übernimmt nur Felder, die er schickt, live.json füllt dann die Karten).
Torart im Kasten (`torArt`, vom Nutzer gewünscht) aus FuPas `subtype`; echte Namen am 18.10.
aus 11 Koeppchen-Spielen gesammelt: goal_shoot 34× (kein Zusatz), goal_headed 6× Kopfball,
penalty_foul 5× Elfmeter, goal_scrounger 3× Abstauber, goal_free_kick Freistoß, goal_own_goal
Eigentor, penalty_shootout Elfmeterschießen, goal_distance_shoot Fernschuss. Karten: nur
card_red 1× — Gelb führt FuPa in `highlights` offenbar nicht. `kuerzen()` im Worker und `liveAus()` im Lauf sind zwei Kopien
derselben Umrechnung, der Test prüft, dass sie gleich rechnen. `WORKER_URL` leer = nur GitHub. Eingerichtet vom Nutzer am 18.10.2026:
`https://koeppchen-live.rjtp6r9s9h.workers.dev/` (Cloudflare-Konto des Nutzers). Die Domain ist in der Umgebung freigegeben;
am 18.10. geprüft: liefert 2:1 POST mit drei Toren, CORS `*`, fremder Slug → 400.
Last: Seiten kommen über GitHubs CDN; GitHub begrenzt unangemeldete Abrufe je IP — viele Handys
hinter einer Adresse (Sportplatz-WLAN, Mobilfunk-NAT) könnten anstoßen, nicht geprüft; Rückfall
ist die Pages-Kopie. FuPa (`www.fupa.net`, `api.fupa.net`) ist in der Umgebung
freigegeben; `*.fupa.net` griff nicht. FuPa führt nur Seniors (m1, mr1, mr2) und Damen.

Schnittstelle, ausprobiert (Introspektion ist aus, Felder über Fehlermeldungen gefunden):
- `MatchCriteria`: `clubId, seasonId, matchTypeId (ALL|CC|CUP|FM|PLO), ageCategoryId, divisionId,
  teamId, startDate, endDate`. **`matches` ohne `startDate`/`endDate` → INTERNAL_SERVER_ERROR.**
  `rankings` braucht sie nicht.
- Verein: `clubId` 1003703 („Wormeldange FC Koeppchen“), U13 Minimes = `ageCategoryId` 4.
  Saison aus `defaultValues.currentSeasonId` — wechselt im Juli von selbst.
- **Eine Mannschaft = Altersklasse + Name, nicht die FLF-Nummer** (`ids`): Zur Phase 3 nach der
  Winterpause hat die FLF 2025-26 neue Nummern vergeben (U13 41766 → 43705, U15 41773 → 43706);
  Phase 1 → 2 blieb gleich. Ohne das gäbe es ab Februar zwei Reiter „U13 1“. `id` = erste Nummer
  (die gemerkte Auswahl bleibt gültig). Pokalteams mit gleichem Namen (U15, Réserves) fallen
  dadurch direkt in ihre Ligamannschaft.
- Teams (U13): I = 45396, II = 45397, im Pokal tritt der Verein als 45398 ohne I/II an. Mannschaften
  ohne Ligaspiel bekommen keinen Reiter, ihre Spiele erscheinen bei jedem Reiter **derselben
  Altersklasse** (`aufteilen()`, `ak`) — sonst stünde der U15-Pokal bei der U13.
- `finalHomeScore` vor `homeScore` (Endergebnis, z. B. nach Forfait). Uhrzeit 00:00 = noch nicht
  festgelegt, wird nicht angezeigt.
- Die Seite hat beim Ausprobieren einmal die Verbindung gekappt: Abfragen mit 1 s Pause, Wiederholung.

**Kalender-Abo** (vom Nutzer gewünscht; Abo statt Export, weil verschobene Spiele sonst nicht
mitwandern): Der Abruf schreibt je Reiter `kalender/<reiter>.ics` (z. B. `u13-1.ics`), die App
verlinkt `webcal://strakekine.github.io/panini-wm-2026/kalender/…` — **GitHub Pages** (liefert
`text/calendar`), nicht raw.githubusercontent. Darunter „Klappt nicht?“ mit der https-Adresse zum
Kopieren (Einstellungen → Kalender → Accounts → Andere → Kalenderabo). UID = FLF-Spiel-ID,
`DTSTAMP` fest (sonst neuer Commit bei jedem Lauf), Uhrzeit 00:00 → ganztägig, eigene Mannschaft im Titel
wie der Reiter („Koeppchen U13 1“, Pokal ohne I/II „Koeppchen U13“ — vom Nutzer, sonst waren U13 1
und U11 1 beide „Koeppchen I“), Dauer Seniors 2 h,
U9/U11 1:30, sonst 1:45. **Welche Spiele zu einem Reiter gehören, steht nur in
`tools/fussball.mjs`** (`reiter`, `mit`, `eigeneSpiele`) — App und Kalender lesen dasselbe.
**Am iPhone geprüft (18.10.2026):** Das Abo zieht Commits der Action nach (2:1 gegen Beggen kam
im Kalender an), Pages baut also auch nach Action-Commits neu.
**GitHub lässt Zeitpläne aus (18.10.2026):** Statt alle 15 min lief der FLF-Abruf nur um 14:37 und
18:09 (Ortszeit), der Live-Start um 18:23 gar nicht. Die FLF trug das 2:1 zwischen 18:10 und 19:30
ein; erst ein Handstart (`gh api -X POST …/actions/workflows/fussball.yml/dispatches -f ref=main`)
brachte es in App und Kalender. Möglich, dass es an den vielen Änderungen der Workflow-Dateien an
dem Tag lag — am nächsten Wochenende nachsehen. Dem Nutzer vorgeschlagen, noch offen: die
Live-Wache fragt nach Abpfiff eine Stunde lang alle 15 min selbst die FLF ab — überholt durch
Plan B (Worker stößt an). 18.10. abends: 20:17 → 20:39, 21:17 ausgelassen, 22:17 → 22:40. **19.10. (Mo): Plan B geprüft** — der Worker stieß pünktlich um 20:15:24 UTC an (`workflow_dispatch`, ohne Handstart, Lauf grün); GitHubs eigener Zeitplan (19:17 UTC) lief den ganzen Tag **kein einziges Mal**.

**Klasse wechselt während der Saison** (Phase 1 → 2): gesucht wird nach dem Verein, die Klassen
ergeben sich aus den Spielen. Die zuletzt begonnene Ligaklasse ist die aktuelle, die anderen
„früher“. Ist die aktuelle fertig gespielt und noch kein neues Ligaspiel da, steht oben der
Abschluss (Platz, Auf-/Abstieg) und „neue Klasse noch nicht eingetragen“.

**Auf-/Abstieg** (`REGELN`, Rundschreiben der FLF „Après la Phase 1 2026-2027“, vom Nutzer als
Bild): Kl. I 5./6. runter; II und III 1. hoch, 5./6. runter; IV 1./2. hoch, 5./6. runter; V 1.
jeder Serie und bester Zweiter hoch. Letzte Klasse (U13: VI) hängt laut FLF von den Anmeldungen
ab — dort wird **nichts markiert**, statt etwas zu behaupten. Das Rundschreiben gilt für **U13 und
U15** (für die U15 derselbe Wortlaut, vom Nutzer als Text); Seniors und U9/U11 werden nicht markiert. Regeln gelten je Saison +
Altersklasse + Phase;
für Phase 2 gibt es noch keine, ohne Regel keine Markierung. Neues Rundschreiben → neuer Eintrag.
Stand 18.10.2026: Phase 1 beendet, Koeppchen I Zweiter in Kl. IV → Kl. III; Koeppchen II
Fünfter in Kl. VI. Nächstes Spiel Pokal 1/32 am 24.10. gegen AS Hosingen.

**Testen:** `node test/fussball.mjs` — Aufbereitung aus nachgebauten Rohdaten, Regeln, Reiter,
Abschlusshinweis, 3-h-Grenze für Spiele ohne Ergebnis, Klassenwechsel. Schneidet `Logik`…
`Oberfläche` aus der HTML. Läuft auch vor jedem Abruf in der Action. Gegenprobe gemacht.
**Browser-Tests: Worker-Adresse sperren** (`page.route("**/fckoeppchen.rjtp6r9s9h.workers.dev/**", r => r.abort())`) — am 23.10. zählte ein Ladetest von Claude echt beim Worker (landete als „Roboter“ unter „Andere Länder“, nicht in den Hauptzahlen). Abruf live: `NODE_USE_ENV_PROXY=1 node tools/fussball.mjs` (in der Cloud-Umgebung braucht Node
den Proxy ausdrücklich).

**Wach halten:** GitHub schaltet Zeitpläne nach 60 Tagen ohne Repo-Aktivität ab; Abrufe ohne
Commit zählen nicht (Winterpause). Darum schaltet sich die Action am Ende jedes Laufs per
`gh api -X PUT …/workflows/fussball.yml/enable` selbst wieder ein (`actions: write`), ohne
Leer-Commits. Dass das die Frist zurücksetzt, ist übernommen (keepalive-workflow), nicht über
60 Tage selbst geprüft. Fällt sie trotzdem aus: Actions-Tab → „Fussball-Daten“ → Enable.
`stand` in der JSON ist der Zeitpunkt der letzten **Änderung** (geschrieben wird nur bei
Änderung), die App sagt darum „zuletzt geändert“, nicht „abgerufen“.
Am iPhone noch nicht ausprobiert.
