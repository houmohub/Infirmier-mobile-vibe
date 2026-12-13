import * as SQLite from 'expo-sqlite';
import * as SecureStore from 'expo-secure-store';

const CLE_SECURISEE = 'infirmier-mobile.cle-bdd';
let db: SQLite.SQLiteDatabase | null = null;
let chiffrementActif = false;

async function cleChiffrement(): Promise<string> {
  let cle = await SecureStore.getItemAsync(CLE_SECURISEE);
  if (!cle) {
    const octets = new Uint8Array(32);
    for (let i = 0; i < octets.length; i++) octets[i] = Math.floor(Math.random() * 256);
    cle = Array.from(octets, (o) => o.toString(16).padStart(2, '0')).join('');
    await SecureStore.setItemAsync(CLE_SECURISEE, cle, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }
  return cle;
}

function migrer(base: SQLite.SQLiteDatabase): void {
  base.execSync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS interventions (
      id TEXT PRIMARY KEY NOT NULL,
      visite_id TEXT,
      patient_id TEXT NOT NULL,
      date_heure TEXT NOT NULL,
      motif TEXT NOT NULL,
      type_soin TEXT NOT NULL,
      evaluation TEXT,
      actes TEXT NOT NULL DEFAULT '[]',
      materiel TEXT,
      observations TEXT,
      resultats TEXT,
      conduite TEXT,
      statut TEXT NOT NULL DEFAULT 'brouillon',
      auteur TEXT NOT NULL,
      horodatage_creation TEXT NOT NULL,
      horodatage_modification TEXT
    );

    CREATE TABLE IF NOT EXISTS constantes (
      id TEXT PRIMARY KEY NOT NULL,
      patient_id TEXT NOT NULL,
      intervention_id TEXT,
      date_heure TEXT NOT NULL,
      ta_systolique INTEGER,
      ta_diastolique INTEGER,
      frequence_cardiaque INTEGER,
      frequence_respiratoire INTEGER,
      temperature REAL,
      spo2 INTEGER,
      glycemie REAL,
      poids REAL,
      taille REAL,
      douleur INTEGER NOT NULL DEFAULT 0,
      commentaire TEXT,
      auteur TEXT NOT NULL,
      sync_statut TEXT NOT NULL DEFAULT 'local'
    );

    CREATE TABLE IF NOT EXISTS transmissions (
      id TEXT PRIMARY KEY NOT NULL,
      patient_id TEXT NOT NULL,
      donnees TEXT NOT NULL,
      actions TEXT NOT NULL,
      resultats TEXT NOT NULL,
      auteur TEXT NOT NULL,
      statut TEXT NOT NULL DEFAULT 'validee',
      version INTEGER NOT NULL DEFAULT 1,
      horodatage_creation TEXT NOT NULL,
      horodatage_modification TEXT
    );

    CREATE TABLE IF NOT EXISTS audit_journal (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      entite TEXT NOT NULL,
      entite_id TEXT NOT NULL,
      action TEXT NOT NULL,
      auteur TEXT NOT NULL,
      horodatage TEXT NOT NULL,
      details TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_constantes_patient ON constantes (patient_id, date_heure);
    CREATE INDEX IF NOT EXISTS idx_interventions_patient ON interventions (patient_id, date_heure);
    CREATE INDEX IF NOT EXISTS idx_transmissions_patient ON transmissions (patient_id, horodatage_creation);
    CREATE INDEX IF NOT EXISTS idx_audit_entite ON audit_journal (entite, entite_id);
  `);
  ajouterColonneSiAbsente(base, 'interventions', 'sync_statut', "TEXT NOT NULL DEFAULT 'local'");
  ajouterColonneSiAbsente(base, 'transmissions', 'sync_statut', "TEXT NOT NULL DEFAULT 'local'");
}

function ajouterColonneSiAbsente(base: SQLite.SQLiteDatabase, table: string, colonne: string, definition: string): void {
  const colonnes = base.getAllSync<{ name: string }>(`PRAGMA table_info(${table})`);
  if (!colonnes.some((c) => c.name === colonne)) {
    base.execSync(`ALTER TABLE ${table} ADD COLUMN ${colonne} ${definition};`);
  }
}

export async function getBase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;
  const cle = await cleChiffrement();
  const base = SQLite.openDatabaseSync('infirmier-mobile.db', { useNewConnection: true });
  base.execSync(`PRAGMA key = '${cle}';`);
  const sonde = base.getFirstSync<{ cipher_version?: string } | null>('PRAGMA cipher_version');
  if (sonde?.cipher_version) {
    db = base;
    chiffrementActif = true;
  } else {
    base.closeSync();
    db = SQLite.openDatabaseSync('infirmier-mobile.db');
    chiffrementActif = false;
  }
  migrer(db);
  return db;
}

export function chiffrement(): boolean {
  return chiffrementActif;
}

export async function journaliser(
  base: SQLite.SQLiteDatabase,
  entite: string,
  entiteId: string,
  action: 'creation' | 'modification' | 'validation',
  auteur: string,
  details?: Record<string, unknown>,
): Promise<void> {
  await base.runAsync(
    'INSERT INTO audit_journal (entite, entite_id, action, auteur, horodatage, details) VALUES (?, ?, ?, ?, ?, ?)',
    entite,
    entiteId,
    action,
    auteur,
    new Date().toISOString(),
    details ? JSON.stringify(details) : null,
  );
}
