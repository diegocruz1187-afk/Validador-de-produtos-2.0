'use client';
import React from 'react';
import Link from 'next/link';
import { ChevronLeft, Download, RefreshCw, Calendar, Package, TrendingUp } from 'lucide-react';
import type { Analysis } from '@/types';

interface AnalysisHeaderProps {
  analysis: Analysis;
  filteredCount: number;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function AnalysisHeader({ analysis, filteredCount }: AnalysisHeaderProps) {
  return (
    <div className="space-y-3">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <Link
          href="/home-dashboard"
          className="flex items-center gap-1 text-sm transition-colors"
          style={{ color: 'hsl(var(--muted-foreground))' }}
        >
          <ChevronLeft size={14} />
          Dashboard
        </Link>
        <span style={{ color: 'hsl(var(--muted))' }}>/</span>
        <span className="text-sm" style={{ color: 'hsl(var(--foreground))' }}>
          Resultados da Análise
        </span>
      </div>

      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold" style={{ color: 'hsl(var(--foreground))' }}>
              {analysis.query}
            </h1>
            <span
              className="badge text-xs px-2 py-1 border"
              style={{
                background: 'hsl(var(--card-elevated))',
                borderColor: 'hsl(var(--border))',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              #{analysis.id}
            </span>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(analysis.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Package size={12} />
              {analysis.totalProducts} produtos analisados
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp size={12} className="text-emerald-400" />
              <span className="text-emerald-400 font-mono font-semibold">Top {analysis.topScore}</span>
            </span>
            <span className="flex items-center gap-1">
              Score médio:
              <span className="font-mono font-semibold text-blue-400">{analysis.avgScore}</span>
            </span>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-medium"
              style={{ background: 'hsl(160 84% 39% / 0.15)', color: 'hsl(160 84% 55%)' }}
            >
              {filteredCount} exibindo
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="btn-secondary text-xs gap-1.5">
            <RefreshCw size={13} />
            Re-analisar
          </button>
          <button className="btn-secondary text-xs gap-1.5">
            <Download size={13} />
            Exportar CSV
          </button>
        </div>
      </div>
    </div>
  );
}