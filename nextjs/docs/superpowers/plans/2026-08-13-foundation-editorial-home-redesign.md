# Foundation Editorial Home Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Apex Rig Works home page as the selected warm-grey engineering-catalogue experience while preserving real product assets, live catalog routes, and existing storefront behavior.

**Architecture:** Keep the redesign isolated to the home page and a namespaced home-style layer. `app/page.tsx` will derive categories and selected products from `allProducts`, then render an immediate Foundation Hero, a linear category index, editorial merchandise rows, the existing build guidance/proof/reviews as rule-separated content bands, and existing working links. `app/globals.css` will add `foundation-*` presentation primitives without altering dark shared-route tokens or Header/Footer behavior.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS v4, `next/image`, Framer Motion, Lucide React, existing local `/public/products` image assets, Node static-contract test, ESLint, Next production build, existing HTTP route checker, Playwright production-preview QA.

---

### Task 1: Establish the Foundation homepage contract (RED)

**Files:**
- Modify: `hero-promo-check.cjs`
- Test: `hero-promo-check.cjs`

- [ ] **Step 1: Replace the old product-rail expectations with the selected design contract.**

  Keep the maintained payment-brand assertions, then make the page assertions express the selected design rather than the outgoing product-card rail:

  ```js
  assert.match(page, /foundation-hero/, 'Home must render the Foundation Hero');
  assert.match(page, /BUILD A RIG THAT HOLDS\./, 'Hero must carry the selected headline');
  assert.match(page, /240mm-aluminium-profile-side-shifter-handbrake-mount/, 'Hero must use the real side mount');
  assert.match(page, /foundation-category-index/, 'Home must render the linear category index');
  assert.match(page, /foundation-product-row/, 'Home must render editorial product rows');
  assert.match(page, /m6-and-m8-l-bracket/, 'Home must keep the genuine $4 L-Bracket visible');
  assert.doesNotMatch(page, /hero-product-rail/, 'Outgoing Hero product rail must be removed');
  assert.doesNotMatch(page, /TypewriterHero/, 'Hero must not delay its conversion copy');
  assert.doesNotMatch(page, /hero-telemetry-map-v1\.png/, 'Outgoing dark Hero background must be removed');
  ```

- [ ] **Step 2: Run the contract before production code changes.**

  Run: `node hero-promo-check.cjs`

  Expected: FAIL on `Home must render the Foundation Hero`, proving the test detects the missing selected design.

- [ ] **Step 3: Record the expected RED result before continuing.**

  The failure must come from an absent Foundation selector or selected Hero copy, not a typo in the test script.

### Task 2: Replace the page composition with data-backed editorial sections (GREEN)

**Files:**
- Modify: `app/page.tsx`
- Test: `hero-promo-check.cjs`

- [ ] **Step 1: Simplify imports and define the exact data selections at module scope.**

  Remove `useState`, `useEffect`, `ProductCard`, and the outgoing Hero rail/typewriter helpers. Keep `Link`, `Image`, `motion`, `RevealOnScroll`, `allProducts`, `categories`, and `Product`. Add only the Lucide symbols used for real controls or existing proof content.

  Define the source-of-truth product IDs and resolve them with the existing typed lookup pattern:

  ```ts
  const FOUNDATION_PRODUCT_IDS = [
    '240mm-aluminium-profile-side-shifter-handbrake-mount',
    'm6-and-m8-l-bracket',
    '10-set-of-cable-management-clips',
  ];

  const foundationProducts = FOUNDATION_PRODUCT_IDS
    .map((id) => allProducts.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));

  const foundationHeroProduct = foundationProducts[0];
  ```

  Stop if `foundationHeroProduct` is not available; do not invent a product fallback.

- [ ] **Step 2: Implement the Foundation Hero as one immediate conversion surface.**

  Render a `section` with `foundation-hero`. Use one `next/image` with `priority`, `fill`, `sizes="(min-width: 1024px) 58vw, 100vw"`, and the Hero product's local `images[0]`. Use this exact semantic hierarchy:

  ```tsx
  <p>01 / The Foundation</p>
  <h1>Build a rig that holds.</h1>
  <p>Precision components for the mounts, profiles, and cable paths that keep every lap stable.</p>
  <Link href="/shop?cat=shifter-mounts">Shop the build <ArrowUpRight aria-hidden="true" /></Link>
  ```

  In the product frame, render only true data: `foundationHeroProduct.sku`, `240mm / 9.45in`, and the category name resolved from `categories`. Create three category links for `shifter-mounts`, `cable-management`, and `rig-protection`; each uses the existing `/shop?cat=<slug>` route.

- [ ] **Step 3: Implement the Component Index as six full-width category rows.**

  For every `categories` entry, calculate `count` from `allProducts`, resolve its first product image, and render one `Link` with `foundation-category-index`. Each row must include its two-digit index, category name, item count, thumbnail via `next/image`, and a Lucide `ArrowUpRight` marked `aria-hidden`. Do not use card containers or a product grid.

