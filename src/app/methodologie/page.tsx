export default function MethodologiePage() {
  const criteria = [
    {
      name: 'Formation',
      weight: '25%',
      color: '#3b82f6',
      description: 'Diplômes, certifications et formations pertinentes pour le poste occupé. Évalue l\'adéquation entre la formation académique et les exigences du poste.',
      factors: ['Niveau d\'études', 'Pertinence du domaine', 'Formations continues', 'Certifications professionnelles'],
    },
    {
      name: 'Expérience',
      weight: '30%',
      color: '#8b5cf6',
      description: 'Parcours professionnel antérieur, postes occupés et durée dans des fonctions similaires ou connexes.',
      factors: ['Années d\'expérience', 'Postes similaires', 'Expérience sectorielle', 'Responsabilités croissantes'],
    },
    {
      name: 'Bilan',
      weight: '30%',
      color: '#06b6d4',
      description: 'Résultats mesurables depuis la prise de fonction : projets réalisés, indicateurs de performance, impact sur l\'institution.',
      factors: ['Objectifs atteints', 'Réformes menées', 'Impact mesurable', 'Gestion budgétaire'],
    },
    {
      name: 'Neutralité',
      weight: '15%',
      color: '#f59e0b',
      description: 'Indépendance vis-à-vis des intérêts partisans, absence de conflits d\'intérêts, respect de l\'éthique publique.',
      factors: ['Conflits d\'intérêts', 'Liens politiques', 'Déclarations de patrimoine', 'Éthique professionnelle'],
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-2">
        Méthodologie
      </h1>
      <p className="text-text-secondary text-sm mb-8">
        Comment nous évaluons les responsables publics nigériens.
      </p>

      {/* Score formula */}
      <div className="bg-white rounded-xl border border-border p-6 mb-8">
        <h2 className="text-lg font-heading font-bold text-text-primary mb-4">Formule du score de mérite</h2>
        <div className="bg-header-dark text-white rounded-lg p-4 font-mono text-sm text-center mb-4">
          Score = Formation × 0.25 + Expérience × 0.30 + Bilan × 0.30 + Neutralité × 0.15
        </div>
        <p className="text-sm text-text-secondary">
          Chaque critère est noté sur 20. Le score total est la moyenne pondérée.
        </p>
      </div>

      {/* Score thresholds */}
      <div className="bg-white rounded-xl border border-border p-6 mb-8">
        <h2 className="text-lg font-heading font-bold text-text-primary mb-4">Seuils d&apos;évaluation</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg border border-red-200">
            <span className="font-score text-lg font-bold text-red-700 w-16">0 — 7</span>
            <div>
              <p className="text-sm font-semibold text-red-800">Insuffisant</p>
              <p className="text-xs text-red-700">Qualifications et/ou résultats nettement insuffisants pour le poste.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
            <span className="font-score text-lg font-bold text-amber-700 w-16">8 — 13</span>
            <div>
              <p className="text-sm font-semibold text-amber-800">Partiel</p>
              <p className="text-xs text-amber-700">Compétences partiellement adaptées, avec des lacunes identifiées.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <span className="font-score text-lg font-bold text-green-700 w-16">14 — 20</span>
            <div>
              <p className="text-sm font-semibold text-green-800">Compétent</p>
              <p className="text-xs text-green-700">Qualifications solides et résultats satisfaisants ou excellents.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Criteria detail */}
      <div className="space-y-4 mb-8">
        <h2 className="text-lg font-heading font-bold text-text-primary">Critères détaillés</h2>
        {criteria.map((c) => (
          <div key={c.name} className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                <h3 className="text-base font-heading font-bold text-text-primary">{c.name}</h3>
              </div>
              <span className="font-score text-sm font-bold text-text-muted">{c.weight}</span>
            </div>
            <p className="text-sm text-text-secondary mb-3">{c.description}</p>
            <div className="flex flex-wrap gap-2">
              {c.factors.map((f) => (
                <span key={f} className="text-xs px-2.5 py-1 bg-cream rounded-md text-text-muted">{f}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sources */}
      <div className="bg-cream rounded-xl border border-border p-6">
        <h2 className="text-lg font-heading font-bold text-text-primary mb-3">Sources</h2>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-niger-green mt-2 shrink-0" />
            Journal Officiel de la République du Niger
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-niger-green mt-2 shrink-0" />
            Décrets et arrêtés ministériels publics
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-niger-green mt-2 shrink-0" />
            Rapports d&apos;organisations internationales (ONU, UA, CEDEAO)
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-niger-green mt-2 shrink-0" />
            Médias nigériens et internationaux vérifiés
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-niger-green mt-2 shrink-0" />
            Registres universitaires et professionnels
          </li>
        </ul>
      </div>
    </div>
  );
}
