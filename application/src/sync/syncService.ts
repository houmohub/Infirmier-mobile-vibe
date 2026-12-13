import { getBase } from '@/data/database';
import { getSupabase } from '@/supabase/client';

export type ResultatSync = {
  supabase: boolean;
  poussees: number;
  echecs: number;
};

type LigneLocale = Record<string, unknown>;

async function poussetteTable(
  base: Awaited<ReturnType<typeof getBase>>,
  table: string,
  colonneId: string,
  versLigne: (l: LigneLocale) => Record<string, unknown>,
  dejaPoussee: (r: ResultatSync) => void,
): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;
  const lignes = await base.getAllAsync<LigneLocale>(
    `SELECT * FROM ${table} WHERE sync_statut = 'local' LIMIT 50`,
  );
  for (const ligne of lignes) {
    const { error } = await supabase.from(table).upsert(versLigne(ligne));
    if (!error) {
      await base.runAsync(`UPDATE ${table} SET sync_statut = 'synchronise' WHERE ${colonneId} = ?`, String(ligne[colonneId]));
      dejaPoussee({ supabase: true, poussees: 1, echecs: 0 });
    } else {
      dejaPoussee({ supabase: true, poussees: 0, echecs: 1 });
    }
  }
}

export async function synchroniser(): Promise<ResultatSync> {
  const supabase = getSupabase();
  if (!supabase) return { supabase: false, poussees: 0, echecs: 0 };
  const base = await getBase();
  let resultat: ResultatSync = { supabase: true, poussees: 0, echecs: 0 };

  await poussetteTable(base, 'constantes', 'id', (l) => ({
    id: l.id,
    patient_id: l.patient_id,
    intervention_id: l.intervention_id ?? null,
    date_heure: l.date_heure,
    ta_systolique: l.ta_systolique,
    ta_diastolique: l.ta_diastolique,
    frequence_cardiaque: l.frequence_cardiaque,
    frequence_respiratoire: l.frequence_respiratoire,
    temperature: l.temperature,
    spo2: l.spo2,
    glycemie: l.glycemie,
    poids: l.poids,
    taille: l.taille,
    douleur: l.douleur,
    commentaire: l.commentaire,
    auteur: l.auteur,
  }), (r) => {
    resultat.poussees += r.poussees;
    resultat.echecs += r.echecs;
  });

  await poussetteTable(base, 'interventions', 'id', (l) => ({
    id: l.id,
    visite_id: l.visite_id ?? null,
    patient_id: l.patient_id,
    date_heure: l.date_heure,
    motif: l.motif,
    type_soin: l.type_soin,
    evaluation: l.evaluation,
    actes: JSON.parse(String(l.actes ?? '[]')),
    materiel: l.materiel,
    observations: l.observations,
    resultats: l.resultats,
    conduite: l.conduite,
    statut: l.statut,
    auteur: l.auteur,
    horodatage_creation: l.horodatage_creation,
  }), (r) => {
    resultat.poussees += r.poussees;
    resultat.echecs += r.echecs;
  });

  await poussetteTable(base, 'transmissions', 'id', (l) => ({
    id: l.id,
    patient_id: l.patient_id,
    donnees: l.donnees,
    actions: l.actions,
    resultats: l.resultats,
    auteur: l.auteur,
    statut: l.statut,
    version: l.version,
    horodatage_creation: l.horodatage_creation,
  }), (r) => {
    resultat.poussees += r.poussees;
    resultat.echecs += r.echecs;
  });

  return resultat;
}

export async function compterLocales(): Promise<number> {
  const base = await getBase();
  let total = 0;
  for (const table of ['constantes', 'interventions', 'transmissions']) {
    const ligne = await base.getFirstSync<{ n: number }>(
      `SELECT COUNT(*) AS n FROM ${table} WHERE sync_statut = 'local'`,
    );
    total += Number(ligne?.n ?? 0);
  }
  return total;
}
