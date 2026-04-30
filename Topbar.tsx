'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Bell, Settings, ChevronDown, User } from 'lucide-react';
import { useAnalysisStore } from '@/store/analysis.store';

export default function Topbar() {
  const [showUser, setShowUser] = useState(false);
  const { analyses } = useAnalysisStore();
  const alertCount = analyses?.reduce((acc, a) => {
    return acc + a?.products?.filter(
      (p) => p?.scoreResult?.flags?.length > 0
    )?.length;
  }, 0);

  return (
    <header
      className="flex items-center justify-between px-6 py-3 border-b shrink-0"
      style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
    >
      {/* Left: breadcrumb / title */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
          Validador de Produtos
        </span>
        <span style={{ color: 'hsl(var(--muted))' }}>/</span>
        <span className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
          Painel
        </span>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Global search hint */}
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-colors duration-150"
          style={{
            background: 'hsl(var(--card-elevated))',
            borderColor: 'hsl(var(--border))',
            color: 'hsl(var(--muted-foreground))',
          }}
        >
          <Search size={13} />
          <span>Buscar produtos...</span>
          <kbd
            className="ml-1 px-1 py-0.5 rounded text-xs"
            style={{ background: 'hsl(var(--muted) / 0.3)', color: 'hsl(var(--muted-foreground))' }}
          >
            ⌘K
          </kbd>
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg transition-colors duration-150"
          style={{ color: 'hsl(var(--muted-foreground))' }}
          title="Alertas ativos"
        >
          <Bell size={18} />
          {alertCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold bg-red-500 text-white">
              {alertCount}
            </span>
          )}
        </button>

        {/* Settings */}
        <Link
          href="/settings"
          className="p-2 rounded-lg transition-colors duration-150"
          style={{ color: 'hsl(var(--muted-foreground))' }}
          title="Configurações do Score"
        >
          <Settings size={18} />
        </Link>

        {/* User */}
        <div className="relative">
          <button
            onClick={() => setShowUser(!showUser)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-colors duration-150"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: 'hsl(160 84% 39% / 0.2)', color: 'hsl(160 84% 55%)' }}
            >
              CA
            </div>
            <span className="text-sm font-medium hidden md:block">Comprador</span>
            <ChevronDown size={14} />
          </button>
          {showUser && (
            <div
              className="absolute right-0 top-full mt-1 w-48 rounded-xl border shadow-xl z-50 py-1 animate-fade-in"
              style={{ background: 'hsl(var(--card-elevated))', borderColor: 'hsl(var(--border))' }}
            >
              <div className="px-3 py-2 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
                <p className="text-xs font-semibold" style={{ color: 'hsl(var(--foreground))' }}>Carlos Andrade</p>
                <p className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Comprador Sênior</p>
              </div>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/5 transition-colors" style={{ color: 'hsl(var(--muted-foreground))' }}>
                <User size={14} />
                Perfil
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/5 transition-colors" style={{ color: 'hsl(var(--muted-foreground))' }}>
                <Settings size={14} />
                Configurações
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}