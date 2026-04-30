'use client';

import React, { useMemo, useState } from 'react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendingUp } from 'lucide-react';

import MarketProductCard from '@/components/MarketProductCard';
import EmptyState from '@/components/ui/EmptyState';
import type { ProductCandidate, ProductStatus } from '@/types';
import { useAnalysisStore } from '@/store/analysis.store';

import AnalysisHeader from './AnalysisHeader';
import ProductsTable from './ProductsTable';
import PromisingWithRiskSection from './PromisingWithRiskSection';
import ResultsFilters from './ResultsFilters';

export interface FilterState {
  search: string;
  scoreMin: number;
  scoreMax: number;
  status: ProductStatus | 'ALL';
  sazonalidadeMax: number;
  margemMin: number;
  concorrenciaMax: number;
}

const DEFAULT_FILTERS: FilterState = {
  search: '',
  scoreMin: 0,
  scoreMax: 100,
  status: 'ALL',
  sazonalidadeMax: 10,
  margemMin: 0,
  concorrenciaMax: 10,
};

export type SortKey =
  | 'name'
  | 'score'
  | 'status'
  | 'demanda'
  | 'margem'
  | 'sazonalidade'
  | 'concorrencia'
  | 'logistica';
export type SortDir = 'asc' | 'desc';

function getCriteriaValue(product: ProductCandidate, key: string): number {
  return product.scoreResult.criteriaScores.find((c) => c.criteriaKey === key)?.rawValue ?? 0;
}

function trendColor(direction: 'subindo' | 'estável' | 'caindo' = 'estável'): string {
  if (direction === 'subindo') return 'hsl(160 84% 55%)';
  if (direction === 'caindo') return 'hsl(0 84% 65%)';
  return 'hsl(210 84% 65%)';
}

export default function AnalysisResultsContent() {
  const { analyses, activeAnalysisId } = useAnalysisStore();
  const analysis = analyses.find((a) => a.id === activeAnalysisId) ?? analyses[0];

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [filtersOpen, setFiltersOpen] = useState(true);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const filteredProducts = useMemo(() => {
    if (!analysis) return [];
    let list = [...analysis.products];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      );
    }

    list = list.filter((p) => {
      const score = p.scoreResult.finalScore;
      const margem = getCriteriaValue(p, 'margem');
      const sazonalidade = getCriteriaValue(p, 'sazonalidade');
      const concorrencia = getCriteriaValue(p, 'concorrencia');
      return (
        score >= filters.scoreMin &&
        score <= filters.scoreMax &&
        (filters.status === 'ALL' || p.scoreResult.status === filters.status) &&
        margem >= filters.margemMin &&
        sazonalidade <= filters.sazonalidadeMax &&
        concorrencia <= filters.concorrenciaMax
      );
    });

    list.sort((a, b) => {
      let aVal: number | string = 0;
      let bVal: number | string = 0;
      switch (sortKey) {
        case 'name':
          aVal = a.name;
          bVal = b.name;
          break;
        case 'score':
          aVal = a.scoreResult.finalScore;
          bVal = b.scoreResult.finalScore;
          break;
        case 'status':
          aVal = a.scoreResult.status;
          bVal = b.scoreResult.status;
          break;
        case 'demanda':
          aVal = getCriteriaValue(a, 'demanda');
          bVal = getCriteriaValue(b, 'demanda');
          break;
        case 'margem':
          aVal = getCriteriaValue(a, 'margem');
          bVal = getCriteriaValue(b, 'margem');
          break;
        case 'sazonalidade':
          aVal = getCriteriaValue(a, 'sazonalidade');
          bVal = getCriteriaValue(b, 'sazonalidade');
          break;
        case 'concorrencia':
          aVal = getCriteriaValue(a, 'concorrencia');
          bVal = getCriteriaValue(b, 'concorrencia');
          break;
        case 'logistica':
          aVal = getCriteriaValue(a, 'logistica');
          bVal = getCriteriaValue(b, 'logistica');
          break;
      }
      if (typeof aVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
      }
      return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });

    return list;
  }, [analysis, filters, sortKey, sortDir]);

  const promisingWithRisk = filteredProducts.filter((p) => p.scoreResult.status === 'PROMISING_WITH_RISK');
  const mainProducts = filteredProducts.filter((p) => p.scoreResult.status !== 'PROMISING_WITH_RISK');

  if (!analysis) {
    return (
      <EmptyState
        variant="analyses"
        onAction={() => window.location.assign('/home-dashboard')}
        actionLabel="Ir para o Dashboard"
      />
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <AnalysisHeader analysis={analysis} filteredCount={filteredProducts.length} />

      {analysis.summary && (
        <section
          className="rounded-xl border p-4"
          style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
        >
          <h2 className="text-sm font-semibold mb-2" style={{ color: 'hsl(var(--foreground))' }}>
            Resumo Executivo (dados reais)
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {analysis.summary}
          </p>
          <p className="text-[11px] mt-2 opacity-80" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Fontes: Google Trends + Mercado Livre (Brasil)
          </p>
        </section>
      )}

      {analysis.trendData && (
        <section
          className="rounded-xl border p-4"
          style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                Google Trends (Brasil)
              </h2>
              <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                Interesse atual: {analysis.trendData.interestScore}/100 • tendência {analysis.trendData.trendDirection}
              </p>
            </div>
            <span
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"
              style={{
                background: `${trendColor(analysis.trendData.trendDirection)}22`,
                color: trendColor(analysis.trendData.trendDirection),
              }}
            >
              <TrendingUp size={12} />
              {analysis.trendData.trendDirection}
            </span>
          </div>

          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analysis.trendData.trendDataPoints}>
                <XAxis dataKey="formattedTime" hide />
                <YAxis domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} width={24} />
                <Tooltip
                  formatter={(value: number) => [`${value}/100`, 'Interesse']}
                  labelFormatter={(label) => `Período: ${label}`}
                  contentStyle={{
                    background: 'hsl(var(--card-elevated))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--foreground))',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="interest"
                  stroke={trendColor(analysis.trendData.trendDirection)}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {analysis.marketProducts && analysis.marketProducts.length > 0 && (
        <section
          className="rounded-xl border p-4"
          style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
              Produtos Reais do Mercado Livre
            </h2>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-mono"
              style={{
                background: 'hsl(var(--card-elevated))',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {analysis.marketProducts.length} resultados
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {analysis.marketProducts.map((marketProduct) => (
              <MarketProductCard key={marketProduct.id} product={marketProduct} />
            ))}
          </div>
        </section>
      )}

      <div className="flex gap-5">
        {filtersOpen && (
          <div className="w-64 shrink-0">
            <ResultsFilters
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(DEFAULT_FILTERS)}
              onClose={() => setFiltersOpen(false)}
            />
          </div>
        )}

        <div className="flex-1 min-w-0 space-y-5">
          {promisingWithRisk.length > 0 && <PromisingWithRiskSection products={promisingWithRisk} />}

          <ProductsTable
            products={mainProducts}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={handleSort}
            filtersOpen={filtersOpen}
            onOpenFilters={() => setFiltersOpen(true)}
            totalCount={analysis.products.length}
            filteredCount={filteredProducts.length}
          />
        </div>
      </div>
    </div>
  );
}
