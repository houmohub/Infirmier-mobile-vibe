import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { radius, spacing, touch, type } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeContext';
import { statusLabel, type VisitStatus } from '@/data/mock';

export function Screen({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      {children}
    </View>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.sectionHeader}>
      <Text style={[type.section, { color: colors.text }]}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction}>
          <Text style={[type.label, { color: colors.primary }]}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Card({ children, style, onPress }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  const { colors } = useTheme();
  const body = <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>{children}</View>;
  if (onPress) {
    return <Pressable onPress={onPress}>{body}</Pressable>;
  }
  return body;
}

export function CardTitle({ children, color }: { children: React.ReactNode; color?: string }) {
  const { colors } = useTheme();
  return (
    <Text style={[type.label, { color: color ?? colors.text2, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: spacing.m }]}>
      {children}
    </Text>
  );
}

type BtnVariant = 'primary' | 'accent' | 'outline' | 'danger' | 'ghost';

export function Btn({
  label,
  onPress,
  variant = 'primary',
  style,
  disabled,
}: {
  label: string;
  onPress?: () => void;
  variant?: BtnVariant;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}) {
  const { colors } = useTheme();
  const bg: Record<BtnVariant, string | undefined> = {
    primary: colors.primary,
    accent: colors.accent,
    outline: colors.surface,
    danger: colors.danger,
    ghost: undefined,
  };
  const fg: Record<BtnVariant, string> = {
    primary: '#FFFFFF',
    accent: '#FFFFFF',
    outline: colors.primary,
    danger: '#FFFFFF',
    ghost: colors.text2,
  };
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg[variant], borderWidth: variant === 'outline' ? 1.5 : 0, borderColor: colors.border },
        variant === 'ghost' && { minHeight: 44 },
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      <Text style={[type.bodyStrong, { color: fg[variant], fontSize: 15 }]}>{label}</Text>
    </Pressable>
  );
}

type ChipTone = 'blue' | 'teal' | 'green' | 'red' | 'amber' | 'gray';

export function Chip({ label, tone = 'gray', dot, style, onPress }: { label: string; tone?: ChipTone; dot?: boolean; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  const { colors } = useTheme();
  const map: Record<ChipTone, { bg: string; fg: string; dot: string }> = {
    blue: { bg: colors.primarySoft, fg: colors.primary, dot: colors.primary },
    teal: { bg: colors.accentSoft, fg: colors.accent, dot: colors.accent },
    green: { bg: colors.successSoft, fg: colors.success, dot: colors.success },
    red: { bg: colors.dangerSoft, fg: colors.danger, dot: colors.danger },
    amber: { bg: colors.warningSoft, fg: colors.warning, dot: colors.warning },
    gray: { bg: colors.border, fg: colors.text2, dot: colors.text2 },
  };
  const c = map[tone];
  const content = (
    <>
      {dot ? <View style={[styles.chipDot, { backgroundColor: c.dot }]} /> : null}
      <Text style={[type.label, { color: c.fg }]}>{label}</Text>
    </>
  );
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={[styles.chip, { backgroundColor: c.bg }, style]}>
        {content}
      </Pressable>
    );
  }
  return (
    <View style={[styles.chip, { backgroundColor: c.bg }, style]}>
      {content}
    </View>
  );
}

export function VisitStatusChip({ statut }: { statut: VisitStatus }) {
  const tone: Record<VisitStatus, ChipTone> = {
    prevue: 'blue',
    en_cours: 'teal',
    terminee: 'green',
    non_realisee: 'red',
    annulee: 'red',
  };
  return <Chip label={statusLabel[statut]} tone={tone[statut]} dot={statut !== 'prevue' && statut !== 'en_cours'} />;
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  error,
  hint,
  suffix,
  keyboardType,
  editable = true,
}: {
  label: string;
  value?: string;
  onChangeText?: (t: string) => void;
  placeholder?: string;
  multiline?: boolean;
  error?: string;
  hint?: string;
  suffix?: string;
  keyboardType?: 'default' | 'numeric' | 'decimal-pad';
  editable?: boolean;
}) {
  const { colors } = useTheme();
  const inputStyle: StyleProp<TextStyle> = [
    styles.input,
    { backgroundColor: colors.surface, borderColor: error ? colors.danger : colors.border, color: colors.text },
  ];
  return (
    <View style={styles.field}>
      <Text style={[type.label, { color: colors.text2, marginBottom: 6 }]}>{label}</Text>
      {suffix ? (
        <View style={[styles.affixWrap, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <TextInput
            style={[inputStyle, { borderWidth: 0, flex: 1 }]}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            editable={editable}
          />
          <Text style={[type.label, { color: colors.text3, paddingHorizontal: 12 }]}>{suffix}</Text>
        </View>
      ) : (
        <TextInput
          style={inputStyle}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.text3}
          multiline={multiline}
          keyboardType={keyboardType}
          editable={editable}
        />
      )}
      {hint && !error ? <Text style={[type.caption, { color: colors.text3, marginTop: 5 }]}>{hint}</Text> : null}
      {error ? <Text style={[type.label, { color: colors.danger, marginTop: 5 }]}>⚠ {error}</Text> : null}
    </View>
  );
}

export function SyncBanner({ label, tone = 'warning' }: { label: string; tone?: 'warning' | 'blue' }) {
  const { colors } = useTheme();
  const bg = tone === 'warning' ? colors.warningSoft : colors.primarySoft;
  const fg = tone === 'warning' ? colors.warning : colors.primary;
  return (
    <View style={[styles.banner, { backgroundColor: bg }]}>
      <Text style={[type.label, { color: fg, flex: 1 }]}>{label}</Text>
    </View>
  );
}

export function EmptyState({ icon, title, text, actionLabel, onAction }: { icon: string; title: string; text: string; actionLabel?: string; onAction?: () => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.empty}>
      <View style={[styles.emptyIcon, { backgroundColor: colors.primarySoft }]}>
        <Text style={{ fontSize: 26 }}>{icon}</Text>
      </View>
      <Text style={[type.cardTitle, { color: colors.text, fontSize: 16 }]}>{title}</Text>
      <Text style={[type.body, { color: colors.text2, textAlign: 'center', marginVertical: 6 }]}>{text}</Text>
      {actionLabel ? <Btn label={actionLabel} onPress={onAction} style={styles.emptyBtn} /> : null}
    </View>
  );
}

