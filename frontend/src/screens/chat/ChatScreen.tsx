import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Send, Loader } from 'lucide-react-native';
import { aiAPI, ChatMessage } from '../../api/ai';
import { ChatBubble } from '../../components/ChatBubble';

interface DisplayMessage extends ChatMessage {
  displayType: 'user' | 'ai';
}

export function ChatScreen() {
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    loadChatHistory();
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      setIsLoading(true);
      const history = await aiAPI.getChatHistory();
      const displayMessages: DisplayMessage[] = [];

      history.forEach((msg) => {
        displayMessages.push({ ...msg, displayType: 'user' });
        if (msg.response) {
          displayMessages.push({
            ...msg,
            message: msg.response,
            displayType: 'ai',
          });
        }
      });

      setMessages(displayMessages);
    } catch (error) {
      console.error('Error loading chat history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = inputText;
    setInputText('');

    // Add user message to UI
    const userDisplayMessage: DisplayMessage = {
      id: Date.now().toString(),
      message: userMessage,
      displayType: 'user',
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userDisplayMessage]);

    try {
      setIsSending(true);
      const response = await aiAPI.chat(userMessage);

      const aiDisplayMessage: DisplayMessage = {
        id: response.id + '-ai',
        message: response.response || 'Desculpe, não consegui processar sua mensagem.',
        displayType: 'ai',
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiDisplayMessage]);
    } catch (error: any) {
      Alert.alert('Erro', 'Falha ao enviar mensagem');
    } finally {
      setIsSending(false);
    }
  };

  const renderMessage = ({ item }: { item: DisplayMessage }) => (
    <ChatBubble message={item.message} isUserMessage={item.displayType === 'user'} />
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
          <Text style={styles.loadingText}>Carregando histórico...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Assistente PortoPro</Text>
          <Text style={styles.subtitle}>Tire suas dúvidas profissionais</Text>
        </View>

        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>Olá! Como posso ajudar?</Text>
            <Text style={styles.emptySubtitle}>
              Faça perguntas sobre segurança portuária, cursos, certificações e muito mais.
            </Text>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messagesContent}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
        )}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Digite sua pergunta..."
            value={inputText}
            onChangeText={setInputText}
            placeholderTextColor="#999"
            multiline
            maxHeight={100}
            editable={!isSending}
          />
          <TouchableOpacity
            style={[styles.sendButton, isSending && styles.sendButtonDisabled]}
            onPress={handleSendMessage}
            disabled={isSending || !inputText.trim()}
          >
            {isSending ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Send size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  header: {
    backgroundColor: '#0066cc',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  messagesContent: {
    paddingVertical: 16,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#0066cc',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
});
