'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, Cpu, Gauge, RotateCcw, Shield, Truck, Wrench } from 'lucide-react';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { allProducts, categories, type Product } from '@/lib/data/products';

const FOUNDATION_PRODUCT_IDS = [
  '240mm-aluminium-profile-side-shifter-handbrake-mount',
  'm6-and-m8-l-bracket',
  '10-set-of-cable-management-clips',
];

const foundationProducts = FOUNDATION_PRODUCT_IDS
  .map((id) => allProducts.find((product) => product.id === id))
  .filter((product): product is Product => Boolean(product));

const PRIMARY_CATEGORY_SLUGS = ['shifter-mounts', 'cable-management', 'rig-protection'];

const TRUST_SIGNALS = [
  { icon: Truck, label: 'Free shipping', sub: 'On orders over $75' },
  { icon: RotateCcw, label: '7-day returns', sub: 'No questions asked' },
  { icon: Wrench, label: 'Rig experts', sub: 'Real sim racing knowledge' },
  { icon: BadgeCheck, label: 'Price match', sub: 'Found it cheaper? We match' },
];

const BUILD_STEPS = [
  { num: '01', title: 'Choose your foundation', desc: 'Start with the exact profile, wheel stand, and mounting points already on your rig.' },
  { num: '02', title: 'Add only what fits', desc: 'Select components that solve a real placement, clearance, or cable-routing problem.' },
  { num: '03', title: 'Set the rig in order', desc: 'Finish with protection and organisation that keeps every session clear and repeatable.' },
];

const BRAND_PROOF = [
  { icon: Gauge, title: 'Track-tested fitment', desc: 'Components selected for the profiles and mounting patterns sim racers actually use.' },
  { icon: Cpu, title: 'Material first', desc: 'Aluminium extrusion, carbon fibre, and steel where the part needs to hold its line.' },
  { icon: Shield, title: 'Built for the long run', desc: 'Small upgrades with a direct job: mount, organise, protect, and refine.' },
];

const REVIEWS = [
  { product: 'T-Slot Wheel Deck Mount', location: 'Austin, TX', text: 'Finally a mounting plate that actually fits 4040 extrusion without drilling. My Fanatec wheel base sits rock solid now.' },
  { product: 'Cable Management Kit', location: 'Portland, OR', text: 'The sleeves and clips cleaned up my rig instantly. No more cables tangling in the pedals. Worth every penny.' },
  { product: 'Cockpit Organizer Tray', location: 'Charlotte, NC', text: 'Fits perfectly on my 4080 profile. Holds my phone, water bottle, and keys. Should have bought this months ago.' },
];

function getCategoryName(slug: string) {
  return categories.find((category) => category.slug === slug)?.name ?? 'Rig component';
}

