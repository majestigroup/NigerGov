import Link from 'next/link';
import { institutions, getOfficialsByInstitution } from '@/lib/data';
import { getScoreColor, getScoreBgColor, getScoreLabel } from '@/lib/utils';
import ScorePill from '@/components/ui/ScorePill';

const typeLabels: Record<string, string> = {
  executif: 'Exécutif',
  militaire: 'Militaire',
  regulateur: 'Régulateur',
  entreprise_publique: 'Entreprise publique',
  universitaire: 'Universitaire',
};

export default function InstitutionsPage() {
  const sorted = [...institutions].sort((a, b) => b.scoreMoyen - a.scoreMoyen);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
          Institutions publiques
        </h1>
        <p className="text-text-secondary text-sm">
          {institutions.length} institutions suivies avec leurs scores moyens de gouvernance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((inst) => {
          const officiels = getOfficialsByInstitution(inst.slug);
          return (
            <div key={inst.slug} className="bg-white rounded-xl border border-border p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-heading font-bold text-text-primary leading-snug">{inst.nom}</h2>
                  <span className="inline-block text-[10px] font-mono text-text-muted bg-cream-dark px-2 py-0.5 rounded mt-1">
                    {inst.sigle}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-score text-2xl font-bold" style={{ color: getScoreColor(inst.scoreMoyen) }}>
                    {inst.scoreMoyen}
                  </span>
                  <p className="text-[10px] text-text-muted">score moyen</p>
                </div>
              </div>

              <p className="text-xs text-text-secondary mb-3 line-clamp-2">{inst.description}</p>

              <div className="flex items-center justify-between pt-3 border-t border-border-light">
                <span className="text-[10px] uppercase tracking-wider text-text-muted font-medium">
                  {typeLabels[inst.type] || inst.type}
                </span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getScoreBgColor(inst.scoreMoyen)}`}>
                    {getScoreLabel(inst.scoreMoyen)}
                  </span>
                </div>
              </div>

              {officiels.length > 0 && (
                <div className="mt-3 pt-3 border-t border-border-light">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted font-medium mb-2">
                    Responsables ({officiels.length})
                  </p>
                  <div className="space-y-2">
                    {officiels.map(o => (
                      <Link
                        key={o.slug}
                        href={`/officiels/${o.slug}`}
                        className="flex items-center justify-between gap-2 group"
                      >
                        <span className="text-xs text-text-secondary group-hover:text-niger-orange truncate">
                          {o.titre} {o.prenom} {o.nom}
                        </span>
                        <ScorePill score={o.scoreTotal} size="sm" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
