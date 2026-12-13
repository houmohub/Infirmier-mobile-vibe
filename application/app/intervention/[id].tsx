import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Btn, Card, CardTitle, Chip, Field, Screen, SyncBanner } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';
import { patientById, patientLabel, visitesDuJour } from '@/data/mock';
import { enregistrerIntervention } from '@/data/repository';
import { formatFr } from '@/data/horodatage';
import { synchroniser } from '@/sync/syncService';

const ACTES = [
  'Nettoyage plaie sérum physiologique',
  'Renouvellement pansement',
  'Prise de constantes',
  'Injection sous-cutanée',
  'Éducation du patient / aidant',
];

export default function Intervention() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const visite = visitesDuJour.find((v) => v.id === id) ?? visitesDuJour[2];
  const patient = patientById(visite.patientId);
  const [actes, setActes] = React.useState<string[]>(['Nettoyage plaie sérum physiologique', 'Renouvellement pansement']);
  const [evaluation, setEvaluation] = React.useState('Bords réguliers, pas de signe infectieux. Exsudat modéré, propre.');
  const [materiel, setMateriel] = React.useState('Compresses stériles, sérum phy 0,9 %, film transparent 10×12');
  const [observations, setObservations] = React.useState("Patiente coopérative, douleur 2/10 au retrait de l'ancien pansement.");
  const [resultats, setResultats] = React.useState('Cicatrisation en phase de bourgeonnement, évolution favorable.');
  const [conduite, setConduite] = React.useState('Poursuivre pansement tous les 2 jours. Prochaine visite jeudi 16/10 à 9h00.');
  const [confirmation, setConfirmation] = React.useState<string | null>(null);
  const [enregistrement, setEnregistrement] = React.useState(false);

  const toggleActe = (acte: string) =>
    setActes((prev) => (prev.includes(acte) ? prev.filter((a) => a !== acte) : [...prev, acte]));

  const persister = async (statut: 'brouillon' | 'terminee'): Promise<string> => {
    setEnregistrement(true);
    try {
      const enregistree = await enregistrerIntervention({
        visiteId: visite.id,
        patientId: visite.patientId,
        dateHeure: `${visite.heure}`,
        motif: visite.motif,
        typeSoin: visite.typeSoin,
        evaluation,
        actes,
        materiel,
        observations,
        resultats,
        conduite,
        statut,
      });
      synchroniser().catch(() => undefined);
      return formatFr(enregistree.horodatageCreation);
    } finally {
      setEnregistrement(false);
    }
  };

  if (!patient) return null;

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Btn label="←" variant="outline" onPress={() => router.back()} style={styles.backBtn} />
          <View style={{ flex: 1 }}>
            <Text style={[type.section, { color: colors.text, fontSize: 16 }]}>Intervention</Text>
            <Text style={[type.caption, { color: colors.text2 }]}>Mardi 14 octobre · {visite.heure}</Text>
          </View>
          <Chip label="En cours" tone="teal" />
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          <Card>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={[type.cardTitle, { color: colors.text }]}>{patientLabel(patient)}</Text>
                <Text style={[type.caption, { color: colors.text2, marginTop: 2 }]}>{patient.adresse}</Text>
              </View>
              <Btn label="›" variant="outline" onPress={() => router.push(`/patient/${patient.id}`)} style={styles.backBtn} />
            </View>
          </Card>

          <Card style={{ marginTop: spacing.s }}>
            <CardTitle>Motif & type de soin</CardTitle>
            <Text style={[type.bodyStrong, { color: colors.text, marginBottom: 8 }]}>{visite.motif}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              <Chip label={visite.typeSoin} tone="blue" />
              <Chip label="Pansement simple" tone="blue" />
            </View>
          </Card>

          <Card style={{ marginTop: spacing.s }}>
            <CardTitle>Évaluation clinique</CardTitle>
            <Field label="Observation" value={evaluation} onChangeText={setEvaluation} multiline />
            <Field label="Douleur (EVA / EN 0–10)" value="2 / 10" />
          </Card>

          <Card style={{ marginTop: spacing.s }}>
            <CardTitle>Actes réalisés</CardTitle>
            {ACTES.map((acte) => {
              const sel = actes.includes(acte);
              return (
                <Pressable key={acte} onPress={() => toggleActe(acte)} style={styles.checkRow}>
                  <View style={[styles.checkbox, { borderColor: sel ? colors.primary : colors.border, backgroundColor: sel ? colors.primary : colors.surface }]}>
                    {sel ? <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</Text> : null}
                  </View>
                  <Text style={[type.body, { color: colors.text, flex: 1 }]}>{acte}</Text>
                </Pressable>
              );
            })}
          </Card>

          <View style={{ marginTop: spacing.s }}>
            <Field label="Matériel utilisé" value={materiel} onChangeText={setMateriel} />
            <Field label="Observations" value={observations} onChangeText={setObservations} multiline />
            <Field label="Résultats" value={resultats} onChangeText={setResultats} multiline />
            <Field label="Conduite à tenir" value={conduite} onChangeText={setConduite} multiline />
          </View>

          <SyncBanner label="⟳ Sauvegarde hors ligne locale (SQLite chiffré) — synchronisation dès le retour du réseau" />

          {confirmation ? (
            <Card style={{ backgroundColor: colors.successSoft, borderColor: colors.successSoft }}>
              <Text style={[type.body, { color: colors.success, fontWeight: '700' }]}>
                ✓ {confirmation === 'terminee' ? 'Intervention terminée' : 'Brouillon enregistré'} — horodatée et journalisée
              </Text>
            </Card>
          ) : null}

          <Btn
            label={enregistrement ? 'Enregistrement…' : '💗 Enregistrer les constantes'}
            disabled={enregistrement}
            onPress={() => router.push(`/constantes/${patient.id}`)}
          />
          <Btn
            label={enregistrement ? 'Enregistrement…' : '✓ Terminer l\'intervention'}
            variant="accent"
            disabled={enregistrement}
            onPress={async () => {
              await persister('terminee');
              setConfirmation('terminee');
            }}
            style={{ marginTop: spacing.m }}
          />
          <Btn
            label="Enregistrer en brouillon"
            variant="ghost"
            disabled={enregistrement}
            onPress={async () => {
              await persister('brouillon');
              setConfirmation('brouillon');
            }}
            style={{ marginTop: spacing.s }}
          />
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s },
  backBtn: { minHeight: 40, minWidth: 56, paddingHorizontal: 0 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.m },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
