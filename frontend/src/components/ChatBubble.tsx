import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ChatBubbleProps {
  message: string;
  isUserMessage: boolean;
}

export function ChatBubble({ message, isUserMessage }: ChatBubbleProps) {
  return (
    <View style={[styles.container, isUserMessage ? styles.userContainer : styles.aiContainer]}>
      <View
        style={[
          styles.bubble,
          isUserMessage ? styles.userBubble : styles.aiBubble,
        ]}
      >
        <Text
          style={[
            styles.text,
            isUserMessage ? styles.userText : styles.aiText,
          ]}
        >
          {message}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  userContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: 8,
  },
  aiContainer: {
    alignItems: 'flex-start',
    paddingHorizontal: 8,
  },
  bubble: {
    maxWidth: '85%',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  userBubble: {
    backgroundColor: '#0066cc',
  },
  aiBubble: {
    backgroundColor: '#e0e0e0',
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  userText: {
    color: '#fff',
  },
  aiText: {
    color: '#333',
  },
});
