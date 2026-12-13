import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Btn, Field, Screen } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';

export default function Connexion() {
  const { colors } = useTheme();
  const [identifiant, setIdentifiant] = React.useState('m.dupont@cab-infirmier.fr');
  const [motDePasse, setMotDePasse] = React.useState('');

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
            <View style={[styles.hero, { backgroundColor: colors.primaryDark }]}>
              <View style={styles.logo}>
                <Text style={{ color: '#FFFFFF', fontSize: 34, fontWeight: '800' }}>✚</Text>
              </View>
              <Text style={[type.screen, { color: '#FFFFFF', fontSize: 24 }]}>Infirmier Mobile</Text>
              <Text style={[type.label, { color: 'rgba(255,255,255,.85)', marginTop: 6 }]}>Soins polyvalents à domicile</Text>
            </View>

            <View style={{ padding: spacing.xxl }}>
              <Text style={[type.section, { color: colors.text, marginBottom: spacing.xl }]}>Connexion</Text>
              <Field label="Identifiant ou adresse e-mail" value={identifiant} onChangeText={setIdentifiant} placeholder="infirmier@exemple.fr" />
              <Field
                label="Mot de passe"
                value={motDePasse}
                onChangeText={setMotDePasse}
                placeholder="••••••••"
                hint="8 caractères minimum. Données de santé : accès chiffré."
              />
              <Text
                style={[type.label, { color: colors.primary, textAlign: 'right', marginTop: -spacing.m, marginBottom: spacing.l }]}
                onPress={() => router.replace('/connexion')}
              >
                Mot de passe oublié ?
              </Text>
              <Btn label="Se connecter" onPress={() => router.replace('/(tabs)')} />
              <View style={[styles.secure, { backgroundColor: colors.primarySoft }]}>
                <Text style={[type.caption, { color: colors.primary, fontWeight: '700', textAlign: 'center' }]}>
                  🔒 Connexion chiffrée · conformité confidentialité des données de santé
                </Text>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { borderBottomLeftRadius: 32, borderBottomRightRadius: 32, alignItems: 'center', paddingTop: 72, paddingBottom: 44 },
  logo: { width: 84, height: 84, borderRadius: 24, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  secure: { borderRadius: 10, padding: 10, marginTop: spacing.xl },
});
