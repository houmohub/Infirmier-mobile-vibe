import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Btn, Card, CardTitle, Field, Screen, SyncBanner, Chip } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';
import { patientById, patientLabel, transmissionsDAR } from '@/data/mock';

export default function Transmissions() {
  const { colors } = useTheme();
  const [donnees, setDonnees] = React.useState('');
  const [actions, setActions] = React.useState('');
  const [resultats, setResultats] = React.useState('');

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Btn label="←" variant="outline" onPress={() => router.back()} style={styles.backBtn} />
          <View style={{ flex: 1 }}>
            <Text style={[type.section, { color: colors.text, fontSize: 16 }]}>Transmissions DAR</Text>
            <Text style={[type.caption, { color: colors.text2 }]}>Lambert, Janine</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          <SyncBanner label="🔐 Traçabilité active — toute modification est horodatée et conservée" tone="blue" />

          {transmissionsDAR.map((t) => {
            const patient = patientById(t.patientId);
            return (
              <Card key={t.id} style={{ borderLeftWidth: 4, borderLeftColor: colors.primary }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <Text style={[type.label, { color: colors.text2 }]}>{t.date}</Text>
                  <Chip label={t.statut === 'validee' ? 'Validée' : 'Modifiée'} tone={t.statut === 'validee' ? 'green' : 'amber'} dot />
                </View>
                <Text style={[type.bodyStrong, { color: colors.text }]}>D — Données</Text>
                <Text style={[type.body, { color: colors.text, marginLeft: 12, marginBottom: 8 }]}>{t.donnees}</Text>
                <Text style={[type.bodyStrong, { color: colors.accent }]}>A — Actions</Text>
                <Text style={[type.body, { color: colors.text, marginLeft: 12, marginBottom: 8 }]}>{t.actions}</Text>
                <Text style={[type.bodyStrong, { color: colors.success }]}>R — Résultats</Text>
                <Text style={[type.body, { color: colors.text, marginLeft: 12 }]}>{t.resultats}</Text>
                <Text style={[type.caption, { color: colors.text3, marginTop: 12, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }]}>
                  Auteur : {t.auteur}
                  {t.statut === 'modifiee' ? ' · modifiée le 13/10 à 8h05 — version initiale conservée' : ` · validée — ${patient ? patientLabel(patient) : ''}`}
                </Text>
              </Card>
            );
          })}

          <Card>
            <CardTitle>Nouvelle transmission</CardTitle>
            <Field label="Données (D)" value={donnees} onChangeText={setDonnees} placeholder="Faits observés, mesures, constantes…" multiline />
            <Field label="Actions (A)" value={actions} onChangeText={setActions} placeholder="Soins réalisés, éducation, coordination…" multiline />
            <Field label="Résultats (R)" value={resultats} onChangeText={setResultats} placeholder="Réponse du patient, évaluation…" multiline />
            <Field label="Auteur" value="Marc Dupont, IDE · 14/10/2025 9h25" editable={false} />
            <Btn label="Enregistrer et horodater" onPress={() => router.back()} />
          </Card>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s },
  backBtn: { minHeight: 40, minWidth: 56, paddingHorizontal: 0 },
});
