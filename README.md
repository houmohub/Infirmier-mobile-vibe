# Infirmier Mobile — Maquettes UI/UX Android

Maquettes haute-fidélité et prototype navigable pour une application Android destinée à un infirmier indépendant réalisant des soins polyvalents à domicile.

**Direction artistique validée : Direction 1 — Clinique minimaliste** (fond blanc/gris très clair, bleu médical `#1567D2` principal, turquoise `#0FB5A6` secondaire, typographie Inter/Roboto, cartes arrondies, ombres discrètes, contraste élevé, mode clair + sombre).

## Consulter les livrables

Ouvrir les fichiers dans un navigateur (aucun build requis) :

| Livrable | Fichier |
|---|---|
| Point d'entrée | `index.html` |
| Prototype navigable (10 écrans) | `prototype/prototype.html` |
| Système de design | `design-system.html` |
| Feuille de style unique (tokens + composants) | `css/design-system.css` |
| Logique de navigation du prototype | `js/prototype.js` |

## Prototype navigable

- Cadre Android 390 × 844, un seul téléphone, navigation réelle entre les écrans.
- Barre d'outils supérieure : accès direct à chacun des 10 écrans ; flèches ← → du clavier pour les dérouler dans l'ordre.
- Navigation inférieure à 4 rubriques : **Accueil · Patients · Agenda · Dossiers**.
- Parcours complets simulés :
  - Connexion → Tableau de bord ;
  - Tableau de bord → Patients → **Fiche patient** → Nouvelle visite / Constantes ;
  - Agenda (vue **journalier / hebdomadaire** commutable) → visite « En cours » → **Intervention infirmière** → Constantes → Terminer (feuille de confirmation) ;
  - Dossiers → **Historique clinique** (constantes avec graphiques d'évolution / interventions avec filtres) → **Transmissions DAR** → nouvelle transmission (feuille D/A/R) ;
  - **Paramètres** : bascule du **mode sombre** fonctionnelle, sécurité, notifications, synchronisation, gestion des données.

## Écrans et états couverts

1. **Connexion** — logo, identifiant, mot de passe, connexion, mot de passe oublié, mention de chiffrement.
2. **Tableau de bord** — bienvenue, patients actifs, visites du jour, prochaines interventions, visites non réalisées, dernières interventions, boutons rapides, bandeau hors ligne/synchronisation.
3. **Liste des patients** — recherche, filtres (tous/actifs/archivés), cartes patients avec téléphone, dernière visite et statut, bouton d'ajout, **état vide** de recherche.
4. **Fiche patient** — identité, coordonnées, date de naissance/sexe, adresse, contact d'urgence, antécédents, allergies (encadré rouge), traitements, notes cliniques horodatées, historique des visites.
5. **Agenda** — calendrier journalier/hebdomadaire, visites avec horaires, patient, motif, statut (Prévue / En cours / Terminée / Annulée), feuille modale **Nouvelle visite**.
6. **Intervention infirmière** — patient, date/heure, motif, type de soin, évaluation clinique, actes réalisés, matériel, observations, résultats, conduite à tenir, sauvegarde hors ligne, terminer l'intervention.
7. **Constantes vitales** — TA systolique/diastolique, FC, FR, température, SpO₂, glycémie, poids, taille, échelle **EVA/EN 0–10** interactive, commentaires, horodatage, alertes « aide à la vigilance » (sans valeur décisionnelle).
8. **Historique clinique** — graphiques d'évolution (TA/FC, glycémie avec zone cible), dernières mesures, onglet interventions avec filtres date/type, export PDF.
9. **Transmissions DAR** — blocs Données / Actions / Résultats, auteur, validation, badge « Modifiée » avec traçabilité, feuille de saisie DAR.
10. **Paramètres** — profil infirmier, sécurité (biométrie), mode sombre, taille de texte, notifications, synchronisation, stockage SQLite chiffré, gestion des données, confidentialité/RGPD.

## États interactifs modélisés

- Chargement (squelettes animés), état vide, message d'erreur de saisie.
- Bandeaux **hors ligne / synchronisation en attente** (SQLite chiffré → Supabase au retour du réseau).
- Confirmations par feuille modale (fin d'intervention, création de visite) et toasts de succès.
- Pastilles de statut : Prévue · En cours · Terminée · Non réalisée · Annulée · Modifiée · Archivé.

## Contraintes techniques anticipées

- Stack cible : **React Native · Expo · TypeScript · Supabase/PostgreSQL · SQLite chiffré** (hors ligne).
- Authentification, contrôle d'accès, confidentialité et traçabilité représentés dans les maquettes (journal d'accès, horodatage des modifications, versions conservées).
- **Aucune IA décisionnelle dans le MVP** : les dépassements de seuils sont présentés comme des « aides à la vigilance » qui n'engagent pas le jugement infirmier.

## Ergonomie

- Utilisation à une main : actions principales dans le tiers inférieur, FAB à 92 px du bas.
- Cibles tactiles ≥ 48 px, boutons primaires 52 px de hauteur.
- Formulaires organisés en sections, claviers numériques dédiés pour les constantes.
- Marge latérale 16 px, gouttière 12 px, rayon de carte 16 px, ombres discrètes.
