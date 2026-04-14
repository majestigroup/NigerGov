export type ScoreLevel = 'insuffisant' | 'partiel' | 'competent';
export type ConflitGravite = 'rouge' | 'jaune' | 'gris';
export type ConflitStatut = 'signale' | 'confirme' | 'refute';
export type OfficialCategory = 'CNSP' | 'Ministre' | 'Directeur';

export interface Official {
  slug: string;
  nom: string;
  prenom: string;
  titre: string;
  poste: string;
  institutionSlug: string;
  institution: string;
  dateNomination: string;
  estActif: boolean;
  biographie: string;
  photoUrl: string;
  categorie: OfficialCategory;
  // Profile info
  dateNaissance?: string;
  lieuNaissance?: string;
  ethnie?: string;
  region?: string;
  // Scores
  scoreFormation: number;
  scoreExperience: number;
  scoreBilan: number;
  scoreNeutralite: number;
  scoreTotal: number;
  // Education & Career
  education: Education[];
  diplomes: string[];
  postesAnterieurs: PosteAnterieur[];
  conflits: Conflit[];
  declarationsPatrimoine: Declaration[];
}

export interface Education {
  annee: string;
  diplome: string;
  etablissement: string;
}

export interface PosteAnterieur {
  titre: string;
  institution: string;
  dateDebut: string;
  dateFin: string;
  description: string;
}

export interface Institution {
  slug: string;
  nom: string;
  sigle: string;
  type: 'executif' | 'militaire' | 'regulateur' | 'entreprise_publique' | 'universitaire';
  scoreMoyen: number;
  nombreOfficiels: number;
  description: string;
}

export interface Conflit {
  id: string;
  officielSlug: string;
  officielNom: string;
  type: string;
  description: string;
  gravite: ConflitGravite;
  statut: ConflitStatut;
  dateSignalement: string;
  sourceUrl: string;
}

export interface Nomination {
  id: string;
  officielSlug: string;
  officielNom: string;
  poste: string;
  institution: string;
  decretNumero: string;
  dateDecret: string;
  journalOfficielUrl: string;
  type: 'nomination' | 'mutation' | 'revocation';
}

export interface Article {
  slug: string;
  titre: string;
  resume: string;
  contenu: string;
  categorie: 'analyse' | 'enquete' | 'editorial' | 'donnees';
  datePublication: string;
  auteur: string;
  imageUrl: string;
}

export interface Declaration {
  id: string;
  annee: number;
  type: string;
  montantDeclare: string;
  sourceUrl: string;
}

export interface ScoreHistoryEntry {
  date: string;
  scoreTotal: number;
  scoreFormation: number;
  scoreExperience: number;
  scoreBilan: number;
  scoreNeutralite: number;
}
