# Product-Led Home Promo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Present real sim-racing accessories in the existing Apex Rig Works Hero while giving payment marks a coherent, production-quality treatment.

**Architecture:** The client home page will read three existing `Product` records and use their already-localized image paths to render a responsive product rail. A single generated, non-product telemetry texture lives in `public/promos/` and is only a background layer. `PaymentIcons` becomes a focused wrapper around maintained brand icon components and keeps its existing API for Footer and Checkout.

**Tech Stack:** Next.js 15, React 19, Tailwind v4, Framer Motion 11, react-icons 5.7.0, Node assertion script.

---

### Task 1: Add an executable product-promo contract

**Files:**
- Create: `hero-promo-check.cjs`
- Test: `hero-promo-check.cjs`

- [ ] **Step 1: Write the failing test**

```js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const page = fs.readFileSync('app/page.tsx', 'utf8');
assert.match(page, /hero-product-rail/, 'Hero must render a product rail');
assert.match(page, /hero-telemetry-map-v1\.png/, 'Hero must use the local non-product texture');
assert.match(page, /240mm-aluminium-profile-side-shifter-handbrake-mount/, 'Hero must include a real product ID');
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node hero-promo-check.cjs`

Expected: an assertion failure for the missing `hero-product-rail` implementation.

- [ ] **Step 3: Add payment assertion to the same test**

```js
const payment = fs.readFileSync('components/ui/PaymentIcons.tsx', 'utf8');
assert.match(payment, /react-icons\/si/, 'PaymentIcons must use maintained brand marks');
assert.match(payment, /SiVisa/, 'PaymentIcons must render Visa');
assert.match(payment, /SiApplepay/, 'PaymentIcons must render Apple Pay');
```

- [ ] **Step 4: Re-run the test before implementation**

Run: `node hero-promo-check.cjs`

Expected: the Hero assertion still fails before the production changes.

### Task 2: Make the Hero product-led with real local media

**Files:**
- Create: `public/promos/hero-telemetry-map-v1.png`
- Modify: `app/page.tsx`
- Test: `hero-promo-check.cjs`

- [ ] **Step 1: Copy the chosen generated non-product texture into `public/promos/hero-telemetry-map-v1.png`**

Use the generated telemetry-map asset only as a dark background layer. Do not alter, replace, or generate item photography.

- [ ] **Step 2: Add a `heroProducts` array selected by catalog ID**

```ts
import { allProducts, categories, type Product } from '@/lib/data/products';

const HERO_PRODUCT_IDS = [
  '240mm-aluminium-profile-side-shifter-handbrake-mount',
  'm6-and-m8-l-bracket',
  '10-set-of-cable-management-clips',
];
const heroProducts = HERO_PRODUCT_IDS
  .map((id) => allProducts.find((product) => product.id === id))
  .filter((product): product is Product => Boolean(product));
```

- [ ] **Step 3: Render the `hero-product-rail` after the hero copy**

```tsx
<div className="hero-product-rail relative z-10 mt-12 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3 lg:absolute lg:right-4 lg:top-1/2 lg:mt-0 lg:w-[min(42vw,610px)] lg:-translate-y-1/2">
  {heroProducts.map((product, index) => {
    const category = categories.find((item) => item.slug === product.categorySlug);
    return (
      <motion.article
        key={product.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.7 + index * 0.12, duration: 0.45 }}
        className={index === 0 ? 'col-span-2 sm:col-span-2 lg:row-span-2' : ''}
      >
        <Link href={`/product/${product.id}`} className="group block overflow-hidden border border-[var(--border-light)] bg-[var(--surface)]/90 p-2 backdrop-blur-sm">
          <div className="aspect-[4/3] overflow-hidden bg-white">
            <img src={product.images[0]} alt={product.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
          </div>
          <div className="p-2.5">
            <p className="font-[var(--display-font)] text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">{category?.name}</p>
            <h2 className="mt-1 line-clamp-2 font-[var(--body-font)] text-sm font-semibold text-[var(--text)]">{product.title}</h2>
            <p className="mt-2 font-[var(--display-font)] text-[10px] tracking-[0.1em] text-[var(--text-dim)]">{product.sku}</p>
          </div>
        </Link>
      </motion.article>
    );
  })}
</div>
```

Keep the Hero copy wrapper `z-20`, the product rail at `z-10`, and the generated background at `z-0`. On mobile, retain its normal flow below the CTAs; on `lg`, position it in the right half without covering the copy.

- [ ] **Step 4: Re-run the static contract**

Run: `node hero-promo-check.cjs`

Expected: Hero assertions pass and payment assertions continue failing until Task 3.

### Task 3: Replace the payment-logo approximations

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `components/ui/PaymentIcons.tsx`
- Test: `hero-promo-check.cjs`

- [ ] **Step 1: Install the maintained brand icon package**

Run: `npm install react-icons@5.7.0`

Expected: `package.json` and lockfile contain `react-icons` version 5.7.0.

- [ ] **Step 2: Replace hand-authored SVG/text logos with the `react-icons/si` brand glyphs**

```tsx
import { SiAmericanexpress, SiApplepay, SiDiscover, SiMastercard, SiPaypal, SiVisa } from 'react-icons/si';

const paymentMarks = [
  { label: 'Visa', Icon: SiVisa },
  { label: 'Mastercard', Icon: SiMastercard },
  { label: 'American Express', Icon: SiAmericanexpress },
  { label: 'Discover', Icon: SiDiscover },
  { label: 'PayPal', Icon: SiPaypal },
  { label: 'Apple Pay', Icon: SiApplepay },
];
```

Render every mark in a consistent 52-by-34px dark-metal tile with `aria-label`, then let the existing wrap behavior create a balanced compact grid on narrow screens.

- [ ] **Step 3: Run the contract test**

Run: `node hero-promo-check.cjs`

Expected: `Product promo contract: PASS`.

### Task 4: Verify behavior and visual geometry

**Files:**
- Modify: `design-qa.md`
- Test: `hero-promo-check.cjs`, `npm run lint`, `npm run build`, `check-routes.cjs`

- [ ] **Step 1: Run static and build checks**

Run: `node hero-promo-check.cjs; npm run lint; npm run build`

Expected: all commands exit 0.

- [ ] **Step 2: Start the local site and execute the route check**

Run: `node check-routes.cjs`

Expected: `36/36 OK, 0 failed`.

- [ ] **Step 3: Capture the desktop and mobile home route**

Use Playwright at 1440×1024 and 390×844. Verify the hero title remains readable, the product rail contains catalog images, the CTA remains accessible, and the mobile page has no horizontal overflow.

- [ ] **Step 4: Save blocking design QA**

Create `design-qa.md` with source and implementation screenshot paths, the two viewport results, inspected payment tiles, and the line `final result: passed` only if all P0-P2 findings are resolved.
