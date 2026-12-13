export type VisitStatus = 'prevue' | 'en_cours' | 'terminee' | 'non_realisee' | 'annulee';

export type Patient = {
  id: string;
  nom: string;
  prenom: string;
  sexe: 'F' | 'M';
  dateNaissance: string;
  telephone: string;
  adresse: string;
  contactUrgence: { nom: string; telephone: string; lien: string };
  antecedents: string[];
  allergies: string[];
  traitements: string[];
  notesCliniques: string;
  actif: boolean;
  derniereVisite: string;
};

export type Visit = {
  id: string;
  patientId: string;
  heure: string;
  motif: string;
  typeSoin: string;
  statut: VisitStatus;
};

export type DAR = {
  id: string;
  patientId: string;
  date: string;
  donnees: string;
  actions: string;
  resultats: string;
  auteur: string;
  statut: 'validee' | 'modifiee';
};

export type Constante = {
  id: string;
  patientId: string;
  date: string;
  taSystolique: number;
  taDiastolique: number;
  fc: number;
  fr: number;
  temperature: number;
  spo2: number;
  glycemie?: number;
  poids?: number;
  taille?: number;
  douleur: number;
  commentaire?: string;
};

export const statusLabel: Record<VisitStatus, string> = {
  prevue: 'Prévue',
  en_cours: 'En cours',
  terminee: 'Terminée',
  non_realisee: 'Non réalisée',
  annulee: 'Annulée',
};

export const patients: Patient[] = [
  {
    id: 'p1',
    nom: 'Lambert',
    prenom: 'Janine',
    sexe: 'F',
    dateNaissance: '1947-03-12',
    telephone: '06 12 34 56 78',
    adresse: '12 rue des Lilas, Appt. 3B — 69003 Lyon',
    contactUrgence: { nom: 'Claire Lambert (fille)', telephone: '06 55 44 33 22', lien: 'Fille' },
    antecedents: ['Diabète type 2', 'Hypertension artérielle', 'Chirurgie hanche 2022'],
    allergies: ['Pénicilline — éruption cutanée'],
    traitements: ['Metformine 850 mg — matin et soir', 'Ramipril 5 mg — le matin', 'Enoxaparine 40 mg — SC 1×/jour'],
    notesCliniques: 'Marche avec canne. Aide de la fille pour les courses. Vigilance hydratation en été (diabète).',
    actif: true,
    derniereVisite: "Hier · Pansement",
  },
  {
    id: 'p2',
    nom: 'Bernard',
    prenom: 'Henri',
    sexe: 'M',
    dateNaissance: '1943-06-02',
    telephone: '06 98 76 54 32',
    adresse: '8 avenue de la République — 69003 Lyon',
    contactUrgence: { nom: 'Pierre Bernard (fils)', telephone: '06 11 22 33 44', lien: 'Fils' },
    antecedents: ['Fibrillation atriale'],
    allergies: [],
    traitements: ['Apixaban 5 mg — matin et soir'],
    notesCliniques: 'Surveillance du pouls à chaque visite.',
    actif: true,
    derniereVisite: "Aujourd'hui · 7h45",
  },
  {
    id: 'p3',
    nom: 'Rossi',
    prenom: 'Lucia',
    sexe: 'F',
    dateNaissance: '1961-09-24',
    telephone: '07 45 67 89 01',
    adresse: '45 cours Lafayette — 69006 Lyon',
    contactUrgence: { nom: 'Marco Rossi (époux)', telephone: '07 88 99 00 11', lien: 'Époux' },
    antecedents: ['Anémie suivie en hématologie'],
    allergies: ['Iode'],
    traitements: ['Fer oral — le matin à jeun'],
    notesCliniques: 'Prélèvements hebdomadaires à jeun.',
    actif: true,
    derniereVisite: "Aujourd'hui · 7h00",
  },
  {
    id: 'p4',
    nom: 'Dupuis',
    prenom: 'Marcel',
    sexe: 'M',
    dateNaissance: '1934-01-19',
    telephone: '06 33 22 11 00',
    adresse: '3 rue Victor Hugo — 69002 Lyon',
    contactUrgence: { nom: 'Établissement Les Glycines', telephone: '04 78 00 11 22', lien: 'Établissement' },
    antecedents: [],
    allergies: [],
    traitements: [],
    notesCliniques: 'Fin de suivi le 12/06 — transféré en EHPAD.',
    actif: false,
    derniereVisite: '12/06 · Fin de suivi',
  },
];

