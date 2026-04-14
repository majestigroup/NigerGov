import Link from 'next/link';
import type { Official } from '@/lib/types';
import ScorePill from './ScorePill';

export default function OfficialCard({ official }: { official: Official }) {
  const initials = `${official.prenom[0]}${official.nom[0]}`;

  return (
    <Link
      href={`/officiels/${official.slug}`}
      className="group bg-white rounded-xl border border-border p-5 hover:border-niger-orange/30 hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-header-dark text-white flex items-center justify-center text-sm font-bold shrink-0">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-text-primary group-hover:text-niger-orange truncate">
            {official.titre} {official.prenom} {official.nom}
          </h3>
          <p className="text-xs text-text-muted mt-0.5 truncate">{official.poste}</p>
          <p className="text-xs text-text-muted truncate">{official.institution}</p>
          <div className="mt-2.5">
            <ScorePill score={official.scoreTotal} size="sm" />
          </div>
        </div>
      </div>
    </Link>
  );
}
