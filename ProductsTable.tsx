'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  SlidersHorizontal,
  Eye,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import type { ProductCandidate } from '@/types';
import type { SortKey, SortDir } from './AnalysisResultsContent';
import { StatusBadge, FlagBadge } from '@/components/ui/StatusBadge';
import ScoreGauge from '@/components/ui/ScoreGauge';
import { useAnalysisStore } from '@/store/analysis.store';
import { toast } from 'sonner';
import EmptyState from '@/components/ui/EmptyState';

interface ProductsTableProps {
  products: ProductCandidate[];
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
  filtersOpen: boolean;
  onOpenFilters: () => void;
  totalCount: number;
  filteredCount: number;
}

const PAGE_SIZE_OPTIONS = [10, 20, 50];

function CriteriaCell({ value, invert = false }: { value: number; invert?: boolean }) {
  const effectiveValue = invert ? 10 - value : value;
  let color = 'text-emerald-400';
  if (effectiveValue < 4) color = 'text-red-400';
  else if (effectiveValue < 6) color = 'text-amber-400';
  else if (effectiveValue < 7.5) color = 'text-blue-400';

  return (
    <div className="flex items-center gap-1.5">
      <div
        className="w-12 h-1 rounded-full overflow-hidden"
        style={{ background: 'hsl(var(--border))' }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${(value / 10) * 100}%`,
            background: invert
              ? value > 7.5
                ? 'hsl(0 72% 55%)'
                : value > 5
                  ? 'hsl(38 92% 50%)'
                  : 'hsl(160 84% 39%)'
              : value >= 7.5
                ? 'hsl(160 84% 39%)'
                : value >= 5
                  ? 'hsl(213 94% 60%)'
                  : 'hsl(38 92% 50%)',
          }}
        />
      </div>
      <span className={`font-mono text-xs font-medium ${color}`}>{value.toFixed(1)}</span>
    </div>
  );
}

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (col !== sortKey) return <ArrowUpDown size={12} className="opacity-30" />;
  return sortDir === 'asc' ? (
    <ArrowUp size={12} className="text-emerald-400" />
  ) : (
    <ArrowDown size={12} className="text-emerald-400" />
  );
}

type ColDef = { key: SortKey; label: string; sortable: boolean; align?: string };

const COLUMNS: ColDef[] = [
  { key: 'name', label: 'Produto', sortable: true },
  { key: 'score', label: 'Score', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'demanda', label: 'Demanda', sortable: true },
  { key: 'margem', label: 'Margem', sortable: true },
  { key: 'sazonalidade', label: 'Sazonalidade', sortable: true },
  { key: 'concorrencia', label: 'Concorrência', sortable: true },
  { key: 'logistica', label: 'Logística', sortable: true },
];

export default function ProductsTable({
  products,
  sortKey,
  sortDir,
  onSort,
  filtersOpen,
  onOpenFilters,
  totalCount,
  filteredCount,
}: ProductsTableProps) {
  const { setActiveProduct } = useAnalysisStore();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const paginated = products.slice((page - 1) * pageSize, page * pageSize);

  const handlePageSize = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
    >
      {/* Table header bar */}
      <div
        className="flex items-center justify-between px-5 py-3.5 border-b gap-3"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
            Produtos
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-mono font-medium"
            style={{
              background: 'hsl(var(--card-elevated))',
              color: 'hsl(var(--muted-foreground))',
            }}
          >
            {filteredCount} / {totalCount}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!filtersOpen && (
            <button onClick={onOpenFilters} className="btn-secondary text-xs gap-1.5">
              <SlidersHorizontal size={12} />
              Filtros
            </button>
          )}
          <div
            className="flex items-center gap-1.5 text-xs"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            <span>Linhas:</span>
            <select
              value={pageSize}
              onChange={(e) => handlePageSize(Number(e.target.value))}
              className="input-base text-xs py-1 w-16"
            >
              {PAGE_SIZE_OPTIONS.map((s) => (
                <option key={`page-size-${s}`} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      {products.length === 0 ? (
        <EmptyState variant="products" onAction={() => {}} actionLabel="Limpar filtros" />
      ) : (
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr
                style={{
                  background: 'hsl(var(--card-elevated))',
                  borderBottom: '1px solid hsl(var(--border))',
                }}
              >
                {COLUMNS.map((col) => (
                  <th
                    key={`th-${col.key}`}
                    className={`px-4 py-2.5 text-left ${col.sortable ? 'cursor-pointer select-none hover:bg-white/5 transition-colors' : ''}`}
                    onClick={() => col.sortable && onSort(col.key)}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-xs font-semibold"
                        style={{
                          color:
                            sortKey === col.key
                              ? 'hsl(160 84% 55%)'
                              : 'hsl(var(--muted-foreground))',
                        }}
                      >
                        {col.label}
                      </span>
                      {col.sortable && (
                        <SortIcon col={col.key} sortKey={sortKey} sortDir={sortDir} />
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-4 py-2.5 text-right">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                  >
                    Ações
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((product) => {
                const sr = product.scoreResult;
                const getDemanda =
                  sr.criteriaScores.find((c) => c.criteriaKey === 'demanda')?.rawValue ?? 0;
                const getMargem =
                  sr.criteriaScores.find((c) => c.criteriaKey === 'margem')?.rawValue ?? 0;
                const getSazonalidade =
                  sr.criteriaScores.find((c) => c.criteriaKey === 'sazonalidade')?.rawValue ?? 0;
                const getConcorrencia =
                  sr.criteriaScores.find((c) => c.criteriaKey === 'concorrencia')?.rawValue ?? 0;
                const getLogistica =
                  sr.criteriaScores.find((c) => c.criteriaKey === 'logistica')?.rawValue ?? 0;
                const isHovered = hoveredRow === product.id;

                return (
                  <tr
                    key={product.id}
                    className="data-table-row"
                    onMouseEnter={() => setHoveredRow(product.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={isHovered ? { background: 'hsl(var(--card-elevated))' } : {}}
                  >
                    {/* Product name */}
                    <td className="px-4 py-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="text-sm font-medium"
                            style={{ color: 'hsl(var(--foreground))' }}
                          >
                            {product.name}
                          </span>
                          {sr.flags.length > 0 && (
                            <span title={sr.flags.join(', ')}>
                              <AlertTriangle
                                size={12}
                                className="text-amber-400 shrink-0"
                                aria-label={sr.flags.join(', ')}
                              />
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className="text-xs"
                            style={{ color: 'hsl(var(--muted-foreground))' }}
                          >
                            {product.subcategory}
                          </span>
                          <span
                            className="font-mono text-xs"
                            style={{ color: 'hsl(var(--muted-foreground))' }}
                          >
                            R${product.priceRange.min}–{product.priceRange.max}
                          </span>
                        </div>
                        {/* Flags */}
                        {sr.flags.length > 0 && isHovered && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {sr.flags.map((flag) => (
                              <FlagBadge key={`flag-${product.id}-${flag}`} flag={flag} />
                            ))}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Score */}
                    <td className="px-4 py-3">
                      <ScoreGauge score={sr.finalScore} size={40} showLabel={true} />
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <StatusBadge status={sr.status} size="sm" />
                    </td>

                    {/* Demanda */}
                    <td className="px-4 py-3">
                      <CriteriaCell value={getDemanda} />
                    </td>

                    {/* Margem */}
                    <td className="px-4 py-3">
                      <CriteriaCell value={getMargem} />
                    </td>

                    {/* Sazonalidade */}
                    <td className="px-4 py-3">
                      <CriteriaCell value={getSazonalidade} />
                    </td>

                    {/* Concorrência */}
                    <td className="px-4 py-3">
                      <CriteriaCell value={getConcorrencia} invert={true} />
                    </td>

                    {/* Logística */}
                    <td className="px-4 py-3">
                      <CriteriaCell value={getLogistica} />
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div
                        className={`flex items-center justify-end gap-1 transition-opacity duration-100 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                      >
                        <Link
                          href="/product-detail"
                          onClick={() => setActiveProduct(product.id)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-emerald-500/15"
                          title="Ver detalhe do produto"
                        >
                          <Eye size={14} className="text-emerald-400" />
                        </Link>
                        <button
                          onClick={() => toast.success(`"${product.name}" marcado para revisão`)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-blue-500/15"
                          title="Salvar para revisão"
                        >
                          <BookMarked size={14} className="text-blue-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {products.length > 0 && (
        <div
          className="flex items-center justify-between px-5 py-3 border-t"
          style={{ borderColor: 'hsl(var(--border))' }}
        >
          <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Exibindo {Math.min((page - 1) * pageSize + 1, products.length)}–
            {Math.min(page * pageSize, products.length)} de {products.length} produtos
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              <ChevronLeft size={15} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={`page-${p}`}
                onClick={() => setPage(p)}
                className="w-7 h-7 rounded-lg text-xs font-medium transition-all duration-100"
                style={{
                  background: p === page ? 'hsl(160 84% 39% / 0.2)' : 'transparent',
                  color: p === page ? 'hsl(160 84% 55%)' : 'hsl(var(--muted-foreground))',
                  border: p === page ? '1px solid hsl(160 84% 39% / 0.4)' : '1px solid transparent',
                }}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
