const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, 'lib', 'data', 'products.ts');
const PREFIX = 'apexrigworks';
const PRODUCTS_DIR = 'products';

// Read current products.ts as text
let content = fs.readFileSync(PRODUCTS_FILE, 'utf-8');

// Extract the allProducts array from the TS file
const match = content.match(/export const allProducts: Product\[\] = (\[[\s\S]*\]);/);
if (!match) {
  console.error('Could not find allProducts array');
  process.exit(1);
}

const products = JSON.parse(match[1]);
console.log(`Loaded ${products.length} products`);

// Replace CDN URLs with local paths
let totalImages = 0;
let missingFiles = 0;

for (const p of products) {
  const safeId = p.id.replace(/[^a-zA-Z0-9]/g, '');
  p.images = p.images.map((url, idx) => {
    const filename = `${PREFIX}-${safeId}-${idx}.jpg`;
    const localPath = `/${PRODUCTS_DIR}/${filename}`;
    const diskPath = path.join(__dirname, 'public', PRODUCTS_DIR, filename);
    if (!fs.existsSync(diskPath)) {
      missingFiles++;
    }
    totalImages++;
    return localPath;
  });
}

// Regenerate with JSON.stringify
const ts = `export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  material: string;
  size: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categorySlug: string;
  images: string[];
  rating: number;
  reviewCount: number;
  reviews: never[];
  sku: string;
  material: string;
  specs: Record<string, string>;
  variants: ProductVariant[];
}

export const allProducts: Product[] = ${JSON.stringify(products, null, 2)};

export const categories = ${JSON.stringify([
  { slug: 'wheel-stand-accs', name: 'Wheel Stand Accessories' },
  { slug: 'pedal-accessories', name: 'Pedal Accessories' },
  { slug: 'cockpit-organizers', name: 'Cockpit Organizers' },
  { slug: 'rig-protection', name: 'Rig Protection' },
  { slug: 'shifter-mounts', name: 'Shifter & Handbrake Mounts' },
  { slug: 'cable-management', name: 'Cable Management' },
], null, 2)};
`;

fs.writeFileSync(PRODUCTS_FILE, ts);

// Verify
const cdnCount = (ts.match(/cdn\.shopify\.com/g) || []).length;
console.log(`Products: ${products.length}`);
console.log(`Total images: ${totalImages}`);
console.log(`Missing on disk: ${missingFiles}`);
console.log(`CDN references: ${cdnCount}`);
console.log(`File size: ${(fs.statSync(PRODUCTS_FILE).size / 1024).toFixed(1)} KB`);

// Category counts
const catCounts = {};
for (const p of products) {
  catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1;
}
for (const [cat, count] of Object.entries(catCounts)) {
  console.log(`  ${cat}: ${count}`);
}
