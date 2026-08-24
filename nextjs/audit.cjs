const fs = require('fs');
const c = fs.readFileSync('D:/site-factory/sites/site-015-sim-racing-accessories/nextjs/lib/data/products.ts', 'utf-8');
const cdnCount = (c.match(/cdn\.shopify\.com/g) || []).length;
const idMatches = c.match(/"id":\s*"[^"]+",/g) || [];
const lines = c.split('\n').length;
console.log('CDN refs:', cdnCount);
console.log('Product ID matches:', idMatches.length);
console.log('Lines:', lines);
console.log('File size KB:', (c.length / 1024).toFixed(1));

// Check for low price items
const priceMatches = c.match(/"price":\s*([0-9.]+)/g) || [];
const prices = priceMatches.map(m => parseFloat(m.match(/([0-9.]+)/)[1]));
const lowPrice = prices.filter(p => p >= 3.99 && p <= 6.99);
console.log('Price range:', Math.min(...prices), '-', Math.max(...prices));
console.log('Low price items ($3.99-$6.99):', lowPrice.length);

// Check reviews
const reviewCountMatches = c.match(/"reviewCount":\s*(\d+)/g) || [];
const reviewsMatches = c.match(/"reviews":\s*\[\]/g) || [];
console.log('reviewCount fields:', reviewCountMatches.length);
console.log('empty reviews arrays:', reviewsMatches.length);
