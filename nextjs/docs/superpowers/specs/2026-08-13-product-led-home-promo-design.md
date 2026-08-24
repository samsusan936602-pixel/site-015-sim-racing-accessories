# Product-Led Home Promo Design

## Goal

Make the Apex Rig Works home page immediately communicate that it sells real sim-racing accessories. Keep the established Carbon Black and Electric Blue telemetry identity, but move it behind authentic local product photography.

## Approved direction

- **DIRECTION:** Product-led telemetry gallery.
- **MOOD:** Precision engineering, purposeful, motorsport-grade.
- **PALETTE:** Carbon Black `#0A0E14`, Dark Slate `#141821`, Electric Blue `#00D4FF`, Racing Red `#FF3B3B`.
- **TYPE:** Orbitron display with Barlow Condensed body, unchanged.
- **LAYOUT:** Existing left-aligned hero copy remains; the right half becomes a layered product rail built from real files already under `public/products/`.
- **SIGNATURE:** A `component broadcast` stack: one large compatibility-focused accessory card with two smaller, real-product modules over an understated generated telemetry-map texture.

## Asset policy

1. Promotional AI imagery can be used only as non-product atmosphere. The selected asset is the subtle telemetry-map background already generated in this task.
2. Any item that looks purchasable must use the existing localized Shopify-origin product image without AI alteration, synthesis, replacement, or retouching.
3. The hero product rail uses product records (title, SKU, image) from `allProducts`, so labels cannot drift from catalog data.

## Scope

- Replace the empty hero background treatment with the product-led rail and the non-product background texture.
- Preserve the Hero copy, CTA destinations, typewriter behavior, Track Map language, and responsive navigation.
- Replace hand-drawn payment logo approximations with maintained brand glyphs at consistent visual size.
- Do not change product data, prices, policy copy, checkout behavior, routes, or the component library beyond payment marks.

## Acceptance criteria

- Desktop hero shows at least three genuine local product images, with readable left-side title and CTAs.
- The Hero has no remote image requests and no product-like AI-generated image.
- Mobile preserves the title and CTA priority; product rail becomes a short stacked set below the copy without horizontal overflow.
- Payment marks read as recognizable Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay logos, using one equal-tile system in both footer and checkout.
- Lint, production build, route check, static asset assertions, desktop screenshot, and mobile screenshot pass.
