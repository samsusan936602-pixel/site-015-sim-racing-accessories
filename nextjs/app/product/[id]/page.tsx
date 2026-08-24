import { notFound } from 'next/navigation';
import { allProducts } from '@/lib/data/products';
import { ProductDetailClient } from './ProductDetailClient';

export function generateStaticParams() {
  return allProducts.map(p => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(p => {
    const product = allProducts.find(prod => prod.id === p.id);
    if (!product) return { title: 'Product Not Found' };
    return {
      title: `${product.title} — Apex Rig Works`,
      description: product.description.slice(0, 160),
    };
  });
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = allProducts.find(p => p.id === id);
  if (!product) notFound();
  return <ProductDetailClient product={product} />;
}
