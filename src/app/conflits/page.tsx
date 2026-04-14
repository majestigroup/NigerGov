import Link from 'next/link';
import { allConflits } from '@/lib/data';
import { formatDate, getStatutLabel } from '@/lib/utils';
import FlagTag from '@/components/ui/FlagTag';

export default function ConflitsPage() {
  const sorted = [...allConflits].sort(
    (a, b) => new Date(b.dateSignalement).getTime() - new Date(a.dateSignalement).getTime()
  );

  const stats = {
    total: allConflits.length,
    rouge: allConflits.filter(c => c.gravite === 'rouge').length,
    jaune: allConflits.filter(c => c.gravite === 'jaune').length,
    signales: allConflits.filter(c => c.statut === 'signale').length,
    confirmes: allConflits.filter(c => c.statut === 'confirme').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
          Registre des conflits d&apos;intérêts
        </h1>
        <p className="text-text-secondary text-sm">
          Suivi des conflits d&apos;intérêts signalés concernant les responsables publics nigériens.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-border p-4">
          <p className="text-xs text-text-muted uppercase tracking-wider">Total</p>
          <p className="font-score text-2xl font-bold text-text-primary">{stats.total}</p>
        </div>
        <div className="bg-red-50 rounded-xl border border-red-200 p-4">
          <p className="text-xs text-red-700 uppercase tracking-wider">Graves</p>
          <p className="font-score text-2xl font-bold text-red-700">{stats.rouge}</p>
        </div>
        <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
          <p className="text-xs text-amber-700 uppercase tracking-wider">Modérés</p>
          <p className="font-score text-2xl font-bold text-amber-700">{stats.jaune}</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-4">
          <p className="text-xs text-text-muted uppercase tracking-wider">Confirmés</p>
          <p className="font-score text-2xl font-bold text-text-primary">{stats.confirmes}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3">Officiel</th>
                <th className="text-left px-4 py-3">Type</th>
                <th className="text-left px-4 py-3 hidden sm:table-cell">Description</th>
                <th className="text-left px-4 py-3">Gravité</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {sorted.map((c) => (
                <tr key={c.id} className="hover:bg-cream/50 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/officiels/${c.officielSlug}`} className="text-sm font-medium text-text-primary hover:text-niger-orange">
                      {c.officielNom}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-text-secondary">{c.type}</span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell max-w-xs">
                    <p className="text-xs text-text-muted line-clamp-2">{c.description}</p>
                  </td>
                  <td className="px-4 py-3">
                    <FlagTag gravite={c.gravite} statut={c.statut} />
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-xs text-text-muted font-score">{formatDate(c.dateSignalement)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
