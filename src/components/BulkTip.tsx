import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Palette, useTheme } from '@/theme';
import { t } from '@/i18n';
import { getSetting, setSetting } from '@/db';

type Props = { onMore: () => void };

// Подсказка над строкой добавления (пока строка пуста): что можно вводить списком, текстом или голосом.
// По умолчанию раскрыта; стрелка сворачивает её до одной строки, выбор запоминается.
export function BulkTip({ onMore }: Props) {
  const colors = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    getSetting<unknown>('tipCollapsed').then((v) => setCollapsed(v === true)).catch(() => undefined);
  }, []);

  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    setSetting('tipCollapsed', next).catch((e) => console.warn(e));
  };

  return (
    <View style={styles.box}>
      <View style={styles.textWrap}>
        {collapsed ? (
          <Text style={styles.short}>{t('tip.short')}</Text>
        ) : (
          <Text style={styles.text}>
            {t('tip.text')}{' '}
            <Text style={styles.link} onPress={onMore} accessibilityRole="link">{t('tip.more')}</Text>
          </Text>
        )}
      </View>
      <Pressable style={styles.chev} onPress={toggle} accessibilityRole="button" accessibilityLabel={collapsed ? t('tip.expand') : t('tip.collapse')}>
        <Ionicons name={collapsed ? 'chevron-up' : 'chevron-down'} size={20} color={colors.primaryStrong} />
      </Pressable>
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    box: { backgroundColor: colors.cardStrong, borderRadius: 16, paddingLeft: 14, paddingRight: 4, paddingVertical: 4, marginBottom: 8, minHeight: 48, flexDirection: 'row', alignItems: 'center' },
    textWrap: { flex: 1, paddingVertical: 6 },
    text: { color: colors.text, fontSize: 13, lineHeight: 18 },
    short: { color: colors.text, fontSize: 14, fontWeight: '600' },
    link: { color: colors.primaryStrong, fontWeight: '700' },
    chev: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  });
