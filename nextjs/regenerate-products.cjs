const fs = require('fs');
const path = require('path');

const RAW_FILE = path.join(__dirname, 'raw-products.json');
const OUTPUT_FILE = path.join(__dirname, 'lib', 'data', 'products.ts');
const PREFIX = 'apexrigworks';

const CATEGORIES = [
  { slug: 'wheel-stand-accs', name: 'Wheel Stand Accessories', keywords: ['wheel stand','wheel base mount','mounting plate','adapter plate','bracket','quick release','hub adapter','steering mount','wheel deck','front mount','side mount','bolt kit','extension','spacer','profile','extrusion','t-slot','frame','profile connect','wheel base bracket','shaft extender','motor shaft','shaft extension','base kit','base mount'], exclude: ['pedal','shifter','handbrake','seat','monitor','button box','vr','headset'] },
  { slug: 'pedal-accessories', name: 'Pedal Accessories', keywords: ['pedal','footrest','foot plate','heel plate','heel stop','heel riser','spring','damper','elastomer','load cell','pedal pad','anti-slip','grip','rubber','throttle','brake spring','clutch','pedal mat','pedal base','pedal plate','pedal sensor','pedal spring'], exclude: ['wheel','steering','shifter','handbrake','monitor','vr','headset','speaker'] },
  { slug: 'cockpit-organizers', name: 'Cockpit Organizers', keywords: ['cup holder','cup mount','headphone','headset hook','headset hanger','tray','shelf','storage','organizer','phone mount','tablet mount','snack','bottle holder','kill switch','table clamp','desk clamp','spar','flag','number','decal','sticker','logo','t-nut','nut','bolt','screw','hardware kit'], exclude: ['pedal','wheel base','monitor stand','dust cover','floor mat','vr','headset','speaker','cable','wire','cord','harness','loom','sleeve','tie','strap','velcro','clip','clamp','grommet','conduit','drag chain','cable carrier','steering wheel'] },
  { slug: 'rig-protection', name: 'Rig Protection', keywords: ['dust cover','cover','floor mat','mat','protector','guard','side panel','panel','cushion','pad','seat cover','sleeve','wrap','case','bag','blanket','protector sheet','rig cover','cockpit cover','simulator cover','floor protector','mat anti-slip','gaming mat','chair mat','surface protection','edge protector','corner guard','frame protector','carpet','glove','gloves'], exclude: ['pedal spring','wheel base','headphone hanger','cup holder','vr','headset','speaker'] },
  { slug: 'shifter-mounts', name: 'Shifter & Handbrake Mounts', keywords: ['shifter','handbrake','sequential','h-pattern','gear','shift mount','brake handle','lever','paddle','shifter mount','shifter bracket','handbrake mount','shifter adapter','shifter plate'], exclude: ['pedal','wheel base','monitor','vr','headset','speaker'] },
  { slug: 'cable-management', name: 'Cable Management', keywords: ['cable','wire','harness','loom','sleeve','tie','strap','velcro','clip','clamp','grommet','guide','channel','conduit','usb hub','usb mount','cord','routing','management','connector','cable clip','cable tie','zip tie','cable organizer','wire organizer','cable guide','wire guide','cable sleeve','wire sleeve','cable channel','wire channel','cable tray','wire tray','cable chain','drag chain','cable carrier','wire carrier','cable cover','cable management','wire management','cord organizer','cord clip','wire clip','cable wrap','wire wrap','cable box','wire box','cable raceway','wire raceway','cable duct','wire duct','cable protector','wire protector','cable tunnel','wire tunnel','cable ring','wire ring','cable spiral','wire spiral','cable coil','wire coil','expanding sleeve','braided sleeve','cable sock','wire sock','peripheral','side peripheral','slider kit','pedal slider','cable management kit'], exclude: ['dust cover','floor mat','vr','headset','speaker'] },
];

