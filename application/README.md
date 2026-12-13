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
- `src/data/mock.ts` — données de démonstration typées (patients, visites, transmissions DAR, constantes).

## Prochaines étapes prévues

- Couche données : Supabase (authentification, PostgreSQL, RLS) + SQLite chiffré (`expo-sqlite`) pour le mode hors ligne.
- Formulaires persistés (interventions, constantes, DAR) avec horodatage et traçabilité des modifications.
- Graphiques d'évolution des constantes (victory-native ou react-native-svg).
