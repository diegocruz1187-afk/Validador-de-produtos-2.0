'use client';

import React from 'react';
import { BadgeDollarSign, RefreshCw, ExternalLink, Store, TrendingDown, TrendingUp, BarChart3 } from 'lucide-react';
import type { PricingResult } from '@/types';

interface PricingCardProps {
  productName: string;
  pricing: PricingResult | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export default function PricingCard({ productName, pricing, loading, error, onRefresh }: PricingCardProps) {
  return (
    <section
      className="rounded-2xl border p-5 md:p-6 space-y-4"
      style={{
        background: 'linear-gradient(180deg, hsl(var(--card)) 0%, hsl(var(--card-elevated)) 100%)',
        borderColor: 'hsl(var(--border))',
      }}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
        <div className="inline-flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'hsl(160 84% 39% / 0.15)', color: 'hsl(160 84% 39%)' }}
          >
            <BadgeDollarSign size={16} />
          </div>
          <div>
            <h2 className="text-base font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
              Oportunidade de Preço
            </h2>
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Monitoramento automático para {productName}
            </p>
          </div>
        </div>

        <button onClick={onRefresh} className="btn-secondary ml-auto text-sm gap-2" disabled={loading}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Atualizar Preços
        </button>
      </div>

      {loading && (
        <div
          className="rounded-xl border p-4 text-sm"
          style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border-subtle))', color: 'hsl(var(--muted-foreground))' }}
        >
          Buscando melhores ofertas nos marketplaces brasileiros...
        </div>
      )}

      {!loading && error && (
        <div
          className="rounded-xl border p-4 text-sm"
          style={{ background: 'hsl(0 72% 55% / 0.1)', borderColor: 'hsl(0 72% 55% / 0.35)', color: 'hsl(0 72% 65%)' }}
        >
          {error}
        </div>
      )}

      {!loading && !error && pricing && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl border p-4" style={{ borderColor: 'hsl(var(--border-subtle))', background: 'hsl(var(--card))' }}>
              <div className="flex items-center gap-2 mb-1 text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                <BarChart3 size={13} /> Preço médio
              </div>
              <p className="text-xl font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                {formatCurrency(pricing.averagePrice)}
              </p>
            </div>

            <div className="rounded-xl border p-4" style={{ borderColor: 'hsl(160 84% 39% / 0.4)', background: 'hsl(160 84% 39% / 0.1)' }}>
              <div className="flex items-center gap-2 mb-1 text-xs" style={{ color: 'hsl(160 84% 45%)' }}>
                <TrendingDown size={13} /> Menor preço
              </div>
              <p className="text-xl font-semibold" style={{ color: 'hsl(160 84% 45%)' }}>
                {formatCurrency(pricing.lowestPrice)}
              </p>
            </div>

            <div className="rounded-xl border p-4" style={{ borderColor: 'hsl(0 72% 55% / 0.35)', background: 'hsl(0 72% 55% / 0.08)' }}>
              <div className="flex items-center gap-2 mb-1 text-xs" style={{ color: 'hsl(0 72% 65%)' }}>
                <TrendingUp size={13} /> Maior preço
              </div>
              <p className="text-xl font-semibold" style={{ color: 'hsl(0 72% 65%)' }}>
                {formatCurrency(pricing.highestPrice)}
              </p>
            </div>
          </div>

          <div
            className="rounded-xl border p-4 flex flex-col md:flex-row md:items-center gap-2"
            style={{ borderColor: 'hsl(var(--border-subtle))', background: 'hsl(var(--card))' }}
          >
            <div className="flex items-center gap-2 text-sm" style={{ color: 'hsl(var(--foreground))' }}>
              <Store size={14} className="text-emerald-400" />
              Melhor loja agora: <span className="font-semibold text-emerald-400">{pricing.bestStore}</span>
            </div>
            <a
              href={pricing.bestStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm ml-auto text-emerald-400 hover:text-emerald-300"
            >
              Ver oferta <ExternalLink size={13} />
            </a>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
              Ofertas encontradas
            </h3>
            <div className="space-y-2">
              {pricing.offers.map((offer) => (
                <a
                  key={`${offer.store}-${offer.url}`}
                  href={offer.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border p-3 flex items-center gap-3 hover:border-emerald-500/40 transition-colors"
                  style={{ borderColor: 'hsl(var(--border-subtle))', background: 'hsl(var(--card))' }}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate" style={{ color: 'hsl(var(--foreground))' }}>
                      {offer.productName}
                    </p>
                    <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {offer.store}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-emerald-400">{formatCurrency(offer.price)}</p>
                    <span className="text-xs inline-flex items-center gap-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      Abrir <ExternalLink size={11} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Última atualização: {new Date(pricing.searchedAt).toLocaleString('pt-BR')}
          </p>
        </>
      )}
    </section>
  );
}
