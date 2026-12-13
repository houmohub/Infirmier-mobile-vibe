-- ============================================================
-- Infirmier Mobile — Schéma Supabase (PostgreSQL)
-- À exécuter dans l'éditeur SQL du projet Supabase.
-- Chaque infirmier ne voit que ses propres données (RLS).
-- ============================================================

create table if not exists public.patients (
  id text primary key,
  infirmier_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nom text not null,
  prenom text not null,
  sexe text not null check (sexe in ('F', 'M')),
  date_naissance date not null,
  telephone text,
  adresse text,
  contact_urgence jsonb,
  antecedents jsonb not null default '[]',
  allergies jsonb not null default '[]',
  traitements jsonb not null default '[]',
  notes_cliniques text,
  actif boolean not null default true,
  horodatage_creation timestamptz not null default now(),
  horodatage_modification timestamptz
);

create table if not exists public.interventions (
  id text primary key,
  infirmier_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  visite_id text,
  patient_id text not null references public.patients (id) on delete cascade,
  date_heure text not null,
  motif text not null,
  type_soin text not null,
  evaluation text,
  actes jsonb not null default '[]',
  materiel text,
  observations text,
  resultats text,
  conduite text,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'terminee')),
  auteur text not null,
  horodatage_creation timestamptz not null default now(),
  horodatage_modification timestamptz
);

create table if not exists public.constantes (
  id text primary key,
  infirmier_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  patient_id text not null references public.patients (id) on delete cascade,
  intervention_id text references public.interventions (id) on delete set null,
  date_heure timestamptz not null,
  ta_systolique integer,
  ta_diastolique integer,
  frequence_cardiaque integer,
  frequence_respiratoire integer,
  temperature real,
  spo2 integer,
  glycemie real,
  poids real,
  taille real,
  douleur integer not null default 0 check (douleur between 0 and 10),
  commentaire text,
  auteur text not null,
  horodatage_creation timestamptz not null default now()
);

create table if not exists public.transmissions (
  id text primary key,
  infirmier_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  patient_id text not null references public.patients (id) on delete cascade,
  donnees text not null,
  actions text not null,
  resultats text not null,
  auteur text not null,
  statut text not null default 'validee' check (statut in ('validee', 'modifiee')),
  version integer not null default 1,
  horodatage_creation timestamptz not null default now(),
  horodatage_modification timestamptz
);

create table if not exists public.audit_journal (
  id bigserial primary key,
  infirmier_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  entite text not null,
  entite_id text not null,
  action text not null check (action in ('creation', 'modification', 'validation')),
  auteur text not null,
  horodatage timestamptz not null default now(),
  details jsonb
);

create index if not exists idx_constantes_infirmier on public.constantes (infirmier_id, patient_id, date_heure desc);
create index if not exists idx_interventions_infirmier on public.interventions (infirmier_id, patient_id, horodatage_creation desc);
create index if not exists idx_transmissions_infirmier on public.transmissions (infirmier_id, patient_id, horodatage_creation desc);

-- ============================================================
-- Row Level Security : chaque infirmier accède uniquement à
-- ses propres lignes. Aucune donnée de santé n'est partagée.
-- ============================================================

alter table public.patients enable row level security;
alter table public.interventions enable row level security;
alter table public.constantes enable row level security;
alter table public.transmissions enable row level security;
alter table public.audit_journal enable row level security;

create policy "lecture_ecriture_patients" on public.patients
  for all using (infirmier_id = auth.uid()) with check (infirmier_id = auth.uid());

create policy "lecture_ecriture_interventions" on public.interventions
  for all using (infirmier_id = auth.uid()) with check (infirmier_id = auth.uid());

create policy "lecture_ecriture_constantes" on public.constantes
  for all using (infirmier_id = auth.uid()) with check (infirmier_id = auth.uid());

create policy "lecture_ecriture_transmissions" on public.transmissions
  for all using (infirmier_id = auth.uid()) with check (infirmier_id = auth.uid());

create policy "lecture_ecriture_audit" on public.audit_journal
  for all using (infirmier_id = auth.uid()) with check (infirmier_id = auth.uid());
