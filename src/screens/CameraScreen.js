import { Feather } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import { showAlert } from '../dialog';
import { IconButton, PrimaryButton } from '../components/ui';
import { colors, sizes, type } from '../theme';

export default function CameraScreen({ navigation }) {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [torch, setTorch] = useState(false);
  const [sending, setSending] = useState(false);

  async function send(uri, source) {
    setSending(true);
    try {
      const photo = await api.uploadPhoto(uri, source);
      navigation.replace('PhotoResult', { photoId: photo.id, photo });
    } catch (error) {
      setSending(false);
      showAlert('Não foi possível analisar a foto', error.message);
    }
  }

  async function takePicture() {
    if (!cameraRef.current || sending) return;
    const picture = await cameraRef.current.takePictureAsync({ quality: 0.7 });
    send(picture.uri, 'camera');
  }

  async function pickFromGallery() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) send(result.assets[0].uri, 'galeria');
  }

  if (sending) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={colors.greenLight} />
        <Text style={styles.sendingTitle}>Analisando com IA...</Text>
        <Text style={styles.sendingText}>Estamos identificando o alimento e buscando receitas.</Text>
      </View>
    );
  }

  const hasPermission = permission?.granted;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {hasPermission && (
        <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing={facing} enableTorch={torch} />
      )}

      <SafeAreaView style={styles.overlay}>
        <View style={styles.top}>
          <IconButton
            icon="x"
            label="Fechar câmera"
            size={sizes.touchTarget}
            color={colors.white}
            background={OVERLAY}
            onPress={() => navigation.goBack()}
          />
          <Text style={styles.title}>Fotografar</Text>
          {Platform.OS !== 'web' && (
            <IconButton
              icon={torch ? 'zap' : 'zap-off'}
              label={torch ? 'Desligar lanterna' : 'Ligar lanterna'}
              size={sizes.touchTarget}
              color={colors.white}
              background={OVERLAY}
              onPress={() => setTorch((value) => !value)}
            />
          )}
        </View>

        {hasPermission ? (
          <View style={styles.frame} pointerEvents="none">
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
        ) : (
          <View style={styles.permission}>
            <Text style={styles.permissionText}>
              Precisamos da sua permissão para usar a câmera. Você também pode escolher uma foto da galeria.
            </Text>
            <PrimaryButton title="Permitir câmera" color={colors.greenDark} onPress={requestPermission} />
          </View>
        )}

        <View style={styles.bottom}>
          <View style={styles.action}>
            <Pressable
              style={({ pressed }) => [styles.gallery, pressed && styles.pressed]}
              onPress={pickFromGallery}
              accessibilityRole="button"
              accessibilityLabel="Escolher da galeria"
            >
              <Feather name="image" size={sizes.icon} color={colors.dark} />
            </Pressable>
            <Text style={styles.actionLabel}>Galeria</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.shutter, pressed && styles.pressed]}
            onPress={takePicture}
            disabled={!hasPermission}
            accessibilityRole="button"
            accessibilityLabel="Tirar foto"
          >
            <View style={styles.shutterInner} />
          </Pressable>
          <View style={styles.action}>
            <Pressable
              style={({ pressed }) => [styles.flip, pressed && styles.pressed]}
              onPress={() => setFacing((value) => (value === 'back' ? 'front' : 'back'))}
              accessibilityRole="button"
              accessibilityLabel="Virar câmera"
            >
              <Feather name="refresh-cw" size={sizes.icon} color={colors.white} />
            </Pressable>
            <Text style={styles.actionLabel}>Virar</Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const CORNER = 72;
const OVERLAY = 'rgba(60,60,60,0.85)';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  center: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  overlay: { flex: 1, justifyContent: 'space-between' },
  top: {
    height: sizes.topAppBar,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: sizes.margin,
    marginTop: 8,
  },
  title: { ...type.titleLarge, color: colors.white, flex: 1 },
  frame: { alignSelf: 'center', width: '82%', maxWidth: 520, aspectRatio: 1.05 },
  corner: { position: 'absolute', width: CORNER, height: CORNER, borderColor: colors.greenLight },
  topLeft: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 4 },
  topRight: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 4 },
  bottomLeft: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 4 },
  bottomRight: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 4 },
  permission: { paddingHorizontal: 32, gap: 20, width: '100%', maxWidth: 520, alignSelf: 'center' },
  permissionText: { ...type.bodyLarge, color: colors.white, textAlign: 'center' },
  bottom: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  action: { alignItems: 'center', gap: 8, width: 64 },
  actionLabel: { ...type.labelMedium, color: colors.white },
  gallery: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#E9E2D2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flip: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: OVERLAY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.75 },
  shutter: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  shutterInner: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.red },
  sendingTitle: { ...type.titleLarge, color: colors.white, marginTop: 24 },
  sendingText: { ...type.bodyLarge, color: colors.onDarkSecondary, textAlign: 'center', marginTop: 12 },
});
