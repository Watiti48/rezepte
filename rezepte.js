// Alle Rezepte der Seite. Neue Rezepte hier anhängen, Format siehe README.md, danach: node pruefen.mjs
window.REZEPTE = [
{
  id: "teriyaki-haehnchen",
  titel: "Teriyaki-Hähnchen mit Jasminreis",
  arten: ["Asiatisch", "Hähnchen", "Reisgerichte"],
  kost: "fleisch",
  neu: "2026-11-27",
  personen: 1,
  minuten: 12,
  zeiten: [["Am Herd", "ca. 12 Min."], ["Reis, nebenbei", "12 Min."]],
  tags: ["asiatisch", "japanisch", "Reis", "Pfanne", "schnell"],
  tuch: "#1f8a9e",
  bild: { besteck: "staebchen", lagen: [
    { form: "reis", farbe: "#fffaf0", x: -26, y: -14, r: 50 },
    { form: "sauce", farbe: "#8a3a12", x: 24, y: 18, r: 42 },
    { form: "stuecke", farbe: "#c4621d", x: 24, y: 16, r: 36, n: 9 },
    { form: "ringe", farbe: "#4f9a2f", x: 8, y: 4, r: 48, n: 9 },
    { form: "punkte", farbe: "#fff0c2", x: 24, y: 16, r: 36, n: 22 } ] },
  dauer: { fest: 18, jePerson: 3 },
  naehrwerte: { kcal: 640, eiweiss: 49, kohlenhydrate: 76, fett: 15 },
  zutaten: [
    { id: "reis", menge: 70, einheit: "g", name: "Jasminreis", gruppe: "Reis", ersatz: [{ menge: 70, einheit: "g", name: "Basmatireis" }, { menge: 80, einheit: "g", name: "Mie- oder Udonnudeln", notiz: "trocken gewogen, nach Packung kochen" }] },
    { id: "reiswasser", menge: 100, einheit: "ml", name: "Wasser für den Reis", gruppe: "Reis" },
    { id: "salz", menge: 0.25, einheit: "TL", name: "Salz", gruppe: "Reis" },
    { id: "haupt", menge: 200, einheit: "g", name: "Hähnchenschenkel ohne Knochen", gruppe: "Pfanne", ersatz: [{ menge: 200, einheit: "g", name: "Hähnchenbrust", notiz: "wird schneller trocken: vom Herd, sobald sie durch ist" }, { menge: 200, einheit: "g", name: "fester Tofu", notiz: "trocken tupfen und knusprig braten" }] },
    { id: "oel", menge: 1, einheit: "TL", name: "Öl", gruppe: "Pfanne" },
    { id: "knoblauch", menge: 1, name: "Knoblauchzehe", plural: "Knoblauchzehen", notiz: "fein gehackt", gruppe: "Pfanne", ersatz: [{ menge: 0.25, einheit: "TL", name: "Knoblauchpulver", notiz: "erst mit der Soße dazugeben, brennt sonst an" }] },
    { id: "ingwer", menge: 0.5, einheit: "TL", name: "frischer Ingwer", notiz: "gerieben", optional: true, gruppe: "Pfanne", ersatz: [{ menge: 1, einheit: "Prise", name: "gemahlener Ingwer" }] },
    { id: "soja", menge: 3, einheit: "EL", name: "Sojasauce", gruppe: "Soße", ersatz: [{ menge: 3, einheit: "EL", name: "Tamari", notiz: "glutenfrei" }] },
    { id: "suesse", menge: 1, einheit: "EL", name: "Honig oder Zucker", gruppe: "Soße", ersatz: [{ menge: 1, einheit: "EL", name: "Ahornsirup oder Agavendicksaft" }] },
    { id: "sossenwasser", menge: 2, einheit: "EL", name: "Wasser für die Soße", gruppe: "Soße" },
    { id: "sesam", menge: 1, einheit: "TL", name: "Sesam", gruppe: "Zum Anrichten", ersatz: [{ menge: 1, einheit: "TL", name: "gehackte Erdnüsse" }] },
    { id: "zwiebel", menge: 1, name: "Frühlingszwiebel", plural: "Frühlingszwiebeln", notiz: "in Ringen", gruppe: "Zum Anrichten", ersatz: [{ menge: 1, einheit: "EL", name: "Schnittlauch", notiz: "in Röllchen" }] }
  ],
  schritte: [
    { titel: "Reis aufsetzen", text: "{reis} kurz abspülen, mit {reiswasser} und {salz} in einen Topf geben und aufkochen. Deckel drauf, auf kleinste Stufe schalten und quellen lassen – Deckel nicht öffnen.", timer: 720 },
    { titel: "Soße anrühren", text: "Während der Reis quillt: {soja}, {suesse} und {sossenwasser} in einer Tasse verrühren." },
    { titel: "Hähnchen schneiden", text: "{haupt} in mundgerechte Stücke schneiden (ca. 2 cm)." },
    { titel: "Hähnchen anbraten", text: "{oel} in einer Pfanne stark erhitzen. Hähnchen hineingeben und rundum goldbraun braten, bis es durch ist.", timer: 360 },
    { titel: "Knoblauch dazu", text: "{knoblauch} und {ingwer} dazugeben und kurz mitbraten, bis es duftet – nicht verbrennen lassen.", timer: 30 },
    { titel: "Soße einkochen", text: "Soße in die Pfanne gießen und unter Rühren einkochen, bis sie dicklich ist und das Hähnchen glänzend überzieht.", timer: 180 },
    { titel: "Anrichten", text: "Reis mit einer Gabel auflockern, Hähnchen darauf geben und mit {sesam} und {zwiebel} bestreuen." }
  ],
  mehr: { ab: 3, bei: ["Hähnchen anbraten", "Like Chicken anbraten", "Soße einkochen"], text: "Bei dieser Menge portionsweise anbraten, sonst wird nichts knusprig. Die Zeiten gelten je Durchgang, die Soße braucht etwas länger." },
  listen: [ { titel: "Tipps", punkte: [
    "Soße zu dick? Einen Schuss Wasser dazugeben.",
    "Mit Honig brennt die Soße schneller an als mit Zucker." ] } ],
  variante: {
    schalter: "Vegan",
    kost: "vegan",
    arten: ["Asiatisch", "Reisgerichte"],
    titel: "Veganes Teriyaki-„Hähnchen“ mit Jasminreis",
    minuten: 10,
    zeiten: [["Am Herd", "ca. 10 Min."], ["Reis, nebenbei", "12 Min."]],
    bild: { besteck: "staebchen", lagen: [
      { form: "reis", farbe: "#fffaf0", x: -26, y: -14, r: 50 },
      { form: "sauce", farbe: "#a0521c", x: 24, y: 18, r: 42 },
      { form: "stuecke", farbe: "#e0a04a", x: 24, y: 16, r: 36, n: 9 },
      { form: "ringe", farbe: "#4f9a2f", x: 4, y: 2, r: 54, n: 15 },
      { form: "punkte", farbe: "#fff0c2", x: 24, y: 16, r: 36, n: 22 } ] },
    dauer: { fest: 16, jePerson: 3 },
    naehrwerte: { kcal: 640, eiweiss: 44, kohlenhydrate: 73, fett: 17 },
    zutaten: [
      { id: "reis", menge: 70, einheit: "g", name: "Jasminreis", gruppe: "Reis", ersatz: [{ menge: 70, einheit: "g", name: "Basmatireis" }, { menge: 80, einheit: "g", name: "Mie- oder Udonnudeln", notiz: "ohne Ei, trocken gewogen, nach Packung kochen" }] },
      { id: "reiswasser", menge: 100, einheit: "ml", name: "Wasser für den Reis", gruppe: "Reis" },
      { id: "salz", menge: 0.25, einheit: "TL", name: "Salz", gruppe: "Reis" },
      { id: "haupt", menge: 180, einheit: "g", name: "Like Chicken", notiz: "Stücke", gruppe: "Pfanne", ersatz: [{ menge: 180, einheit: "g", name: "fester Tofu", notiz: "trocken tupfen und knusprig braten" }, { menge: 180, einheit: "g", name: "Seitan", notiz: "in Stücken" }] },
      { id: "oel", menge: 1, einheit: "EL", name: "Öl", gruppe: "Pfanne" },
      { id: "knoblauch", menge: 1, name: "Knoblauchzehe", plural: "Knoblauchzehen", notiz: "fein gehackt", gruppe: "Pfanne", ersatz: [{ menge: 0.25, einheit: "TL", name: "Knoblauchpulver", notiz: "erst mit der Soße dazugeben, brennt sonst an" }] },
      { id: "ingwer", menge: 0.5, einheit: "TL", name: "frischer Ingwer", notiz: "gerieben", optional: true, gruppe: "Pfanne", ersatz: [{ menge: 1, einheit: "Prise", name: "gemahlener Ingwer" }] },
      { id: "soja", menge: 3, einheit: "EL", name: "Sojasauce", gruppe: "Soße", ersatz: [{ menge: 3, einheit: "EL", name: "Tamari", notiz: "glutenfrei" }] },
      { id: "suesse", menge: 1, einheit: "EL", name: "Zucker", gruppe: "Soße", ersatz: [{ menge: 1, einheit: "EL", name: "Ahornsirup oder Agavendicksaft" }] },
      { id: "sossenwasser", menge: 2, einheit: "EL", name: "Wasser für die Soße", gruppe: "Soße" },
      { id: "staerke", menge: 0.5, einheit: "TL", name: "Speisestärke", optional: true, gruppe: "Soße", ersatz: [{ menge: 1, einheit: "TL", name: "Weizenmehl", notiz: "kalt anrühren und etwas länger einkochen" }] },
      { id: "sesam", menge: 1, einheit: "TL", name: "Sesam", gruppe: "Zum Anrichten", ersatz: [{ menge: 1, einheit: "TL", name: "gehackte Erdnüsse" }] },
      { id: "zwiebel", menge: 1, name: "Frühlingszwiebel", plural: "Frühlingszwiebeln", notiz: "in Ringen", gruppe: "Zum Anrichten", ersatz: [{ menge: 1, einheit: "EL", name: "Schnittlauch", notiz: "in Röllchen" }] }
    ],
    schritte: [
      { titel: "Reis aufsetzen", text: "{reis} kurz abspülen, mit {reiswasser} und {salz} in einen Topf geben und aufkochen. Deckel drauf, auf kleinste Stufe schalten und quellen lassen – Deckel nicht öffnen.", timer: 720 },
      { titel: "Soße anrühren", text: "Während der Reis quillt: {soja}, {suesse}, {sossenwasser} und {staerke} in einer Tasse verrühren, bis der Zucker gelöst ist." },
      { titel: "Like Chicken anbraten", text: "{oel} in einer Pfanne bei mittlerer bis hoher Hitze erhitzen. {haupt} hineingeben und rundum goldbraun braten.", timer: 300 },
      { titel: "Knoblauch dazu", text: "{knoblauch} und {ingwer} dazugeben und kurz mitbraten, bis es duftet – nicht verbrennen lassen.", timer: 30 },
      { titel: "Soße einkochen", text: "Soße noch mal umrühren, in die Pfanne gießen und unter Rühren einkochen, bis sie dicklich ist und die Stücke glänzend überzieht.", timer: 120 },
      { titel: "Anrichten", text: "Reis mit einer Gabel auflockern, Teriyaki-Stücke darauf geben und mit {sesam} und {zwiebel} bestreuen." }
    ],
    listen: [ { titel: "Tipps", punkte: [
      "Soße zu dick? Einen Schuss Wasser dazugeben.",
      "Passt dazu: Brokkoli oder Paprika, einfach die letzten 4 Minuten mitbraten.",
      "Like Chicken ist vorgegart – es braucht nur Farbe, keine lange Garzeit.",
      "Mit Tofu statt Like Chicken: pro Person 200 g Natur-Tofu ausdrücken, würfeln und in 1–2 EL Öl 6–8 Minuten goldbraun braten." ] } ]
  }
},
{
  id: "bratreis",
  titel: "Gebratener Jasminreis mit Speck, Ei und Sriracha-Mayo",
  arten: ["Asiatisch", "Reisgerichte", "Speck & Ei"],
  kost: "fleisch",
  neu: "2026-12-22",
  personen: 2,
  minuten: 35,
  zeiten: [["Insgesamt", "ca. 35 Min."]],
  tags: ["Bratreis", "Fried Rice", "Bacon", "scharf", "Pfanne"],
  tuch: "#d93a2b",
  bild: { besteck: "staebchen", lagen: [
    { form: "reis", farbe: "#f3d592", x: 0, y: 0, r: 64 },
    { form: "ei", farbe: "#ffc93c", x: 0, y: 2, r: 46, n: 7 },
    { form: "speck", farbe: "#a8321f", x: 0, y: 0, r: 54, n: 9 },
    { form: "ringe", farbe: "#4f9a2f", x: 0, y: 0, r: 56, n: 12 },
    { form: "faeden", farbe: "#ff8a5c", x: 0, y: 4, r: 46, n: 4 } ] },
  dauer: { fest: 31, jePerson: 2 },
  naehrwerte: { kcal: 920, eiweiss: 29, kohlenhydrate: 84, fett: 52 },
  zutaten: [
    { id: "reis", menge: 200, einheit: "g", name: "Jasminreis", notiz: "roh gewogen", gruppe: "Reis", ersatz: [{ menge: 200, einheit: "g", name: "Basmatireis" }, { menge: 500, einheit: "g", name: "gekochter Reis vom Vortag", notiz: "aus dem Kühlschrank, Kochen und Ausdampfen entfallen" }] },
    { id: "reiswasser", menge: 260, einheit: "ml", name: "Wasser für den Reis", gruppe: "Reis" },
    { id: "speck", menge: 150, einheit: "g", name: "dünne Speckscheiben", notiz: "Frühstücksspeck", gruppe: "Pfanne", ersatz: [{ menge: 150, einheit: "g", name: "gekochter Schinken", notiz: "in Streifen, mit etwas mehr Öl braten" }, { menge: 150, einheit: "g", name: "Räuchertofu", notiz: "fleischlos, mit etwas mehr Öl braten" }] },
    { id: "ei", menge: 3, name: "Ei", plural: "Eier", gruppe: "Pfanne", ersatz: [{ menge: 150, einheit: "g", name: "Naturtofu", notiz: "zerbröselt, mit etwas Kurkuma für die Farbe" }] },
    { id: "soja", menge: 2, einheit: "EL", name: "Sojasauce", gruppe: "Pfanne", ersatz: [{ menge: 2, einheit: "EL", name: "Tamari", notiz: "glutenfrei" }] },
    { id: "knoblauch", menge: 1, name: "Knoblauchzehe", plural: "Knoblauchzehen", notiz: "fein gehackt", optional: true, gruppe: "Pfanne", ersatz: [{ menge: 0.25, einheit: "TL", name: "Knoblauchpulver", notiz: "erst mit der Sojasauce dazugeben, brennt sonst an" }] },
    { id: "zwiebel", menge: 2, name: "Frühlingszwiebel", plural: "Frühlingszwiebeln", optional: true, gruppe: "Pfanne", ersatz: [{ menge: 2, einheit: "EL", name: "Schnittlauch", notiz: "in Röllchen, erst am Ende darüberstreuen" }] },
    { id: "oel", menge: 1, einheit: "EL", name: "Öl", notiz: "falls nötig", gruppe: "Pfanne" },
    { id: "pfeffer", menge: 0.25, einheit: "TL", name: "Pfeffer", gruppe: "Pfanne" },
    { id: "mayo", menge: 3, einheit: "EL", name: "Mayonnaise", gruppe: "Sriracha-Mayo", ersatz: [{ menge: 3, einheit: "EL", name: "griechischer Joghurt oder Schmand", notiz: "frischer und leichter" }] },
    { id: "sriracha", menge: 1, einheit: "EL", name: "Sriracha", gruppe: "Sriracha-Mayo", ersatz: [{ menge: 2, einheit: "TL", name: "Sambal Oelek", notiz: "etwas schärfer, eine Prise Zucker dazu" }] },
    { id: "zitrone", menge: 1, einheit: "TL", name: "Zitronen- oder Limettensaft", optional: true, gruppe: "Sriracha-Mayo", ersatz: [{ menge: 1, einheit: "TL", name: "Reisessig oder heller Essig" }] }
  ],
  schritte: [
    { titel: "Reis kochen", text: "{reis} in einem Sieb kurz abspülen und mit {reiswasser} aufkochen. Zugedeckt bei kleinster Hitze garen. Das ist etwas weniger Wasser als üblich, damit der Reis bissfest bleibt.", timer: 720 },
    { titel: "Reis ausdampfen lassen", text: "Den Reis flach auf einem Blech oder großen Teller ausbreiten und ausdampfen lassen. In der Zeit Speck schneiden und Soße anrühren.", timer: 900 },
    { titel: "Soße anrühren", text: "{mayo}, {sriracha} und {zitrone} glatt verrühren. Schärfe nach Geschmack anpassen." },
    { titel: "Speck braten", text: "{speck} quer in 1–2 cm breite Streifen schneiden und ohne Öl bei mittlerer Hitze knusprig braten. Das dauert nur 2–3 Minuten, also dabeibleiben. Speck herausnehmen, das Fett in der Pfanne lassen.", timer: 180 },
    { titel: "Reis anbraten", text: "Ist kaum Fett in der Pfanne, {oel} dazugeben. {knoblauch} und das Weiße von {zwiebel} kurz anbraten, dann den Reis dazu. Bei hoher Hitze braten und nur ab und zu wenden, damit er anröstet.", timer: 240 },
    { titel: "Eier unterrühren", text: "Reis an den Rand schieben, {ei} in die freie Stelle schlagen, verrühren, stocken lassen und dann mit dem Reis vermischen.", timer: 90 },
    { titel: "Fertigstellen", text: "Speck zurück in die Pfanne geben, mit {soja} und {pfeffer} würzen. Das Grün der Frühlingszwiebeln darüberstreuen und mit der Sriracha-Mayo servieren." }
  ],
  mehr: { ab: 4, bei: ["Reis anbraten"], text: "Bei dieser Menge den Reis in mehreren Durchgängen anbraten, sonst dämpft er statt zu rösten. Die Zeiten gelten je Durchgang." },
  listen: [ { titel: "Hinweise", punkte: [
    "Wasser für den Reis: etwa 10–15 % weniger nehmen als auf der Packung angegeben.",
    "Salz erst am Ende probieren, Speck und Sojasauce sind schon salzig." ] } ]
},
{
  id: "crepes",
  titel: "Crêpes von der Crêpe-Platte",
  arten: ["Französisch", "Süßes"],
  kost: "vegetarisch",
  neu: "2026-12-22",
  personen: 3,
  ergibt: [12, "Crêpes"],
  minuten: 60,
  zeiten: [["Teigruhe", "30 Min."], ["Pro Crêpe", "ca. 1,5 Min."]],
  tags: ["süß", "herzhaft", "französisch", "Pfannkuchen", "Dessert", "Frühstück"],
  tuch: "#d99a1f",
  bild: { besteck: "gabel", lagen: [
    { form: "crepes", farbe: "#f2bf62", x: 0, y: 0, r: 60, n: 3 },
    { form: "scheiben", farbe: "#fff0b0", x: 30, y: 34, r: 24, n: 5 },
    { form: "faeden", farbe: "#5a2a14", x: 0, y: 0, r: 52, n: 5 } ] },
  dauer: { fest: 42, jePerson: 6 },
  naehrwerte: { kcal: 620, eiweiss: 21, kohlenhydrate: 75, fett: 25 },
  zutaten: [
    { id: "mehl", menge: 250, einheit: "g", name: "Weizenmehl", notiz: "Type 405", ersatz: [{ menge: 250, einheit: "g", name: "Dinkelmehl Type 630" }] },
    { id: "milch", menge: 500, einheit: "ml", name: "Milch", ersatz: [{ menge: 500, einheit: "ml", name: "Haferdrink" }] },
    { id: "ei", menge: 3, name: "Ei", plural: "Eier", ersatz: [{ name: "Fassung ohne Ei", notiz: "Schalter „Vegan, ohne Ei“ oben im Rezept, Milch darf bleiben" }] },
    { id: "fett", menge: 50, einheit: "g", name: "Butter", notiz: "geschmolzen, plus etwas für die Platte", ersatz: [{ menge: 50, einheit: "g", name: "Margarine" }, { menge: 3, einheit: "EL", name: "neutrales Öl" }] },
    { id: "zucker", menge: 1, einheit: "EL", name: "Zucker", notiz: "für herzhafte Crêpes weglassen", ersatz: [{ menge: 1, einheit: "EL", name: "Honig" }] },
    { id: "salz", menge: 1, einheit: "Prise", name: "Salz" },
    { id: "vanille", menge: 1, einheit: "Päckchen", name: "Vanillezucker", oder: { menge: 1, einheit: "EL", name: "Rum" }, optional: true, ersatz: [{ menge: 1, einheit: "TL", name: "Vanilleextrakt" }] }
  ],
  schritte: [
    { titel: "Teig anrühren", text: "{mehl}, {zucker} und {salz} in eine Schüssel geben. {ei} und die Hälfte von {milch} dazu, glatt rühren. Erst dann die restliche Milch nach und nach unterrühren – so gibt es keine Klümpchen. Wer mag, gibt {vanille} oder Rum dazu." },
    { titel: "Butter rein", text: "{fett} geschmolzen unterrühren. Das Fett sorgt dafür, dass die Crêpes nicht an der Platte kleben." },
    { titel: "Ruhen lassen", text: "Teig abgedeckt ruhen lassen. Er soll am Ende so flüssig wie Sahne sein – sonst mit einem Schuss Milch verdünnen.", timer: 1800 },
    { titel: "Platte vorheizen", text: "Crêpe-Platte auf ca. 200–220 °C bzw. hohe Stufe stellen und 5–10 Min. aufheizen. Vor dem ersten Crêpe dünn mit Butter oder Öl auf Küchenpapier einreiben.", timer: 600 },
    { titel: "Teig verteilen", text: "Eine Kelle Teig (ca. 60–70 ml) in die Mitte gießen und sofort mit dem Teigverteiler (T-Holz) in kreisenden Bewegungen von innen nach außen dünn verstreichen. Teigverteiler vorher kurz in Wasser tauchen, dann klebt nichts." },
    { titel: "Backen", text: "Backen, bis die Oberfläche matt ist und sich der Rand leicht goldbraun löst.", timer: 60 },
    { titel: "Wenden", text: "Mit dem langen Crêpe-Wender unterfahren, wenden, 20–30 Sekunden fertig backen.", timer: 30 },
    { titel: "Füllen", text: "Direkt auf der Platte belegen, zusammenklappen oder rollen. Fertige Crêpes bei 50 °C im Ofen warm halten." }
  ],
  listen: [
    { titel: "Füllideen", punkte: [
      "Süß: Nutella + Banane · Zimt & Zucker · Apfelmus · Zitronensaft + Zucker",
      "Herzhaft (Teig ohne Zucker): Käse + Schinken · Spinat + Feta · Ei direkt auf der Platte aufschlagen" ] },
    { titel: "Tipps", punkte: [
      "Der erste Crêpe misslingt fast immer – er testet Temperatur und Teigmenge.",
      "Crêpe reißt oder ist zu dick? Teig mit etwas Milch verdünnen.",
      "Crêpe bleibt blass oder klebt? Platte ist zu kalt – länger vorheizen.",
      "Crêpe wird schnell dunkel, bevor er verteilt ist? Hitze etwas runter.",
      "Teig hält abgedeckt 1 Tag im Kühlschrank – vor dem Backen kurz durchrühren." ] }
  ],
  variante: {
    schalter: "Vegan, ohne Ei",
    kost: "vegan",
    titel: "Vegane Crêpes von der Crêpe-Platte",
    minuten: 75,
    zeiten: [["Teigruhe", "45–60 Min."], ["Pro Crêpe", "ca. 1,5 Min."]],
    bild: { besteck: "gabel", lagen: [
      { form: "crepes", farbe: "#f0d08c", x: 0, y: 0, r: 60, n: 3 },
      { form: "scheiben", farbe: "#fff0b0", x: 30, y: 34, r: 24, n: 5 },
      { form: "punkte", farbe: "#a5552a", x: 0, y: 0, r: 50, n: 26 } ] },
    dauer: { fest: 57, jePerson: 6 },
    naehrwerte: { kcal: 510, eiweiss: 10, kohlenhydrate: 79, fett: 16 },
    zutaten: [
      { id: "mehl", menge: 250, einheit: "g", name: "Weizenmehl", ersatz: [{ menge: 250, einheit: "g", name: "Dinkelmehl Type 630" }] },
      { id: "milch", menge: 550, einheit: "ml", name: "Hafer- oder Sojadrink", notiz: "nur ohne Ei, nicht vegan: Milch geht auch", ersatz: [{ menge: 550, einheit: "ml", name: "Mandeldrink", notiz: "bräunt etwas weniger" }] },
      { id: "fett", menge: 3, einheit: "EL", name: "neutrales Öl", notiz: "plus etwas für die Platte", ersatz: [{ menge: 50, einheit: "g", name: "vegane Margarine", notiz: "geschmolzen" }] },
      { id: "staerke", menge: 1, einheit: "EL", name: "Speisestärke oder Kichererbsenmehl", notiz: "für mehr Bindung", ersatz: [{ menge: 1, einheit: "EL", name: "Sojamehl" }] },
      { id: "zucker", menge: 1, einheit: "EL", name: "Zucker", notiz: "für herzhafte Crêpes weglassen", ersatz: [{ menge: 1, einheit: "EL", name: "Ahornsirup" }] },
      { id: "salz", menge: 1, einheit: "Prise", name: "Salz" },
      { id: "backpulver", menge: 0.5, einheit: "TL", name: "Backpulver", notiz: "für etwas mehr Lockerheit", optional: true, ersatz: [{ menge: 100, einheit: "ml", name: "Sprudelwasser", notiz: "ersetzt dieselbe Menge Drink" }] }
    ],
    schritte: [
      { titel: "Teig anrühren", text: "{mehl}, {staerke}, {zucker}, {salz} und {backpulver} in eine Schüssel geben. Die Hälfte von {milch} dazu, glatt rühren. Erst dann den Rest nach und nach unterrühren – so gibt es keine Klümpchen." },
      { titel: "Öl rein", text: "{fett} unterrühren. Das Öl sorgt dafür, dass die Crêpes nicht an der Platte kleben." },
      { titel: "Länger ruhen lassen", text: "Teig abgedeckt mindestens 45–60 Minuten ruhen lassen. Ohne Ei bindet nur das Mehl: Je länger der Teig quillt, desto weniger reißen die Crêpes.", timer: 2700 },
      { titel: "Platte vorheizen", text: "Crêpe-Platte auf ca. 200–220 °C bzw. hohe Stufe stellen und 5–10 Min. aufheizen. Vor dem ersten Crêpe besonders gut mit Öl auf Küchenpapier einfetten.", timer: 600 },
      { titel: "Teig verteilen", text: "Eine Kelle Teig (ca. 60–70 ml) in die Mitte gießen und sofort mit dem Teigverteiler (T-Holz) in kreisenden Bewegungen von innen nach außen dünn verstreichen. Teigverteiler vorher kurz in Wasser tauchen, dann klebt nichts." },
      { titel: "Backen", text: "Backen, bis die Oberfläche ganz trocken ist und sich der Rand deutlich löst. Ohne Ei ist der Teig weniger elastisch, zu frühes Wenden zerreißt ihn.", timer: 60 },
      { titel: "Wenden", text: "Mit dem langen Crêpe-Wender unterfahren, wenden, 20–30 Sekunden fertig backen.", timer: 30 },
      { titel: "Füllen", text: "Direkt auf der Platte belegen, zusammenklappen oder rollen. Fertige Crêpes bei 50 °C im Ofen warm halten." }
    ],
    listen: [
      { titel: "Füllideen", punkte: ["Zimt & Zucker · Apfelmus · Banane · Zitronensaft + Zucker"] },
      { titel: "Tipps", punkte: [
        "Das Ergebnis ist etwas weicher und weniger elastisch als mit Ei, aber gut füllbar.",
        "Der erste Crêpe misslingt fast immer – er testet Temperatur und Teigmenge.",
        "Crêpe bleibt blass oder klebt? Platte ist zu kalt – länger vorheizen.",
        "Crêpe wird schnell dunkel, bevor er verteilt ist? Hitze etwas runter." ] }
    ]
  }
}
];
