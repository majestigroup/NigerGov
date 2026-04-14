import { getScoreColor, getScoreLetterGrade, getScoreLabel } from '@/lib/utils';

export default function ScoreCard({
  label,
  score,
  description,
}: {
  label: string;
  score: number;
  description: string;
}) {
  const color = getScoreColor(score);
  const grade = getScoreLetterGrade(score);

  return (
    <div className="bg-white rounded-xl border border-border p-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">{label}</p>
      <div className="flex items-center justify-center gap-3 mb-3">
        <span className="font-score text-4xl font-bold" style={{ color }}>{score}</span>
        <div className="text-left">
          <span className="font-score text-lg font-bold" style={{ color }}>{grade}</span>
          <p className="text-[10px] text-text-muted">/ 20</p>
        </div>
      </div>
      <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
      <button className="mt-3 text-xs text-niger-green font-medium hover:underline">En Savoir Plus</button>
    </div>
  );
}
