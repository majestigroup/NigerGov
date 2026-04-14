'use client';

import { getScoreColor, getScoreLabel } from '@/lib/utils';

export default function ScoreGauge({ score, size = 160 }: { score: number; size?: number }) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const radius = (size - 20) / 2;
  const circumference = Math.PI * radius;
  const progress = (score / 20) * circumference;
  const cx = size / 2;
  const cy = size / 2 + 10;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.65}`}>
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke="#e5e5e5"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
        />
        <text x={cx} y={cy - 15} textAnchor="middle" className="font-score" fontSize="28" fontWeight="700" fill={color}>
          {score}
        </text>
        <text x={cx} y={cy + 2} textAnchor="middle" fontSize="11" fill="#737373" fontFamily="var(--font-body)">
          sur 20
        </text>
      </svg>
      <span className="text-sm font-medium mt-1" style={{ color }}>{label}</span>
    </div>
  );
}
