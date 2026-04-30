import React from 'react';
import type { ProductStatus, ScoreFlag } from '@/types';
import { STATUS_LABELS, STATUS_COLORS, FLAG_LABELS, FLAG_COLORS } from '@/lib/score-engine/classifier';

interface StatusBadgeProps {
  status: ProductStatus;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-xs px-2 py-0.5',
    lg: 'text-sm px-2.5 py-1',
  };
  return (
    <span className={`badge ${STATUS_COLORS[status]} ${sizeClasses[size]} font-semibold`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

interface FlagBadgeProps {
  flag: ScoreFlag;
}

export function FlagBadge({ flag }: FlagBadgeProps) {
  return (
    <span className={`badge border text-xs px-2 py-0.5 font-medium ${FLAG_COLORS[flag]}`}>
      {FLAG_LABELS[flag]}
    </span>
  );
}