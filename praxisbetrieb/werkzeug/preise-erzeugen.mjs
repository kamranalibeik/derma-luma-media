// Erzeugt praxisbetrieb/preise.json aus der einzigen Preisquelle der Website
// (derma-luma: supabase/functions/_shared/pricing.ts). Nie preise.json von Hand ändern.
// Aufruf: node --experimental-strip-types praxisbetrieb/werkzeug/preise-erzeugen.mjs <Pfad zu pricing.ts>
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const { TREATMENTS } = await import(pathToFileURL(process.argv[2]).href);
// Übersichtsseiten, die nur Leistungen anderer Gruppen wiederholen
const DOPPELT = new Set(["hyaluron", "biostimulation", "biostimulatoren", "kollagenstimulation"]);
const gruppen = TREATMENTS.filter(t => t.offered && !DOPPELT.has(t.slug)).map(t => {
  const g = t.name.de.replace(/[®™]/g, ""), kern = g.toLowerCase().split(/[\s-]/)[0];
  return { slug: t.slug, name: g, items: t.tiers.filter(x => x.price !== null).map(x => {
    const l = x.label.de.replace(/[®™]/g, "").replace("Handverjuengung", "Handverjüngung").replace("Haende", "Hände").replace("Haende", "Hände");
    return { n: l.toLowerCase().includes(kern) ? l : `${g}: ${l}`, p: x.price };
  }) };
}).filter(g => g.items.length);
// Nicht auf der Preisliste der Website, aber mit Ab-Preis online buchbar (derma-luma-booking, serviceMapping.ts)
const ab = (slug, name, ...items) => gruppen.push({ slug, name, items: items.map(([n, p]) => ({ n, p, ab: true })) });
ab("marionettenfalten", "Marionettenfalten", ["Marionettenfaltenkorrektur", 299]);
ab("microneedling", "Microneedling", ["Microneedling", 299]);
ab("contour-lift", "Contour Lift", ["Contour Lift", 999], ["Contour Lift Plus", 1299]);
ab("julaine", "Julaine", ["Julaine", 999]);
ab("juvelook", "Juvelook", ["Juvelook Unterlider", 999]);
ab("profhilo-structura", "Profhilo Structura", ["Profhilo Structura", 699]);
gruppen.push({ slug: "beratung", name: "Beratung", items: [{ n: "Beratung ohne Behandlung", p: 50 }] });
const namen = gruppen.flatMap(g => g.items.map(i => i.n));
if (new Set(namen).size !== namen.length || namen.some(n => n.includes(";"))) throw new Error("Namen nicht eindeutig: " + namen.filter((n, i) => namen.indexOf(n) !== i));
writeFileSync(new URL("../preise.json", import.meta.url), JSON.stringify({ stand: new Date().toISOString().slice(0, 10), gruppen }, null, 1) + "\n");
console.log(gruppen.length, "Gruppen,", namen.length, "Leistungen");
