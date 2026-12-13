import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Btn, Card, CardTitle, Chip, Screen, SectionHeader, TimelineItem, VisitStatusChip } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';
import { patientById, patientLabel, visitesDuJour } from '@/data/mock';

export default function FichePatient() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const patient = patientById(id ?? '');

  if (!patient) {
    return (
      <Screen>
        <SafeAreaView style={{ flex: 1, padding: spacing.xl }}>
          <Btn label="← Retour aux patients" variant="outline" onPress={() => router.back()} />
          <Text style={[type.cardTitle, { color: colors.text, marginTop: spacing.xl }]}>Patient introuvable</Text>
        </SafeAreaView>
      </Screen>
    );
  }

  const initiales = `${patient.nom[0]}${patient.prenom[0]}`;
  const age = new Date().getFullYear() - Number(patient.dateNaissance.slice(0, 4));

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Btn label="←" variant="outline" onPress={() => router.back()} style={styles.backBtn} />
          <Text style={[type.section, { flex: 1, color: colors.text, fontSize: 16 }]}>Fiche patient</Text>
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          <Card>
            <View style={styles.row}>
              <Avatar initials={initiales} size={58} />
              <View style={{ flex: 1 }}>
                <Text style={[type.section, { color: colors.text, fontSize: 18 }]}>{patientLabel(patient)}</Text>
                <Text style={[type.caption, { color: colors.text2, marginTop: 2 }]}>
                  {patient.sexe === 'F' ? 'Femme' : 'Homme'} · {age} ans
                </Text>
                <View style={{ flexDirection: 'row', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                  <Chip label={patient.actif ? 'Active' : 'Archivé'} tone={patient.actif ? 'green' : 'gray'} dot={patient.actif} />
                  {patient.allergies.length > 0 ? <Chip label="Allergie" tone="red" /> : null}
                </View>
              </View>
            </View>
          </Card>

          <View style={{ flexDirection: 'row', gap: spacing.m, marginTop: spacing.s }}>
            <Btn label="🩺 Nouvelle visite" variant="outline" onPress={() => router.push('/agenda')} style={{ flex: 1 }} />
            <Btn label="💗 Constantes" variant="outline" onPress={() => router.push(`/constantes/${patient.id}`)} style={{ flex: 1 }} />
          </View>

          <SectionHeader title="Coordonnées" />
          <Card>
            <Text style={[type.bodyStrong, { color: colors.text }]}>📞 {patient.telephone}</Text>
            <Text style={[type.bodyStrong, { color: colors.text, marginTop: spacing.m }]}>📍 {patient.adresse}</Text>
            <Text style={[type.caption, { color: colors.text3, marginTop: spacing.m, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.m }]}>
              🚨 Contact d'urgence : {patient.contactUrgence.nom} · {patient.contactUrgence.telephone}
            </Text>
          </Card>

          <SectionHeader title="Données médicales" />
          <Card>
            <CardTitle>Antécédents médicaux</CardTitle>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {patient.antecedents.length > 0 ? (
                patient.antecedents.map((a) => <Chip key={a} label={a} tone="blue" />)
              ) : (
                <Text style={[type.body, { color: colors.text3 }]}>Aucun antécédent renseigné.</Text>
              )}
            </View>
          </Card>
          <Card>
            <CardTitle color={colors.danger}>Allergies</CardTitle>
            {patient.allergies.length > 0 ? (
              patient.allergies.map((a) => <Text key={a} style={[type.bodyStrong, { color: colors.text }]}>• {a}</Text>)
            ) : (
              <Text style={[type.body, { color: colors.text3 }]}>Aucune allergie déclarée.</Text>
            )}
          </Card>
          <Card>
            <CardTitle>Traitements documentés ou déclarés</CardTitle>
            {patient.traitements.length > 0 ? (
              patient.traitements.map((t) => (
                <Text key={t} style={[type.body, { color: colors.text, lineHeight: 26 }]}>• {t}</Text>
              ))
            ) : (
              <Text style={[type.body, { color: colors.text3 }]}>Aucun traitement documenté.</Text>
            )}
          </Card>

          <SectionHeader title="Notes cliniques" />
          <Card>
            <Text style={[type.body, { color: colors.text, lineHeight: 22 }]}>{patient.notesCliniques}</Text>
            <Text style={[type.caption, { color: colors.text3, marginTop: 8 }]}>Modifié le 10/10 · par M. Dupont · traçabilité conservée</Text>
          </Card>

          <SectionHeader title="Historique des visites" action="Tout voir" onAction={() => router.push('/dossiers')} />
          <Card>
            {visitesDuJour
              .filter((v) => v.patientId === patient.id)
              .map((v) => (
                <TimelineItem
                  key={v.id}
                  time={v.heure}
                  title={v.motif}
                  subtitle={`Type : ${v.typeSoin}`}
                  barTone={v.statut === 'terminee' ? 'done' : v.statut === 'annulee' || v.statut === 'non_realisee' ? 'missed' : 'default'}
                  right={<VisitStatusChip statut={v.statut} />}
                  onPress={() => router.push(`/intervention/${v.id}`)}
                />
              ))}
          </Card>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s },
  backBtn: { minHeight: 40, minWidth: 56, paddingHorizontal: 0 },
  row: { flexDirection: 'row', gap: 14, alignItems: 'center' },
});
