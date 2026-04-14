'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getOfficialBySlug, getOfficialsByInstitution } from '@/lib/data';
import { formatDate, getScoreColor, getScoreLabel } from '@/lib/utils';
import ScoreGauge from '@/components/ui/ScoreGauge';
import ScorePill from '@/components/ui/ScorePill';
import MiniBarChart from '@/components/ui/MiniBarChart';
import FlagTag from '@/components/ui/FlagTag';

export default function OfficialDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const official = getOfficialBySlug(slug);

  if (!official) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="text-2xl font-heading font-bold text-text-primary mb-2">Officiel non trouvé</h1>
        <p className="text-text-muted mb-4">Cet officiel n&apos;existe pas dans notre base.</p>
        <Link href="/officiels" className="text-niger-orange hover:text-niger-orange-light font-medium">&larr; Retour à la liste</Link>
      </div>
    );
  }

  const peers = getOfficialsByInstitution(official.institutionSlug).filter(o => o.slug !== official.slug);
  const subScores = [
    { label: 'Formation', value: official.scoreFormation, weight: '25%' },
    { label: 'Expérience', value: official.scoreExperience, weight: '30%' },
    { label: 'Bilan', value: official.scoreBilan, weight: '30%' },
    { label: 'Neutralité', value: official.scoreNeutralite, weight: '15%' },
  ];

  return (
    <div>
      {/* Hero header */}
      <section className="bg-header-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <nav className="mb-6 text-xs text-white/40">
            <Link href="/" className="hover:text-white/70">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/officiels" className="hover:text-white/70">Officiels</Link>
            <span className="mx-2">/</span>
            <span className="text-white/70">{official.prenom} {official.nom}</span>
          </nav>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {official.photoUrl ? (
              <div className="w-36 h-44 rounded-2xl overflow-hidden border-2 border-white/20 shrink-0 shadow-lg">
                <Image src={official.photoUrl} alt={`${official.prenom} ${official.nom}`} width={144} height={176} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-36 h-44 rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center shrink-0">
                <span className="text-5xl font-bold text-white">{official.prenom[0]}{official.nom[0]}</span>
              </div>
            )}

            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold mb-1">
                {official.titre} {official.prenom} {official.nom}
              </h1>
              <p className="text-white/70 text-lg">{official.poste}</p>
              <p className="text-white/50 text-sm mt-1">{official.institution}</p>
              {official.conflits.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {official.conflits.map(c => (
                    <FlagTag key={c.id} gravite={c.gravite} statut={c.statut} />
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 shrink-0">
              <ScoreGauge score={official.scoreTotal} size={130} />
            </div>
          </div>
        </div>
      </section>

      {/* Score strip */}
      <section className="bg-niger-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {subScores.map(s => (
              <div key={s.label} className="bg-white rounded-xl p-3 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-1">{s.label} ({s.weight})</p>
                <div className="flex items-center justify-center gap-1">
                  <span className="font-score text-xl font-bold" style={{ color: getScoreColor(s.value) }}>{s.value}</span>
                  <span className="text-xs text-text-muted">/20</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content — Japanese-style sections */}
          <div className="lg:col-span-2 space-y-8">

            {/* PROFILE — like Japanese gov site */}
            <section className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="bg-header-dark px-6 py-3">
                <h2 className="text-white text-sm font-semibold tracking-wide uppercase">Profil</h2>
              </div>
              <div className="divide-y divide-border-light">
                <ProfileRow label="Nom complet" value={`${official.titre} ${official.prenom} ${official.nom}`} />
                <ProfileRow label="Poste actuel" value={official.poste} />
                <ProfileRow label="Institution" value={official.institution} />
                <ProfileRow label="Date de nomination" value={formatDate(official.dateNomination)} />
                <ProfileRow label="Statut" value={official.estActif ? 'En fonction' : 'Ancien'} />
                {official.dateNaissance && <ProfileRow label="Année de naissance" value={official.dateNaissance} />}
                {official.lieuNaissance && <ProfileRow label="Lieu de naissance" value={official.lieuNaissance} />}
                {official.ethnie && <ProfileRow label="Groupe ethnique" value={official.ethnie} />}
                {official.region && <ProfileRow label="Région d'origine" value={official.region} />}
                <ProfileRow label="Catégorie" value={official.categorie} />
              </div>
            </section>

            {/* BIOGRAPHIE */}
            {official.biographie && (
              <section className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="bg-header-dark px-6 py-3">
                  <h2 className="text-white text-sm font-semibold tracking-wide uppercase">Biographie</h2>
                </div>
                <div className="px-6 py-5">
                  <p className="text-sm text-text-secondary leading-relaxed">{official.biographie}</p>
                </div>
              </section>
            )}

            {/* EDUCATION — structured like Japanese site */}
            <section className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="bg-header-dark px-6 py-3">
                <h2 className="text-white text-sm font-semibold tracking-wide uppercase">Éducation</h2>
              </div>
              <div className="divide-y divide-border-light">
                {official.education.length > 0 ? (
                  official.education.map((e, i) => (
                    <div key={i} className="px-6 py-4 flex gap-6">
                      <span className="font-score text-sm font-semibold text-niger-green w-16 shrink-0">{e.annee}</span>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{e.diplome}</p>
                        <p className="text-xs text-text-muted mt-0.5">{e.etablissement}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-5 text-sm text-text-muted">Informations non disponibles.</div>
                )}
              </div>
            </section>

            {/* CAREER — chronological like Japanese site */}
            <section className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="bg-header-dark px-6 py-3">
                <h2 className="text-white text-sm font-semibold tracking-wide uppercase">Parcours Professionnel</h2>
              </div>
              <div className="divide-y divide-border-light">
                {official.postesAnterieurs.length > 0 ? (
                  official.postesAnterieurs.map((p, i) => (
                    <div key={i} className="px-6 py-4 flex gap-6">
                      <span className="font-score text-xs text-text-muted w-28 shrink-0 pt-0.5">
                        {p.dateDebut} — {p.dateFin}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{p.titre}</p>
                        <p className="text-xs text-niger-green mt-0.5">{p.institution}</p>
                        {p.description && <p className="text-xs text-text-muted mt-1">{p.description}</p>}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-5 text-sm text-text-muted">Informations non disponibles.</div>
                )}
              </div>
            </section>

            {/* CONFLICTS */}
            <section className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="px-6 py-3" style={{ backgroundColor: official.conflits.length > 0 ? '#991b1b' : '#1c2b1e' }}>
                <h2 className="text-white text-sm font-semibold tracking-wide uppercase">
                  Conflits d&apos;intérêts {official.conflits.length > 0 && `(${official.conflits.length})`}
                </h2>
              </div>
              {official.conflits.length > 0 ? (
                <div className="divide-y divide-border-light">
                  {official.conflits.map(c => (
                    <div key={c.id} className="px-6 py-4">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="text-sm font-semibold text-text-primary">{c.type}</h3>
                        <FlagTag gravite={c.gravite} statut={c.statut} />
                      </div>
                      <p className="text-sm text-text-secondary">{c.description}</p>
                      <p className="text-xs text-text-muted mt-2">Signalé le {formatDate(c.dateSignalement)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-6 py-5 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <p className="text-sm text-text-muted">Aucun conflit d&apos;intérêts signalé.</p>
                </div>
              )}
            </section>

            {/* DECLARATIONS */}
            {official.declarationsPatrimoine.length > 0 && (
              <section className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="bg-header-dark px-6 py-3">
                  <h2 className="text-white text-sm font-semibold tracking-wide uppercase">Déclarations de Patrimoine</h2>
                </div>
                <div className="divide-y divide-border-light">
                  {official.declarationsPatrimoine.map(d => (
                    <div key={d.id} className="px-6 py-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{d.type} — {d.annee}</p>
                        <p className="text-xs text-text-muted mt-0.5">Montant : {d.montantDeclare}</p>
                      </div>
                      <span className="text-xs px-3 py-1.5 bg-cream-dark rounded-lg text-text-muted font-mono">PDF</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Score summary */}
            <div className="bg-white rounded-xl border border-border p-5">
              <h3 className="text-sm font-semibold text-text-primary mb-4">Score de Mérite</h3>
              <MiniBarChart scores={subScores} />
              <div className="mt-4 pt-4 border-t border-border-light text-center">
                <span className="font-score text-3xl font-bold" style={{ color: getScoreColor(official.scoreTotal) }}>
                  {official.scoreTotal}
                </span>
                <span className="text-sm text-text-muted">/20</span>
                <p className="text-xs mt-1" style={{ color: getScoreColor(official.scoreTotal) }}>
                  {getScoreLabel(official.scoreTotal)}
                </p>
              </div>
            </div>

            {/* Institution peers */}
            {peers.length > 0 && (
              <div className="bg-white rounded-xl border border-border p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-3">Même institution</h3>
                <div className="space-y-3">
                  {peers.map(p => (
                    <Link key={p.slug} href={`/officiels/${p.slug}`} className="flex items-center gap-3 group">
                      {p.photoUrl ? (
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                          <Image src={p.photoUrl} alt={`${p.prenom} ${p.nom}`} width={32} height={32} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-header-dark text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {p.prenom[0]}{p.nom[0]}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-text-primary group-hover:text-niger-orange truncate">{p.prenom} {p.nom}</p>
                        <p className="text-xs text-text-muted truncate">{p.poste}</p>
                      </div>
                      <ScorePill score={p.scoreTotal} size="sm" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link
              href="/officiels"
              className="block text-center text-sm text-niger-orange hover:text-niger-orange-light font-medium py-3 bg-white rounded-xl border border-border"
            >
              &larr; Retour à la liste
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex px-6 py-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-text-muted w-44 shrink-0 pt-0.5">{label}</span>
      <span className="text-sm text-text-primary">{value}</span>
    </div>
  );
}