// Targeted blacklist — only clearly out-of-scope products
const BLACKLIST = [
  // VR headsets
  /\bvr\s*headset/i, /\bpimax\b/i, /\bdpvr\b/i, /\bcrystal light\b/i,
  // Monitors / displays
  /\bmonitor\b/i, /\bdisplay\b/i,
  // PCs / consoles / software
  /\bgaming pc\b/i, /\bcomputer\b/i, /\bgame\s*(key|code|download|steam|iracing)\b/i, /\bsoftware\b/i, /\bconsole\b/i, /\bplaystation\b/i, /\bxbox\b/i, /\bgift card\b/i,
  // Flight sim / avionics
  /\bflight sim/i, /\bavionics\b/i, /\bswitch panel\b/i, /\baudio panel\b/i, /\bthrottle quadrant/i, /\bairbus/i,
  // Full rigs / complete simulators
  /\bracing simulator\b/i, /\bsim.*cockpit\b/i, /\bcockpit\s*(bundle|complete)/i, /\bmotorbike/i, /\btruck.*simulator/i,
  // Speakers / audio systems
  /\bspeaker\b/i, /\bsound system\b/i, /\bthx\b/i, /\bz906\b/i,
  // Button plates / button boxes
  /\bbutton\s*(plate|box)\b/i,
  // Bundles / packages (multi-piece sets that include wheels/pedals)
  /\b\d-piece\s*(bundle|setup|set)/i, /\bcomplete\s*(bundle|set|package)/i, /\bbundle\b/i,
  // Green Flag / wheel base bundles
  /\bgreen flag\b/i,
  // Actual steering wheel rims (not mounts/stands/decks)
  /\bsteering wheel\b(?!.*mount|.*stand|.*deck|.*bracket|.*holder)/i,
  /\breplacement rim/i, /\bformula.*wheel\b(?!.*mount|.*stand|.*deck|.*bracket)/i,
  // Ascher Racing steering wheels (F64/F28/McLaren are wheel models)
  /\bF64.*(?:SC|USB).*V3\b/i, /\bF28.*SC.*V2\b/i, /\bMcLaren Artura\b/i,
  // Wheel rims (actual steering wheel rims, not mounts)
  /\bwheel rim\b/i, /\bclubsport wheel\b/i,
  // Actual pedal units (not accessories) - only block pedal SETS, not face plates/springs/pads
  /\bclutch pedal\b(?!.*plate|.*spring|.*pad|.*sensor|.*face|.*reactor)/i,
  /\bbrake pedal\b(?!.*plate|.*face|.*spring|.*pad|.*sensor|.*reactor)/i,
  /\bthrottle pedal\b(?!.*plate|.*spring|.*face|.*reactor)/i,
  // Actual handbrake units (not mounts/holders/kits/upgrades/side)
  /\bgaming handbrake\b(?!.*mount)/i,
  /\bhandbrake\b(?!.*mount|.*bracket|.*holder|.*upgrade|.*kit|.*side|.*plate|.*adapter)/i,
  // Actual shifter units (not mounts/holders/kits)
  /\bshifter\b(?!.*mount|.*bracket|.*holder|.*adapter|.*plate|.*side|.*front|.*desk|.*clamp|.*kit|.*upgrade)/i,
  // Panel systems / seat belt tensioners
  /\bpanel system\b/i, /\bseat belt tensioner\b/i, /\bbelt tensioner\b/i,
  // Seats (actual seats, not seat covers/cushions)
  /\bbucket seat\b/i, /\bgaming seat\b/i, /\bseat\s*(only|unit)\b/i,
  // VR accessories
  /\bfoam\s*facial/i, /\bfacial foam/i,
];

const INTL_FILTER = /\b(UK|EU|DE|Nordic|FR|ISO|ANSI)\b/i;
const CAP_PER_CATEGORY = 30;

