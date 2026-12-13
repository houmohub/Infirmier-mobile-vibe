import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Btn, Card, CardTitle, Chip, EmptyState, Screen, SectionHeader, SyncBanner, TimelineItem, VisitStatusChip } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { radius, spacing, type } from '@/theme/tokens';
import { constantesRecentes, transmissionsDAR, visitesDuJour, type Constante } from '@/data/mock';
import { listerConstantes } from '@/data/repository';
import { formatFr } from '@/data/horodatage';
import { LineChart } from '@/components/LineChart';

function courants(points: { valeur: number; label: string }[]): { valeur: number; label: string }[] {
  return [...points].reverse();
}

export default function Dossiers() {
  const { colors } = useTheme();
  const [onglet, setOnglet] = React.useState<'const' | 'interv'>('const');
  const [constantes, setConstantes] = React.useState<Constante[]>([]);

  React.useEffect(() => {
    listerConstantes('p1').then((enregistrees) => setConstantes(enregistrees));
  }, []);
  const mesures = [...constantes, ...constantesRecentes];

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Text style={[type.section, { flex: 1, color: colors.text }]}>Historique clinique</Text>
          <Pressable onPress={() => router.push('/transmissions')} style={[styles.darBtn, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name="chatbubble-ellipses" size={16} color={colors.primary} />
            <Text style={[type.label, { color: colors.primary }]}>DAR</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          <SyncBanner label="Lambert, Janine — dossier complet · données chiffrées" tone="blue" />

          <View style={[styles.segmented, { backgroundColor: colors.border }]}>
            {(['const', 'interv'] as const).map((o) => (
              <Pressable key={o} onPress={() => setOnglet(o)} style={[styles.segBtn, onglet === o && { backgroundColor: colors.surface }]}>
                <Text style={[type.label, { color: onglet === o ? colors.primary : colors.text2 }]}>
                  {o === 'const' ? 'Constantes' : 'Interventions'}
                </Text>
              </Pressable>
            ))}
          </View>

          {onglet === 'const' ? (
            <>
              <Card style={{ marginTop: spacing.l }}>
                <CardTitle>Pression artérielle systolique — évolution</CardTitle>
                <LineChart
                  points={courants(mesures.map((c) => ({ valeur: c.taSystolique, label: c.date })))}
                  couleur={colors.primary}
                  min={120}
                  max={150}
                  unite="mmHg"
                />
                <Text style={[type.caption, { color: colors.text2, marginTop: 8 }]}>
                  Seuil de vigilance : 140 mmHg — aide à la vigilance, pas une décision automatique
                </Text>
              </Card>
              <Card>
                <CardTitle>Glycémie — évolution</CardTitle>
                <LineChart
                  points={courants(mesures.filter((c) => c.glycemie != null).map((c) => ({ valeur: c.glycemie as number, label: c.date })))}
                  couleur={colors.danger}
                  min={0.6}
                  max={1.8}
                  unite="g/L"
                  zoneCible={[0.7, 1.26]}
                />
              </Card>
              <Card>
                <CardTitle>Dernières mesures</CardTitle>
                {mesures.map((c) => (
                  <View key={c.id} style={[styles.measure, { borderBottomColor: colors.border }]}>
                    <Text style={[type.bodyStrong, { color: colors.text }]}>{c.date}</Text>
                    <Text style={[type.caption, { color: colors.text2 }]}>
                      TA {c.taSystolique}/{c.taDiastolique} · FC {c.fc} · SpO₂ {c.spo2}%
                      {c.glycemie ? ` · Gly ${c.glycemie.toFixed(2).replace('.', ',')} g/L` : ''}
                    </Text>
                  </View>
                ))}
              </Card>
              <Card>
                <CardTitle>Graphiques d'évolution</CardTitle>
                <Text style={[type.body, { color: colors.text2 }]}>
                  Courbes complètes (TA, FC, FR, T°, SpO₂, glycémie, poids) et filtres par période sont alimentés par le référentiel SQLite chiffré, synchronisé avec Supabase.
                </Text>
              </Card>
            </>
          ) : (
            <>
              <View style={{ flexDirection: 'row', gap: spacing.s, marginTop: spacing.l, flexWrap: 'wrap' }}>
                {['Tous types', 'Pansements', 'Injections', 'Constantes', 'Prélèvements'].map((f, i) => (
                  <Chip key={f} label={f} tone={i === 0 ? 'blue' : 'gray'} />
                ))}
              </View>
              <Card style={{ marginTop: spacing.m }}>
                {visitesDuJour.map((v, i) => (
                  <TimelineItem
                    key={v.id}
                    time={`14/10`}
                    title={v.motif}
                    subtitle={`${v.heure} · type : ${v.typeSoin}`}
                    barTone={v.statut === 'terminee' ? 'done' : v.statut === 'annulee' || v.statut === 'non_realisee' ? 'missed' : 'default'}
                    right={<VisitStatusChip statut={v.statut} />}
                    onPress={() => router.push(`/intervention/${v.id}`)}
                  />
                ))}
              </Card>
              <EmptyState
                icon="📄"
                title="Export du dossier"
                text="Générez un PDF de l'historique pour le médecin prescripteur ou le dossier de soins."
                actionLabel="Exporter en PDF"
              />
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s, gap: spacing.m },
  darBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, minHeight: 36, borderRadius: radius.m },
  segmented: { flexDirection: 'row', borderRadius: radius.m, padding: 3, gap: 2 },
  segBtn: { flex: 1, minHeight: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  measure: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderBottomWidth: 1, gap: spacing.m },
});
