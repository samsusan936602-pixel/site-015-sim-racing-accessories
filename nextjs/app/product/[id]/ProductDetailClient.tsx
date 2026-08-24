'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Minus, Plus, Lock, ChevronRight, Check } from 'lucide-react';
import type { Product } from '@/lib/data/products';
import { useCartStore } from '@/lib/store/cart';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/format';
import { allProducts } from '@/lib/data/products';

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    Math.max(0, product.variants.findIndex(v => v.available))
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCartStore();
  const { notify } = useToast();

  const variant = product.variants[selectedVariantIdx] || product.variants[0];
  const isAvailable = variant?.available !== false;

  const related = allProducts
    .filter(p => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!isAvailable) return;
    addItem({
      productId: product.id,
      title: product.title,
      price: variant.price,
      image: product.images[0],
      variantId: variant.id,
      variantTitle: variant.title,
      categorySlug: product.categorySlug,
    });
    notify(`${product.title} added to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="text-xs text-[var(--text-dim)] font-[var(--body-font)] mb-6 uppercase tracking-wider">
        <Link href="/" className="hover:text-[var(--accent)]">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?cat=${product.categorySlug}`} className="hover:text-[var(--accent)]">{product.categorySlug}</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--accent)]">{product.sku}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="relative aspect-square bg-[var(--surface)] border border-[var(--border)] overflow-hidden mb-3">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-[var(--bg)]/80 backdrop-blur-sm px-3 py-1.5">
              <span className="font-[var(--display-font)] text-xs text-[var(--accent)] tracking-wider">{product.sku}</span>
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 border-2 overflow-hidden ${selectedImage === i ? 'border-[var(--accent)]' : 'border-[var(--border)]'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="font-[var(--display-font)] font-bold text-2xl text-[var(--text)] mb-3">{product.title}</h1>

          <div className="flex items-center gap-4 mb-4">
            <span className="font-[var(--display-font)] text-2xl text-[var(--accent)]">{formatPrice(variant.price)}</span>
            <span className="text-xs text-[var(--text-dim)] uppercase tracking-wider">{product.material}</span>
          </div>

          <p className="text-[var(--text-secondary)] font-[var(--body-font)] text-base leading-relaxed mb-6">{product.description}</p>

          {/* Spec table */}
          <div className="bg-[var(--surface)] border border-[var(--border)] mb-6">
            <div className="px-4 py-2 border-b border-[var(--border)]">
              <span className="font-[var(--display-font)] text-xs uppercase tracking-widest text-[var(--accent)]">Specifications</span>
            </div>
            <table className="spec-table">
              <tbody>
                {Object.entries(product.specs).map(([key, val]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{val}</td>
                  </tr>
                ))}
                <tr>
                  <td>SKU</td>
                  <td>{product.sku}</td>
                </tr>
                <tr>
                  <td>Material</td>
                  <td>{product.material}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="mb-6">
              <p className="text-xs text-[var(--text-dim)] uppercase tracking-wider mb-2 font-[var(--display-font)]">Variant</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantIdx(i)}
                    disabled={!v.available}
                    className={`px-4 py-2 text-sm border transition-all font-[var(--body-font)] ${
                      selectedVariantIdx === i
                        ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-glow)]'
                        : v.available
                          ? 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-dim)]'
                          : 'border-[var(--border)] text-[var(--text-dim)] cursor-not-allowed'
                    }`}
                  >
                    {v.title}
                    {!v.available && ' (Sold Out)'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center border border-[var(--border)]">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center text-[var(--text)]">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!isAvailable}
              className="btn-brand flex-1 px-6 py-3 text-sm flex items-center justify-center gap-2"
            >
              {isAvailable ? (
                <><Lock className="w-4 h-4" /> Add to Cart</>
              ) : (
                'Sold Out'
              )}
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-[var(--text-dim)]">
            <span className="flex items-center gap-1"><Check className="w-3 h-3 text-[var(--success)]" /> Free shipping over $75</span>
            <span className="flex items-center gap-1"><Check className="w-3 h-3 text-[var(--success)]" /> 7-day returns</span>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-[var(--display-font)] font-bold text-xl text-[var(--text)] mb-6">Related Products</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map(p => (
              <Link key={p.id} href={`/product/${p.id}`} className="card-brand p-3 hover:border-[var(--accent-dim)] transition-colors group">
                <div className="aspect-square bg-[var(--surface-light)] overflow-hidden mb-2">
                  <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-sm text-[var(--text)] font-[var(--body-font)] line-clamp-2 mb-1">{p.title}</p>
                <span className="font-[var(--display-font)] text-sm text-[var(--accent)]">{formatPrice(p.price)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
