import type { PosteAnterieur } from '@/lib/types';

export default function Timeline({ postes }: { postes: PosteAnterieur[] }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
      <div className="space-y-6">
        {postes.map((p, i) => (
          <div key={i} className="relative pl-10">
            <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full border-2 border-niger-green bg-white" />
            <div className="bg-white rounded-lg border border-border p-4">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-sm font-semibold text-text-primary">{p.titre}</h4>
                <span className="text-xs text-text-muted whitespace-nowrap font-score">{p.dateDebut} — {p.dateFin}</span>
              </div>
              <p className="text-xs font-medium text-niger-green mb-1">{p.institution}</p>
              <p className="text-xs text-text-secondary">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
