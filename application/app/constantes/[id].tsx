import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Btn, Card, Field, Screen, SyncBanner } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';
import { patientById, patientLabel } from '@/data/mock';

type Vital = { cle: string; label: string; valeur: string; unite: string; seuilHaut?: number; alerte?: boolean };

export default function Constantes() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const patient = patientById(id ?? '');
  const [douleur, setDouleur] = React.useState(2);

  const [vitaux, setVitaux] = React.useState<Vital[]>([
    { cle: 'taSys', label: 'TA systolique', valeur: '142', unite: 'mmHg', seuilHaut: 140, alerte: true },
    { cle: 'taDia', label: 'TA diastolique', valeur: '86', unite: 'mmHg' },
    { cle: 'fc', label: 'Fréquence cardiaque', valeur: '78', unite: 'bpm' },
    { cle: 'fr', label: 'Fréquence respiratoire', valeur: '16', unite: '/min' },
    { cle: 'temp', label: 'Température', valeur: '36.8', unite: '°C' },
    { cle: 'spo2', label: 'Saturation SpO₂', valeur: '97', unite: '%' },
    { cle: 'gly', label: 'Glycémie capillaire', valeur: '1.32', unite: 'g/L', seuilHaut: 1.26, alerte: true },
    { cle: 'poids', label: 'Poids', valeur: '64.5', unite: 'kg' },
    { cle: 'taille', label: 'Taille', valeur: '158', unite: 'cm' },
  ]);

  const setValeur = (cle: string, valeur: string) =>
    setVitaux((prev) =>
      prev.map((v) => {
        if (v.cle !== cle) return v;
        const num = Number(valeur.replace(',', '.'));
        const alerte = v.seuilHaut !== undefined && !Number.isNaN(num) && num > v.seuilHaut;
        return { ...v, valeur, alerte };
      }),
    );

  const alertes = vitaux.filter((v) => v.alerte);

  if (!patient) {
    return (
      <Screen>
        <SafeAreaView style={{ flex: 1, padding: spacing.xl }}>
          <Btn label="← Retour" variant="outline" onPress={() => router.back()} />
        </SafeAreaView>
      </Screen>
    );
  }

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Btn label="←" variant="outline" onPress={() => router.back()} style={styles.backBtn} />
          <View style={{ flex: 1 }}>
            <Text style={[type.section, { color: colors.text, fontSize: 16 }]}>Constantes vitales</Text>
            <Text style={[type.caption, { color: colors.text2 }]}>{patientLabel(patient)} · 14/10 9h12</Text>
          </View>
          <Btn label="📈" variant="outline" onPress={() => router.push('/dossiers')} style={styles.backBtn} />
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.m }}>
            {vitaux.map((v) => (
              <View
                key={v.cle}
                style={[
                  styles.vital,
                  { flexBasis: '47%', flexGrow: 1, backgroundColor: v.alerte ? colors.dangerSoft : colors.surface, borderColor: v.alerte ? colors.danger : colors.border },
                ]}
              >
                <Text style={[type.label, { color: colors.text2 }]}>{v.label}</Text>
                <View style={styles.vitalInput}>
                  <Text style={{ fontSize: 22, fontWeight: '800', color: colors.text, flex: 1 }}>{v.valeur}</Text>
                  <Text style={[type.label, { color: colors.text3 }]}>{v.unite}</Text>
                </View>
                {v.alerte ? <Text style={[type.caption, { color: colors.danger, fontWeight: '800' }]}>⚠ Au-dessus du seuil ({v.seuilHaut})</Text> : null}
              </View>
            ))}
          </View>

          <Card style={{ marginTop: spacing.m }}>
            <Text style={[type.label, { color: colors.text2 }]}>Échelle de douleur EVA / EN (0 → 10)</Text>
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
              {Array.from({ length: 11 }, (_, i) => (
                <Pressable
                  key={i}
                  onPress={() => setDouleur(i)}
                  style={[
                    styles.evaBtn,
                    { backgroundColor: douleur === i ? colors.danger : colors.surface, borderColor: douleur === i ? colors.danger : colors.border },
                  ]}
                >
                  <Text style={{ fontWeight: '700', color: douleur === i ? '#FFFFFF' : colors.text2, fontSize: 13 }}>{i}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={[type.caption, { color: colors.text3, marginTop: 8 }]}>Douleur {douleur <= 3 ? 'faible' : douleur <= 6 ? 'modérée' : 'intense'} · recueil verbal (EN)</Text>
          </Card>

          <View style={{ marginTop: spacing.s }}>
            <Field label="Commentaires" value="TA à recontrôler lors de la prochaine visite (jeudi)" multiline />
          </View>

          {alertes.length > 0 ? (
            <Card style={{ backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }}>
              <Text style={[type.body, { color: colors.text, lineHeight: 22 }]}>
                <Text style={{ fontWeight: '800' }}>🔍 Aide à la vigilance</Text> —{' '}
                {alertes.map((a) => `${a.label} ${a.valeur} ${a.unite}`).join(' · ')} dépasse
                {alertes.length > 1 ? 'nt les seuils définis' : ' le seuil défini'}. Ces alertes sont des aides à la vigilance et ne remplacent pas votre jugement clinique.
              </Text>
            </Card>
          ) : null}

          <SyncBanner label="🕒 Mesure horodatée : 14/10/2025 · 9 h 12 — saisie hors ligne, à synchroniser" />

          <Btn label="Enregistrer les constantes" onPress={() => router.back()} />
          <Btn label="Voir l'évolution dans l'historique" variant="ghost" onPress={() => router.push('/dossiers')} style={{ marginTop: spacing.s }} />
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s },
  backBtn: { minHeight: 40, minWidth: 56, paddingHorizontal: 0 },
  vital: { borderWidth: 1.5, borderRadius: 12, padding: 12 },
  vitalInput: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginTop: 6 },
  evaBtn: { flex: 1, height: 44, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
