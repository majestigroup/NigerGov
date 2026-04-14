'use client';

interface DonutData {
  label: string;
  value: number;
  color: string;
}

export default function DonutChart({ data, size = 180, centerLabel }: { data: DonutData[]; size?: number; centerLabel?: string }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 60;
  const strokeWidth = 24;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {data.map((d) => {
          const percentage = d.value / total;
          const dashLength = percentage * circumference;
          const dashOffset = -cumulativeOffset * circumference / total + circumference * 0.25;
          cumulativeOffset += d.value;

          return (
            <circle
              key={d.label}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={d.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={dashOffset}
              className="transition-all duration-500"
            />
          );
        })}
        <text x={cx} y={cy - 6} textAnchor="middle" className="font-score" fontSize="22" fontWeight="700" fill="#1a1a1a">
          {total}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="11" fill="#737373">
          {centerLabel || 'officiels'}
        </text>
      </svg>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-1.5 text-xs">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-text-secondary">{d.label}</span>
            <span className="font-score font-semibold">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
