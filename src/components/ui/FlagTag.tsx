import { getGraviteColor, getStatutLabel } from '@/lib/utils';
import type { ConflitGravite, ConflitStatut } from '@/lib/types';

export default function FlagTag({
  gravite,
  statut,
  showStatut = true,
}: {
  gravite: ConflitGravite;
  statut?: ConflitStatut;
  showStatut?: boolean;
}) {
  const graviteLabels = { rouge: 'Grave', jaune: 'Modéré', gris: 'Mineur' };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${getGraviteColor(gravite)}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${gravite === 'rouge' ? 'bg-red-500' : gravite === 'jaune' ? 'bg-amber-500' : 'bg-gray-400'}`} />
      {graviteLabels[gravite]}
      {showStatut && statut && (
        <span className="opacity-70">· {getStatutLabel(statut)}</span>
      )}
    </span>
  );
}
