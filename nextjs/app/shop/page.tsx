'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { allProducts, categories } from '@/lib/data/products';
import { ProductCard } from '@/components/product/ProductCard';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentCat = searchParams.get('cat') || '';
  const [sort, setSort] = useState('featured');

  const filtered = useMemo(() => {
    let products = currentCat
      ? allProducts.filter(p => p.categorySlug === currentCat)
      : allProducts;
    switch (sort) {
      case 'price-low': products = [...products].sort((a, b) => a.price - b.price); break;
      case 'price-high': products = [...products].sort((a, b) => b.price - a.price); break;
      case 'rating': products = [...products].sort((a, b) => b.rating - a.rating); break;
    }
    return products;
  }, [currentCat, sort]);

  const handleCategoryChange = (slug: string) => {
    if (slug) router.push(`/shop?cat=${slug}`);
    else router.push('/shop');
  };

  const catName = categories.find(c => c.slug === currentCat)?.name || 'All Products';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="text-xs text-[var(--text-dim)] font-[var(--body-font)] mb-4 uppercase tracking-wider">
        Home / <span className="text-[var(--accent)]">{catName}</span>
      </div>

      {/* Title */}
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">{catName}</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6 font-[var(--body-font)]">
        {filtered.length} {filtered.length === 1 ? 'product' : 'products'} available
      </p>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => handleCategoryChange('')}
          className={`px-4 py-2 text-xs font-[var(--display-font)] uppercase tracking-wider transition-all border ${
            !currentCat
              ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-glow)]'
              : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-dim)]'
          }`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat.slug}
            onClick={() => handleCategoryChange(cat.slug)}
            className={`px-4 py-2 text-xs font-[var(--display-font)] uppercase tracking-wider transition-all border ${
              currentCat === cat.slug
                ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-glow)]'
                : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-dim)]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2 mb-8 pb-4 border-b border-[var(--border)]">
        <SlidersHorizontal className="w-4 h-4 text-[var(--text-dim)]" />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-[var(--surface-light)] border border-[var(--border)] text-[var(--text)] text-sm px-3 py-1.5 font-[var(--body-font)] focus:outline-none focus:border-[var(--accent)]"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Products */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCat + sort}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03, duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-[var(--text-secondary)] text-lg">No products found</p>
          <button onClick={() => handleCategoryChange('')} className="btn-brand px-6 py-3 text-sm">View All Products</button>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-[var(--text-dim)]">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
