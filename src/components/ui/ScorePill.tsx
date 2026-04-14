import { getScoreBgColor, getScoreLabel } from '@/lib/utils';

export default function ScorePill({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${getScoreBgColor(score)} ${sizeClasses[size]}`}>
      <span className="font-score font-semibold">{score}</span>
      <span className="hidden sm:inline">/20</span>
      <span className="text-xs opacity-75 hidden md:inline">— {getScoreLabel(score)}</span>
    </span>
  );
}
