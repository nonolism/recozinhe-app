import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../auth';
import Logo from '../components/Logo';
import TextField from '../components/TextField';
import { PrimaryButton, TextButton } from '../components/ui';
import { colors } from '../theme';
import { authStyles as styles } from './LoginScreen';

export default function RegisterScreen({ navigation }) {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!name || !username || !password) {
      Alert.alert('Atenção', 'Preencha nome, usuário e senha.');
      return;
    }
    const [firstName, ...rest] = name.trim().split(' ');
    setLoading(true);
    try {
      await signUp({
        first_name: firstName,
        last_name: rest.join(' '),
        username: username.trim(),
        email: email.trim(),
        password,
      });
    } catch (error) {
      Alert.alert('Não foi possível criar a conta', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={[styles.header, { marginBottom: 28 }]}>
            <Logo size={56} />
            <Text style={[styles.title, { marginTop: 20 }]}>Criar conta</Text>
            <Text style={[styles.subtitle, { marginTop: 8 }]}>Comece a salvar comida e reduzir desperdício.</Text>
          </View>

          <View style={styles.fields}>
            <TextField label="Nome" value={name} onChangeText={setName} autoCapitalize="words" />
            <TextField
              label="Usuário"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TextField
              label="E-mail"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TextField
              label="Senha"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              supportingText="Use pelo menos 8 caracteres."
            />
          </View>

          <PrimaryButton title="Criar conta" onPress={handleRegister} loading={loading} style={{ marginTop: 24 }} />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem conta?</Text>
            <TextButton title="Entrar" color={colors.orangeDark} onPress={() => navigation.goBack()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