- [ ] **Step 4: Implement the Selected Components rows from `foundationProducts`.**

  Map the three resolved product records to `<article className="foundation-product-row">` linked to `/product/${product.id}`. Each row includes a local `next/image`, true title, SKU, category name, `product.specs` Mounting and Profile Size values when present, and `product.price.toFixed(2)`. Ensure the M6/M8 L-Bracket row renders `$4.00` from the catalog data.

- [ ] **Step 5: Recompose existing reliable content instead of retaining card-grid styling.**

  Reuse current `BUILD_STEPS`, `BRAND_PROOF`, and testimonial content with the following section headings: `The Build Sequence`, `Built for the rig`, and `From the Paddock`. Keep the present source text and routes, but render horizontal rule-separated editorial bands. Retain `RevealOnScroll` only for below-the-fold groups; no above-the-fold copy waits on a scroll or typewriter animation.

- [ ] **Step 6: Run the static contract after the page rewrite.**

  Run: `node hero-promo-check.cjs`

  Expected: `Foundation home contract: PASS` (update the success message from the old Product Promo wording).

### Task 3: Add home-scoped editorial presentation rules

**Files:**
- Modify: `app/globals.css`
- Test: `hero-promo-check.cjs`

- [ ] **Step 1: Extend the static contract to protect the required namespaced style layer.**

  Read `app/globals.css` in the script and add:

  ```js
  const styles = fs.readFileSync('app/globals.css', 'utf8');
  assert.match(styles, /\.foundation-hero/, 'Foundation Hero styles must exist');
  assert.match(styles, /\.foundation-category-index/, 'Foundation category index styles must exist');
  assert.match(styles, /\.foundation-product-row/, 'Foundation product row styles must exist');
  ```

- [ ] **Step 2: Run the style-aware contract before CSS implementation.**

  Run: `node hero-promo-check.cjs`

  Expected: FAIL with `Foundation Hero styles must exist`.

- [ ] **Step 3: Append a namespaced Foundation layer in `app/globals.css`.**

  Implement these exact visual roles without changing the existing `:root` variables or shared component styles:

  ```css
  .foundation-page { background: #f1f0ec; color: #13181b; }
  .foundation-hero { background: #f1f0ec; color: #13181b; }
  .foundation-category-index { border-top: 1px solid #c9c9c2; }
  .foundation-product-row { border-top: 1px solid #bec0bb; }
  ```

  Expand the classes with responsive grid sizing, dark graphite text, #00bfe8 measurement accents, #f04d32 calibration dots, focus-visible rings, and mobile stacking. Use layout, spacing, plain surfaces, and hairline rules only; do not introduce a synthetic product asset, SVG illustration, fake logo, or a global dark-token change.

- [ ] **Step 4: Run the static contract after CSS implementation.**

  Run: `node hero-promo-check.cjs`

  Expected: `Foundation home contract: PASS`.

### Task 4: Verify the conversion path and visual fidelity

**Files:**
- Modify: `design-qa.md`
- Evidence: `output/playwright/foundation-home-desktop.png`
- Evidence: `output/playwright/foundation-home-mobile.png`

- [ ] **Step 1: Run static and compiler checks.**

  Run in order:

  ```powershell
  node hero-promo-check.cjs
  npm run lint
  npm run build
  ```

  Expected: contract passes, lint exits 0 with no errors, and the production build exits 0. Existing `@next/next/no-img-element` warnings may remain only in unchanged files.

- [ ] **Step 2: Start a production preview and run the existing route suite.**

  Start `next start -p 3215`, then run `node check-routes.cjs`.

  Expected: `36/36 OK, 0 failed`.

- [ ] **Step 3: Capture the Hero at the selected reference viewport.**

  Use the already approved Playwright CLI against `http://127.0.0.1:3215/`, clear the cookie prompt if present, capture the settled 1440 × 1024 Hero, then capture 390 × 844. Confirm that the Hero headline is fully visible, the actual product is not distorted, the CTA routes to the shifter mount category, and no horizontal scrollbar appears on mobile.

- [ ] **Step 4: Update the blocking Product Design QA record.**

  Replace the previous product-rail comparison in `design-qa.md` with the selected Option 3 generated mock as source and the 1440 × 1024 production screenshot as implementation. Review them together at the same size; record the deliberate substitution of the mock's synthetic product with the real local product image. Add desktop/mobile evidence, the footer payment recheck, route/build/static-test results, and set `final result: passed` only after P0–P2 visual issues are fixed.

- [ ] **Step 5: Preserve the production preview for handoff.**

  Keep the verified local production preview open at port 3215. Do not deploy, publish, alter payment marks, or change other routes.

## Self-review

- **Spec coverage:** Task 2 delivers every page section and all route/data restrictions in the approved design; Task 3 confines the visual shift to home-scoped CSS; Task 4 covers responsive, route, build, contract, and Product Design QA evidence.
- **No-placeholder scan:** This plan contains no TBD/TODO markers or deferred implementation steps. Every data source, class name, route, verification command, and selected product is explicit.
- **Type consistency:** `foundationProducts` is explicitly narrowed to `Product[]`; every product row, Hero field, and static assertion uses the same `foundation-*` selector names described in the spec.
- **Workspace constraint:** This directory has no Git repository, so no commit, branch, merge, or worktree-cleanup command is included.
