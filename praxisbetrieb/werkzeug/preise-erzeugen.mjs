// Erzeugt praxisbetrieb/preise.json: zuerst die offizielle Preisliste (preisliste.mjs), dazu Leistungen, die nur auf der
// Website stehen (derma-luma: supabase/functions/_shared/pricing.ts), markiert mit w. Nie preise.json von Hand ändern.
// Aufruf: node --experimental-strip-types praxisbetrieb/werkzeug/preise-erzeugen.mjs <Pfad zu pricing.ts>
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { LISTE, STAFFEL_ML, ZUSATZ } from "./preisliste.mjs";
const { TREATMENTS } = await import(pathToFileURL(process.argv[2]).href);
// Übersichtsseiten, die nur Leistungen anderer Gruppen wiederholen
const DOPPELT = new Set(["hyaluron", "biostimulation", "biostimulatoren", "kollagenstimulation"]);
const gruppen = TREATMENTS.filter(t => t.offered && !DOPPELT.has(t.slug)).map(t => {
  const g = t.name.de.replace(/[®™]/g, ""), kern = g.toLowerCase().split(/[\s-]/)[0];
  return { slug: t.slug, name: g, items: t.tiers.filter(x => x.price !== null).map(x => {
    const l = x.label.de.replace(/[®™]/g, "").replace("Handverjuengung", "Handverjüngung").replace("Haende", "Hände").replace("Haende", "Hände");
    return { n: l.toLowerCase().includes(kern) ? l : `${g}: ${l}`, p: x.price, w: true };
  }) };
}).filter(g => g.items.length);
// Dieselbe Leistung steht auf der Website doppelt mit anderem Preis → es gilt der Eintrag der Preisliste
for (const g of gruppen) if (g.slug === "halsverjuengung" || g.slug === "handverjuengung") g.items = g.items.filter(i => !/nefertiti|profhilo hals|skinbooster/i.test(i.n));
for (const [slug, liste] of Object.entries(LISTE)) {
  const items = liste.map(x => Array.isArray(x) ? { n: x[0], p: x[1] } : x), g = gruppen.find(x => x.slug === slug);
  if (g) g.items = [...items, ...g.items.filter(i => ZUSATZ[slug]?.test(i.n))];
  else gruppen.push({ slug, name: slug === "contour-lift" ? "Contour Lift" : slug, items });
}
// Nicht auf der Preisliste der Website, aber mit Ab-Preis online buchbar (derma-luma-booking, serviceMapping.ts)
const ab = (slug, name, ...items) => gruppen.push({ slug, name, items: items.map(([n, p]) => ({ n, p, ab: true, w: true })) });
ab("marionettenfalten", "Marionettenfalten", ["Marionettenfaltenkorrektur", 299]);
ab("microneedling", "Microneedling", ["Microneedling", 299]);
ab("julaine", "Julaine", ["Julaine", 999]);
ab("juvelook", "Juvelook", ["Juvelook Unterlider", 999]);
ab("profhilo-structura", "Profhilo Structura", ["Profhilo Structura", 699]);
gruppen.push({ slug: "beratung", name: "Beratung", items: [{ n: "Beratung ohne Behandlung", p: 50 }] });
const namen = gruppen.flatMap(g => g.items.map(i => i.n));
if (new Set(namen).size !== namen.length || namen.some(n => n.includes(";"))) throw new Error("Namen nicht eindeutig: " + namen.filter((n, i) => namen.indexOf(n) !== i));
writeFileSync(new URL("../preise.json", import.meta.url), JSON.stringify({ stand: new Date().toISOString().slice(0, 10), staffel_ml: STAFFEL_ML, gruppen }, null, 1) + "\n");
console.log(gruppen.length, "Gruppen,", namen.length, "Leistungen");
