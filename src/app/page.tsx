'use client';

import Image from 'next/image';
import Link from 'next/link';
import { officials, institutions, articles, allConflits, getNationalStats, getScoreDistribution } from '@/lib/data';
import { formatDate, getScoreColor, getScoreLabel } from '@/lib/utils';
import DonutChart from '@/components/ui/DonutChart';
import ScorePill from '@/components/ui/ScorePill';
import FlagTag from '@/components/ui/FlagTag';

export default function HomePage() {
  const stats = getNationalStats();
  const dist = getScoreDistribution();
  const president = officials.find(o => o.slug === 'abdourahamane-tiani')!;
  const pm = officials.find(o => o.slug === 'ali-mahaman-lamine-zeine')!;
  const allMinisters = officials.filter(o => o.slug !== president.slug && o.slug !== pm.slug);
  const recentConflits = allConflits.filter(c => c.statut !== 'refute').slice(0, 3);

  return (
    <div>
      {/* Hero section */}
      <section className="bg-header-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-4">
                Tableau de Bord de la Performance Gouvernementale
              </h1>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-lg mb-6">
                Moniteur de la Gouvernance au Niger — suivi citoyen des qualifications, performances et intégrité des responsables publics.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/officiels" className="px-5 py-2.5 bg-niger-orange text-white text-sm font-medium rounded-lg hover:bg-niger-orange-light transition-colors">
                  Voir les officiels
                </Link>
                <Link href="/methodologie" className="px-5 py-2.5 bg-white/10 text-white text-sm font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20">
                  Notre méthodologie
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 w-full max-w-sm">
                <h3 className="text-center text-sm font-semibold text-white/80 mb-1">Performance Globale: Niger</h3>
                <p className="text-center text-xs text-white/50 mb-4">Score moyen national</p>
                <div className="flex justify-center mb-4">
                  <DonutChart
                    data={[
                      { label: 'Insuffisant', value: dist.insuffisant, color: '#dc2626' },
                      { label: 'Partiel', value: dist.partiel, color: '#f59e0b' },
                      { label: 'Compétent', value: dist.competent, color: '#16a34a' },
                    ]}
                    size={160}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="font-score text-lg font-bold text-white">{stats.totalOfficiels}</p>
                    <p className="text-[10px] text-white/50">Officiels</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="font-score text-lg font-bold text-amber-400">{stats.conflitsSignales}</p>
                    <p className="text-[10px] text-white/50">Conflits</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="font-score text-lg font-bold text-white">{stats.institutionsCouvertes}</p>
                    <p className="text-[10px] text-white/50">Institutions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Score category cards */}
      <section className="bg-niger-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ScoreCategoryCard
              title="Mérite pour le Poste"
              score={Math.round(officials.reduce((s, o) => s + o.scoreFormation, 0) / officials.length)}
              description="Corrélation entre les compétences et qualifications des officiels avec les exigences de leur poste."
            />
            <ScoreCategoryCard
              title="Aptitude & Expertise"
              score={Math.round(officials.reduce((s, o) => s + o.scoreExperience, 0) / officials.length)}
              description="Évaluation de l'expérience professionnelle et du niveau d'expertise sectorielle."
            />
            <ScoreCategoryCard
              title="Performance Actuelle"
              score={Math.round(officials.reduce((s, o) => s + o.scoreBilan, 0) / officials.length)}
              description="Résultats mesurables depuis la prise de fonction et impact sur l'institution."
            />
          </div>
        </div>
      </section>

      {/* President section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-heading font-bold text-text-primary mb-6">
          Le Président de la République
        </h2>
        <OfficialHeroCard official={president} />
      </section>

      {/* PM section */}
      <section className="bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="text-2xl font-heading font-bold text-text-primary mb-6">
            Le Premier Ministre
          </h2>
          <OfficialHeroCard official={pm} />
        </div>
      </section>

      {/* ALL Ministers grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-bold text-text-primary">
            Les Ministres du Gouvernement
          </h2>
          <span className="text-sm text-text-muted">{allMinisters.length} membres</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {allMinisters.map((o) => (
            <Link
              key={o.slug}
              href={`/officiels/${o.slug}`}
              className="group bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg hover:border-niger-orange/30 transition-all"
            >
              <div className="bg-gradient-to-br from-header-dark to-header-darker h-36 flex items-center justify-center relative">
                {o.photoUrl ? (
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/30 shadow-lg">
                    <Image src={o.photoUrl} alt={`${o.prenom} ${o.nom}`} width={80} height={80} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">{o.prenom[0]}{o.nom[0]}</span>
                  </div>
                )}
                {o.conflits.length > 0 && (
                  <div className="absolute top-3 right-3">
                    <span className="w-3 h-3 rounded-full bg-red-500 block animate-pulse" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-sm font-heading font-bold text-text-primary group-hover:text-niger-orange mb-0.5 line-clamp-1">
                  {o.titre} {o.prenom} {o.nom}
                </h3>
                <p className="text-xs text-text-muted mb-3 line-clamp-2">{o.institution}</p>
                <ScorePill score={o.scoreTotal} size="sm" />
                <div className="grid grid-cols-4 gap-1.5 mt-3 pt-3 border-t border-border-light">
                  {[
                    { label: 'Form.', value: o.scoreFormation },
                    { label: 'Exp.', value: o.scoreExperience },
                    { label: 'Bilan', value: o.scoreBilan },
                    { label: 'Neutr.', value: o.scoreNeutralite },
                  ].map(s => (
                    <div key={s.label} className="text-center">
                      <p className="font-score text-xs font-bold" style={{ color: getScoreColor(s.value) }}>{s.value}</p>
                      <p className="text-[9px] text-text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Analysis articles */}
      <section className="bg-header-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-heading font-bold">Dernières Analyses et Mises à Jour</h2>
              <p className="text-white/50 text-sm mt-1">Moniteur de la Gouvernance au Niger</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {articles.map((article) => (
              <article key={article.slug} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all">
                <div className="h-40 bg-gradient-to-br from-niger-green/30 to-niger-orange/20 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                </div>
                <div className="p-5">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-niger-orange mb-2">
                    {article.categorie}
                  </span>
                  <h3 className="text-sm font-heading font-bold text-white mb-2 line-clamp-2 leading-snug">
                    {article.titre}
                  </h3>
                  <p className="text-xs text-white/50 line-clamp-3 mb-3">{article.resume}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] text-white/40">{formatDate(article.datePublication)}</p>
                    <span className="text-xs text-niger-orange font-medium">Lire &rarr;</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recent conflicts */}
      {recentConflits.length > 0 && (
        <section className="bg-red-50 border-y border-red-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <h2 className="text-lg font-heading font-bold text-red-900">Conflits d&apos;intérêts récemment signalés</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {recentConflits.map(c => (
                <Link key={c.id} href={`/officiels/${c.officielSlug}`} className="bg-white rounded-lg border border-red-200 p-4 hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-text-primary">{c.officielNom}</span>
                    <FlagTag gravite={c.gravite} showStatut={false} />
                  </div>
                  <p className="text-xs text-text-muted line-clamp-2">{c.description}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link href="/conflits" className="text-sm text-red-700 hover:text-red-900 font-medium">
                Voir le registre complet des conflits &rarr;
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Institutions overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-heading font-bold text-text-primary">Institutions Publiques</h2>
          <Link href="/institutions" className="text-sm text-niger-orange hover:text-niger-orange-light font-medium">
            Tout voir &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {institutions.slice(0, 8).map(inst => (
            <div key={inst.slug} className="bg-white rounded-xl border border-border p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-text-muted bg-cream-dark px-2 py-0.5 rounded">{inst.sigle}</span>
                <span className="font-score text-lg font-bold" style={{ color: getScoreColor(inst.scoreMoyen) }}>
                  {inst.scoreMoyen}<span className="text-xs text-text-muted font-normal">/20</span>
                </span>
              </div>
              <p className="text-xs font-medium text-text-primary leading-snug line-clamp-2">{inst.nom}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* Sub-components — no letter grades */

function ScoreCategoryCard({ title, score, description }: { title: string; score: number; description: string }) {
  const color = getScoreColor(score);

  return (
    <div className="bg-white rounded-xl p-5 text-center shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-niger-green mb-3">{title}</p>
      <div className="flex items-center justify-center gap-1 mb-3">
        <span className="font-score text-4xl font-bold" style={{ color }}>{score}</span>
        <span className="text-sm text-text-muted">/20</span>
      </div>
      <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
      <Link href="/methodologie" className="inline-block mt-3 text-xs text-niger-green font-medium hover:underline">
        En Savoir Plus
      </Link>
    </div>
  );
}

function OfficialHeroCard({ official }: { official: (typeof officials)[0] }) {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
        <div className="lg:col-span-2 p-6 flex items-center gap-5">
          {official.photoUrl ? (
            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-md">
              <Image src={official.photoUrl} alt={`${official.prenom} ${official.nom}`} width={96} height={96} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-header-dark to-header-darker flex items-center justify-center shrink-0">
              <span className="text-3xl font-bold text-white">{official.prenom[0]}{official.nom[0]}</span>
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-lg font-heading font-bold text-text-primary">
              {official.titre} {official.prenom} {official.nom}
            </h3>
            <p className="text-sm text-text-muted">{official.poste}</p>
            <Link href={`/officiels/${official.slug}`} className="inline-block mt-2 text-xs text-niger-orange font-medium hover:underline">
              Voir le profil &rarr;
            </Link>
          </div>
        </div>
        <div className="lg:col-span-3 grid grid-cols-3 border-t lg:border-t-0 lg:border-l border-border">
          {[
            { label: 'Mérite pour le Poste', score: official.scoreFormation, desc: 'Formation et qualifications' },
            { label: 'Aptitude & Expertise', score: official.scoreExperience, desc: 'Expérience professionnelle' },
            { label: 'Performance Actuelle', score: official.scoreBilan, desc: 'Résultats depuis prise de fonction' },
          ].map((s, i) => (
            <div key={s.label} className={`p-5 text-center ${i > 0 ? 'border-l border-border' : ''}`}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-2">{s.label}</p>
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="font-score text-2xl font-bold" style={{ color: getScoreColor(s.score) }}>{s.score}</span>
                <span className="text-xs text-text-muted">/20</span>
              </div>
              <p className="text-[10px] text-text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border bg-cream/50 px-6 py-3 flex items-center justify-between">
        <span className="text-xs text-text-muted">Score global</span>
        <ScorePill score={official.scoreTotal} size="md" />
      </div>
    </div>
  );
}
