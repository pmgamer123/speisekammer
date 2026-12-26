// Baut preise.json aus Open Prices (https://prices.openfoodfacts.org, Daten unter ODbL 1.0).
// Aufruf: node tools/preise.mjs            Nur Open Prices wird abgefragt, keine Prospekt-Seiten.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
const OUT = new URL('../preise.json', import.meta.url), API = 'https://prices.openfoodfacts.org/api/v1/prices';
const since = new Date(Date.now() - 365 * 864e5).toISOString().slice(0, 10), today = new Date().toISOString().slice(0, 10);

// Laden im Namen von OpenStreetMap → Name in der App. „Netto“ allein ist die Kette mit dem Hund.
const SHOP = [['Aldi Nord', /^aldi nord/i], ['Aldi Süd', /^aldi (süd|sued)/i], ['Lidl', /^lidl/i], ['Kaufland', /^kaufland/i], ['Rewe', /^rewe/i], ['Edeka', /^(edeka|e[- ]?center|nah und gut)/i],
  ['Netto', /^netto (marken|city)/i], ['Netto mit Hund', /^netto$/i], ['Penny', /^penny/i], ['Norma', /^norma/i], ['Globus', /^globus$/i], ['Marktkauf', /^marktkauf/i], ['Tegut', /^tegut/i], ['Hit', /^hit$/i], ['Nahkauf', /^nahkauf/i],
  ['V-Markt', /^v-markt/i], ['Alnatura', /^alnatura/i], ["Denn's Biomarkt", /^denn.?s/i], ['dm', /^dm\b/i], ['Rossmann', /^rossmann/i], ['Müller', /^müller$/i], ['Action', /^action$/i], ['Tedi', /^tedi$/i], ['Mix Markt', /^mix markt/i]];