export function SkeletonRow() {
  const { colors } = useTheme();
  return (
    <View style={styles.skRow}>
      <View style={[styles.skCircle, { backgroundColor: colors.border }]} />
      <View style={{ flex: 1 }}>
        <View style={[styles.skLine, { backgroundColor: colors.border, width: '60%' }]} />
        <View style={[styles.skLine, { backgroundColor: colors.border, width: '40%' }]} />
      </View>
    </View>
  );
}

export function Loading({ label = 'Chargement…' }: { label?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.loading}>
      <ActivityIndicator color={colors.primary} />
      <Text style={[type.label, { color: colors.text2 }]}>{label}</Text>
    </View>
  );
}

export function Avatar({ initials, teal, size = 46 }: { initials: string; teal?: boolean; size?: number }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: teal ? colors.accentSoft : colors.primarySoft,
        },
      ]}
    >
      <Text style={{ color: teal ? colors.accent : colors.primary, fontWeight: '800', fontSize: size * 0.32 }}>{initials}</Text>
    </View>
  );
}

export function TimelineItem({
  time,
  title,
  subtitle,
  right,
  barTone,
  onPress,
}: {
  time: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  barTone?: 'default' | 'done' | 'missed' | 'progress';
  onPress?: () => void;
}) {
  const { colors } = useTheme();
  const barColor =
    barTone === 'done' ? colors.success : barTone === 'missed' ? colors.danger : barTone === 'progress' ? colors.accent : colors.primarySoft;
  const body = (
    <View style={styles.tlItem}>
      <Text style={[type.bodyStrong, { color: colors.primary, width: 52 }]}>{time}</Text>
      <View style={[styles.tlBar, { backgroundColor: barColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[type.bodyStrong, { color: colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[type.caption, { color: colors.text2, marginTop: 2 }]}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
  if (onPress) return <Pressable onPress={onPress}>{body}</Pressable>;
  return body;
}

export function Switch({ value, onChange }: { value: boolean; onChange?: (v: boolean) => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => onChange?.(!value)}
      style={[styles.switch, { backgroundColor: value ? colors.success : colors.border }]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
    >
      <View style={[styles.switchKnob, { left: value ? 21 : 3 }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    marginBottom: spacing.m,
  },
  card: {
    borderWidth: 1,
    borderRadius: radius.l,
    padding: spacing.l,
    marginBottom: spacing.m,
  },
  btn: {
    minHeight: touch.minHeight,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 26,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  chipDot: { width: 7, height: 7, borderRadius: 4 },
  field: { marginBottom: spacing.l },
  input: {
    minHeight: 50,
    borderWidth: 1.5,
    borderRadius: radius.m,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  affixWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: radius.m, overflow: 'hidden' },
  banner: { borderRadius: 10, paddingVertical: 9, paddingHorizontal: 14, marginBottom: spacing.m },
  empty: { alignItems: 'center', padding: spacing.xxxl },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyBtn: { width: 'auto', paddingHorizontal: spacing.xl },
  skRow: { flexDirection: 'row', gap: spacing.m, alignItems: 'center', marginBottom: spacing.l },
  skCircle: { width: 46, height: 46, borderRadius: 23 },
  skLine: { height: 12, borderRadius: 6, marginBottom: 8 },
  loading: { flexDirection: 'row', gap: spacing.m, alignItems: 'center', justifyContent: 'center', padding: spacing.xxl },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  tlItem: { flexDirection: 'row', gap: spacing.m, paddingVertical: spacing.m, alignItems: 'flex-start' },
  tlBar: { width: 4, borderRadius: 4, minHeight: 36 },
  switch: { width: 46, height: 28, borderRadius: 999, justifyContent: 'center' },
  switchKnob: { position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFFFFF' },
});
