import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import axios from 'axios';

export default function ChatbotDrawer({ visible, onClose, studentId, navigation }) {
  const [messages, setMessages] = useState([
    { id: '1', text: "Hi! I'm your AI Assistant. I can check your attendance or jump to your schedule. How can I help?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (visible && messages.length <= 1) {
       // Reset if reopened clean, but for now we keep state
    }
  }, [visible]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://10.0.2.2:5000/api/chatbot/message', {
        text: userMsg.text,
        studentId
      });

      if (res.data?.success) {
        const botResponse = res.data.response;
        const botMsg = { id: (Date.now() + 1).toString(), text: botResponse.text, sender: 'bot' };
        setMessages(prev => [...prev, botMsg]);

        // Handle Side Effects
        if (botResponse.action && botResponse.action.type === 'NAVIGATE') {
           setTimeout(() => {
             onClose();
             navigation?.navigate(botResponse.action.payload);
           }, 1500); // Wait a second so user can read it before jumping
        }
      }
    } catch(err) {
      console.error(err);
      setMessages(prev => [...prev, { id: Date.now().toString() + 'E', text: "Sorry, I'm having trouble connecting to my brain right now.", sender: 'bot' }]);
    }
    
    setLoading(false);
  };

  const renderMessage = ({ item }) => (
    <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
       <Text style={[styles.msgText, item.sender === 'user' ? styles.userText : styles.botText]}>
         {item.text}
       </Text>
    </View>
  );

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="slide">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdropLayer} activeOpacity={1} onPress={onClose} />
        
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.drawer}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>AI Assistant</Text>
            <TouchableOpacity onPress={onClose}><Text style={styles.closeText}>Close</Text></TouchableOpacity>
          </View>
          
          <FlatList
             ref={listRef}
             data={messages}
             renderItem={renderMessage}
             keyExtractor={item => item.id}
             contentContainerStyle={styles.list}
             onContentSizeChange={() => listRef.current?.scrollToEnd({animated: true})}
          />
          
          <View style={styles.inputArea}>
            <TextInput
              style={styles.input}
              placeholder="Ask me something..."
              placeholderTextColor="#888"
              value={input}
              onChangeText={setInput}
              onSubmitEditing={sendMessage}
            />
            <TouchableOpacity style={[styles.sendBtn, !input.trim() && {opacity: 0.5}]} onPress={sendMessage} disabled={!input.trim() || loading}>
               {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.sendText}>↑</Text>}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  backdropLayer: { flex: 1 },
  drawer: { height: '70%', backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#EEE' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  closeText: { fontSize: 14, color: '#007AFF', fontWeight: 'bold' },
  list: { padding: 16 },
  bubble: { maxWidth: '80%', padding: 14, borderRadius: 16, marginBottom: 12 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#000', borderBottomRightRadius: 4 },
  botBubble: { alignSelf: 'flex-start', backgroundColor: '#F0F0F0', borderTopLeftRadius: 4 },
  msgText: { fontSize: 16, lineHeight: 22 },
  userText: { color: '#FFF' },
  botText: { color: '#111' },
  inputArea: { flexDirection: 'row', padding: 16, alignItems: 'center', borderTopWidth: 1, borderColor: '#EEE' },
  input: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 24, paddingHorizontal: 20, paddingVertical: 12, fontSize: 16, color: '#000', borderWidth: 1, borderColor: '#EEE' },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  sendText: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: -4 }
});