// Artikel → [Kategorien bei Open Food Facts, was im Namen nicht stehen darf, was stehen muss]
const K = {
  Milch: ['homogenized-milks whole-milks semi-skimmed-milks fresh-milks esl-milks uht-milks', /kakao|schoko|erdbeer|banane|kondens|ziege|schaf|pulver|protein|vanille|kaffee|drink|kokos|butter/i, /milch/i],
  Butter: ['butters', /kräuter|erdnuss|schmalz|streich|margarine|knoblauch|ghee|nuss/i, /butter/i], Margarine: ['margarines'], Eier: ['chicken-eggs fresh-eggs', /schoko|gekocht|überrasch/i],
  Käse: ['gouda sliced-cheeses emmentaler edam', /vegan|frisch/i], Gouda: ['gouda'], Mozzarella: ['mozzarella'], Feta: ['feta feta-type-cheeses', null, /feta|hirten|salat/i], Parmesan: ['parmigiano-reggiano grana-padano', null], Frischkäse: ['cream-cheeses', /vegan/i, /frisch|cream|philadel|exquisa|bresso/i],
  Joghurt: ['plain-yogurts yogurts', /drink|soja|vegan|kokos|schoko/i, /jogh?urt/i], Quark: ['quarks', /frucht|kräuter|erdbeer|vanille|dessert|protein/i, /quark/i], Skyr: ['skyrs'], Sahne: ['creams', /sauer|saure|schmand|crème|creme|sprüh|vegan|kokos/i, /sahne/i], Schmand: ['creams sour-creams', null, /schmand/i],
  Brot: ['breads', /knäcke|bröt|toast|zwieback|baguette|aufback|wrap|tortilla|laugen|fladen|sticks|chips|naan|crisp|croûton/i, /brot|laib|kruste/i], Toast: ['toasts sliced-breads', /zwieback|cracker|crostini/i, /toast/i], Brötchen: ['bread-rolls', /burger|hot ?dog/i], Baguette: ['baguettes', null], Croissant: ['butter-croissants croissants', /schoko/i], Brezel: ['bread-pretzels'], Zwieback: ['rusks', null, /zwieback/i],
  Äpfel: ['apples', /saft|mus|chips|ringe|schorle/i], Bananen: ['bananas', /chips|milch|getrock/i], Orangen: ['oranges', /saft/i], Mandarinen: ['mandarin-oranges clementines'], Zitronen: ['lemons', /saft/i], Birnen: ['pears', /dose|saft/i], Trauben: ['grapes', /saft|rosin/i], Erdbeeren: ['strawberries', /konfi|marme|tk|gefro/i], Himbeeren: ['raspberries', /konfi|marme|tief|gefro|crunch|müsli/i, /himbeer/i], Heidelbeeren: ['blueberries', /konfi|marme|tief|gefro|muffin/i], Kiwi: ['kiwis'], Mango: ['mangoes', /saft|chut|getrock|streifen/i], Ananas: ['pineapple', null, /^ananas$/i], Avocado: ['avocados', /öl|dip/i], Melone: ['melons watermelons'], Pflaumen: ['plums'],
  Tomaten: ['fresh-tomatoes tomatoes cherry-tomatoes', /stück|in saft|mark|passiert|gehackt|stückig|geschält|dose|soße|sauce|ketchup|getrock|ganze|polpa|passata|suppe|hering|fein/i], Gurken: ['cucumbers', /essig|gewürz|corni|salz|sauer|senf|einge|knack|glas|mini|spreew|pepin/i, /gurke/i], Paprika: ['sweet-peppers red-bell-peppers', /pulver|gegrill|einge|geröst|edels|chips|mariniert|antip|scharf/i], Kartoffeln: ['potatoes', /chips|püree|salat|puff|kloß|knödel|pommes|tasche|süß|gratin|rösti|ecken|vakuum|suppe/i], Süßkartoffeln: ['sweet-potatoes peeled-sweet-potatoes', /pommes|chips/i], Zwiebeln: ['onions', /röst|ringe|silber|einge|schmalz/i], Frühlingszwiebeln: ['scallions'], Knoblauch: ['garlic', /öl|granul|pulver|einge|butter/i], Karotten: ['carrots', /saft|salat|dose/i], Zucchini: ['zucchini', /anti|gegr/i], Brokkoli: ['broccoli', null, /bro[ck]+oli/i], Blumenkohl: ['cauliflowers'], Champignons: ['mushrooms champignon-mushrooms', /dose|glas|suppe|pastete|getrock|scheiben|wahl/i, /champ|pilz/i], Salat: ['lettuces', /kartoffel|nudel/i], Spinat: ['spinachs', /rahm|blub/i], Kohlrabi: ['kohlrabi'], Radieschen: ['radishes red-radishes'], Ingwer: ['ginger', /tee|shot|saft|bier/i], Lauch: ['leeks'], Spargel: ['asparagus'],
  Hackfleisch: ['ground-meats', /vegan|vegetar|soja|erbse/i, /hack|gehackt/i], Hähnchenbrust: ['chicken-breasts chickens', /aufschnitt|wurst|nugget|vegan|chips|suppe|hauch|gegart|schinken|scheiben|geräuch/i, /brust|filet/i], Salami: ['salami', /pizza|vegan|vegetar|snack|stick|mini|geflügel/i], Schinken: ['hams', /bier|vegan|wurst/i], Bacon: ['bacon bacons', /vegan|chips/i], Bratwurst: ['sausages', /vegan|vegetar/i, /bratw|rostbrat/i], Würstchen: ['sausages', /vegan|vegetar|brat/i, /wiener|würstchen|bockw|frankf/i], Leberwurst: ['liver-sausages', /vegan/i, /leberwurst/i],
  Lachs: ['salmons smoked-salmons', /schinken|vegan|salat|nudel|creme|frischk/i, /lachs/i], Thunfisch: ['canned-tunas tunas', /salat|vegan|pizza|katze/i, /thun/i], Garnelen: ['shrimps prawns', /vegan|salat|nudel|cocktail/i], Fischstäbchen: ['fish-fingers fish-sticks', /vegan/i],
  Pizza: ['frozen-pizzas', /snack|mini|bagu|flamm|rolle/i], Pommes: ['frozen-fries fries oven-fries', /süßkar/i, /pommes|frites/i], Eis: ['ice-cream-tubs', /protein/i],
  Nudeln: ['dry-pastas durum-wheat-pasta', /instant|glutenfrei|linsen|kichererb|protein/i], Spaghetti: ['spaghetti', /sauce|soße|fertig|bolog|carbon|glutenfrei/i], Reis: ['rices', /waffel|milch|fertig|express|nudel|min\b|wok|gebraten|curry|pudding/i, /reis|rice|basmati|jasmin/i], Mehl: ['wheat-flours', /mandel|kokos|panier/i, /mehl/i], Zucker: ['sugars white-sugars', /vanill|puder|gelier|ersatz|kokos/i, /zucker/i], Salz: ['salts', null, /salz/i], Haferflocken: ['rolled-oats rolled-flakes oat-flakes', /crunch|müsli|protein/i, /hafer/i], Müsli: ['mueslis', /riegel/i], Cornflakes: ['corn-flakes', null, /corn/i], Olivenöl: ['olive-oils', null, /oliv/i], Sonnenblumenöl: ['sunflower-oils', null, /sonnen/i], Rapsöl: ['rapeseed-oils colza-oils', null, /raps/i], Essig: ['vinegars', /creme|crema/i],
  'Passierte Tomaten': ['tomato-purees canned-tomatoes tomato-sauces canned-tomato-products', null, /passiert|passata/i], Dosentomaten: ['canned-tomatoes canned-tomato-products', null, /gehackt|stückig|geschält|polpa/i], Tomatenmark: ['tomato-pastes', null, /mark/i], Ketchup: ['ketchup', /curry|gewürz/i], Mayonnaise: ['mayonnaises', /vegan|light|leicht/i, /mayo/i], Senf: ['mustards', /honig|soße|sauce/i], Pesto: ['pestos'], Kichererbsen: ['chickpeas canned-chickpeas', /chips|nudel|snack|püree/i, /kicher/i], Kidneybohnen: ['kidney-beans canned-kidney-beans red-kidney-beans', null, /kidney/i], Mais: ['canned-corn sweet-corn canned-sweet-corn', /waffel|chips/i, /mais/i], Linsen: ['lentils', /chips|suppe|eintopf|nudel|salat/i, /linse/i], Kokosmilch: ['coconut-milks', /drink/i, /koko/i], Oliven: ['olives', /öl|paste|dip/i], Gewürzgurken: ['pickled-gherkins pickled-cucumbers', null],
  Marmelade: ['jams'], Honig: ['honeys', /senf|nuss/i], Nutella: ['cocoa-and-hazelnuts-spreads chocolate-spreads', null, /^nutella$/i], Erdnussbutter: ['peanut-butters', /cup|riegel|keks/i],
  Schokolade: ['milk-chocolates dark-chocolates', /keks|riegel|weihn|nikolaus|osterh|kugel|praline|waffel|mandel in|überz|umhüll|creme|minis|bons/i], Chips: ['potato-crisps', /linsen|kicher/i], Gummibärchen: ['gummi-candies'], Kekse: ['biscuits', /riegel|cracker|zwieback|eis/i], Nüsse: ['mixed-nuts nuts', /creme|mus|riegel|schoko/i], Mandeln: ['almonds', /schoko|mus|drink|gebrannt/i], Popcorn: ['popcorn'],
  Wasser: ['mineral-waters natural-mineral-waters spring-waters carbonated-waters', /geschmack|zitron|apfel|aroma|himbeer|iso/i], Cola: ['colas', null, /cola|coke|pepsi/i], Orangensaft: ['orange-juices', /limo|nektar/i], Apfelsaft: ['apple-juices', /schorle/i], Eistee: ['iced-teas ice-teas'], Energydrink: ['energy-drinks'], Bier: ['beers', /frei|0,0|0\.0|radler|malz/i], Kaffee: ['ground-coffees coffees coffee-beans', /latte|cappu|drink|pads|kapsel|caps|löslich|instant|eis|macch|3in1|sticks/i], Tee: ['teas', /eis/i], Hafermilch: ['oat-based-drinks', /kakao|schoko|barista/i, /hafer|oat/i], Kakao: ['cocoa-powders instant-cocoa-beverages chocolate-powders']};
