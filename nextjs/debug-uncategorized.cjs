const fs = require('fs');
const raw = JSON.parse(fs.readFileSync('raw-products.json', 'utf-8'));

const CATEGORIES = [
  { slug: 'wheel-stand-accs', keywords: ['wheel stand','wheel base mount','mounting plate','adapter plate','bracket','quick release','hub adapter','steering mount','wheel deck','front mount','side mount','bolt kit','extension','spacer','profile','extrusion','t-slot','frame','profile connect'], exclude: ['pedal','shifter','handbrake','seat','monitor','button box'] },
  { slug: 'pedal-accessories', keywords: ['pedal','footrest','foot plate','heel plate','spring','damper','elastomer','load cell','pedal pad','anti-slip','grip','rubber','throttle','brake spring','clutch'], exclude: ['wheel','steering','shifter','handbrake','monitor'] },
  { slug: 'cockpit-organizers', keywords: ['cup holder','cup mount','headphone','headset','hook','hanger','bracket','tray','shelf','storage','organizer','tool','phone mount','tablet','snack','bottle','mount','holder','accessory','accessories','adapter','plate','connector','join','fitting','angle','corner','t-nut','nut','bolt','screw','hardware','kit','spar','flag','number','decal','sticker','logo','plate'], exclude: ['pedal','wheel base','monitor stand','dust cover','floor mat'] },
  { slug: 'rig-protection', keywords: ['dust cover','cover','floor mat','mat','protector','guard','side panel','panel','cushion','pad','seat cover','sleeve','wrap','case','bag','blanket','protector sheet','rig cover','cockpit cover','simulator cover','floor protector','mat anti-slip','gaming mat','chair mat','surface protection','edge protector','corner guard','frame protector'], exclude: ['pedal spring','wheel base','headphone','cup holder'] },
  { slug: 'shifter-mounts', keywords: ['shifter','handbrake','sequential','h-pattern','gear','shift mount','brake handle','lever','paddle'], exclude: ['pedal','wheel base','monitor'] },
  { slug: 'cable-management', keywords: ['cable','wire','harness','loom','sleeve','tie','strap','velcro','clip','clamp','grommet','guide','tray','channel','conduit','usb hub','usb mount','cord','routing','management','connector','adapter','cable clip','cable tie','zip tie','cable organizer','wire organizer','cable guide','wire guide','cable sleeve','wire sleeve','cable channel','wire channel','cable tray','wire tray','cable chain','drag chain','cable carrier','wire carrier'], exclude: ['pedal','wheel base','monitor','dust cover','floor mat'] },
];

const BLACKLIST = [/\bwheel\s*(direct drive|bundle|set|package)\b/i,/\bdirect drive wheel\b/i,/\bpedal\s*(set|bundle|triple|pair)\b/i,/\bmonitor\b/i,/\bdisplay\b/i,/\bgaming pc\b/i,/\bcomputer\b/i,/\bseat\b(?!\s*(cover|cushion|pad))/i,/\bgame\s*(key|code|download|steam|iracing)\b/i,/\bsoftware\b/i,/\bconsole\b/i,/\bplaystation\b/i,/\bxbox\b/i,/\bgift card\b/i];
const INTL_FILTER = /\b(UK|EU|DE|Nordic|FR|ISO|ANSI)\b/i;

const seenHandles = new Set();
const uncategorized = [];

for (const p of raw) {
  const title = (p.title || '').trim();
  if (!title || title === 'Default Title') continue;
  if (seenHandles.has(p.handle)) continue;
  seenHandles.add(p.handle);
  if (BLACKLIST.some(re => re.test(title))) continue;
  if (INTL_FILTER.test(title)) continue;
  if (!p.variants || p.variants.length === 0 || !p.variants.some(v => v.available !== false)) continue;
  if (!p.images || p.images.length === 0) continue;
  
  const t = title.toLowerCase();
  let matched = false;
  for (const cat of CATEGORIES) {
    let excluded = false;
    for (const ex of cat.exclude) { if (t.includes(ex.toLowerCase())) { excluded = true; break; } }
    if (excluded) continue;
    for (const kw of cat.keywords) { if (t.includes(kw.toLowerCase())) { matched = true; break; } }
    if (matched) break;
  }
  if (!matched) uncategorized.push(title);
}

console.log(`Uncategorized: ${uncategorized.length}`);
uncategorized.slice(0, 80).forEach((t, i) => console.log(`  ${i+1}. ${t}`));
