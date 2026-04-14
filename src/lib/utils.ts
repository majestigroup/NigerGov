import type { ScoreLevel } from './types';

// All scores are on a /20 scale
// < 8 = Insuffisant, 8-13 = Partiel, 14+ = Compétent

export function getScoreLevel(score: number): ScoreLevel {
  if (score < 8) return 'insuffisant';
  if (score < 14) return 'partiel';
  return 'competent';
}

export function getScoreColor(score: number): string {
  if (score < 8) return '#dc2626';
  if (score < 14) return '#f59e0b';
  return '#16a34a';
}

export function getScoreBgColor(score: number): string {
  if (score < 8) return 'bg-red-100 text-red-800';
  if (score < 14) return 'bg-amber-100 text-amber-800';
  return 'bg-green-100 text-green-800';
}

export function getScoreLabel(score: number): string {
  if (score < 8) return 'Insuffisant';
  if (score < 14) return 'Partiel';
  return 'Compétent';
}

export function getScoreLetterGrade(score: number): string {
  if (score >= 18) return 'A';
  if (score >= 16) return 'A-';
  if (score >= 14) return 'B';
  if (score >= 12) return 'B-';
  if (score >= 10) return 'C';
  if (score >= 8) return 'C-';
  if (score >= 6) return 'D';
  return 'F';
}

export function getGraviteColor(gravite: string): string {
  switch (gravite) {
    case 'rouge': return 'bg-red-100 text-red-800 border-red-200';
    case 'jaune': return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'gris': return 'bg-gray-100 text-gray-700 border-gray-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
}

export function getStatutLabel(statut: string): string {
  switch (statut) {
    case 'signale': return 'Signalé';
    case 'confirme': return 'Confirmé';
    case 'refute': return 'Réfuté';
    default: return statut;
  }
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatDateShort(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function calculateScoreTotal(
  formation: number,
  experience: number,
  bilan: number,
  neutralite: number
): number {
  return Math.round((formation * 0.25 + experience * 0.30 + bilan * 0.30 + neutralite * 0.15) * 10) / 10;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
