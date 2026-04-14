'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { officials } from '@/lib/data';
import { formatDateShort } from '@/lib/utils';
import ScorePill from '@/components/ui/ScorePill';
import TabNav from '@/components/ui/TabNav';
import FlagTag from '@/components/ui/FlagTag';

const categoryTabs = ['Tous', 'CNSP', 'Ministre', 'Directeur'];
type SortKey = 'nom' | 'scoreTotal' | 'dateNomination';

export default function OfficielsPage() {
  const [activeTab, setActiveTab] = useState('Tous');
  const [sortBy, setSortBy] = useState<SortKey>('scoreTotal');
  const [sortAsc, setSortAsc] = useState(false);

  const filtered = activeTab === 'Tous'
    ? officials
    : officials.filter(o => o.categorie === activeTab);

  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0;
    if (sortBy === 'nom') cmp = `${a.nom}`.localeCompare(`${b.nom}`);
    else if (sortBy === 'scoreTotal') cmp = a.scoreTotal - b.scoreTotal;
    else if (sortBy === 'dateNomination') cmp = new Date(a.dateNomination).getTime() - new Date(b.dateNomination).getTime();
    return sortAsc ? cmp : -cmp;
  });

  function handleSort(key: SortKey) {
    if (sortBy === key) setSortAsc(!sortAsc);
    else { setSortBy(key); setSortAsc(false); }
  }

  const SortIcon = ({ field }: { field: SortKey }) => (
    <span className={`ml-1 text-[10px] ${sortBy === field ? 'text-niger-orange' : 'text-text-muted'}`}>
      {sortBy === field ? (sortAsc ? '▲' : '▼') : '⇅'}
    </span>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
          Officiels du gouvernement
        </h1>
        <p className="text-text-secondary text-sm">
          {officials.length} responsables publics suivis, avec leurs scores de mérite et conflits d&apos;intérêts.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <TabNav tabs={categoryTabs} onChange={setActiveTab} />
        <p className="text-xs text-text-muted">{sorted.length} résultat{sorted.length > 1 ? 's' : ''}</p>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 cursor-pointer select-none" onClick={() => handleSort('nom')}>
                  Officiel <SortIcon field="nom" />
                </th>
                <th className="text-left px-4 py-3 hidden sm:table-cell">Institution</th>
                <th className="text-left px-4 py-3 cursor-pointer select-none" onClick={() => handleSort('scoreTotal')}>
                  Score <SortIcon field="scoreTotal" />
                </th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Conflits</th>
                <th className="text-left px-4 py-3 hidden lg:table-cell cursor-pointer select-none" onClick={() => handleSort('dateNomination')}>
                  Nomination <SortIcon field="dateNomination" />
                </th>
                <th className="text-left px-4 py-3 hidden lg:table-cell">Catégorie</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {sorted.map((o) => (
                <tr key={o.slug} className="hover:bg-cream/50 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/officiels/${o.slug}`} className="group flex items-center gap-3">
                      {o.photoUrl ? (
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                          <Image src={o.photoUrl} alt={`${o.prenom} ${o.nom}`} width={40} height={40} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-header-dark text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {o.prenom[0]}{o.nom[0]}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text-primary group-hover:text-niger-orange">
                          {o.titre} {o.prenom} {o.nom}
                        </p>
                        <p className="text-xs text-text-muted truncate">{o.poste}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className="text-sm text-text-secondary">{o.institution}</span>
                  </td>
                  <td className="px-4 py-3">
                    <ScorePill score={o.scoreTotal} size="sm" />
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {o.conflits.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {o.conflits.slice(0, 2).map(c => (
                          <FlagTag key={c.id} gravite={c.gravite} showStatut={false} />
                        ))}
                        {o.conflits.length > 2 && (
                          <span className="text-xs text-text-muted">+{o.conflits.length - 2}</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-xs text-text-muted font-score">{formatDateShort(o.dateNomination)}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-xs px-2 py-0.5 rounded bg-cream-dark text-text-muted">{o.categorie}</span>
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
