'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { allProducts, categories } from '@/lib/data/products';
import { ProductCard } from '@/components/product/ProductCard';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [category, setCategory] = useState('');

  const lower = q.toLowerCase();
  let results = allProducts.filter(p =>
    p.title.toLowerCase().includes(lower) ||
    p.description.toLowerCase().includes(lower) ||
    p.material.toLowerCase().includes(lower) ||
    p.sku.toLowerCase().includes(lower)
  );
  if (category) results = results.filter(p => p.categorySlug === category);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-xs text-[var(--text-dim)] font-[var(--body-font)] mb-4 uppercase tracking-wider">Home / Search</div>
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">
        Search Results
      </h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6 font-[var(--body-font)]">
        {results.length} {results.length === 1 ? 'result' : 'results'} for &ldquo;{q}&rdquo;
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setCategory('')}
          className={`px-4 py-2 text-xs font-[var(--display-font)] uppercase tracking-wider border transition-all ${!category ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--border)] text-[var(--text-secondary)]'}`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat.slug}
            onClick={() => setCategory(cat.slug)}
            className={`px-4 py-2 text-xs font-[var(--display-font)] uppercase tracking-wider border transition-all ${category === cat.slug ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--border)] text-[var(--text-secondary)]'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 gap-4">
          <p className="text-[var(--text-secondary)] text-lg">No products found</p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-[var(--text-dim)]">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
