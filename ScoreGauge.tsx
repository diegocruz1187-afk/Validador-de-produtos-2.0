'use client';
import React from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';

interface ScoreGaugeProps {
  score: number;
  size?: number;
  showLabel?: boolean;
}

function getScoreColor(score: number): string {
  if (score >= 85) return 'hsl(160 84% 45%)';
  if (score >= 70) return 'hsl(213 94% 60%)';
  if (score >= 50) return 'hsl(38 92% 50%)';
  return 'hsl(0 72% 55%)';
}

export default function ScoreGauge({ score, size = 80, showLabel = true }: ScoreGaugeProps) {
  const color = getScoreColor(score);
  const data = [{ value: score, fill: color }];

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="65%"
          outerRadius="100%"
          startAngle={90}
          endAngle={-270}
          data={data}
          barSize={size * 0.12}
        >
          <RadialBar
            dataKey="value"
            cornerRadius={99}
            background={{ fill: 'hsl(217 33% 17%)' }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-mono font-bold leading-none"
            style={{ fontSize: size * 0.26, color }}
          >
            {score}
          </span>
          <span
            className="text-xs leading-none mt-0.5"
            style={{ fontSize: size * 0.11, color: 'hsl(var(--muted-foreground))' }}
          >
            /100
          </span>
        </div>
      )}
    </div>
  );
}