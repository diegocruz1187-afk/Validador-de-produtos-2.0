import React from 'react';
import Link from 'next/link';
import { ExternalLink, Store, Tag, Truck, Boxes } from 'lucide-react';

import AppImage from '@/components/ui/AppImage';
import type { MarketProduct } from '@/types';

interface MarketProductCardProps {
  product: MarketProduct;
}

export default function MarketProductCard({ product }: MarketProductCardProps) {
  return (
    <article
      className="rounded-xl border p-4 transition-all duration-200 hover:border-emerald-500/40 hover:bg-white/5"
      style={{
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
      }}
    >
      <div className="relative h-32 rounded-lg overflow-hidden mb-3 border" style={{ borderColor: 'hsl(var(--border))' }}>
        <AppImage
          src={product.image || '/assets/images/no_image.png'}
          alt={product.name}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      <h3 className="text-sm font-semibold leading-5 mb-3 line-clamp-2" style={{ color: 'hsl(var(--foreground))' }}>
        {product.name}
      </h3>

      <div className="space-y-2 text-xs mb-4" style={{ color: 'hsl(var(--muted-foreground))' }}>
        <div className="flex items-center gap-2">
          <Tag size={12} className="text-emerald-400" />
          <span className="font-mono text-emerald-400 font-semibold">{product.price}</span>
          {product.originalPrice && (
            <span className="line-through opacity-70 text-[11px]">{product.originalPrice}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Store size={12} className="text-blue-400" />
          <span className="capitalize">{product.store}</span>
        </div>

        {typeof product.soldQuantity === 'number' && (
          <div className="flex items-center gap-2">
            <Boxes size={12} className="text-violet-400" />
            <span>{product.soldQuantity} vendidos</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Truck size={12} className={product.freeShipping ? 'text-emerald-400' : 'text-amber-400'} />
          <span>{product.freeShipping ? 'Frete grátis' : 'Frete a calcular'}</span>
        </div>
      </div>

      <Link
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
      >
        Ver oferta real no Mercado Livre
        <ExternalLink size={12} />
      </Link>
    </article>
  );
}