export default function HomePage() {
  const heroProduct = foundationProducts[0];

  if (!heroProduct) {
    return null;
  }

  const primaryCategories = PRIMARY_CATEGORY_SLUGS
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((category): category is (typeof categories)[number] => Boolean(category));

  return (
    <div className="foundation-page">
      <section className="foundation-hero">
        <div className="foundation-hero__calibration" aria-hidden="true" />
        <div className="foundation-hero__grid">
          <motion.div
            className="foundation-hero__copy"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          >
            <p className="foundation-eyebrow">01 / The Foundation</p>
            <h1>BUILD A RIG THAT HOLDS.</h1>
            <p className="foundation-hero__lede">
              Precision components for the mounts, profiles, and cable paths that keep every lap stable.
            </p>
            <Link href="/shop?cat=shifter-mounts" className="foundation-primary-action">
              Shop the build <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            className="foundation-hero__product-stage"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="foundation-hero__image-frame">
              <Image
                src={heroProduct.images[0]}
                alt={heroProduct.title}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="foundation-measure foundation-measure--vertical" aria-hidden="true">
              <span>240</span>
              <span>MM</span>
            </div>
            <div className="foundation-measure foundation-measure--horizontal" aria-hidden="true">
              <span>9.45</span>
              <span>IN</span>
            </div>
          </motion.div>
        </div>

        <nav className="foundation-hero__category-nav" aria-label="Featured product categories">
          {primaryCategories.map((category, index) => (
            <Link key={category.slug} href={`/shop?cat=${category.slug}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{category.name}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          ))}
        </nav>
      </section>

      <section className="foundation-trust-band" aria-label="Store promises">
        <div className="foundation-shell foundation-trust-band__grid">
          {TRUST_SIGNALS.map((signal) => (
            <div key={signal.label} className="foundation-trust-signal">
              <signal.icon aria-hidden="true" className="h-4 w-4" />
              <div>
                <p>{signal.label}</p>
                <span>{signal.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="foundation-section foundation-index-section">
        <div className="foundation-shell">
          <RevealOnScroll>
            <div className="foundation-section-heading">
              <p className="foundation-eyebrow">Component Index</p>
              <h2>THE PARTS THAT MAKE THE RIG.</h2>
              <p>Browse every upgrade path by the work it is designed to do.</p>
            </div>
          </RevealOnScroll>

          <div className="foundation-index-list">
            {categories.map((category, index) => {
              const categoryProduct = allProducts.find((product) => product.categorySlug === category.slug);
              const count = allProducts.filter((product) => product.categorySlug === category.slug).length;

              return (
                <RevealOnScroll key={category.slug} delay={index * 0.04} y={12}>
                  <Link href={`/shop?cat=${category.slug}`} className="foundation-category-index">
                    <span className="foundation-category-index__number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="foundation-category-index__name">{category.name}</span>
                    <span className="foundation-category-index__count">{count} components</span>
                    {categoryProduct && (
                      <span className="foundation-category-index__image">
                        <Image src={categoryProduct.images[0]} alt="" fill sizes="88px" className="object-cover" />
                      </span>
                    )}
                    <ArrowUpRight aria-hidden="true" className="foundation-category-index__arrow h-5 w-5" />
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="foundation-section foundation-selected-section">
        <div className="foundation-shell">
          <RevealOnScroll>
            <div className="foundation-section-heading foundation-section-heading--split">
              <div>
                <p className="foundation-eyebrow">Selected Components</p>
                <h2>MAKE EVERY DETAIL PULL ITS WEIGHT.</h2>
              </div>
              <Link href="/shop" className="foundation-text-link">
                View the full catalogue <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="foundation-product-list">
            {foundationProducts.map((product, index) => {
              const categoryName = getCategoryName(product.categorySlug);
              return (
                <RevealOnScroll key={product.id} delay={index * 0.08} y={16}>
                  <article className="foundation-product-row">
                    <Link href={`/product/${product.id}`} className="foundation-product-row__link">
                      <span className="foundation-product-row__index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="foundation-product-row__image">
                        <Image src={product.images[0]} alt={product.title} fill sizes="(min-width: 768px) 210px, 100vw" className="object-cover" />
                      </span>
                      <span className="foundation-product-row__identity">
                        <span>{categoryName}</span>
                        <strong>{product.title}</strong>
                        <small>{product.sku}</small>
                      </span>
                      <span className="foundation-product-row__specs">
                        <span>Mounting <strong>{product.specs.Mounting ?? 'Universal'}</strong></span>
                        <span>Profile <strong>{product.specs['Profile Size'] ?? 'Standard'}</strong></span>
                      </span>
                      <span className="foundation-product-row__price">${product.price.toFixed(2)}</span>
                      <ArrowUpRight aria-hidden="true" className="foundation-product-row__arrow h-5 w-5" />
                    </Link>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="foundation-section foundation-sequence-section">
        <div className="foundation-shell">
          <RevealOnScroll>
            <div className="foundation-section-heading">
              <p className="foundation-eyebrow">Build System</p>
              <h2>THE BUILD SEQUENCE.</h2>
            </div>
          </RevealOnScroll>

          <div className="foundation-sequence">
            {BUILD_STEPS.map((step, index) => (
              <RevealOnScroll key={step.num} delay={index * 0.1} y={16}>
                <article className="foundation-sequence__item">
                  <span>{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="foundation-section foundation-proof-section">
        <div className="foundation-shell">
          <RevealOnScroll>
            <div className="foundation-section-heading">
              <p className="foundation-eyebrow">Standards</p>
              <h2>BUILT FOR THE RIG.</h2>
            </div>
          </RevealOnScroll>

          <div className="foundation-proof-grid">
            {BRAND_PROOF.map((item, index) => (
              <RevealOnScroll key={item.title} delay={index * 0.1} y={16}>
                <article className="foundation-proof-item">
                  <item.icon aria-hidden="true" className="h-6 w-6" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="foundation-section foundation-review-section">
        <div className="foundation-shell">
          <RevealOnScroll>
            <div className="foundation-section-heading foundation-section-heading--split">
              <div>
                <p className="foundation-eyebrow">From the Paddock</p>
                <h2>PROOF FROM THE PIT LANE.</h2>
              </div>
              <p className="foundation-review-intro">Real rig problems, solved one measured component at a time.</p>
            </div>
          </RevealOnScroll>

          <div className="foundation-review-grid">
            {REVIEWS.map((review, index) => (
              <RevealOnScroll key={review.product} delay={index * 0.1} y={16}>
                <figure className="foundation-review">
                  <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
                  <figcaption>
                    <strong>{review.product}</strong>
                    <span>{review.location}</span>
                  </figcaption>
                </figure>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
