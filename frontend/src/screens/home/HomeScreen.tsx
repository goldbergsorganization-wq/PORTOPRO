import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Briefcase,
  FileText,
  Award,
  BookOpen,
  MessageCircle,
  Bell,
} from 'lucide-react-native';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { authAPI } from '../../api/auth';

export function HomeScreen() {
  const router = useRouter();
  const { user, setUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState(0);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await authAPI.getProfile();
      setUser(profile);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bem-vindo,</Text>
            <Text style={styles.userName}>{user?.fullName || 'Usuário'}</Text>
          </View>
          <View style={styles.notificationBadge}>
            <Bell size={24} color="#0066cc" />
            {notifications > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{notifications}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Main Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Principais Ações</Text>

          <Card
            title="Encontrar Vagas"
            description="Busque oportunidades de trabalho próximas"
            icon={<Briefcase size={28} color="#fff" />}
            onPress={() => router.push('/(tabs)/jobs')}
          />

          <Card
            title="Gerar Currículo"
            description="Crie seu currículo com IA em minutos"
            icon={<FileText size={28} color="#fff" />}
            onPress={() => router.push('/(tabs)/jobs')}
            variant="primary"
          />

          <Card
            title="Meus Certificados"
            description="Organize seus certificados e NRs"
            icon={<Award size={28} color="#fff" />}
            onPress={() => router.push('/(tabs)/certificates')}
          />

          <Card
            title="Cursos Recomendados"
            description="Aprimore suas habilidades profissionais"
            icon={<BookOpen size={28} color="#fff" />}
            onPress={() => router.push('/(tabs)/jobs')}
          />

          <Card
            title="Assistente IA"
            description="Tire dúvidas profissionais com IA"
            icon={<MessageCircle size={28} color="#fff" />}
            onPress={() => router.push('/(tabs)/chat')}
          />
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Seu Progresso</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Candidaturas</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Certificados</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Cursos</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066cc',
    marginTop: 4,
  },
  notificationBadge: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ff3333',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  statsSection: {
    marginTop: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066cc',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});
