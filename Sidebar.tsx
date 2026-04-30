'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard,
  BarChart3,
  Package,
  Upload,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  History,
  BookMarked,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const NAV_GROUPS = [
  {
    label: 'Principal',
    items: [
      { key: 'nav-dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/home-dashboard' },
      { key: 'nav-results', label: 'Análise Atual', icon: BarChart3, href: '/analysis-results' },
      { key: 'nav-product', label: 'Detalhe do Produto', icon: Package, href: '/product-detail' },
    ],
  },
  {
    label: 'Ferramentas',
    items: [
      { key: 'nav-import', label: 'Importação', icon: Upload, href: '/import', badge: 'MVP' },
      { key: 'nav-history', label: 'Histórico', icon: History, href: '/home-dashboard' },
      { key: 'nav-saved', label: 'Salvos', icon: BookMarked, href: '/home-dashboard' },
    ],
  },
  {
    label: 'Sistema',
    items: [
      { key: 'nav-settings', label: 'Configurações', icon: Settings, href: '/settings' },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className="flex flex-col h-full border-r shrink-0 transition-all duration-300 ease-in-out"
      style={{
        width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-4 border-b"
        style={{ borderColor: 'hsl(var(--border))' }}
      >
        <div className="shrink-0">
          <AppLogo size={32} />
        </div>
        {!collapsed && (
          <span className="font-semibold text-sm truncate" style={{ color: 'hsl(var(--foreground))' }}>
            ValidadorProdutos
          </span>
        )}
      </div>
      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-2 py-3 space-y-4">
        {NAV_GROUPS?.map((group) => (
          <div key={`group-${group?.label}`}>
            {!collapsed && (
              <p className="section-label px-3 mb-1.5">{group?.label}</p>
            )}
            <ul className="space-y-0.5">
              {group?.items?.map((item) => {
                const Icon = item?.icon;
                const isActive = pathname === item?.href || pathname?.startsWith(item?.href + '/');
                return (
                  <li key={item?.key}>
                    <Link
                      href={item?.href}
                      className={`sidebar-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
                      title={collapsed ? item?.label : undefined}
                    >
                      <Icon size={18} className="shrink-0" />
                      {!collapsed && (
                        <span className="flex-1 truncate">{item?.label}</span>
                      )}
                      {!collapsed && item?.badge && (
                        <span className="text-xs px-1.5 py-0.5 rounded font-medium bg-amber-500/20 text-amber-400">
                          {item?.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {/* Collapse toggle */}
      <div className="px-2 pb-3 pt-2 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="sidebar-item w-full justify-center group"
          title={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : (
            <>
              <ChevronLeft size={16} />
              <span className="text-xs">Recolher</span>
            </>
          )}
        </button>
      </div>
      {/* Bottom quick action */}
      {!collapsed && (
        <div className="px-3 pb-4">
          <div
            className="rounded-lg p-3 border"
            style={{ background: 'hsl(160 84% 39% / 0.08)', borderColor: 'hsl(160 84% 39% / 0.25)' }}
          >
            <div className="flex items-center gap-2 mb-1">
              <Zap size={14} className="text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400">Fase 1 — MVP</span>
            </div>
            <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Dados simulados. Fase 2 integra CSV e fontes externas.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}