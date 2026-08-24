const https = require('https');
const fs = require('fs');
const path = require('path');

const IMAGE_URLS_FILE = path.join(__dirname, 'image-urls.json');
const OUTPUT_DIR = path.join(__dirname, 'public', 'products');
const CONCURRENCY = 30;
const TIMEOUT_MS = 4000;
const PREFIX = 'apexrigworks';

function downloadImage(url, destPath) {
  return new Promise((resolve) => {
    if (fs.existsSync(destPath)) { resolve({ status: 'skip' }); return; }
    const req = https.get(url, { timeout: TIMEOUT_MS, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        const newUrl = res.headers.location;
        res.resume();
        if (newUrl) { downloadImage(newUrl, destPath).then(resolve); } else { resolve({ status: 'error' }); }
        return;
      }
      if (res.statusCode !== 200) { resolve({ status: 'error', code: res.statusCode }); res.resume(); return; }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (buf.length < 500) { resolve({ status: 'error', code: 'tiny' }); return; }
        try { fs.writeFileSync(destPath, buf); resolve({ status: 'ok', size: buf.length }); }
        catch (e) { resolve({ status: 'error', error: e.message.slice(0,40) }); }
      });
    });
    req.on('timeout', () => { req.destroy(); resolve({ status: 'timeout' }); });
    req.on('error', () => resolve({ status: 'error' }));
  });
}

(async () => {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const imageUrls = JSON.parse(fs.readFileSync(IMAGE_URLS_FILE, 'utf-8'));
  console.log(`Total: ${imageUrls.length} images`);

  let ok = 0, skip = 0, fail = 0;
  const failed = [];

  for (let i = 0; i < imageUrls.length; i += CONCURRENCY) {
    const batch = imageUrls.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map(item => {
      const safeId = item.productId.replace(/[^a-zA-Z0-9]/g, '');
      const destPath = path.join(OUTPUT_DIR, `${PREFIX}-${safeId}-${item.idx}.jpg`);
      return downloadImage(item.url, destPath);
    }));

    for (let j = 0; j < results.length; j++) {
      const r = results[j];
      if (r.status === 'ok') ok++;
      else if (r.status === 'skip') skip++;
      else { fail++; if (failed.length < 30) failed.push({ url: batch[j].url, ...r }); }
    }

    const done = Math.min(i + CONCURRENCY, imageUrls.length);
    if (done % 100 < CONCURRENCY || done >= imageUrls.length) {
      console.log(`${done}/${imageUrls.length} ok=${ok} skip=${skip} fail=${fail}`);
    }
    // No sleep - go as fast as possible
  }

  console.log(`\nOK=${ok} Skip=${skip} Fail=${fail}`);
  if (failed.length > 0) {
    console.log('First 10 failures:');
    failed.slice(0, 10).forEach(f => console.log(`  ${f.status}: ${f.url?.slice(0, 70)}`));
  }
})();
