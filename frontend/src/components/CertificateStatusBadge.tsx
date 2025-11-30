import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react-native';

interface CertificateStatusBadgeProps {
  status: 'valid' | 'expiring' | 'expired';
  size?: 'small' | 'medium';
}

export function CertificateStatusBadge({ status, size = 'medium' }: CertificateStatusBadgeProps) {
  const getStatusStyle = () => {
    switch (status) {
      case 'expired':
        return { backgroundColor: '#ffebee', color: '#c62828' };
      case 'expiring':
        return { backgroundColor: '#fff3e0', color: '#e65100' };
      case 'valid':
        return { backgroundColor: '#e8f5e9', color: '#2e7d32' };
      default:
        return { backgroundColor: '#f5f5f5', color: '#666' };
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'expired':
        return <AlertCircle size={16} color="#c62828" />;
      case 'expiring':
        return <Clock size={16} color="#e65100" />;
      case 'valid':
        return <CheckCircle size={16} color="#2e7d32" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'expired':
        return 'Expirado';
      case 'expiring':
        return 'Vencendo';
      case 'valid':
        return 'Válido';
    }
  };

  const statusStyle = getStatusStyle();

  return (
    <View style={[styles.badge, { backgroundColor: statusStyle.backgroundColor }]}>
      {getStatusIcon()}
      <Text style={[styles.text, { color: statusStyle.color }]}>{getStatusText()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
