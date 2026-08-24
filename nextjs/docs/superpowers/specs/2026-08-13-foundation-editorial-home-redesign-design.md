# Foundation Editorial Home Redesign

## Goal

Replace the current dense, dark product-card Hero with the user-selected Option 3 direction: an editorial engineering catalogue that makes the physical rig component the primary object of attention. The home page should feel more like a premium industrial design studio than a cyber-racing dashboard while preserving real catalog data and the working storefront conversion path.

## Selected visual target

The source target is the third Product Design mock generated in this task:

- `C:\Users\app\.codex\generated_images\019ffa1a-e5fc-7ca2-a924-96a84e89958e\exec-c325ea5b-b247-4431-9699-d051d23c070b.png`

Treat the mock as the reference for hierarchy, warm-grey surface, editorial type scale, product placement, cyan measurement language, orange-red calibration dot, diagonal composition, and reduced interface density. Do not use the generated mock as a site asset because it depicts synthetic product imagery. The production page will use only existing local catalog images for purchasable items.

## Scope

### Home page (`app/page.tsx`)

1. Replace the current typewriter Hero, full-screen telemetry texture, product-card rail, scroll glyph, and duplicate telemetry strip with a Foundation Hero.
   - A warm-grey `#F1F0EC` Hero surface replaces the dark atmospheric background.
   - Keep the fixed site Header and Footer untouched; their dark chrome frames the new editorial home surface without changing other routes.
   - Use the real local image for `240mm-aluminium-profile-side-shifter-handbrake-mount` as the dominant product photograph.
   - Render the product in a large right-side image field at desktop and under the copy on mobile. Use `next/image`, descriptive alt text, and only this one priority image.
   - Place the main message at left: `01 / THE FOUNDATION`, `BUILD A RIG THAT HOLDS.`, the existing shipping promise, and one primary `/shop?cat=shifter-mounts` CTA. Remove the typewriter delay so the conversion message is available immediately.
   - Add sparse, non-interactive engineering annotations (the actual product SKU, 240mm measurement, and calibration rule) around the existing product image. They are labels and layout separators, not fake product information.
   - Add three actual category links: Shifter Mounts, Cable Management, and Rig Protection. Each routes to its existing shop filter.

2. Rebuild the first page sections as an editorial flow instead of repeated card grids.
   - `Component Index`: a six-row numbered category list with the real catalog count and the first local image as a small thumbnail. Each full row remains a working link to `/shop?cat=<slug>`.
   - `Selected Components`: three wide, data-backed product rows. Each uses the true product title, image, SKU, price, and product route; the $4 M6/M8 L-Bracket remains visible as the required genuine entry-level item.
   - `The Build Sequence`: retain the useful existing three-step guidance as a large numbered horizontal editorial band, not individually elevated cards.
   - `Built for the rig`: retain the existing track-tested/material/community proof statements in a quiet three-column rule-separated band.
   - `From the Paddock`: retain the three existing testimonial data points as an understated quote strip.

3. Keep the existing semantic and behavioral contract.
   - Do not change product data, IDs, prices, cart store, checkout, footer payment marks, routing, legal pages, Header controls, footer links, or the catalog data source.
   - Keep all purchasable imagery local under `public/products/`; do not create generated product imagery.
   - Retain RevealOnScroll only where it does not hide essential Hero content. Honor reduced motion with existing Framer Motion behavior where supported.

### Home-only styles (`app/globals.css`)

- Add a small, namespaced `foundation-*` style layer for the off-white surface, graphite text, cyan measurement accent, calibration red, thin structural rules, product-frame proportions, and responsive typography.
- Preserve current global dark tokens and shared `btn-brand`, `Header`, `Footer`, CartDrawer, ProductCard, and checkout styling so the redesign stays home-scoped.
- Do not use an inline SVG, handcrafted logo, synthetic product image, emoji, or a CSS illustration as a visual asset. Thin rules, spacing, plain surfaces, and responsive layout are treated as normal UI structure; product visuals come from the existing local image files and existing Lucide icons remain where they already serve functional controls.

## Information hierarchy

1. What the store enables: build a rig that holds.
2. Proof of the promise: one actual aluminium mount, with true SKU and dimension.
3. Conversion: Shop shifter mounts.
4. Orientation: three primary component families, then the full category index.
5. Merchandising: three genuine products, including real price and product route.
6. Confidence: build guidance, product standards, testimonials, shipping/returns policy already exposed through working routes.

## Responsive behavior

- **Desktop (1024px+):** split editorial Hero; text uses 5/12 columns and product visual uses 7/12. The product field has generous asymmetrical space but never overlaps the headline or CTA.
- **Tablet (640px–1023px):** text remains first; image follows in its own wide field; category navigation becomes a three-column row.
- **Mobile (<640px):** no diagonal clipping or floating labels over the focal product. Headline, CTA, compact facts, image, then category links stack in a readable order. Product rows become a single column and page-wide controls do not cause horizontal overflow.

## Accessibility and quality requirements

- Preserve one H1 on the page and ordered H2/H3 hierarchy.
- Give all real product images non-empty descriptive `alt` text; decorative rules and surfaces are non-semantic.
- Retain visible keyboard focus on all links and buttons; use meaningful CTA/link names.
- Ensure graphite text on the warm-grey Hero meets readable contrast; cyan is an accent, not body copy.
- Validate at 1440 × 1024 and 390 × 844 with the same loaded state as the selected reference.

## Acceptance criteria

- The first desktop viewport visually follows the selected Option 3: warm-grey engineering-catalogue surface, oversized editorial headline, real black product at right, sparse cyan annotations, one cyan CTA, and an asymmetric diagonal composition.
- No Hero product cards, typewriter cursor, synthetic sellable product photo, or dark telemetry background remains.
- All home product and category links use current routes and catalog data.
- The $4 M6/M8 L-Bracket is visible in the home merchandising section.
- Desktop and mobile have no clipped content or horizontal overflow.
- Product Design QA compares the selected mock and a new production screenshot in the same 1440 × 1024 view, records the responsive payment/footer check, and ends with `final result: passed`.
- `node hero-promo-check.cjs` is updated for the new contract; lint, build, the route script, and browser console pass before handoff.
