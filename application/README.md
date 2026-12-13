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
- **Historique clinique** : courbes d'évolution SVG (`react-native-svg`) pour la **TA systolique** et la **glycémie** (zone cible 0,70–1,26 g/L), alimentées par les mesures locales.

> Note : le chiffrement SQLCipher s'applique à un build natif (`expo prebuild` / dev client). Dans Expo Go, l'application bascule automatiquement en SQLite non chiffré pour rester exécutable.

## Supabase & synchronisation hors ligne (implémentée)

1. Créer un projet Supabase, exécuter `supabase/schema.sql` dans l'éditeur SQL (tables + **RLS** : chaque infirmier ne voit que ses lignes via `infirmier_id = auth.uid()`).
2. Copier `application/.env.example` en `application/.env` et renseigner URL + clé anon.
3. `npx expo start` — l'écran de connexion authentifie via **Supabase Auth** (session persistée dans le Keychain via `expo-secure-store`) ; sans `.env`, l'application fonctionne en mode local pur.

Comportement de la synchronisation :

- Chaque enregistrement local part avec `sync_statut : local` ; après chaque sauvegarde, `src/sync/syncService.ts` pousse les éléments en attente vers Supabase (`upsert`) et les marque `synchronisé`.
- En cas d'échec réseau, les lignes restent `local` et sont représentées à la prochaine synchronisation — **aucune perte de donnée**.
- Le tableau de bord affiche le nombre d'éléments en attente (toucher le bandeau pour relancer) ou « Synchronisé ✓ ».
- L'application ne fonctionne **jamais en écriture directe distante** : la base de vérité terrain reste le SQLite local, Supabase est la copie synchronisée.

## Prochaines étapes prévues

- Synchronisation descendante (récupération des données Supabase vers SQLite au démarrage, gestion des conflits par `horodatage_modification`).