const CAT = {}; for (const [n, [t]] of Object.entries(K)) for (const x of t.split(' ')) (CAT[x] ||= []).push(n);
// Lose Ware kommt nur mit Kategorie, ohne Namen
const RAW = {'butter-croissants': 'Croissant', 'bread-rolls': 'Brötchen', 'bread-pretzels': 'Brezel', scallions: 'Frühlingszwiebeln', cabbages: 'Kohl', 'multigrain-sliced-breads': 'Mehrkornbrot', 'rye-breads': 'Roggenbrot', 'wheat-breads': 'Weizenbrot', breads: 'Brot'};
const tag = t => String(t || '').replace(/^en:/, '');

async function page(n) {
  const q = new URLSearchParams({currency: 'EUR', location__osm_address_country_code: 'DE', date__gte: since, size: 100, page: n, order_by: 'id'});
  for (let k = 0; ; k++) try {
    const r = await fetch(API + '?' + q, {headers: {'user-agent': 'price-list-builder/1.0'}, signal: AbortSignal.timeout(30000)});
    if (!r.ok) throw Error('HTTP ' + r.status); return await r.json();
  } catch (e) { if (k > 3) throw e; await new Promise(r => setTimeout(r, 2000 * (k + 1))); }
}
let all = [];
if (process.argv[2]) all = JSON.parse(readFileSync(process.argv[2]));
else { const f = await page(1); all.push(...f.items); for (let n = 2; n <= f.pages; n += 3) for (const r of await Promise.all([n, n + 1, n + 2].filter(x => x <= f.pages).map(page))) all.push(...r.items);
  // Lieber die alte Liste behalten als eine lückenhafte speichern
  all = [...new Map(all.map(p => [p.id, p])).values()]; if (!all.length || all.length < f.total * .98) throw Error(`Nur ${all.length} von ${f.total} Preisen erhalten`); all.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id); }

