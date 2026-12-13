import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Card, Chip, Screen } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { radius, spacing, type } from '@/theme/tokens';
import { patientLabel, patients } from '@/data/mock';

const FILTRES = ['Tous', 'Actifs', 'Archivés'] as const;

export default function PatientsList() {
  const { colors } = useTheme();
  const [filtre, setFiltre] = React.useState<(typeof FILTRES)[number]>('Tous');
  const [recherche, setRecherche] = React.useState('');

  const liste = patients.filter((p) => {
    if (filtre === 'Actifs' && !p.actif) return false;
    if (filtre === 'Archivés' && p.actif) return false;
    const q = recherche.trim().toLowerCase();
    if (!q) return true;
    return patientLabel(p).toLowerCase().includes(q) || p.telephone.includes(q);
  });

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Text style={[type.section, { flex: 1, color: colors.text }]}>Patients</Text>
          <Pressable onPress={() => router.push('/patients')} style={[styles.addBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}>
            <Ionicons name="add" size={18} color={colors.primary} />
            <Text style={[type.label, { color: colors.primary }]}>Ajouter</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: spacing.l }}>
          <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="search" size={17} color={colors.text3} />
            <TextInput
              style={{ flex: 1, color: colors.text, fontSize: 15 }}
              value={recherche}
              onChangeText={setRecherche}
              placeholder="Rechercher un patient (nom, téléphone…)"
              placeholderTextColor={colors.text3}
            />
            <Ionicons
              name="close"
              size={17}
              color={colors.text3}
              onPress={() => setRecherche('')}
              style={{ opacity: recherche ? 1 : 0 }}
            />
          </View>
          <View style={{ flexDirection: 'row', gap: spacing.s, marginTop: spacing.m }}>
            {FILTRES.map((f) => (
              <Chip
                key={f}
                label={`${f} · ${
                  f === 'Tous' ? patients.length : f === 'Actifs' ? patients.filter((p) => p.actif).length : patients.filter((p) => !p.actif).length
                }`}
                tone={filtre === f ? 'blue' : 'gray'}
                onPress={
                  filtre === f
                    ? undefined
                    : () => setFiltre(f)
                }
              />
            ))}
          </View>
        </View>

        <FlatList
          data={liste}
          keyExtractor={(p) => p.id}
          contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}
          renderItem={({ item }) => (
            <Card onPress={() => router.push(`/patient/${item.id}`)}>
              <View style={styles.row}>
                <Avatar initials={`${item.nom[0]}${item.prenom[0]}`} teal={!item.actif} />
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.s }}>
                    <Text style={[type.cardTitle, { color: colors.text }]}>{patientLabel(item)}</Text>
                    <Chip label={item.actif ? 'Active' : 'Archivé'} tone={item.actif ? 'green' : 'gray'} dot={item.actif} />
                  </View>
                  <Text style={[type.caption, { color: colors.text2, marginTop: 2 }]}>{item.telephone}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={[type.caption, { color: colors.text2, fontWeight: '600' }]}>Dernière visite</Text>
                  <Text style={[type.caption, { color: colors.text3 }]}>{item.derniereVisite}</Text>
                </View>
              </View>
            </Card>
          )}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', padding: spacing.xxxl }}>
              <Text style={[type.cardTitle, { color: colors.text }]}>Aucun patient trouvé</Text>
              <Text style={[type.body, { color: colors.text2, marginTop: 6, textAlign: 'center' }]}>
                Aucun résultat pour cette recherche. Vérifiez l'orthographe ou ajoutez un nouveau patient.
              </Text>
            </View>
          }
        />
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.m },
  addBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1, borderRadius: radius.m, paddingHorizontal: 12, minHeight: 40 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1.5, borderRadius: 14, minHeight: 48, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.m },
});
