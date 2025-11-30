import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { TextInput } from '../../components/TextInput';
import { Button } from '../../components/Button';
import { authAPI } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';

export function SignupScreen() {
  const router = useRouter();
  const { setUser, setToken } = useAuthStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    const newErrors: any = {};
    if (fullName.length < 3) newErrors.fullName = 'Nome deve ter pelo menos 3 caracteres';
    if (!email.includes('@')) newErrors.email = 'Email inválido';
    if (password.length < 6) newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Senhas não conferem';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const response = await authAPI.signup({ fullName, email, password });
      setUser(response.user);
      setToken(response.token);
      router.replace('/(tabs)/home');
    } catch (error: any) {
      Alert.alert('Erro', error.response?.data?.error || 'Falha ao criar conta');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>PortoPro</Text>
        <Text style={styles.subtitle}>Criar Conta</Text>
      </View>

      <TextInput
        label="Nome Completo"
        placeholder="Seu nome"
        value={fullName}
        onChangeText={setFullName}
        error={errors.fullName}
      />

      <TextInput
        label="Email"
        placeholder="seu@email.com"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
      />

      <TextInput
        label="Senha"
        placeholder="••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={errors.password}
      />

      <TextInput
        label="Confirmar Senha"
        placeholder="••••••"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        error={errors.confirmPassword}
      />

      <Button
        title={isLoading ? 'Carregando...' : 'Criar Conta'}
        onPress={handleSignup}
        disabled={isLoading}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Já tem conta? </Text>
        <Button
          title="Fazer Login"
          variant="outline"
          onPress={() => router.push('/(auth)/login')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0066cc',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
});
