# Design QA — Foundation Editorial Homepage

Date: 2026-08-13

## Comparison target and evidence

- Source visual truth: `C:\Users\app\.codex\generated_images\019ffa1a-e5fc-7ca2-a924-96a84e89958e\exec-c325ea5b-b247-4431-9699-d051d23c070b.png`
  - Selected concept 03: 1487 × 1058 pixels.
- Implementation: `output/playwright/foundation-home-desktop-final.png`
  - Production preview, 1440 × 1024 CSS pixels, device scale factor 1, initial page state with the cookie prompt dismissed.
- Full-view comparison: `output/playwright/foundation-home-desktop-comparison.png`
  - A same-input side-by-side comparison. The source was proportionally normalized to 1440 × 1024 (a 1 px edge crop due to the 0.05% aspect-ratio difference); the implementation is its native 1440 × 1024 capture.
- Mobile implementation: `output/playwright/foundation-home-mobile-final.png`
  - Production preview, 390 × 844 CSS pixels, device scale factor 1, initial page state.
- Focused responsive/payment evidence: `output/playwright/foundation-home-mobile-categories.png` and `output/playwright/foundation-footer-payment-mobile-final.png`.

The source is an editorial art-direction target rather than a literal clone. Its synthetic studio image is replaced with the genuine local catalog image for the 240mm/9.45in Aluminium Profile Side Shifter & Handbrake Mount. No generated product image ships in the storefront.

## Required fidelity surfaces

| Surface | Comparison result |
| --- | --- |
| Fonts and typography | PASS — the condensed display headline retains the source’s tall, mechanical hierarchy; body copy stays restrained and legible rather than competing with the hero product. Mobile wraps cleanly without clipped display text. |
| Spacing and layout rhythm | PASS — the diagonal split, wide left copy column, product stage, indexed category rail, and dark proof band preserve the intended editorial cadence. Mobile collapses the category rail and trust signals into readable vertical rows with no horizontal overflow. |
| Colors and visual tokens | PASS — warm off-white, graphite, electric cyan, and the small red calibration point retain the selected concept’s contrast and technical language. |
| Image quality and asset fidelity | PASS — the hero and editorial rows use real local catalog assets with an appropriate white stage and measured crop. Lucide and Simple Icons provide the visible UI and payment marks; no custom SVG, CSS-drawn art, or placeholder imagery is used. |
| Copy and app content | PASS — headline, CTA, category navigation, prices, SKUs, and product details are all specific to sim-rig components. The hero CTA opens `/shop?cat=shifter-mounts`, where 22 real filtered products load. |

## Findings and comparison history

- [P2, resolved] Hero product caption collided with the image’s lower-right edge in the first desktop capture (`output/playwright/foundation-home-desktop.png`).
  - Fix: removed the redundant category/SKU caption from `app/page.tsx`; retained the dedicated cyan 240 mm and 9.45 in measurement marks.
  - Post-fix evidence: `output/playwright/foundation-home-desktop-final.png` confirms a clear product stage and legible measurement labels.
- [P3] The production header deliberately retains the existing dark telemetry strip, whereas the source mock has a light catalog masthead. This is an acceptable product-system deviation: it preserves established global navigation while the page body delivers the selected editorial direction.
- No actionable P0, P1, or P2 differences remain.

## Interaction and technical evidence

- Primary CTA clicked in the production browser: `/shop?cat=shifter-mounts`; the destination renders the Shifter & Handbrake Mounts listing with 22 products.
- Desktop and mobile production browser checks: no console errors; mobile `scrollWidth` equals its 390 px viewport.
- `node hero-promo-check.cjs`: PASS.
- `npm run lint`: exit 0; 0 errors and 7 existing `@next/next/no-img-element` warnings outside this change.
- `npm run build`: exit 0; 184 static pages generated.
- `node check-routes.cjs`: 36/36 routes OK, 0 failed.

## Implementation checklist

- [x] Replace the outgoing dark, text-animation Hero with the selected foundation editorial composition.
- [x] Use a real, local saleable sim-racing component as the hero visual.
- [x] Keep product category routes and the conversion CTA functional.
- [x] Improve payment marks using maintained, labelled brand icons and verify their mobile layout.
- [x] Capture and compare desktop, mobile, and payment states in production.

## Final result

passed
