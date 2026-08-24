const assert = require('node:assert/strict');
const fs = require('node:fs');

const page = fs.readFileSync('app/page.tsx', 'utf8');
const styles = fs.readFileSync('app/globals.css', 'utf8');
const payment = fs.readFileSync('components/ui/PaymentIcons.tsx', 'utf8');

assert.match(page, /foundation-hero/, 'Home must render the Foundation Hero');
assert.match(page, /BUILD A RIG THAT HOLDS\./, 'Hero must carry the selected headline');
assert.match(page, /240mm-aluminium-profile-side-shifter-handbrake-mount/, 'Hero must use the real side mount');
assert.match(page, /foundation-category-index/, 'Home must render the linear category index');
assert.match(page, /foundation-product-row/, 'Home must render editorial product rows');
assert.match(page, /m6-and-m8-l-bracket/, 'Home must keep the genuine $4 L-Bracket visible');
assert.doesNotMatch(page, /hero-product-rail/, 'Outgoing Hero product rail must be removed');
assert.doesNotMatch(page, /TypewriterHero/, 'Hero must not delay its conversion copy');
assert.doesNotMatch(page, /hero-telemetry-map-v1\.png/, 'Outgoing dark Hero background must be removed');
assert.match(styles, /\.foundation-hero/, 'Foundation Hero styles must exist');
assert.match(styles, /\.foundation-category-index/, 'Foundation category index styles must exist');
assert.match(styles, /\.foundation-product-row/, 'Foundation product row styles must exist');
assert.match(payment, /react-icons\/si/, 'PaymentIcons must use maintained brand marks');
assert.match(payment, /SiVisa/, 'PaymentIcons must render Visa');
assert.match(payment, /SiMastercard/, 'PaymentIcons must render Mastercard');
assert.match(payment, /SiAmericanexpress/, 'PaymentIcons must render American Express');
assert.match(payment, /SiDiscover/, 'PaymentIcons must render Discover');
assert.match(payment, /SiPaypal/, 'PaymentIcons must render PayPal');
assert.match(payment, /SiApplepay/, 'PaymentIcons must render Apple Pay');

console.log('Foundation home contract: PASS');
