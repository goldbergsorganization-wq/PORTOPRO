import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Trash2, AlertCircle } from 'lucide-react-native';
import { certificatesAPI, Certificate } from '../../api/certificates';
import { CertificateStatusBadge } from '../../components/CertificateStatusBadge';

export function CertificatesScreen() {
  const router = useRouter();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      setIsLoading(true);
      const data = await certificatesAPI.getCertificates();
      setCertificates(data);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao carregar certificados');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadCertificates();
    setRefreshing(false);
  };

  const handleDelete = async (certificateId: string) => {
    Alert.alert('Confirmar', 'Deseja deletar este certificado?', [
      {
        text: 'Cancelar',
        onPress: () => {},
      },
      {
        text: 'Deletar',
        onPress: async () => {
          try {
            await certificatesAPI.deleteCertificate(certificateId);
            setCertificates(certificates.filter((c) => c.id !== certificateId));
            Alert.alert('Sucesso', 'Certificado deletado');
          } catch (error) {
            Alert.alert('Erro', 'Falha ao deletar certificado');
          }
        },
      },
    ]);
  };

  const renderCertificateCard = ({ item }: { item: Certificate }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardContent}>
          <Text style={styles.certificateName}>{item.certificateName}</Text>
          <Text style={styles.issuer}>{item.issuer || 'Emissor não informado'}</Text>
        </View>
        <CertificateStatusBadge status={item.status as any} />
      </View>

      <View style={styles.cardDates}>
        {item.issueDate && (
          <Text style={styles.dateText}>
            Emitido: {new Date(item.issueDate).toLocaleDateString('pt-BR')}
          </Text>
        )}
        {item.expirationDate && (
          <Text style={[styles.dateText, item.status === 'expired' && styles.expiredDate]}>
            Vence: {new Date(item.expirationDate).toLocaleDateString('pt-BR')}
          </Text>
        )}
      </View>

      {item.certificateType && (
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{item.certificateType}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
      >
        <Trash2 size={18} color="#ff0000" />
      </TouchableOpacity>
    </View>
  );

  const expiringCertificates = certificates.filter((c) => c.status === 'expiring');
  const expiredCertificates = certificates.filter((c) => c.status === 'expired');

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
      <View style={styles.header}>
        <Text style={styles.title}>Meus Certificados</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/add-certificate')}
        >
          <Plus size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {expiringCertificates.length > 0 && (
        <View style={styles.alertContainer}>
          <AlertCircle size={20} color="#e65100" />
          <Text style={styles.alertText}>
            Você tem {expiringCertificates.length} certificado(s) vencendo em breve!
          </Text>
        </View>
      )}

      {certificates.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum certificado adicionado</Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push('/add-certificate')}
          >
            <Text style={styles.emptyButtonText}>Adicionar Certificado</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={certificates}
          renderItem={renderCertificateCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#0066cc',
    borderRadius: 8,
    padding: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff3e0',
    borderLeftWidth: 4,
    borderLeftColor: '#e65100',
    paddingHorizontal: 16,
    paddingVertical: 12,
    margin: 12,
    borderRadius: 8,
    alignItems: 'center',
    gap: 12,
  },
  alertText: {
    fontSize: 14,
    color: '#e65100',
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardContent: {
    flex: 1,
    marginRight: 12,
  },
  certificateName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  issuer: {
    fontSize: 14,
    color: '#0066cc',
    marginTop: 4,
  },
  cardDates: {
    gap: 4,
    marginVertical: 8,
  },
  dateText: {
    fontSize: 13,
    color: '#666',
  },
  expiredDate: {
    color: '#c62828',
    fontWeight: '600',
  },
  typeBadge: {
    backgroundColor: '#e8f0f8',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginVertical: 8,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0066cc',
  },
  deleteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginBottom: 16,
  },
  emptyButton: {
    backgroundColor: '#0066cc',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
