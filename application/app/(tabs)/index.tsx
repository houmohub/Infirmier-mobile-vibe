import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Btn, Card, Chip, Screen, SectionHeader, SyncBanner, TimelineItem, VisitStatusChip } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';
import { patientById, patientLabel, visitesDuJour } from '@/data/mock';
import { compterLocales, synchroniser } from '@/sync/syncService';
import { Pressable } from 'react-native';

function Stat({ label, value, sub, hero, danger }: { label: string; value: string; sub?: string; hero?: boolean; danger?: boolean }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.stat,
        { backgroundColor: hero ? colors.primary : colors.surface, borderColor: hero ? colors.primary : colors.border },
      ]}
    >
      <Text style={[type.label, { color: hero ? 'rgba(255,255,255,.85)' : colors.text2 }]}>{label}</Text>
      <Text style={[type.screen, { color: danger ? colors.danger : hero ? '#FFFFFF' : colors.text, fontSize: 26 }]}>{value}</Text>
      {sub ? <Text style={[type.caption, { color: hero ? 'rgba(255,255,255,.85)' : colors.text3 }]}>{sub}</Text> : null}
    </View>
  );
}

export default function Dashboard() {
  const { colors } = useTheme();
  const aVenir = visitesDuJour.filter((v) => v.statut === 'prevue' || v.statut === 'en_cours');
  const terminees = visitesDuJour.filter((v) => v.statut === 'terminee');
  const [enAttente, setEnAttente] = React.useState<number | null>(null);

  React.useEffect(() => {
    compterLocales().then(setEnAttente);
  }, []);

  const relancerSync = () => {
    synchroniser().then(() => compterLocales().then(setEnAttente));
  };

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <View style={{ flex: 1 }}>
            <Text style={[type.section, { color: colors.text, fontSize: 16 }]}>Bonjour, M. Dupont 👋</Text>
            <Text style={[type.label, { color: colors.text2 }]}>Mardi 14 octobre · 8 h 12</Text>
          </View>
        </View>
        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          {enAttente === null ? null : enAttente > 0 ? (
            <Pressable onPress={relancerSync}>
              <SyncBanner label={`⟳ ${enAttente} élément${enAttente > 1 ? 's' : ''} en attente de synchronisation — toucher pour réessayer`} />
            </Pressable>
          ) : (
            <SyncBanner label="✓ Synchronisé avec Supabase — toutes les données sont à jour" tone="blue" />
          )}

          <View style={styles.statGrid}>
            <Stat label="Visites aujourd'hui" value="9" sub="3 réalisées · 6 à venir" hero />
            <Stat label="Patients actifs" value="34" sub="2 archivés" />
            <Stat label="Prochaines interventions" value="6" sub="prochaine à 9 h 00" />
            <Stat label="Visites non réalisées" value="1" sub="hier · Mme Lambert" danger />
          </View>

          <View style={styles.quickRow}>
            <Btn label="👤 Nouveau patient" variant="outline" onPress={() => router.push('/patients')} style={{ flex: 1 }} />
            <Btn label="📅 Nouvelle visite" variant="accent" onPress={() => router.push('/agenda')} style={{ flex: 1 }} />
          </View>

          <SectionHeader title="Prochaines interventions" action="Tout voir" onAction={() => router.push('/agenda')} />
          <Card>
            {aVenir.map((v) => {
              const p = patientById(v.patientId);
              return (
                <TimelineItem
                  key={v.id}
                  time={v.heure}
                  title={p ? patientLabel(p) : ''}
                  subtitle={v.motif}
                  right={<VisitStatusChip statut={v.statut} />}
                  onPress={() => router.push(`/intervention/${v.id}`)}
                />
              );
            })}
          </Card>

          <SectionHeader title="Dernières interventions" action="Historique" onAction={() => router.push('/dossiers')} />
          <Card>
            {terminees.map((v) => {
              const p = patientById(v.patientId);
              return (
                <TimelineItem
                  key={v.id}
                  time={v.heure}
                  title={p ? patientLabel(p) : ''}
                  subtitle={v.motif}
                  barTone="done"
                  right={<VisitStatusChip statut={v.statut} />}
                />
              );
            })}
          </Card>
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.l,
    paddingTop: spacing.l,
    paddingBottom: spacing.s,
  },
  statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.m },
  stat: { flexBasis: '47%', flexGrow: 1, borderWidth: 1, borderRadius: 16, padding: 14 },
  quickRow: { flexDirection: 'row', gap: spacing.m, marginTop: spacing.l },
});
