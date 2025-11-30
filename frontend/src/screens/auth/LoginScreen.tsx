import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { TextInput } from '../../components/TextInput';
import { Button } from '../../components/Button';
import { authAPI } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';

export function LoginScreen() {
  const router = useRouter();
  const { setUser, setToken } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!email.includes('@')) newErrors.email = 'Email inválido';
    if (password.length < 6) newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const response = await authAPI.login({ email, password });
      setUser(response.user);
      setToken(response.token);
      router.replace('/(tabs)/home');
    } catch (error: any) {
      Alert.alert('Erro', error.response?.data?.error || 'Falha ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>PortoPro</Text>
        <Text style={styles.subtitle}>Login</Text>
      </View>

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

      <Button
        title={isLoading ? 'Carregando...' : 'Fazer Login'}
        onPress={handleLogin}
        disabled={isLoading}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Não tem conta? </Text>
        <Button
          title="Criar conta"
          variant="outline"
          onPress={() => router.push('/(auth)/signup')}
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
