'use client';
import React from 'react';
import Link from 'next/link';
import { AlertTriangle, Zap, ArrowRight } from 'lucide-react';
import type { ProductCandidate } from '@/types';
import ScoreGauge from '@/components/ui/ScoreGauge';
import { useAnalysisStore } from '@/store/analysis.store';

interface PromisingWithRiskSectionProps {
  products: ProductCandidate[];
}

export default function PromisingWithRiskSection({ products }: PromisingWithRiskSectionProps) {
  const { setActiveProduct } = useAnalysisStore();

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{
        background: 'hsl(270 84% 39% / 0.06)',
        borderColor: 'hsl(270 84% 60% / 0.35)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-3.5 border-b"
        style={{ borderColor: 'hsl(270 84% 60% / 0.25)' }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'hsl(270 84% 39% / 0.2)' }}
        >
          <Zap size={15} className="text-purple-400" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-purple-300">
            Promissores com Risco — Atenção Necessária
          </h3>
          <p className="text-xs text-purple-400/70">
            Alta tendência + alta concorrência. Janela de oportunidade existe, mas exige decisão rápida e posicionamento diferenciado.
          </p>
        </div>
        <span
          className="ml-auto shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
          style={{ background: 'hsl(270 84% 39% / 0.3)', color: 'hsl(270 84% 75%)' }}
        >
          {products.length}
        </span>
      </div>

      {/* Products */}
      <div className="divide-y" style={{ borderColor: 'hsl(270 84% 60% / 0.15)' }}>
        {products.map((product) => {
          const tendencia = product.scoreResult.criteriaScores.find((c) => c.criteriaKey === 'tendencia')?.rawValue ?? 0;
          const concorrencia = product.scoreResult.criteriaScores.find((c) => c.criteriaKey === 'concorrencia')?.rawValue ?? 0;

          return (
            <Link
              key={product.id}
              href="/product-detail"
              onClick={() => setActiveProduct(product.id)}
              className="flex items-center gap-4 px-5 py-3.5 transition-colors duration-100 group"
              style={{ display: 'flex' }}
            >
              <ScoreGauge score={product.scoreResult.finalScore} size={48} showLabel={true} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-sm font-semibold group-hover:text-purple-300 transition-colors"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    {product.name}
                  </span>
                  <span className="badge score-risk text-xs">Promissor com Risco</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span style={{ color: 'hsl(var(--muted-foreground))' }}>{product.subcategory}</span>
                  <span className="flex items-center gap-1">
                    <Zap size={11} className="text-purple-400" />
                    <span className="text-purple-300 font-medium">Tendência {tendencia.toFixed(1)}/10</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <AlertTriangle size={11} className="text-amber-400" />
                    <span className="text-amber-300 font-medium">Concorrência {concorrencia.toFixed(1)}/10</span>
                  </span>
                  <span className="font-mono text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    R${product.priceRange.min}–{product.priceRange.max}
                  </span>
                </div>
              </div>

              <div className="text-right hidden md:block shrink-0">
                <p className="text-xs mb-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Janela estimada
                </p>
                <span className="text-xs font-semibold text-purple-300">3–4 meses</span>
              </div>

              <ArrowRight size={14} className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}