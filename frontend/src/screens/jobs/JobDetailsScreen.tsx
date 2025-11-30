import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MapPin, Briefcase, DollarSign, ArrowLeft } from 'lucide-react-native';
import { jobsAPI } from '../../api/jobs';
import { Button } from '../../components/Button';

interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  salary?: number;
  city: string;
  state: string;
  requirements: string[];
  employmentType: string;
  experienceLevel: string;
  applied?: boolean;
}

export function JobDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (id) {
      loadJobDetails();
    }
  }, [id]);

  const loadJobDetails = async () => {
    try {
      setIsLoading(true);
      const jobData = await jobsAPI.getJobDetails(id);
      setJob(jobData);
      setApplied(jobData.applied || false);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao carregar detalhes da vaga');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = async () => {
    if (!id) return;

    try {
      setIsApplying(true);
      await jobsAPI.applyToJob(id);
      setApplied(true);
      Alert.alert('Sucesso', 'Candidatura enviada com sucesso!');
    } catch (error: any) {
      Alert.alert('Erro', error.response?.data?.error || 'Falha ao enviar candidatura');
    } finally {
      setIsApplying(false);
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

  if (!job) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Vaga não encontrada</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>{job.title}</Text>
            <Text style={styles.company}>{job.company}</Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
          {job.salary && (
            <View style={styles.infoCard}>
              <DollarSign size={20} color="#0066cc" />
              <Text style={styles.infoLabel}>Salário</Text>
              <Text style={styles.infoValue}>R$ {(job.salary / 1000).toFixed(1)}k</Text>
            </View>
          )}

          <View style={styles.infoCard}>
            <MapPin size={20} color="#0066cc" />
            <Text style={styles.infoLabel}>Local</Text>
            <Text style={styles.infoValue}>
              {job.city}, {job.state}
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Briefcase size={20} color="#0066cc" />
            <Text style={styles.infoLabel}>Tipo</Text>
            <Text style={styles.infoValue}>{job.employmentType}</Text>
          </View>

          <View style={styles.infoCard}>
            <Briefcase size={20} color="#0066cc" />
            <Text style={styles.infoLabel}>Nível</Text>
            <Text style={styles.infoValue}>{job.experienceLevel}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{job.description}</Text>
        </View>

        {job.requirements && job.requirements.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Requisitos</Text>
            {job.requirements.map((req, index) => (
              <Text key={index} style={styles.requirement}>
                • {req}
              </Text>
            ))}
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title={applied ? 'Já Candidatado' : 'Enviar Candidatura'}
            onPress={handleApply}
            disabled={applied || isApplying}
          />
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
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#999',
  },
  header: {
    backgroundColor: '#0066cc',
    padding: 16,
    paddingBottom: 20,
  },
  headerContent: {
    marginTop: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  company: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 12,
  },
  infoCard: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 2,
  },
  section: {
    padding: 16,
    backgroundColor: '#fff',
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  requirement: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
    lineHeight: 20,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
