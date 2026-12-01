import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useAuth } from '../auth';
import { showAlert } from '../dialog';
import AuthLayout from '../components/AuthLayout';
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
      showAlert('Atenção', 'Preencha usuário e senha.');
      return;
    }
    setLoading(true);
    try {
      await signIn(username.trim(), password);
    } catch (error) {
      showAlert('Não foi possível entrar', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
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
        <TextField
          label="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          onSubmitEditing={handleLogin}
        />
      </View>

      <TextButton
        title="Esqueci minha senha"
        style={styles.forgot}
        onPress={() => showAlert('Esqueci minha senha', 'Para recuperar a senha, procure o administrador do sistema.')}
      />

      <PrimaryButton title="Entrar" onPress={handleLogin} loading={loading} style={styles.mainButton} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Não tem conta?</Text>
        <TextButton title="Criar conta" color={colors.orangeDark} onPress={() => navigation.navigate('Register')} />
      </View>
    </AuthLayout>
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
