import Link from 'next/link';
import { nominations } from '@/lib/data';
import { formatDate } from '@/lib/utils';

const typeLabels: Record<string, string> = {
  nomination: 'Nomination',
  mutation: 'Mutation',
  revocation: 'Révocation',
};

const typeColors: Record<string, string> = {
  nomination: 'bg-green-100 text-green-800',
  mutation: 'bg-blue-100 text-blue-800',
  revocation: 'bg-red-100 text-red-800',
};

export default function NominationsPage() {
  const sorted = [...nominations].sort(
    (a, b) => new Date(b.dateDecret).getTime() - new Date(a.dateDecret).getTime()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
          Journal des nominations
        </h1>
        <p className="text-text-secondary text-sm">
          Historique des nominations, mutations et révocations des responsables publics.
        </p>
      </div>

      {/* Timeline view */}
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden sm:block" />
        <div className="space-y-4">
          {sorted.map((n) => (
            <div key={n.id} className="relative sm:pl-16">
              <div className="hidden sm:flex absolute left-4 top-5 w-5 h-5 rounded-full border-2 border-niger-green bg-white items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-niger-green" />
              </div>
              <div className="bg-white rounded-xl border border-border p-5 hover:shadow-sm transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${typeColors[n.type]}`}>
                        {typeLabels[n.type]}
                      </span>
                      <span className="text-xs font-mono text-text-muted">{n.decretNumero}</span>
                    </div>
                    <Link href={`/officiels/${n.officielSlug}`} className="text-sm font-heading font-bold text-text-primary hover:text-niger-orange">
                      {n.officielNom}
                    </Link>
                    <p className="text-sm text-text-secondary mt-0.5">{n.poste}</p>
                    <p className="text-xs text-text-muted mt-0.5">{n.institution}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-text-muted font-score">{formatDate(n.dateDecret)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
