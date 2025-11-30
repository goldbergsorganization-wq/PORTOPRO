import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { TextInput } from '../../components/TextInput';
import { Button } from '../../components/Button';
import { resumeAPI } from '../../api/resume';
import { useAuthStore } from '../../store/authStore';

export function ResumeGeneratorScreen() {
  const { user } = useAuthStore();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || '');
  const [state, setState] = useState(user?.state || '');
  const [summary, setSummary] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [education, setEducation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateResume = async () => {
    if (!fullName || !email || !phone || !city || !state) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios');
      return;
    }

    try {
      setIsGenerating(true);
      const skillsArray = skills
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);

      const response = await resumeAPI.generateResume({
        fullName,
        email,
        phone,
        city,
        state,
        summary,
        skills: skillsArray,
        experience,
        education,
      });

      Alert.alert('Sucesso', 'Currículo gerado com sucesso!', [
        {
          text: 'Download PDF',
          onPress: () => {
            // Handle PDF download
            console.log('Download:', response.generatedResume);
          },
        },
        { text: 'OK' },
      ]);
    } catch (error: any) {
      Alert.alert('Erro', error.response?.data?.error || 'Falha ao gerar currículo');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Gerar Currículo com IA</Text>
          <Text style={styles.subtitle}>
            Preencha seus dados e deixe a IA criar seu currículo profissional
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dados Pessoais</Text>

          <TextInput
            label="Nome Completo"
            placeholder="Seu nome"
            value={fullName}
            onChangeText={setFullName}
          />

          <TextInput label="Email" placeholder="seu@email.com" value={email} onChangeText={setEmail} />

          <TextInput
            label="Telefone"
            placeholder="(11) 99999-9999"
            value={phone}
            onChangeText={setPhone}
          />

          <TextInput label="Cidade" placeholder="São Paulo" value={city} onChangeText={setCity} />

          <TextInput label="Estado" placeholder="SP" value={state} onChangeText={setState} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profissional</Text>

          <TextInput
            label="Resumo Profissional"
            placeholder="Descreva seu perfil e objetivos..."
            value={summary}
            onChangeText={setSummary}
          />

          <TextInput
            label="Habilidades (separadas por vírgula)"
            placeholder="Ex: Liderança, Operação de Empilhadeira, Segurança do Trabalho"
            value={skills}
            onChangeText={setSkills}
          />

          <TextInput
            label="Experiência"
            placeholder="Descreva suas experiências profissionais..."
            value={experience}
            onChangeText={setExperience}
          />

          <TextInput
            label="Educação"
            placeholder="Cursos, certificações, formação..."
            value={education}
            onChangeText={setEducation}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={isGenerating ? 'Gerando...' : 'Gerar Currículo com IA'}
            onPress={handleGenerateResume}
            disabled={isGenerating}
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
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  buttonContainer: {
    marginTop: 16,
  },
});
