const fs = require('fs');
const path = require('path');

const tsContent = fs.readFileSync(path.join(__dirname, 'lib', 'data', 'products.ts'), 'utf-8');
const marker = 'allProducts: Product[] = ';
const mIdx = tsContent.indexOf(marker);
const arrStart = tsContent.indexOf('[', mIdx + marker.length);
const arrEndMatch = tsContent.slice(arrStart).match(/\n\];/);
const arrStr = tsContent.slice(arrStart, arrStart + arrEndMatch.index + 2);
const products = JSON.parse(arrStr);

const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw-products.json'), 'utf-8'));
const rawMap = {};
for (const p of raw) { if (!rawMap[p.handle]) rawMap[p.handle] = p; }

console.log('=== PRODUCT AUDIT ===');
console.log('Total products:', products.length);

// 1. Category counts
console.log('\n--- CATEGORY COUNTS ---');
const cats = {};
products.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
Object.entries(cats).forEach(([k,v]) => console.log('  ' + k + ': ' + v));

// 2. Image reuse check
console.log('\n--- IMAGE REUSE CHECK ---');
const imageMap = {};
let reusedCount = 0;
for (const p of products) {
  for (const img of p.images) {
    if (imageMap[img]) {
      console.log('  REUSED: ' + img + ' in ' + p.id + ' AND ' + imageMap[img]);
      reusedCount++;
    } else {
      imageMap[img] = p.id;
    }
  }
}
console.log('Reused images:', reusedCount);

// 3. Image localization check
console.log('\n--- IMAGE LOCALIZATION ---');
let totalImgs = 0, onDisk = 0, missing = 0, cdnRefs = 0;
const missingList = [];
for (const p of products) {
  for (const img of p.images) {
    totalImgs++;
    if (img.includes('cdn.shopify.com') || img.includes('http')) { cdnRefs++; }
    const localPath = path.join(__dirname, 'public', img);
    if (fs.existsSync(localPath)) { onDisk++; }
    else { missing++; if (missingList.length < 10) missingList.push({ product: p.id, img }); }
  }
}
console.log('Total image refs:', totalImgs);
console.log('On disk:', onDisk);
console.log('Missing:', missing);
console.log('CDN refs:', cdnRefs);
if (missingList.length > 0) {
  console.log('Missing examples:');
  missingList.forEach(m => console.log('  ' + m.product + ' -> ' + m.img));
}

// 4. Image-to-product relevance check (sample 20 products)
console.log('\n--- IMAGE-PRODUCT RELEVANCE (sample 20) ---');
const sample = products.filter((_, i) => i % Math.ceil(products.length / 20) === 0).slice(0, 20);
let suspiciousCount = 0;
for (const p of sample) {
  const rawP = rawMap[p.id];
  if (!rawP) {
    console.log('  WARNING: No raw data for ' + p.id);
    continue;
  }
  const rawImgUrls = (rawP.images || []).map(img => img.src);
  const localImgs = p.images;
  // Check if number of images matches
  const imgCountMatch = localImgs.length <= rawImgUrls.length;
  // Check if the raw product title matches
  const titleMatch = rawP.title === p.title;

  // Check image file size (suspicious if too small or all same size = placeholder)
  const sizes = [];
  for (const img of localImgs.slice(0, 2)) {
    const fp = path.join(__dirname, 'public', img);
    if (fs.existsSync(fp)) sizes.push(fs.statSync(fp).size);
  }
  const avgSize = sizes.length > 0 ? Math.round(sizes.reduce((a,b) => a+b, 0) / sizes.length) : 0;

  if (!titleMatch || !imgCountMatch || avgSize < 2000) {
    suspiciousCount++;
    console.log('  SUSPICIOUS: ' + p.id);
    console.log('    Title match: ' + titleMatch);
    console.log('    Img count: local=' + localImgs.length + ' raw=' + rawImgUrls.length);
    console.log('    Avg img size: ' + avgSize + ' bytes');
  }
}
console.log('Suspicious products in sample:', suspiciousCount + '/' + sample.length);

