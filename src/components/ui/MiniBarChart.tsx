import { getScoreColor } from '@/lib/utils';

interface SubScore {
  label: string;
  value: number;
  weight: string;
}

export default function MiniBarChart({ scores }: { scores: SubScore[] }) {
  return (
    <div className="space-y-2.5">
      {scores.map((s) => (
        <div key={s.label}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-text-secondary">{s.label} <span className="text-text-muted">({s.weight})</span></span>
            <span className="font-score text-xs font-semibold" style={{ color: getScoreColor(s.value) }}>{s.value}/20</span>
          </div>
          <div className="h-2 bg-cream-dark rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(s.value / 20) * 100}%`, backgroundColor: getScoreColor(s.value) }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