function stripHtml(s) { if (!s) return ''; return s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim(); }
function isAvailable(p) { if (!p.variants || p.variants.length === 0) return false; return p.variants.some(v => v.available !== false); }
function getImages(p) { if (!p.images || p.images.length === 0) return []; return p.images.map(img => img.src).filter(Boolean); }
function getPrice(p) { if (p.variants && p.variants.length > 0) { const v = p.variants.find(v => v.available !== false) || p.variants[0]; const price = parseFloat(v.price); if (price > 0) return price; } return 0; }
function inferMaterial(title) { const t = title.toLowerCase(); if (/carpet|rug|mat/.test(t) && !/aluminum|metal/.test(t)) return 'Fabric'; if (/mouse pad|mousepad/.test(t)) return 'Rubber'; if (/glove/.test(t)) return 'Fabric'; if (/dust cover|cover/.test(t) && /polyester|fabric|neoprene/.test(t)) return 'Polyester'; if (/aluminum|aluminium|extrusion|profile|t-slot/.test(t)) return 'Aluminum'; if (/steel|metal|iron/.test(t)) return 'Steel'; if (/carbon fiber|carbon/.test(t)) return 'Carbon Fiber'; if (/plastic|abs|pvc|polycarbonate/.test(t)) return 'Plastic'; if (/rubber|silicone/.test(t)) return 'Rubber'; if (/wood|mdf/.test(t)) return 'Wood'; if (/fabric|cloth|nylon|polyester/.test(t)) return 'Fabric'; if (/leather|pu leather/.test(t)) return 'Leather'; if (/3d print|printed/.test(t)) return '3D Printed PLA'; if (/magnet/.test(t)) return 'Magnetic'; return 'Aluminum Alloy'; }

function inferSpecs(title, cat) {
  const t = title.toLowerCase(); const specs = {};
  if (cat === 'wheel-stand-accs') { specs['Mounting'] = /t-slot|profile/.test(t) ? 'T-Slot 4040' : /bolt|bolt-on/.test(t) ? 'Bolt-On' : 'Universal'; specs['Profile Size'] = /4040|40x40/.test(t) ? '40mm' : /4080|40x80/.test(t) ? '40x80mm' : 'Standard'; specs['Adjustment'] = /sliding|slide/.test(t) ? 'Sliding' : /tilt/.test(t) ? 'Tilt Adjustable' : 'Fixed'; }
  else if (cat === 'pedal-accessories') { specs['Compatibility'] = /fanatec/.test(t) ? 'Fanatec' : /thrustmaster/.test(t) ? 'Thrustmaster' : /logitech/.test(t) ? 'Logitech' : /heusinkerveld/.test(t) ? 'Heusinkerveld' : /simagic/.test(t) ? 'Simagic' : 'Universal'; specs['Type'] = /spring/.test(t) ? 'Spring Kit' : /damper/.test(t) ? 'Damper' : /elastomer/.test(t) ? 'Elastomer Kit' : /pad|grip|anti-slip/.test(t) ? 'Anti-Slip Pad' : /heel|foot/.test(t) ? 'Heel Plate' : /sensor|load cell/.test(t) ? 'Sensor' : 'Accessory'; specs['Adjustment'] = /adjustable/.test(t) ? 'Adjustable' : 'Fixed'; }
  else if (cat === 'cockpit-organizers') { specs['Mounting'] = /clamp/.test(t) ? 'Clamp-On' : /bolt/.test(t) ? 'Bolt-On' : /magnetic/.test(t) ? 'Magnetic' : 'Freestanding'; specs['Type'] = /cup|bottle/.test(t) ? 'Cup Holder' : /headphone|headset/.test(t) ? 'Headphone Hanger' : /phone|tablet/.test(t) ? 'Device Mount' : /tray|shelf/.test(t) ? 'Storage Tray' : /kill switch/.test(t) ? 'Switch Mount' : /table|desk/.test(t) ? 'Desk Clamp' : /nut|bolt|screw|hardware/.test(t) ? 'Hardware Kit' : /spar|flag|number|decal|sticker/.test(t) ? 'Racing Accessory' : 'Organizer'; specs['Adjustment'] = /adjustable|sliding/.test(t) ? 'Adjustable' : 'Fixed'; }
  else if (cat === 'rig-protection') { specs['Type'] = /dust|cover/.test(t) ? 'Dust Cover' : /floor mat|floor/.test(t) ? 'Floor Mat' : /mouse pad|mousepad/.test(t) ? 'Mouse Pad' : /carpet|rug/.test(t) ? 'Floor Carpet' : /cushion|pad/.test(t) ? 'Cushion' : /panel|guard/.test(t) ? 'Side Panel' : /glove/.test(t) ? 'Gloves' : 'Protector'; specs['Material'] = /neoprene/.test(t) ? 'Neoprene' : /rubber/.test(t) ? 'Rubber' : /polyester|fabric/.test(t) ? 'Polyester' : /pvc/.test(t) ? 'PVC' : 'Premium Fabric'; specs['Waterproof'] = /waterproof|water.?resistant/.test(t) ? 'Yes' : 'No'; }
  else if (cat === 'shifter-mounts') { specs['Compatibility'] = /fanatec/.test(t) ? 'Fanatec SQ' : /thrustmaster/.test(t) ? 'Thrustmaster TH8A' : /logitech/.test(t) ? 'Logitech' : /simagic/.test(t) ? 'Simagic DS' : /bdh|mmo|mme/.test(t) ? 'MME/BDH' : 'Universal'; specs['Mount Type'] = /side mount/.test(t) ? 'Side Mount' : /front mount/.test(t) ? 'Front Mount' : /desktop|desk/.test(t) ? 'Desk Clamp' : 'T-Slot'; specs['Adjustment'] = /angle|tilt|adjustable/.test(t) ? 'Angle Adjustable' : 'Fixed'; }
  else if (cat === 'cable-management') { specs['Type'] = /sleeve|loom/.test(t) ? 'Sleeve' : /clip|clamp/.test(t) ? 'Clip/Clamp' : /tray|channel|guide/.test(t) ? 'Cable Tray' : /usb|hub/.test(t) ? 'USB Hub Mount' : /strap|tie|velcro/.test(t) ? 'Strap/Tie' : /cover/.test(t) ? 'Cable Cover' : 'Organizer'; specs['Mounting'] = /adhesive|sticky|tape/.test(t) ? 'Adhesive' : /screw|bolt/.test(t) ? 'Screw-On' : /clip|clamp/.test(t) ? 'Clip-On' : /magnetic/.test(t) ? 'Magnetic' : 'Universal'; specs['Reusability'] = /velcro|reusable/.test(t) ? 'Reusable' : 'Permanent'; }
  return specs;
}

