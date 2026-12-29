// Offizielle Preisliste der Praxis (PDF „Derma Luma Preisliste“, bestätigt am 29.12.2026).
// Gilt vor den Preisen der Website. Neue Preisliste: hier eintragen, dann preise-erzeugen.mjs laufen lassen.
const staffel = (name, ...preise) => preise.map((p, i) => ({ n: `${name} ${i + 1} ml`, p, ml: i + 1 }));
const HYA = [299, 549, 749, 949, 1149]; // Lippen/Kinn/Jawline/Wangen, 1–5 ml
export const STAFFEL_ML = HYA;
export const LISTE = {
  "botox": [["Botox: 1 Zone", 159], ["Botox: 2 Zonen", 259], ["Botox: 3 Zonen", 349], ["Botox: 4 Zonen", 449], ["Botox: 5 Zonen", 549], ["Botox: Fullface", 799]],
  "masseter-botox": [["Masseter-Botox 60 IE", 229], ["Masseter-Botox 90 IE", 319], ["Masseter-Botox 120 IE", 399]],
  "hyperhidrose": [["Schweißdrüsen Achseln 300 IE", 499], ["Schweißdrüsen Achseln 400 IE", 649]],
  "skinbotox": [["Skinbotox", 299]], // Liste: 249 €, Website-Vermerk: am 08.09.2026 auf 299 € entschieden. Skinbotox Deluxe eingestellt.
  "nefertiti-lift": [["Nefertiti-Lift", 349]],
  "fett-weg-spritze": [["Fett-Weg-Spritze Gesicht (bis 10 ml): 1 Sitzung", 249], ["Fett-Weg-Spritze Gesicht (bis 10 ml): 2 Sitzungen", 399], ["Fett-Weg-Spritze Gesicht (bis 10 ml): 3 Sitzungen", 579],
    ["Fett-Weg-Spritze Körper (bis 40 ml): 1 Sitzung", 399], ["Fett-Weg-Spritze Körper (bis 40 ml): 2 Sitzungen", 699], ["Fett-Weg-Spritze Körper (bis 40 ml): 3 Sitzungen", 899]],
  "skinbooster": [["Skinbooster NCTF: 1 Sitzung", 299], ["Skinbooster NCTF: 2 Sitzungen", 599], ["Skinbooster NCTF: 3 Sitzungen", 699]],
  "polynukleotide": [["Polynukleotide: 1 Sitzung", 299], ["Polynukleotide: 2 Sitzungen", 599], ["Polynukleotide: 3 Sitzungen", 699]],
  "profhilo": [["Profhilo: 1 Sitzung", 299], ["Profhilo: 2 Sitzungen", 499]],
  "lippen-unterspritzung": staffel("Lippen", ...HYA), "kinnaufbau": staffel("Kinn", ...HYA), "jawline-filler": staffel("Jawline", ...HYA), "wangenaufbau": staffel("Wangen", ...HYA),
  "nasenkorrektur-ohne-op": [["Nase", 399]], "augenringe": [["Augenringe", 399]], "hyaluronidase": [["Hylase (Hyaluron auflösen)", 199]],
  "sculptra": [["Sculptra 1 Vial", 699], ["Sculptra 2 Vials", 1298], ["Sculptra 3 Vials", 1887], ["Sculptra 4 Vials", 2356], ["Sculptra 5 Vials", 2895], ["Sculptra 6 Vials", 3414]], // Liste nennt den Preis je Vial
  "contour-lift": [["Contour Lift", 999], ["Contour Lift Plus", 1299]],
};
// Website-Stufen, die es auf der Preisliste zusätzlich nicht gibt und die trotzdem wählbar bleiben
export const ZUSATZ = { "botox": /bunny|lippenfalten/i, "hyperhidrose": /hände|stirn|füße/i, "profhilo": /gesicht \+ hals/i, "augenringe": /kombi/i, "kinnaufbau": /kombi/i, "wangenaufbau": /cheek/i, "hyaluronidase": /notfall/i, "lippen-unterspritzung": /kontur/i };
