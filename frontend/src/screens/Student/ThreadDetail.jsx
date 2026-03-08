import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';

export default function ThreadDetail({ route, navigation }) {
  const { threadId } = route.params;
  const [thread, setThread] = useState(null);
  const [loading, setLoading] = useState(true);
  const [replyInput, setReplyInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Mock student identity
  const studentId = '654321098765432109876543';
  const authorName = 'John Doe'; 

  useEffect(() => {
    fetchThread();
  }, []);

  const fetchThread = async () => {
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/forum/threads/${threadId}`);
      if (res.data?.success) setThread(res.data.data);
    } catch(err) {
      console.error(err);
      Alert.alert('Error', 'Thread not found');
    }
    setLoading(false);
  };

  const postReply = async () => {
    if (!replyInput.trim()) return;
    setSubmitting(true);
    try {
      const res = await axios.post(`http://10.0.2.2:5000/api/forum/threads/${threadId}/reply`, {
        authorId: studentId,
        authorName,
        content: replyInput
      });
      if (res.data?.success) {
         setThread(res.data.data); // Replace with updated thread containing new reply
         setReplyInput('');
      }
    } catch(err) {
      console.error(err);
    }
    setSubmitting(false);
  };

  const renderReply = ({ item }) => (
    <View style={styles.replyCard}>
       <View style={styles.replyHeader}>
          <Text style={styles.replyAuthor}>{item.authorName}</Text>
          <Text style={styles.replyTime}>{formatDistanceToNow(new Date(item.createdAt))} ago</Text>
       </View>
       <Text style={styles.replyContent}>{item.content}</Text>
    </View>
  );

  const HeaderComponent = () => (
    <View style={styles.threadOP}>
      <Text style={styles.title}>{thread.title}</Text>
      <View style={styles.metaRow}>
         <Text style={styles.metaTxt}>By {thread.authorName}</Text>
         <Text style={styles.metaTxt}>{formatDistanceToNow(new Date(thread.createdAt))} ago</Text>
      </View>
      <Text style={styles.content}>{thread.content}</Text>
      <View style={styles.divider} />
      <Text style={styles.replySectionTitle}>{thread.replies.length} Replies</Text>
    </View>
  );

  if (loading || !thread) {
     return <View style={styles.center}><ActivityIndicator color="#000" size="large" /></View>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
           <Text style={styles.backTxt}>← Back</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
        <FlatList
          data={thread.replies}
          keyExtractor={item => item._id}
          renderItem={renderReply}
          ListHeaderComponent={HeaderComponent}
          contentContainerStyle={styles.list}
        />
        
        <View style={styles.inputArea}>
           <TextInput
             style={styles.input}
             placeholder="Write a reply..."
             placeholderTextColor="#888"
             value={replyInput}
             onChangeText={setReplyInput}
             multiline
           />
           <TouchableOpacity style={[styles.sendBtn, !replyInput.trim() && {opacity: 0.5}]} onPress={postReply} disabled={!replyInput.trim() || submitting}>
              {submitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.sendTxt}>Reply</Text>}
           </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  topBar: { padding: 16, backgroundColor: '#FAFAFA', borderBottomWidth: 1, borderColor: '#EEE' },
  backBtn: { paddingVertical: 4 },
  backTxt: { fontSize: 16, color: '#007AFF', fontWeight: 'bold' },
  list: { paddingBottom: 20 },
  
  threadOP: { backgroundColor: '#FFF', padding: 24, borderBottomWidth: 1, borderColor: '#EEE' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111', marginBottom: 16, lineHeight: 32 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  metaTxt: { fontSize: 14, color: '#888' },
  content: { fontSize: 16, color: '#333', lineHeight: 26, marginBottom: 20 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 20 },
  replySectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111' },

  replyCard: { backgroundColor: '#FFF', padding: 20, borderBottomWidth: 1, borderColor: '#FAFAFA' },
  replyHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  replyAuthor: { fontSize: 14, fontWeight: 'bold', color: '#111' },
  replyTime: { fontSize: 12, color: '#888' },
  replyContent: { fontSize: 15, color: '#444', lineHeight: 22 },

  inputArea: { flexDirection: 'row', padding: 16, backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#EEE', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, fontSize: 16, color: '#111', borderWidth: 1, borderColor: '#EEE', maxHeight: 100 },
  sendBtn: { marginLeft: 12, backgroundColor: '#111', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 20 },
  sendTxt: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});