// 5. Price analysis
console.log('\n--- PRICE ANALYSIS ---');
const prices = products.map(p => p.price).sort((a,b) => a - b);
console.log('Min: $' + prices[0]);
console.log('Max: $' + prices[prices.length-1]);
console.log('Median: $' + prices[Math.floor(prices.length/2)]);
console.log('Under $10:', prices.filter(p => p < 10).length);
console.log('Under $15:', prices.filter(p => p < 15).length);
console.log('Under $20:', prices.filter(p => p < 20).length);
console.log('$3.99-$6.99:', prices.filter(p => p >= 3.99 && p <= 6.99).length);
console.log('Over $500:', prices.filter(p => p > 500).length);
const highPrice = products.filter(p => p.price > 500);
highPrice.forEach(p => console.log('  $' + p.price + ' - ' + p.title.slice(0,70)));

// 6. Data quality
console.log('\n--- DATA QUALITY ---');
const noSku = products.filter(p => !p.sku);
const noSpecs = products.filter(p => Object.keys(p.specs).length === 0);
const noMaterial = products.filter(p => !p.material || p.material === 'Standard');
const noVariants = products.filter(p => !p.variants || p.variants.length === 0);
const badReviews = products.filter(p => p.reviewCount !== p.reviews.length);
const defaultTitle = products.filter(p => p.variants.some(v => v.title === 'Default Title'));
const shortDesc = products.filter(p => p.description.length < 100);
const cssDesc = products.filter(p => p.description.includes('.tr-pdp') || p.description.includes('{max-width'));
console.log('No SKU:', noSku.length);
console.log('No specs:', noSpecs.length);
console.log('No/default material:', noMaterial.length);
console.log('No variants:', noVariants.length);
console.log('reviewCount mismatch:', badReviews.length);
console.log('Default Title variants:', defaultTitle.length);
console.log('Short descriptions (<100 chars):', shortDesc.length);
console.log('CSS-only descriptions:', cssDesc.length);
if (shortDesc.length > 0) {
  console.log('Short desc examples:');
  shortDesc.slice(0, 5).forEach(p => console.log('  [' + p.description.length + '] ' + p.id + ': ' + p.description.slice(0, 80)));
}
if (cssDesc.length > 0) {
  console.log('CSS desc examples:');
  cssDesc.slice(0, 3).forEach(p => console.log('  ' + p.id + ': ' + p.description.slice(0, 80)));
}

// 7. Image count per product
console.log('\n--- IMAGE COUNT PER PRODUCT ---');
const imgCounts = products.map(p => p.images.length);
const oneImg = products.filter(p => p.images.length === 1);
const twoPlus = products.filter(p => p.images.length >= 2);
console.log('1 image:', oneImg.length);
console.log('2+ images:', twoPlus.length);
console.log('Avg images:', (imgCounts.reduce((a,b) => a+b, 0) / products.length).toFixed(1));

// 8. Variant availability
console.log('\n--- VARIANT AVAILABILITY ---');
const allAvailable = products.filter(p => p.variants.every(v => v.available));
const someUnavailable = products.filter(p => p.variants.some(v => !v.available));
const allUnavailable = products.filter(p => !p.variants.some(v => v.available));
console.log('All variants available:', allAvailable.length);
console.log('Some unavailable:', someUnavailable.length);
console.log('All unavailable (sold out):', allUnavailable.length);

// 9. Source store distribution
console.log('\n--- SOURCE STORE DISTRIBUTION ---');
const stores = {};
for (const p of products) {
  const rawP = rawMap[p.id];
  const store = rawP?._source_store || 'unknown';
  stores[store] = (stores[store] || 0) + 1;
}
Object.entries(stores).forEach(([k,v]) => console.log('  ' + k + ': ' + v));

console.log('\n=== AUDIT COMPLETE ===');
