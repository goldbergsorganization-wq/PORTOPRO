import { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Text } from 'react-native';
import { Briefcase, FileText } from 'lucide-react-native';
import { JobsListScreen } from '../../screens/jobs/JobsListScreen';
import { ResumeGeneratorScreen } from '../../screens/resume/ResumeGeneratorScreen';

export default function JobsScreen() {
  const [view, setView] = useState<'jobs' | 'resume'>('jobs');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, view === 'jobs' && styles.tabActive]}
          onPress={() => setView('jobs')}
        >
          <Briefcase size={20} color={view === 'jobs' ? '#0066cc' : '#999'} />
          <Text style={[styles.tabText, view === 'jobs' && styles.tabTextActive]}>Vagas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, view === 'resume' && styles.tabActive]}
          onPress={() => setView('resume')}
        >
          <FileText size={20} color={view === 'resume' ? '#0066cc' : '#999'} />
          <Text style={[styles.tabText, view === 'resume' && styles.tabTextActive]}>
            Currículo
          </Text>
        </TouchableOpacity>
      </View>

      {view === 'jobs' ? <JobsListScreen /> : <ResumeGeneratorScreen />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#0066cc',
  },
  tabText: {
    fontSize: 14,
    color: '#999',
  },
  tabTextActive: {
    color: '#0066cc',
    fontWeight: 'bold',
  },
});