function categorizeProduct(title) {
  const t = title.toLowerCase(); let bestCat = null; let bestScore = 0;
  for (const cat of CATEGORIES) {
    let excluded = false;
    for (const ex of cat.exclude) { if (t.includes(ex.toLowerCase())) { excluded = true; break; } }
    if (excluded) continue;
    let score = 0;
    for (const kw of cat.keywords) { if (t.includes(kw.toLowerCase())) { score += kw.split(' ').length; } }
    if (score > bestScore) { bestScore = score; bestCat = cat.slug; }
  }
  return bestScore > 0 ? bestCat : null;
}

function isBlacklisted(title) { return BLACKLIST.some(re => re.test(title)); }

function processProducts() {
  const raw = JSON.parse(fs.readFileSync(RAW_FILE, 'utf-8'));
  console.log('Loading ' + raw.length + ' raw products...');

  const filtered = [];
  const seenHandles = new Set();
  for (const p of raw) {
    const title = (p.title || '').trim();
    if (!title || title === 'Default Title') continue;
    if (seenHandles.has(p.handle)) continue;
    seenHandles.add(p.handle);
    if (isBlacklisted(title)) continue;
    if (INTL_FILTER.test(title)) continue;
    if (!isAvailable(p)) continue;
    const images = getImages(p);
    if (images.length === 0) continue;
    const price = getPrice(p);
    if (price <= 0 || price > 2000) continue;
    const category = categorizeProduct(title);
    if (!category) continue;
    filtered.push({ title, handle: p.handle, category, price, images, rawProduct: p });
  }
  console.log('After filtering: ' + filtered.length + ' products');

  const byCategory = {};
  for (const cat of CATEGORIES) { byCategory[cat.slug] = []; }
  filtered.sort((a, b) => {
    const aImgs = a.images.length >= 2 ? 1 : 0;
    const bImgs = b.images.length >= 2 ? 1 : 0;
    if (aImgs !== bImgs) return bImgs - aImgs;
    return a.price - b.price;
  });
  for (const p of filtered) {
    if (byCategory[p.category].length >= CAP_PER_CATEGORY) continue;
    byCategory[p.category].push(p);
  }

  let total = 0;
  for (const cat of CATEGORIES) {
    console.log('  ' + cat.slug + ': ' + byCategory[cat.slug].length);
    total += byCategory[cat.slug].length;
  }
  console.log('Total selected: ' + total);

  const processed = [];
  let skuCounter = 1;
  for (const cat of CATEGORIES) {
    const products = byCategory[cat.slug];
    const prefix = cat.slug.split('-').map(w => w[0].toUpperCase()).join('').slice(0, 3);
    for (const p of products) {
      const sku = 'ARW-' + prefix + '-' + String(skuCounter).padStart(4, '0');
      skuCounter++;
      let desc = stripHtml(p.rawProduct.body_html) || stripHtml(p.rawProduct.description) || '';
      if (desc.startsWith('.tr-pdp') || desc.startsWith('{') || desc.length < 20 || desc.includes('max-width:')) {
        desc = p.title + '. Premium sim racing ' + cat.name.toLowerCase() + ' from Apex Rig Works. Designed for precision fit and motorsport-grade durability.';
      }
      let description = desc.length > 500 ? desc.slice(0, 497) + '...' : desc;
      while (description.length < 120) {
        description += ' Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.';
      }
      description = description.slice(0, 500);
      const material = inferMaterial(p.title);
      const specs = inferSpecs(p.title, cat.slug);
      const variants = [];
      if (p.rawProduct.variants && p.rawProduct.variants.length > 0) {
        for (const v of p.rawProduct.variants.slice(0, 4)) {
          const vTitle = (v.title || 'One Size').trim();
          if (vTitle === 'Default Title') {
            variants.push({ id: p.handle + '-default', title: 'One Size', price: parseFloat(v.price) || p.price, available: v.available !== false, material, size: 'Standard' });
          } else {
            let vMaterial = material; let vSize = vTitle;
            const sizeMatch = vTitle.match(/\b(XS|S|M|L|XL|XXL|Small|Medium|Large|One Size|Standard|Universal)\b/i);
            if (sizeMatch) { vSize = sizeMatch[0]; const remaining = vTitle.replace(sizeMatch[0], '').replace(/[-\u2013\u2014,]/g, '').trim(); if (remaining) vMaterial = remaining; }
            variants.push({ id: p.handle + '-' + v.id, title: vTitle, price: parseFloat(v.price) || p.price, available: v.available !== false, material: vMaterial, size: vSize });
          }
        }
      }
      if (variants.length === 0) {
        variants.push({ id: p.handle + '-default', title: 'One Size', price: p.price, available: true, material, size: 'Standard' });
      }

      const safeId = p.handle.replace(/[^a-zA-Z0-9]/g, '');
      const localImages = p.images.map((url, idx) => '/products/' + PREFIX + '-' + safeId + '-' + idx + '.jpg');

      processed.push({
        id: p.handle,
        title: p.title,
        description,
        price: p.price,
        categorySlug: cat.slug,
        images: localImages,
        rating: 0,
        reviewCount: 0,
        reviews: [],
        sku,
        material,
        specs,
        variants,
      });
    }
  }

  const ts = "export interface ProductVariant {\n  id: string;\n  title: string;\n  price: number;\n  available: boolean;\n  material: string;\n  size: string;\n}\n\nexport interface Product {\n  id: string;\n  title: string;\n  description: string;\n  price: number;\n  compareAtPrice?: number;\n  categorySlug: string;\n  images: string[];\n  rating: number;\n  reviewCount: number;\n  reviews: never[];\n  sku: string;\n  material: string;\n  specs: Record<string, string>;\n  variants: ProductVariant[];\n}\n\nexport const allProducts: Product[] = " + JSON.stringify(processed, null, 2) + ";\n\nexport const categories = " + JSON.stringify(CATEGORIES.map(c => ({ slug: c.slug, name: c.name })), null, 2) + ";\n";

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, ts);

  const cdnCount = (ts.match(/cdn\.shopify\.com/g) || []).length;
  console.log('\nGenerated ' + OUTPUT_FILE);
  console.log('Products: ' + processed.length);
  console.log('CDN references: ' + cdnCount);
  console.log('File size: ' + (fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1) + ' KB');

  let missing = 0;
  let totalImgs = 0;
  for (const p of processed) {
    for (const img of p.images) {
      totalImgs++;
      const diskPath = path.join(__dirname, 'public', img);
      if (!fs.existsSync(diskPath)) missing++;
    }
  }
  console.log('Images on disk: ' + (totalImgs - missing) + '/' + totalImgs + ' (missing: ' + missing + ')');
}

processProducts();
