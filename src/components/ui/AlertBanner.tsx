import Link from 'next/link';
import type { Conflit } from '@/lib/types';
import FlagTag from './FlagTag';

export default function AlertBanner({ conflits }: { conflits: Conflit[] }) {
  if (conflits.length === 0) return null;

  return (
    <div className="bg-white border border-red-200 rounded-xl overflow-hidden">
      <div className="px-4 py-3 bg-red-50 border-b border-red-200">
        <h3 className="text-sm font-semibold text-red-900 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Conflits récents
        </h3>
      </div>
      <div className="divide-y divide-border-light">
        {conflits.map((c) => (
          <div key={c.id} className="px-4 py-3">
            <div className="flex items-start justify-between gap-2 mb-1">
              <Link href={`/officiels/${c.officielSlug}`} className="text-sm font-medium text-text-primary hover:text-niger-orange">
                {c.officielNom}
              </Link>
              <FlagTag gravite={c.gravite} statut={c.statut} />
            </div>
            <p className="text-xs text-text-muted line-clamp-2">{c.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
