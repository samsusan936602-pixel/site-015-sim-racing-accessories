'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { Product } from '@/lib/data/products';
import { useCartStore } from '@/lib/store/cart';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/format';

export function ProductCard({ product }: { product: Product }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const { addItem } = useCartStore();
  const { notify } = useToast();

  useEffect(() => {
    if (imgRef.current?.complete) setImgLoaded(true);
  }, []);

  const availableVariant = product.variants.find(v => v.available) || product.variants[0];
  const isAvailable = availableVariant?.available !== false;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAvailable) return;
    addItem({
      productId: product.id,
      title: product.title,
      price: availableVariant.price,
      image: product.images[0],
      variantId: availableVariant.id,
      variantTitle: availableVariant.title,
      categorySlug: product.categorySlug,
    });
    notify(`${product.title} added to cart`);
  };

  const displayImage = hovered && product.images.length > 1 ? product.images[1] : product.images[0];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
      className="card-brand h-full flex flex-col overflow-hidden group"
    >
      <Link href={`/product/${product.id}`} className="flex flex-col h-full">
        {/* Image area */}
        <div
          className="relative aspect-square bg-[var(--surface-light)] overflow-hidden"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Skeleton z-0 */}
          {!imgLoaded && (
            <div className="absolute inset-0 z-0 skeleton-shimmer" />
          )}
          {/* Image z-10 */}
          <img
            ref={imgRef}
            src={displayImage}
            alt={product.title}
            loading="eager"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgLoaded(true)}
            className="absolute inset-0 z-10 w-full h-full object-cover transition-opacity duration-300"
          />

          {/* SKU badge */}
          <div className="absolute top-2 left-2 z-20 bg-[var(--bg)]/80 backdrop-blur-sm px-2 py-1">
            <span className="font-[var(--display-font)] text-[10px] text-[var(--accent)] tracking-wider">{product.sku}</span>
          </div>

          {/* Quick add */}
          {isAvailable && (
            <button
              onClick={handleQuickAdd}
              className="absolute bottom-2 right-2 z-20 w-9 h-9 bg-[var(--accent)] text-[var(--bg)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
              aria-label="Quick add to cart"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}

          {!isAvailable && (
            <div className="absolute inset-0 z-20 bg-[var(--bg)]/60 flex items-center justify-center">
              <span className="font-[var(--display-font)] text-sm uppercase text-[var(--danger)]">Sold Out</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-3">
          <h3 className="text-sm text-[var(--text)] font-[var(--body-font)] font-medium line-clamp-2 mb-1">
            {product.title}
          </h3>

          {/* Embedded spec table */}
          <div className="flex-1 mb-2">
            <table className="spec-table">
              <tbody>
                {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Price + material */}
          <div className="mt-auto flex items-center justify-between">
            <span className="font-[var(--display-font)] text-base text-[var(--accent)]">{formatPrice(product.price)}</span>
            <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider">{product.material}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
