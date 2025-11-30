import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

export function Card({ title, description, icon, onPress, variant = 'primary' }: CardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, variant === 'secondary' && styles.cardSecondary]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>{icon}</View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0066cc',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardSecondary: {
    backgroundColor: '#e8f0f8',
  },
  iconContainer: {
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cardSecondary: {
    color: '#0066cc',
  },
  description: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
});
