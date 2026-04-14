import Link from 'next/link';

export default function AProposPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-6">
        À propos de NigerGov
      </h1>

      <div className="prose prose-sm max-w-none space-y-6">
        <div className="bg-white rounded-xl border border-border p-6">
          <h2 className="text-lg font-heading font-bold text-text-primary mb-3">Notre mission</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            NigerGov est une plateforme citoyenne indépendante dédiée à la transparence gouvernementale au Niger.
            Nous suivons les qualifications, les performances et l&apos;intégrité des responsables publics nigériens
            afin de promouvoir une gouvernance redevable et méritocratique.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <h2 className="text-lg font-heading font-bold text-text-primary mb-3">Ce que nous faisons</h2>
          <ul className="space-y-3">
            {[
              'Évaluation des qualifications et compétences des responsables publics',
              'Suivi des conflits d\'intérêts et manquements à l\'éthique',
              'Publication des données de gouvernance en formats ouverts',
              'Analyses et enquêtes sur la qualité de la gouvernance',
              'Promotion de la transparence et de la redevabilité',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-niger-orange mt-2 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <h2 className="text-lg font-heading font-bold text-text-primary mb-3">Indépendance</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            NigerGov n&apos;a aucune affiliation avec le gouvernement nigérien, un parti politique ou un groupe d&apos;intérêt.
            Nos données sont compilées à partir de sources publiques — journaux officiels, décrets, rapports d&apos;organisations
            internationales et médias vérifiés. Notre méthodologie est publique et ouverte à l&apos;examen critique.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border p-6">
          <h2 className="text-lg font-heading font-bold text-text-primary mb-3">Inspiration</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Ce projet s&apos;inspire de plateformes comme OpenSecrets.org (États-Unis) et GovTrack.us,
            adaptées au contexte nigérien. Nous croyons que chaque citoyen a le droit de savoir qui le gouverne,
            avec quelles qualifications et quels intérêts.
          </p>
        </div>

        <div className="bg-cream rounded-xl border border-border p-6 text-center">
          <p className="text-sm text-text-secondary mb-3">
            Pour comprendre comment nous évaluons les officiels :
          </p>
          <Link
            href="/methodologie"
            className="inline-flex items-center gap-2 px-4 py-2 bg-niger-orange text-white text-sm font-medium rounded-lg hover:bg-niger-orange-light transition-colors"
          >
            Voir notre méthodologie &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
