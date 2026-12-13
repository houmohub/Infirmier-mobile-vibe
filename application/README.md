# Infirmier Mobile — Application (React Native · Expo · TypeScript)

Implémentation de départ fondée sur le design system des maquettes (direction 1 — Clinique minimaliste).

## Lancer

```bash
cd application
npm install
npm start          # Expo Dev Server (scanner le QR avec Expo Go)
```

## Structure

- `app/` — routes expo-router : connexion, onglets (accueil, patients, agenda, dossiers), fiche patient, intervention, constantes, transmissions DAR, paramètres.
- `src/theme/` — tokens du design system (couleurs clair/sombre, espacements, rayons, typographie) et contexte de thème (bascule mode sombre fonctionnelle dans Paramètres).
- `src/components/ui.tsx` — composants récurrents : Card, Btn (≥ 52 px), Chip + pastilles de statut des visites, Field, SyncBanner, EmptyState, SkeletonRow, TimelineItem, Avatar, Switch.
- `src/data/` — persistance locale et données :
  - `database.ts` — SQLite (`expo-sqlite`) avec **chiffrement SQLCipher** (activé par le config plugin `useSQLCipher` dans `app.json`) et **clé de chiffrement générée puis stockée dans le Keychain/Keystore** via `expo-secure-store` ;
  - `repository.ts` — enregistrement/relecture des interventions, constantes et transmissions DAR ;
  - `audit_journal` — journal de traçabilité (entité, action, auteur, horodatage, détails) alimenté à chaque création/validation ;
  - `horodatage.ts` — horodatage ISO et affichage en format français ;
  - `mock.ts` — données de démonstration typées.

## Persistance (implémentée)

- **Interventions** : « Terminer l'intervention » et « Enregistrer en brouillon » écrivent dans SQLite avec horodatage de création et entrée de journal (`validation` ou `creation`).
- **Constantes vitales** : saisie numérique éditable, alertes de seuil recalculées à la frappe, enregistrement horodaté (`sync_statut : local`).
- **Transmissions DAR** : enregistrement depuis l'écran, liste rechargée depuis la base (les transmissions de démonstration restent affichées en dessous), **journal de traçabilité** affiché en pied d'écran.
- **Historique clinique** : les constantes enregistrées localement apparaissent en tête des mesures et du graphique.

> Note : le chiffrement SQLCipher s'applique à un build natif (`expo prebuild` / dev client). Dans Expo Go, l'application bascule automatiquement en SQLite non chiffré pour rester exécutable.

## Prochaines étapes prévues

- Couche données distante : Supabase (authentification, PostgreSQL, RLS) et file de synchronisation `sync_statut : local → synchronisé`.
