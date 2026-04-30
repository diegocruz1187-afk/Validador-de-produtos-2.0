import React from 'react';
import { Search, BarChart3, Package, Upload } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


type EmptyVariant = 'analyses' | 'products' | 'search' | 'import';

interface EmptyStateProps {
  variant: EmptyVariant;
  onAction?: () => void;
  actionLabel?: string;
  query?: string;
}

const CONFIGS = {
  analyses: {
    icon: BarChart3,
    title: 'Nenhuma análise realizada ainda',
    description: 'Digite um nicho de mercado ou categoria de produto para iniciar sua primeira análise de oportunidades.',
    defaultAction: 'Analisar primeiro nicho',
  },
  products: {
    icon: Package,
    title: 'Nenhum produto encontrado',
    description: 'Tente ajustar os filtros ou ampliar a faixa de score para ver mais resultados.',
    defaultAction: 'Limpar filtros',
  },
  search: {
    icon: Search,
    title: 'Sem resultados para esta busca',
    description: 'Nenhum produto corresponde ao termo pesquisado. Verifique a grafia ou tente termos relacionados.',
    defaultAction: 'Limpar busca',
  },
  import: {
    icon: Upload,
    title: 'Nenhuma importação realizada',
    description: 'Faça upload de um CSV com seus produtos para iniciar uma análise em lote.',
    defaultAction: 'Importar CSV',
  },
};

export default function EmptyState({ variant, onAction, actionLabel, query }: EmptyStateProps) {
  const config = CONFIGS[variant];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center animate-fade-in">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: 'hsl(var(--card-elevated))', border: '1px solid hsl(var(--border))' }}
      >
        <Icon size={28} style={{ color: 'hsl(var(--muted-foreground))' }} />
      </div>
      <h3 className="text-base font-semibold mb-2" style={{ color: 'hsl(var(--foreground))' }}>
        {config.title}
      </h3>
      {query && (
        <p className="text-sm mb-1 font-mono" style={{ color: 'hsl(var(--primary))' }}>
          &quot;{query}&quot;
        </p>
      )}
      <p className="text-sm max-w-xs leading-relaxed mb-6" style={{ color: 'hsl(var(--muted-foreground))' }}>
        {config.description}
      </p>
      {onAction && (
        <button onClick={onAction} className="btn-primary">
          {actionLabel || config.defaultAction}
        </button>
      )}
    </div>
  );
}