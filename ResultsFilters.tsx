'use client';
import React from 'react';
import { X, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { FilterState } from './AnalysisResultsContent';
import type { ProductStatus } from '@/types';
import { STATUS_LABELS } from '@/lib/score-engine/classifier';

interface ResultsFiltersProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onReset: () => void;
  onClose: () => void;
}

const STATUS_OPTIONS: Array<{ value: ProductStatus | 'ALL'; label: string }> = [
  { value: 'ALL', label: 'Todos os status' },
  { value: 'ALTA_PRIORIDADE', label: STATUS_LABELS.ALTA_PRIORIDADE },
  { value: 'BOM_PARA_TESTAR', label: STATUS_LABELS.BOM_PARA_TESTAR },
  { value: 'PROMISING_WITH_RISK', label: STATUS_LABELS.PROMISING_WITH_RISK },
  { value: 'EXIGE_VALIDACAO', label: STATUS_LABELS.EXIGE_VALIDACAO },
  { value: 'EVITAR', label: STATUS_LABELS.EVITAR },
];

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  displaySuffix?: string;
  color?: string;
}

function SliderRow({ label, value, min, max, step = 1, onChange, displaySuffix = '', color = 'hsl(160 84% 39%)' }: SliderRowProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {label}
        </label>
        <span className="font-mono text-xs font-semibold" style={{ color }}>
          {value}{displaySuffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{ accentColor: color, background: `linear-gradient(to right, ${color} ${((value - min) / (max - min)) * 100}%, hsl(var(--border)) ${((value - min) / (max - min)) * 100}%)` }}
      />
      <div className="flex justify-between text-xs mt-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export default function ResultsFilters({ filters, onChange, onReset, onClose }: ResultsFiltersProps) {
  const update = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  return (
    <div
      className="rounded-xl border sticky top-6"
      style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} style={{ color: 'hsl(var(--muted-foreground))' }} />
          <span className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
            Filtros
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onReset}
            className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
            title="Redefinir filtros"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            <RotateCcw size={13} />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
            title="Fechar painel"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {/* Search */}
        <div>
          <label className="text-xs font-medium block mb-1.5" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Buscar produto
          </label>
          <input
            type="text"
            placeholder="Nome, categoria..."
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
            className="input-base text-xs"
          />
        </div>

        {/* Status */}
        <div>
          <label className="text-xs font-medium block mb-1.5" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => update({ status: e.target.value as ProductStatus | 'ALL' })}
            className="input-base text-xs"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={`status-opt-${opt.value}`} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Score range */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Faixa de Score
            </label>
            <span className="font-mono text-xs font-semibold text-emerald-400">
              {filters.scoreMin}–{filters.scoreMax}
            </span>
          </div>
          <div className="space-y-2">
            <div>
              <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Mínimo</span>
              <input
                type="range" min={0} max={100} step={5}
                value={filters.scoreMin}
                onChange={(e) => update({ scoreMin: Math.min(Number(e.target.value), filters.scoreMax - 5) })}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer mt-1"
                style={{ accentColor: 'hsl(160 84% 39%)' }}
              />
            </div>
            <div>
              <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Máximo</span>
              <input
                type="range" min={0} max={100} step={5}
                value={filters.scoreMax}
                onChange={(e) => update({ scoreMax: Math.max(Number(e.target.value), filters.scoreMin + 5) })}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer mt-1"
                style={{ accentColor: 'hsl(160 84% 39%)' }}
              />
            </div>
          </div>
        </div>

        <div className="border-t pt-4 space-y-4" style={{ borderColor: 'hsl(var(--border))' }}>
          <p className="section-label">Critérios</p>

          <SliderRow
            label="Margem mínima"
            value={filters.margemMin}
            min={0}
            max={10}
            step={0.5}
            onChange={(v) => update({ margemMin: v })}
            color="hsl(160 84% 39%)"
          />

          <SliderRow
            label="Concorrência máx."
            value={filters.concorrenciaMax}
            min={0}
            max={10}
            step={0.5}
            onChange={(v) => update({ concorrenciaMax: v })}
            color="hsl(0 72% 55%)"
          />

          <SliderRow
            label="Sazonalidade máx."
            value={filters.sazonalidadeMax}
            min={0}
            max={10}
            step={0.5}
            onChange={(v) => update({ sazonalidadeMax: v })}
            color="hsl(38 92% 50%)"
          />
        </div>

        {/* Reset button */}
        <button
          onClick={onReset}
          className="w-full btn-secondary text-xs justify-center"
        >
          <RotateCcw size={12} />
          Redefinir todos os filtros
        </button>
      </div>
    </div>
  );
}