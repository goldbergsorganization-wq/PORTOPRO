import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Camera, Upload, ArrowLeft } from 'lucide-react-native';
import { TextInput } from '../../components/TextInput';
import { Button } from '../../components/Button';
import { certificatesAPI } from '../../api/certificates';

export function AddCertificateScreen() {
  const router = useRouter();
  const [certificateName, setCertificateName] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [certificateType, setCertificateType] = useState('NR');
  const [isLoading, setIsLoading] = useState(false);
  const [showTypeModal, setShowTypeModal] = useState(false);

  const types = ['NR', 'Curso', 'Reciclagem', 'Certificação', 'Outro'];

  const handleAddCertificate = async () => {
    if (!certificateName) {
      Alert.alert('Erro', 'Nome do certificado é obrigatório');
      return;
    }

    try {
      setIsLoading(true);
      await certificatesAPI.addCertificate({
        certificateName,
        issuer,
        issueDate: issueDate || undefined,
        expirationDate: expirationDate || undefined,
        certificateType,
      });

      Alert.alert('Sucesso', 'Certificado adicionado com sucesso!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error: any) {
      Alert.alert('Erro', error.response?.data?.error || 'Falha ao adicionar certificado');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Adicionar Certificado</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.uploadSection}>
          <View style={styles.uploadCard}>
            <Camera size={48} color="#0066cc" />
            <Text style={styles.uploadTitle}>Tirar Foto</Text>
            <Text style={styles.uploadSubtitle}>Fotografar o certificado</Text>
          </View>

          <View style={styles.uploadCard}>
            <Upload size={48} color="#0066cc" />
            <Text style={styles.uploadTitle}>Upload</Text>
            <Text style={styles.uploadSubtitle}>Selecionar foto/PDF</Text>
          </View>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Informações do Certificado</Text>

          <TextInput
            label="Nome do Certificado"
            placeholder="Ex: NR-01, Curso de Segurança"
            value={certificateName}
            onChangeText={setCertificateName}
          />

          <TextInput label="Órgão Emissor" placeholder="ABNT, SENAI, etc" value={issuer} onChangeText={setIssuer} />

          <TextInput label="Data de Emissão" placeholder="DD/MM/YYYY" value={issueDate} onChangeText={setIssueDate} />

          <TextInput
            label="Data de Vencimento"
            placeholder="DD/MM/YYYY"
            value={expirationDate}
            onChangeText={setExpirationDate}
          />

          <View style={styles.typeContainer}>
            <Text style={styles.label}>Tipo de Certificado</Text>
            <TouchableOpacity
              style={styles.typeButton}
              onPress={() => setShowTypeModal(true)}
            >
              <Text style={styles.typeButtonText}>{certificateType}</Text>
            </TouchableOpacity>
          </View>

          <Modal transparent visible={showTypeModal} animationType="fade">
            <TouchableOpacity
              style={styles.modalOverlay}
              onPress={() => setShowTypeModal(false)}
            >
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Selecionar Tipo</Text>
                {types.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={styles.modalOption}
                    onPress={() => {
                      setCertificateType(type);
                      setShowTypeModal(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.modalOptionText,
                        certificateType === type && styles.modalOptionTextActive,
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>
          </Modal>

          <Button
            title={isLoading ? 'Adicionando...' : 'Adicionar Certificado'}
            onPress={handleAddCertificate}
            disabled={isLoading}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  uploadSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  uploadCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
  },
  uploadTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  uploadSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  typeContainer: {
    marginVertical: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  typeButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  typeButtonText: {
    fontSize: 16,
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '80%',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalOptionText: {
    fontSize: 14,
    color: '#666',
  },
  modalOptionTextActive: {
    color: '#0066cc',
    fontWeight: 'bold',
  },
});
