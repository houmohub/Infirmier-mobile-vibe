import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Card, Screen, TimelineItem, VisitStatusChip } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { radius, spacing, type } from '@/theme/tokens';
import { patientById, patientLabel, visitesDuJour } from '@/data/mock';

const JOURS = [
  { jour: 'LUN', num: 13, aujourd: false, points: 2 },
  { jour: 'MAR', num: 14, aujourd: true, points: 3 },
  { jour: 'MER', num: 15, aujourd: false, points: 1 },
  { jour: 'JEU', num: 16, aujourd: false, points: 2 },
  { jour: 'VEN', num: 17, aujourd: false, points: 1 },
];

export default function Agenda() {
  const { colors } = useTheme();
  const [mode, setMode] = React.useState<'jour' | 'semaine'>('jour');

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Text style={[type.section, { flex: 1, color: colors.text }]}>Agenda</Text>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[type.caption, { color: colors.text3 }]}>Sem. 42</Text>
            <Text style={[type.label, { color: colors.text }]}>Mardi 14 oct.</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: 96 }}>
          <View style={[styles.segmented, { backgroundColor: colors.border }]}>
            {(['jour', 'semaine'] as const).map((m) => (
              <Pressable
                key={m}
                onPress={() => setMode(m)}
                style={[styles.segBtn, mode === m && { backgroundColor: colors.surface }]}
              >
                <Text style={[type.label, { color: mode === m ? colors.primary : colors.text2 }]}>
                  {m === 'jour' ? 'Journalier' : 'Hebdomadaire'}
                </Text>
              </Pressable>
            ))}
          </View>

          {mode === 'jour' ? (
            <>
              <View style={{ flexDirection: 'row', gap: spacing.s, marginVertical: spacing.l }}>
                {JOURS.map((j) => (
                  <View
                    key={j.num}
                    style={[
                      styles.dayCell,
                      {
                        backgroundColor: j.aujourd ? colors.primary : colors.surface,
                        borderWidth: j.aujourd ? 0 : 1.5,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Text style={[type.caption, { color: j.aujourd ? 'rgba(255,255,255,.85)' : colors.text3, fontWeight: '700' }]}>{j.jour}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '800', color: j.aujourd ? '#FFFFFF' : colors.text }}>{j.num}</Text>
                    <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: j.aujourd ? '#FFFFFF' : colors.accent, marginTop: 4, opacity: j.points ? 1 : 0 }} />
                  </View>
                ))}
              </View>

              <Card>
                {visitesDuJour.map((v) => {
                  const p = patientById(v.patientId);
                  return (
                    <TimelineItem
                      key={v.id}
                      time={v.heure}
                      title={p ? patientLabel(p) : ''}
                      subtitle={v.motif}
                      barTone={v.statut === 'terminee' ? 'done' : v.statut === 'en_cours' ? 'progress' : v.statut === 'annulee' || v.statut === 'non_realisee' ? 'missed' : 'default'}
                      right={<VisitStatusChip statut={v.statut} />}
                      onPress={() => router.push(`/intervention/${v.id}`)}
                    />
                  );
                })}
              </Card>
            </>
          ) : (
            <Card style={{ marginTop: spacing.l }}>
              {[
                { creneau: '7h', valeurs: ['2 ✓', '2 ✓', '2', '1', '2'] },
                { creneau: '12h', valeurs: ['1', '3', '', '1', ''] },
                { creneau: '18h', valeurs: ['1 ✕', '1 ✕', '2', '', '1'] },
              ].map((ligne) => (
                <View key={ligne.creneau} style={styles.weekRow}>
                  <Text style={[type.bodyStrong, { color: colors.primary, width: 40, textAlign: 'center' }]}>{ligne.creneau}</Text>
                  {ligne.valeurs.map((val, i) => (
                    <View
                      key={i}
                      style={{
                        flex: 1,
                        margin: 4,
                        borderRadius: 6,
                        padding: 6,
                        alignItems: 'center',
                        backgroundColor: !val
                          ? 'transparent'
                          : val.includes('✓')
                            ? colors.successSoft
                            : val.includes('✕')
                              ? colors.dangerSoft
                              : colors.primarySoft,
                      }}
                    >
                      <Text
                        style={[type.caption, { fontWeight: '700', color: val.includes('✓') ? colors.success : val.includes('✕') ? colors.danger : colors.primary }]}
                      >
                        {val}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
              <View style={{ flexDirection: 'row', gap: spacing.l, marginTop: spacing.m }}>
                <Text style={[type.caption, { color: colors.text2 }]}>🟢 Terminées</Text>
                <Text style={[type.caption, { color: colors.text2 }]}>🔵 Prévues</Text>
                <Text style={[type.caption, { color: colors.text2 }]}>🔴 Non réalisées</Text>
              </View>
            </Card>
          )}
        </ScrollView>

        <Pressable onPress={() => router.push('/agenda')} style={[styles.fab, { backgroundColor: colors.primary }]}>
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={[type.bodyStrong, { color: '#FFFFFF' }]}>Nouvelle visite</Text>
        </Pressable>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s },
  segmented: { flexDirection: 'row', borderRadius: radius.m, padding: 3, gap: 2 },
  segBtn: { flex: 1, minHeight: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  dayCell: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.m },
  weekRow: { flexDirection: 'row', alignItems: 'center' },
  fab: {
    position: 'absolute',
    right: spacing.l,
    bottom: 92,
    height: 52,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
});
