const fs = require('fs');
const c = fs.readFileSync('D:/site-factory/sites/site-015-sim-racing-accessories/nextjs/lib/data/products.ts', 'utf-8');

// Find the array start: line with "allProducts: Product[] = ["
const marker = 'allProducts: Product[] = ';
const markerIdx = c.indexOf(marker);
const arrStart = c.indexOf('[', markerIdx + marker.length);
// Find the matching closing ];  — it's the last ]; in the file
const arrEnd = c.lastIndexOf('];');
const arrStr = c.slice(arrStart, arrEnd + 1);
const products = JSON.parse(arrStr);

console.log('Total products:', products.length);

// Category counts
const cats = {};
products.forEach(p => { cats[p.categorySlug] = (cats[p.categorySlug] || 0) + 1; });
console.log('Category counts:');
Object.entries(cats).forEach(([k,v]) => console.log('  ' + k + ': ' + v));

// Price analysis
const prices = products.map(p => p.price).sort((a,b) => a - b);
console.log('Price range: $' + prices[0] + ' - $' + prices[prices.length-1]);
console.log('Under $15:', prices.filter(p => p < 15).length);
console.log('Under $10:', prices.filter(p => p < 10).length);

// High price outliers
const highPrice = products.filter(p => p.price > 1000);
console.log('Over $1000:', highPrice.length);
highPrice.forEach(p => console.log('  $' + p.price + ' - ' + p.title.slice(0,70)));

// reviewCount === reviews.length
const badReviews = products.filter(p => p.reviewCount !== p.reviews.length);
console.log('reviewCount mismatch:', badReviews.length);

// Images check
let totalImgs = 0, missingImgs = 0;
for (const p of products) {
  for (const img of p.images) {
    totalImgs++;
    const localPath = 'D:/site-factory/sites/site-015-sim-racing-accessories/nextjs/public' + img;
    if (!fs.existsSync(localPath)) missingImgs++;
  }
}
console.log('Images on disk: ' + (totalImgs - missingImgs) + '/' + totalImgs + ' (missing: ' + missingImgs + ')');

// CDN check
console.log('CDN references:', (c.match(/cdn\.shopify\.com/g) || []).length);
console.log('Products without SKU:', products.filter(p => !p.sku).length);
console.log('Products without specs:', products.filter(p => Object.keys(p.specs).length === 0).length);
console.log('Products without material:', products.filter(p => !p.material || p.material === 'Standard').length);
console.log('Default Title variants:', products.filter(p => p.variants.some(v => v.title === 'Default Title')).length);
