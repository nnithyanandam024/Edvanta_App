import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';

export default function ForumHome({ navigation }) {
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Mock student identity
  const studentId = '654321098765432109876543';
  const authorName = 'John Doe'; 

  useEffect(() => {
    fetchThreads();
  }, []);

  const fetchThreads = async () => {
    try {
      const res = await axios.get('http://10.0.2.2:5000/api/forum/threads');
      if (res.data?.success) {
        setThreads(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  const createThread = async () => {
    if (!title.trim() || !content.trim()) return;
    setSubmitting(true);
    try {
       const res = await axios.post('http://10.0.2.2:5000/api/forum/threads', {
          title, content, authorId: studentId, authorName, tags: ['General']
       });
       if (res.data?.success) {
          setThreads([res.data.data, ...threads]);
          setModalVisible(false);
          setTitle('');
          setContent('');
       }
    } catch(err) {
       console.error(err);
    }
    setSubmitting(false);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
       style={styles.card} 
       onPress={() => navigation?.navigate('ThreadDetail', { threadId: item._id })}
    >
       <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
       <Text style={styles.snippet} numberOfLines={2}>{item.content}</Text>
       <View style={styles.footer}>
          <Text style={styles.meta}>By {item.authorName} • {formatDistanceToNow(new Date(item.createdAt))} ago</Text>
          <View style={styles.stats}>
             <Text style={styles.statTxt}>👁 {item.views}</Text>
          </View>
       </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Discussion Forum</Text>
        <TouchableOpacity style={styles.newBtn} onPress={() => setModalVisible(true)}>
          <Text style={styles.newBtnTxt}>New Post</Text>
        </TouchableOpacity>
      </View>

      {loading ? <View style={styles.center}><ActivityIndicator color="#000" /></View> : (
        <FlatList
          data={threads}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.emptyTxt}>No discussions yet. Be the first to start one!</Text>}
        />
      )}

      {/* New Post Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
         <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalBg}>
            <View style={styles.modalContent}>
               <View style={styles.modalHeader}>
                 <Text style={styles.modalTitle}>New Topic</Text>
                 <TouchableOpacity onPress={() => setModalVisible(false)}><Text style={styles.closeTxt}>Cancel</Text></TouchableOpacity>
               </View>
               
               <TextInput
                 style={styles.inputTitle}
                 placeholder="Thread Title"
                 placeholderTextColor="#888"
                 value={title}
                 onChangeText={setTitle}
               />
               <TextInput
                 style={styles.inputBody}
                 placeholder="What's on your mind? Ask a question or share insights."
                 placeholderTextColor="#888"
                 value={content}
                 onChangeText={setContent}
                 multiline
               />
               
               <TouchableOpacity style={[styles.submitBtn, (!title.trim() || !content.trim()) && {opacity: 0.5}]} onPress={createThread} disabled={!title.trim() || !content.trim() || submitting}>
                 {submitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.submitTxt}>Post to Forum</Text>}
               </TouchableOpacity>
            </View>
         </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#111' },
  newBtn: { backgroundColor: '#111', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  newBtnTxt: { color: '#FFF', fontWeight: 'bold' },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: { backgroundColor: '#FFF', padding: 20, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#111', marginBottom: 8, lineHeight: 24 },
  snippet: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 16 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  meta: { fontSize: 12, color: '#AAA' },
  stats: { flexDirection: 'row' },
  statTxt: { fontSize: 12, color: '#888', marginLeft: 10 },
  emptyTxt: { textAlign: 'center', marginTop: 50, color: '#888' },

  // Modal
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40, height: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  closeTxt: { fontSize: 16, color: '#007AFF' },
  inputTitle: { fontSize: 18, fontWeight: 'bold', borderBottomWidth: 1, borderColor: '#EEE', paddingVertical: 12, marginBottom: 16, color: '#111' },
  inputBody: { flex: 1, fontSize: 16, color: '#333', textAlignVertical: 'top', lineHeight: 24 },
  submitBtn: { backgroundColor: '#111', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 16 },
  submitTxt: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});
