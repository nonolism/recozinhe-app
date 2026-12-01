import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../auth';
import Logo from '../components/Logo';
import TextField from '../components/TextField';
import { PrimaryButton, TextButton } from '../components/ui';
import { colors, type } from '../theme';

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!username || !password) {
      Alert.alert('Atenção', 'Preencha usuário e senha.');
      return;
    }
    setLoading(true);
    try {
      await signIn(username.trim(), password);
    } catch (error) {
      Alert.alert('Não foi possível entrar', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Logo size={64} />
            <Text style={styles.title}>Bem-vindo de volta</Text>
            <Text style={styles.subtitle}>Entre para continuar salvando comida e reduzindo desperdício.</Text>
          </View>

          <View style={styles.fields}>
            <TextField
              label="Usuário"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TextField label="Senha" value={password} onChangeText={setPassword} secureTextEntry />
          </View>

          <TextButton
            title="Esqueci minha senha"
            style={styles.forgot}
            onPress={() =>
              Alert.alert('Esqueci minha senha', 'Para recuperar a senha, procure o administrador do sistema.')
            }
          />

          <PrimaryButton title="Entrar" onPress={handleLogin} loading={loading} style={styles.mainButton} />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Não tem conta?</Text>
            <TextButton title="Criar conta" color={colors.orangeDark} onPress={() => navigation.navigate('Register')} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export const authStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { ...type.headlineMedium, color: colors.dark, marginTop: 24 },
  subtitle: { ...type.bodyLarge, color: colors.textSecondary, textAlign: 'center', marginTop: 12 },
  fields: { gap: 16 },
  forgot: { alignSelf: 'flex-end', marginTop: 4 },
  mainButton: { marginTop: 20 },
  footer: { marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  footerText: { ...type.bodyMedium, color: colors.textSecondary },
});

const styles = authStyles;
