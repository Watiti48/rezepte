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
  zutaten: [
    { id: "reis", menge: 70, einheit: "g", name: "Jasminreis", gruppe: "Reis" },
    { id: "reiswasser", menge: 100, einheit: "ml", name: "Wasser für den Reis", gruppe: "Reis" },
    { id: "salz", menge: 0.25, einheit: "TL", name: "Salz", gruppe: "Reis" },
    { id: "haupt", menge: 200, einheit: "g", name: "Hähnchenschenkel ohne Knochen", gruppe: "Pfanne" },
    { id: "oel", menge: 1, einheit: "TL", name: "Öl", gruppe: "Pfanne" },
    { id: "knoblauch", menge: 1, name: "Knoblauchzehe", plural: "Knoblauchzehen", notiz: "fein gehackt", gruppe: "Pfanne" },
    { id: "ingwer", menge: 0.5, einheit: "TL", name: "frischer Ingwer", notiz: "gerieben", optional: true, gruppe: "Pfanne" },
    { id: "soja", menge: 3, einheit: "EL", name: "Sojasauce", gruppe: "Soße" },
    { id: "suesse", menge: 1, einheit: "EL", name: "Honig oder Zucker", gruppe: "Soße" },
    { id: "sossenwasser", menge: 2, einheit: "EL", name: "Wasser für die Soße", gruppe: "Soße" },
    { id: "sesam", menge: 1, einheit: "TL", name: "Sesam", gruppe: "Zum Anrichten" },
    { id: "zwiebel", menge: 1, name: "Frühlingszwiebel", plural: "Frühlingszwiebeln", notiz: "in Ringen", gruppe: "Zum Anrichten" }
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
    zutaten: [
      { id: "reis", menge: 70, einheit: "g", name: "Jasminreis", gruppe: "Reis" },
      { id: "reiswasser", menge: 100, einheit: "ml", name: "Wasser für den Reis", gruppe: "Reis" },
      { id: "salz", menge: 0.25, einheit: "TL", name: "Salz", gruppe: "Reis" },
      { id: "haupt", menge: 180, einheit: "g", name: "Like Chicken", notiz: "Stücke", gruppe: "Pfanne" },
      { id: "oel", menge: 1, einheit: "EL", name: "Öl", gruppe: "Pfanne" },
      { id: "knoblauch", menge: 1, name: "Knoblauchzehe", plural: "Knoblauchzehen", notiz: "fein gehackt", gruppe: "Pfanne" },
      { id: "ingwer", menge: 0.5, einheit: "TL", name: "frischer Ingwer", notiz: "gerieben", optional: true, gruppe: "Pfanne" },
      { id: "soja", menge: 3, einheit: "EL", name: "Sojasauce", gruppe: "Soße" },
      { id: "suesse", menge: 1, einheit: "EL", name: "Zucker", gruppe: "Soße" },
      { id: "sossenwasser", menge: 2, einheit: "EL", name: "Wasser für die Soße", gruppe: "Soße" },
      { id: "staerke", menge: 0.5, einheit: "TL", name: "Speisestärke", optional: true, gruppe: "Soße" },
      { id: "sesam", menge: 1, einheit: "TL", name: "Sesam", gruppe: "Zum Anrichten" },
      { id: "zwiebel", menge: 1, name: "Frühlingszwiebel", plural: "Frühlingszwiebeln", notiz: "in Ringen", gruppe: "Zum Anrichten" }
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
  zutaten: [
    { id: "reis", menge: 200, einheit: "g", name: "Jasminreis", notiz: "roh gewogen", gruppe: "Reis" },
    { id: "reiswasser", menge: 260, einheit: "ml", name: "Wasser für den Reis", gruppe: "Reis" },
    { id: "speck", menge: 150, einheit: "g", name: "dünne Speckscheiben", notiz: "Frühstücksspeck", gruppe: "Pfanne" },
    { id: "ei", menge: 3, name: "Ei", plural: "Eier", gruppe: "Pfanne" },
    { id: "soja", menge: 2, einheit: "EL", name: "Sojasauce", gruppe: "Pfanne" },
    { id: "knoblauch", menge: 1, name: "Knoblauchzehe", plural: "Knoblauchzehen", notiz: "fein gehackt", optional: true, gruppe: "Pfanne" },
    { id: "zwiebel", menge: 2, name: "Frühlingszwiebel", plural: "Frühlingszwiebeln", optional: true, gruppe: "Pfanne" },
    { id: "oel", menge: 1, einheit: "EL", name: "Öl", notiz: "falls nötig", gruppe: "Pfanne" },
    { id: "pfeffer", menge: 0.25, einheit: "TL", name: "Pfeffer", gruppe: "Pfanne" },
    { id: "mayo", menge: 3, einheit: "EL", name: "Mayonnaise", gruppe: "Sriracha-Mayo" },
    { id: "sriracha", menge: 1, einheit: "EL", name: "Sriracha", gruppe: "Sriracha-Mayo" },
    { id: "zitrone", menge: 1, einheit: "TL", name: "Zitronen- oder Limettensaft", optional: true, gruppe: "Sriracha-Mayo" }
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
}
];