export const visitesDuJour: Visit[] = [
  { id: 'v1', patientId: 'p3', heure: '7h00', motif: 'Pansement complexe', typeSoin: 'Pansement', statut: 'terminee' },
  { id: 'v2', patientId: 'p2', heure: '7h45', motif: 'Toilette · glycémie capillaire', typeSoin: 'Hygiène', statut: 'terminee' },
  { id: 'v3', patientId: 'p1', heure: '9h00', motif: 'Pansement simple', typeSoin: 'Pansement', statut: 'en_cours' },
  { id: 'v4', patientId: 'p2', heure: '10h30', motif: 'Injection anticoagulant · constantes', typeSoin: 'Injection', statut: 'prevue' },
  { id: 'v5', patientId: 'p3', heure: '11h15', motif: 'Prélèvement sanguin · à jeun', typeSoin: 'Prélèvement', statut: 'prevue' },
  { id: 'v6', patientId: 'p1', heure: '18h00', motif: 'Pilulier — à reprogrammer', typeSoin: 'Aide médication', statut: 'annulee' },
];

export const transmissionsDAR: DAR[] = [
  {
    id: 'd1',
    patientId: 'p1',
    date: '14/10/2025 · 9h25',
    donnees: 'Plaie sacrée stade 2, exsudat modéré, douleur 2/10. TA 142/86, glycémie 1,32 g/L.',
    actions: 'Nettoyage sérum phy, pansement hydrocellulaire. Éducation : rotation des points d’appui.',
    resultats: 'Douleur diminuée à 1/10 en fin de soin. À réévaluer jeudi 16/10.',
    auteur: 'M. Dupont, IDE',
    statut: 'validee',
  },
  {
    id: 'd2',
    patientId: 'p1',
    date: '12/10/2025 · 8h20',
    donnees: 'Patiente signale une gêne à la marche depuis 2 jours.',
    actions: 'Surveillance, pas de soin spécifique. Information transmise à la fille.',
    resultats: 'Gêne persistante légère — à réévaluer à la prochaine visite.',
    auteur: 'M. Dupont, IDE',
    statut: 'modifiee',
  },
];

export const constantesRecentes: Constante[] = [
  { id: 'c1', patientId: 'p1', date: '14/10 · 9h12', taSystolique: 142, taDiastolique: 86, fc: 78, fr: 16, temperature: 36.8, spo2: 97, glycemie: 1.32, douleur: 2, commentaire: 'TA à recontrôler jeudi.' },
  { id: 'c2', patientId: 'p1', date: '12/10 · 8h05', taSystolique: 136, taDiastolique: 82, fc: 74, fr: 15, temperature: 36.6, spo2: 98, douleur: 1 },
  { id: 'c3', patientId: 'p1', date: '09/10 · 8h30', taSystolique: 139, taDiastolique: 84, fc: 76, fr: 16, temperature: 36.7, spo2: 97, glycemie: 1.32, douleur: 2 },
  { id: 'c4', patientId: 'p1', date: '05/10 · 8h15', taSystolique: 134, taDiastolique: 80, fc: 72, fr: 14, temperature: 36.5, spo2: 98, glycemie: 1.18, douleur: 1 },
];

export function patientById(id: string): Patient | undefined {
  return patients.find((p) => p.id === id);
}

export function patientLabel(p: Patient): string {
  return `${p.nom}, ${p.prenom}`;
}
