import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Btn, Card, Screen, Switch } from '@/components/ui';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, type } from '@/theme/tokens';

function SettingItem({
  icon,
  title,
  subtitle,
  value,
  switchOn,
  onSwitch,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  value?: string;
  switchOn?: boolean;
  onSwitch?: (v: boolean) => void;
  onPress?: () => void;
}) {
  const { colors } = useTheme();
  const body = (
    <>
      <View style={[styles.siIcon, { backgroundColor: colors.primarySoft }]}>
        <Ionicons name={icon} size={16} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[type.bodyStrong, { color: colors.text, fontWeight: '600', fontSize: 15 }]}>{title}</Text>
        <Text style={[type.caption, { color: colors.text2 }]}>{subtitle}</Text>
      </View>
      {value ? <Text style={[type.label, { color: colors.text2 }]}>{value}</Text> : null}
      {onSwitch ? <Switch value={switchOn ?? false} onChange={onSwitch} /> : null}
    </>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={[styles.item, { borderBottomColor: colors.border }]}>
        {body}
      </Pressable>
    );
  }
  return <View style={[styles.item, { borderBottomColor: colors.border }]}>{body}</View>;
}

export default function Parametres() {
  const { colors, mode, toggle } = useTheme();
  const [biometrie, setBiometrie] = React.useState(true);
  const [notifications, setNotifications] = React.useState(true);
  const [synchro, setSynchro] = React.useState(true);

  return (
    <Screen>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={styles.appbar}>
          <Btn label="←" variant="outline" onPress={() => router.back()} style={styles.backBtn} />
          <Text style={[type.section, { flex: 1, color: colors.text, fontSize: 16 }]}>Paramètres</Text>
        </View>

        <ScrollView contentContainerStyle={{ padding: spacing.l, paddingBottom: spacing.xxxl }}>
          <Card>
            <View style={styles.row}>
              <Avatar initials="MD" teal size={54} />
              <View style={{ flex: 1 }}>
                <Text style={[type.cardTitle, { color: colors.text, fontSize: 16 }]}>Marc Dupont</Text>
                <Text style={[type.caption, { color: colors.text2 }]}>Infirmier DE · n° ADELI 69 12 3456 7</Text>
                <Text style={[type.caption, { color: colors.text2 }]}>m.dupont@cab-infirmier.fr</Text>
              </View>
            </View>
          </Card>

          <Card style={{ marginTop: spacing.m, paddingVertical: 0, paddingHorizontal: 0, overflow: 'hidden' }}>
            <SettingItem icon="lock-closed" title="Sécurité" subtitle="Verrou biométrique, déconnexion auto 5 min" switchOn={biometrie} onSwitch={setBiometrie} />
            <SettingItem icon="moon" title="Mode sombre" subtitle="Affichage confort en faible luminosité" switchOn={mode === 'dark'} onSwitch={() => toggle()} />
            <SettingItem icon="text" title="Taille du texte" subtitle="Accessibilité · lisibilité terrain" value="Confortable" onPress={() => undefined} />
          </Card>

          <Card style={{ marginTop: spacing.m, paddingVertical: 0, paddingHorizontal: 0, overflow: 'hidden' }}>
            <SettingItem icon="notifications" title="Notifications" subtitle="Rappels de visites 15 min avant" switchOn={notifications} onSwitch={setNotifications} />
            <SettingItem icon="sync" title="Synchronisation" subtitle="Supabase · dès retour du réseau" switchOn={synchro} onSwitch={setSynchro} />
            <SettingItem icon="server" title="Stockage hors ligne" subtitle="SQLite chiffré · dernière synchro 8h02" onPress={() => undefined} />
          </Card>

          <Card style={{ marginTop: spacing.m, paddingVertical: 0, paddingHorizontal: 0, overflow: 'hidden' }}>
            <SettingItem icon="share-social" title="Gestion des données" subtitle="Export, sauvegarde, suppression" onPress={() => undefined} />
            <SettingItem icon="shield-checkmark" title="Confidentialité & traçabilité" subtitle="Journal d'accès aux dossiers" onPress={() => undefined} />
            <SettingItem icon="help-circle" title="Aide & mentions légales" subtitle="Version 0.1.0 (MVP)" onPress={() => undefined} />
          </Card>

          <Btn label="Se déconnecter" variant="danger" onPress={() => router.replace('/connexion')} style={{ marginTop: spacing.xl }} />
        </ScrollView>
      </SafeAreaView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  appbar: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingHorizontal: spacing.l, paddingTop: spacing.l, paddingBottom: spacing.s },
  backBtn: { minHeight: 40, minWidth: 56, paddingHorizontal: 0 },
  row: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.m, paddingVertical: 14, paddingHorizontal: spacing.l, borderBottomWidth: 1 },
  siIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