const seen = new Map();
for (const p of all) {
  // Aktionspreise sind meist schon vorbei: dann zählt der normale Preis, falls er bekannt ist
  const price = p.price_is_discounted ? p.price_without_discount : p.price, l = p.location || {}, a = p.product || {};
  const shop = SHOP.find(s => s[1].test(l.osm_brand || l.osm_name || ''))?.[0];
  if (!shop || !(price > .04) || price > 150 || p.date > today || p.duplicate_of) continue;
  const raw = p.type === 'CATEGORY', tags = raw ? [tag(p.category_tag)] : (a.categories_tags || []).map(tag);
  let name = raw ? '' : String(a.product_name || '').replace(/&quot;|["„“]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60), qty = 1, unit = '';
  const brand = String(a.brands || '').split(',')[0].trim();
  if (raw) { name = RAW[tags[0]] || CAT[tags[0]]?.[0] || ''; if (p.price_per === 'KILOGRAM') unit = 'kg'; }
  else if (a.product_quantity > 0 && /^(g|ml)$/.test(a.product_quantity_unit || 'g')) { qty = +a.product_quantity; unit = a.product_quantity_unit || (/\d\s*(ml|cl|l)\b/i.test(a.quantity || '') ? 'ml' : 'g'); if (qty >= 1000) { qty /= 1000; unit = unit === 'g' ? 'kg' : 'l'; } qty = Math.round(qty * 1000) / 1000; }
  if (!name) continue;
  const full = brand && name.length < 45 && !name.toLowerCase().includes(brand.toLowerCase()) ? brand + ' ' + name : name;
  const ks = raw ? (K[name] ? [name] : []) : [...new Set(tags.flatMap(t => CAT[t] || []))].filter(n => !(K[n][1]?.test(full)) && (!K[n][2] || K[n][2].test(full)));
  if (ks.includes('Eier')) { qty = 1; unit = 'Packung'; }
  const id = shop + '|' + (raw ? name + unit : p.product_code), o = seen.get(id);
  if (!o || p.date > o.date) seen.set(id, {shop, name: full, price: Math.round(price * 100) / 100, qty, unit, date: p.date, code: raw ? '' : p.product_code, ks});
}
const rows = [...seen.values()], w = u => ({kg: [1000, 'g'], g: [1, 'g'], l: [1000, 'ml'], ml: [1, 'ml']}[u] || [1, u]), pb = r => r.price / (r.qty * w(r.unit)[0]), med = l => l.sort((a, b) => a - b)[l.length >> 1];
// Pro Artikel: übliche Einheit und Packungsgröße finden, Ausreißer und fremde Einheiten weglassen
const ref = {};
for (const n in K) {
  const l = rows.filter(r => r.ks.includes(n)), c = {}; for (const r of l) c[w(r.unit)[1]] = (c[w(r.unit)[1]] || 0) + 1;
  const u = Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0], ok = l.filter(r => w(r.unit)[1] === u); if (!ok.length) continue;
  const m = med(ok.map(pb)), good = new Set(ok.filter(r => pb(r) > m / 3.5 && pb(r) < m * 4));
  for (const r of l) if (!good.has(r)) r.ks = r.ks.filter(x => x !== n);
  ref[n] = [med([...good].map(r => r.qty * w(r.unit)[0])), u];
}
rows.sort((a, b) => a.shop.localeCompare(b.shop) || a.name.localeCompare(b.name));
const shops = [...new Set(rows.map(r => r.shop))], arts = Object.keys(ref);
if (rows.length < 1500) throw Error('Zu wenige Preise: ' + rows.length + ', alte Liste bleibt');
const data = {quelle: 'Open Prices, prices.openfoodfacts.org, ODbL 1.0', stand: today, laeden: shops, artikel: arts.map(n => [n, ...ref[n]]),
  preise: rows.map(r => [shops.indexOf(r.shop), r.name, r.price, r.qty, r.unit, r.date.slice(0, 7), r.code, r.ks.map(k => arts.indexOf(k))])};
const {preise, ...head} = data;
writeFileSync(OUT, JSON.stringify(head).slice(0, -1) + ',"preise":[\n' + preise.map(x => JSON.stringify(x)).join(',\n') + '\n]}\n');
console.log(rows.length, 'Preise,', arts.length, 'Artikel,', shops.join(', '));
