import { useCallback, useEffect, useState } from 'react';
import { Alert, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, type } from './theme';

let showRef = null;


export function showAlert(title, message, buttons) {
  if (Platform.OS !== 'web') {
    Alert.alert(title, message, buttons);
    return;
  }
  if (showRef) showRef({ title, message, buttons: buttons?.length ? buttons : [{ text: 'OK' }] });
  else window.alert([title, message].filter(Boolean).join('\n\n'));
}

export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState(null);

  useEffect(() => {
    showRef = setDialog;
    return () => {
      showRef = null;
    };
  }, []);

  const close = useCallback(
    (button) => {
      setDialog(null);
      button?.onPress?.();
    },
    [setDialog],
  );

  const cancel = dialog?.buttons.find((b) => b.style === 'cancel');

  return (
    <>
      {children}
      <Modal transparent visible={!!dialog} animationType="fade" onRequestClose={() => close(cancel)}>
        <Pressable style={styles.scrim} onPress={() => close(cancel)} accessibilityLabel="Fechar">
          <Pressable style={styles.dialog} accessibilityRole="alert" onPress={() => {}}>
            {!!dialog?.title && <Text style={styles.title}>{dialog.title}</Text>}
            {!!dialog?.message && <Text style={styles.message}>{dialog.message}</Text>}
            <View style={styles.actions}>
              {dialog?.buttons.map((button, index) => (
                <Pressable
                  key={index}
                  onPress={() => close(button)}
                  accessibilityRole="button"
                  style={({ pressed, hovered }) => [styles.action, (pressed || hovered) && styles.actionHover]}
                >
                  <Text style={[styles.actionText, button.style === 'destructive' && { color: colors.orangeDark }]}>
                    {button.text}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  dialog: {
    minWidth: 280,
    maxWidth: 560,
    width: '100%',
    backgroundColor: colors.background,
    borderRadius: 28,
    padding: 24,
    cursor: 'auto',
  },
  title: { ...type.headlineSmall, color: colors.dark },
  message: { ...type.bodyMedium, color: colors.textSecondary, marginTop: 16 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 24 },
  action: { height: 40, paddingHorizontal: 12, borderRadius: 20, justifyContent: 'center' },
  actionHover: { backgroundColor: 'rgba(74, 102, 54, 0.1)' },
  actionText: { ...type.labelLarge, color: colors.greenDark },
});
