// Prüft rezepte.js vor dem Veröffentlichen: node pruefen.mjs
import { readFileSync, existsSync } from "node:fs";
const window = {};
new Function("window", readFileSync(new URL("./rezepte.js", import.meta.url), "utf8"))(window);
const FORMEN = ["reis","sauce","stuecke","ringe","punkte","crepes","scheiben","faeden","blaetter","ei","speck"];
const fehler = [], ids = new Set();
for (const r of window.REZEPTE) {
  const f = t => fehler.push(`${r.id}: ${t}`);
  if (!/^[a-z0-9-]+$/.test(r.id) || /-(kochen|variante|original)$|^(art|rueckblick)-|^(ideen|plan|einkauf|mehr)$/.test(r.id)) f("id nur aus a-z, 0-9 und -; nicht auf -kochen, -variante oder -original endend, nicht mit art- oder rueckblick- beginnend, nicht ideen, plan, einkauf oder mehr");
  if (ids.has(r.id)) f("id doppelt"); ids.add(r.id);
  for (const k of ["titel","arten","neu","personen","minuten","zeiten","tuch","bild","zutaten","schritte"]) if (!r[k]) f(`${k} fehlt`);
  if (!["fleisch","fisch","vegetarisch","vegan"].includes(r.kost)) f("kost ungültig");
  if (!Array.isArray(r.arten) || !r.arten.length) f("arten braucht mindestens einen Eintrag");
  if (r.mehr && !(r.mehr.ab && r.mehr.text && Array.isArray(r.mehr.bei))) f("mehr braucht ab, bei und text");
  if (r.variante && (!r.variante.schalter || !["vegetarisch","vegan"].includes(r.variante.kost))) f("variante braucht schalter und kost");
  for (const [wo, v] of [["Basis", r], ["Variante", r.variante && { ...r, ...r.variante }]]) {
    if (!v) continue;
    const z = new Set(v.zutaten.map(x => x.id)), benutzt = new Set(v.schritte.flatMap(s => [...s.text.matchAll(/\{([a-z]+)\}/g)].map(m => m[1])));
    if (z.size !== v.zutaten.length) f(`${wo}: Zutaten-id doppelt`);
    for (const x of v.zutaten) {
      if (x.menge != null && !(x.menge > 0)) f(`${wo}: Menge von ${x.id} ungültig`);
      if (!benutzt.has(x.id)) f(`${wo}: Zutat ${x.id} kommt in keinem Schritt vor`);
    }
    for (const n of benutzt) if (!z.has(n)) f(`${wo}: Schritt nutzt unbekannte Zutat ${n}`);
    if (!["kcal","eiweiss","kohlenhydrate","fett"].every(k => v.naehrwerte?.[k] >= 0) || (wo === "Variante" && !r.variante.naehrwerte)) f(`${wo}: naehrwerte fehlen`);
    else { const n = v.naehrwerte, soll = 4 * n.eiweiss + 4 * n.kohlenhydrate + 9 * n.fett; if (Math.abs(soll - n.kcal) > .12 * n.kcal) f(`${wo}: naehrwerte passen nicht zusammen, aus Eiweiß, Kohlenhydraten und Fett folgen ${soll} kcal`); }
    if (!(v.dauer?.fest >= 0 && v.dauer.jePerson >= 0)) f(`${wo}: dauer braucht fest und jePerson`);
    if (!v.zutaten.some(x => x.ersatz)) f(`${wo}: keine Zutat hat einen ersatz`);
    for (const x of v.zutaten) for (const e of x.ersatz || []) if (!e.name || (e.menge != null && !(e.menge > 0))) f(`${wo}: ersatz für ${x.id} ungültig`);
    if (v.foto && !existsSync(new URL("./" + v.foto, import.meta.url))) f(`${wo}: Foto ${v.foto} fehlt`);
    for (const l of v.bild.lagen) if (!FORMEN.includes(l.form)) f(`${wo}: Bildform ${l.form} unbekannt`);
  }
}
if (fehler.length) { console.error(fehler.join("\n")); process.exit(1); }
console.log(`${window.REZEPTE.length} Rezepte in Ordnung`);
