import { getBase, journaliser } from './database';
import { nouvelleId, maintenant } from './horodatage';
import type { Constante, DAR } from './mock';

export const AUTEUR_SESSION = 'Marc Dupont, IDE';

export type NouvelleIntervention = {
  visiteId: string;
  patientId: string;
  dateHeure: string;
  motif: string;
  typeSoin: string;
  evaluation: string;
  actes: string[];
  materiel: string;
  observations: string;
  resultats: string;
  conduite: string;
  statut: 'brouillon' | 'terminee';
};

export type InterventionEnregistree = NouvelleIntervention & {
  id: string;
  auteur: string;
  horodatageCreation: string;
  horodatageModification: string | null;
};

export async function enregistrerIntervention(donnees: NouvelleIntervention): Promise<InterventionEnregistree> {
  const base = await getBase();
  const id = nouvelleId('int');
  const horodatage = maintenant();
  await base.runAsync(
    `INSERT INTO interventions
      (id, visite_id, patient_id, date_heure, motif, type_soin, evaluation, actes, materiel, observations, resultats, conduite, statut, auteur, horodatage_creation)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id,
    donnees.visiteId,
    donnees.patientId,
    donnees.dateHeure,
    donnees.motif,
    donnees.typeSoin,
    donnees.evaluation,
    JSON.stringify(donnees.actes),
    donnees.materiel,
    donnees.observations,
    donnees.resultats,
    donnees.conduite,
    donnees.statut,
    AUTEUR_SESSION,
    horodatage,
  );
  await journaliser(base, 'intervention', id, donnees.statut === 'terminee' ? 'validation' : 'creation', AUTEUR_SESSION, {
    statut: donnees.statut,
    motif: donnees.motif,
  });
  return { ...donnees, id, auteur: AUTEUR_SESSION, horodatageCreation: horodatage, horodatageModification: null };
}

export async function listerInterventions(patientId: string): Promise<InterventionEnregistree[]> {
  const base = await getBase();
  const lignes = await base.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM interventions WHERE patient_id = ? ORDER BY horodatage_creation DESC',
    patientId,
  );
  return lignes.map(mapIntervention);
}

function mapIntervention(l: Record<string, unknown>): InterventionEnregistree {
  return {
    id: String(l.id),
    visiteId: l.visite_id ? String(l.visite_id) : '',
    patientId: String(l.patient_id),
    dateHeure: String(l.date_heure),
    motif: String(l.motif),
    typeSoin: String(l.type_soin),
    evaluation: l.evaluation ? String(l.evaluation) : '',
    actes: JSON.parse(String(l.actes ?? '[]')) as string[],
    materiel: l.materiel ? String(l.materiel) : '',
    observations: l.observations ? String(l.observations) : '',
    resultats: l.resultats ? String(l.resultats) : '',
    conduite: l.conduite ? String(l.conduite) : '',
    statut: (l.statut === 'terminee' ? 'terminee' : 'brouillon') as 'brouillon' | 'terminee',
    auteur: String(l.auteur),
    horodatageCreation: String(l.horodatage_creation),
    horodatageModification: l.horodatage_modification ? String(l.horodatage_modification) : null,
  };
}

export type NouvelleConstante = {
  patientId: string;
  interventionId?: string;
  taSystolique?: number;
  taDiastolique?: number;
  frequenceCardiaque?: number;
  frequenceRespiratoire?: number;
  temperature?: number;
  spo2?: number;
  glycemie?: number;
  poids?: number;
  taille?: number;
  douleur: number;
  commentaire?: string;
};

export async function enregistrerConstantes(donnees: NouvelleConstante): Promise<Constante> {
  const base = await getBase();
  const id = nouvelleId('cst');
  const horodatage = maintenant();
  await base.runAsync(
    `INSERT INTO constantes
      (id, patient_id, intervention_id, date_heure, ta_systolique, ta_diastolique, frequence_cardiaque, frequence_respiratoire,
       temperature, spo2, glycemie, poids, taille, douleur, commentaire, auteur, sync_statut)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'local')`,
    id,
    donnees.patientId,
    donnees.interventionId ?? null,
    horodatage,
    donnees.taSystolique ?? null,
    donnees.taDiastolique ?? null,
    donnees.frequenceCardiaque ?? null,
    donnees.frequenceRespiratoire ?? null,
    donnees.temperature ?? null,
    donnees.spo2 ?? null,
    donnees.glycemie ?? null,
    donnees.poids ?? null,
    donnees.taille ?? null,
    donnees.douleur,
    donnees.commentaire ?? null,
    AUTEUR_SESSION,
  );
  await journaliser(base, 'constantes', id, 'creation', AUTEUR_SESSION, { douleur: donnees.douleur });
  return {
    id,
    patientId: donnees.patientId,
    date: horodatage,
    taSystolique: donnees.taSystolique ?? 0,
    taDiastolique: donnees.taDiastolique ?? 0,
    fc: donnees.frequenceCardiaque ?? 0,
    fr: donnees.frequenceRespiratoire ?? 0,
    temperature: donnees.temperature ?? 0,
    spo2: donnees.spo2 ?? 0,
    glycemie: donnees.glycemie,
    poids: donnees.poids,
    taille: donnees.taille,
    douleur: donnees.douleur,
    commentaire: donnees.commentaire,
  };
}

export async function listerConstantes(patientId: string): Promise<Constante[]> {
  const base = await getBase();
  const lignes = await base.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM constantes WHERE patient_id = ? ORDER BY date_heure DESC',
    patientId,
  );
  return lignes.map((l) => ({
    id: String(l.id),
    patientId: String(l.patient_id),
    date: String(l.date_heure),
    taSystolique: Number(l.ta_systolique ?? 0),
    taDiastolique: Number(l.ta_diastolique ?? 0),
    fc: Number(l.frequence_cardiaque ?? 0),
    fr: Number(l.frequence_respiratoire ?? 0),
    temperature: Number(l.temperature ?? 0),
    spo2: Number(l.spo2 ?? 0),
    glycemie: l.glycemie != null ? Number(l.glycemie) : undefined,
    poids: l.poids != null ? Number(l.poids) : undefined,
    taille: l.taille != null ? Number(l.taille) : undefined,
    douleur: Number(l.douleur ?? 0),
    commentaire: l.commentaire ? String(l.commentaire) : undefined,
  }));
}

export async function enregistrerTransmission(donnees: {
  patientId: string;
  donnees: string;
  actions: string;
  resultats: string;
}): Promise<DAR> {
  const base = await getBase();
  const id = nouvelleId('dar');
  const horodatage = maintenant();
  await base.runAsync(
    `INSERT INTO transmissions (id, patient_id, donnees, actions, resultats, auteur, statut, version, horodatage_creation)
     VALUES (?, ?, ?, ?, ?, ?, 'validee', 1, ?)`,
    id,
    donnees.patientId,
    donnees.donnees,
    donnees.actions,
    donnees.resultats,
    AUTEUR_SESSION,
    horodatage,
  );
  await journaliser(base, 'transmission', id, 'creation', AUTEUR_SESSION);
  return {
    id,
    patientId: donnees.patientId,
    date: horodatage,
    donnees: donnees.donnees,
    actions: donnees.actions,
    resultats: donnees.resultats,
    auteur: AUTEUR_SESSION,
    statut: 'validee',
  };
}

export async function listerTransmissions(patientId: string): Promise<DAR[]> {
  const base = await getBase();
  const lignes = await base.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM transmissions WHERE patient_id = ? ORDER BY horodatage_creation DESC',
    patientId,
  );
  return lignes.map((l) => ({
    id: String(l.id),
    patientId: String(l.patient_id),
    date: String(l.horodatage_creation),
    donnees: String(l.donnees),
    actions: String(l.actions),
    resultats: String(l.resultats),
    auteur: String(l.auteur),
    statut: (l.statut === 'modifiee' ? 'modifiee' : 'validee') as 'validee' | 'modifiee',
  }));
}

export type EntreeAudit = {
  id: number;
  entite: string;
  entiteId: string;
  action: string;
  auteur: string;
  horodatage: string;
  details: string | null;
};

export async function listerAudit(entiteId?: string): Promise<EntreeAudit[]> {
  const base = await getBase();
  const lignes = entiteId
    ? await base.getAllAsync<Record<string, unknown>>(
        'SELECT * FROM audit_journal WHERE entite_id = ? ORDER BY horodatage DESC LIMIT 50',
        entiteId,
      )
    : await base.getAllAsync<Record<string, unknown>>('SELECT * FROM audit_journal ORDER BY horodatage DESC LIMIT 50');
  return lignes.map((l) => ({
    id: Number(l.id),
    entite: String(l.entite),
    entiteId: String(l.entite_id),
    action: String(l.action),
    auteur: String(l.auteur),
    horodatage: String(l.horodatage),
    details: l.details ? String(l.details) : null,
  }));
}
