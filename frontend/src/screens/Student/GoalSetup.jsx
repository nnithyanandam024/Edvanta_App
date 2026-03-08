import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

export default function GoalSetup({ navigation, route }) {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const studentId = route?.params?.studentId || '654321098765432109876543';

  const presets = [
    "I have an exam coming up, focus on study.",
    "I'm prepping for a weekend hackathon.",
    "I just want a balanced day."
  ];

  const generateRoutine = async (selectedGoal) => {
    const finalGoal = selectedGoal || goal;
    if (!finalGoal) {
       Alert.alert("Wait", "Please enter or select a goal for today.");
       return;
    }

    setLoading(true);
    try {
      const dateStr = new Date().toISOString().split('T')[0];
      const res = await axios.post('http://10.0.2.2:5000/api/routine/generate', {
        studentId,
        date: dateStr,
        goal: finalGoal
      });
      
      if (res.data?.success) {
         navigation?.goBack();
      }
    } catch(err) {
      console.error(err);
      Alert.alert("Error", "Could not generate routine at this time.");
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
        <View style={styles.header}>
           <TouchableOpacity onPress={() => navigation?.goBack()}><Text style={styles.close}>Cancel</Text></TouchableOpacity>
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>What's the main focus for today?</Text>
          <Text style={styles.subtitle}>Our AI will optimize your free periods and after-school hours accordingly.</Text>
          
          <TextInput
            style={styles.input}
            placeholder="e.g. Prepare for mid-term in DB..."
            placeholderTextColor="#888"
            value={goal}
            onChangeText={setGoal}
            multiline
          />

          <TouchableOpacity style={styles.btn} onPress={() => generateRoutine(goal)} disabled={loading}>
            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Generate Plan</Text>}
          </TouchableOpacity>

          <View style={styles.presetsBlock}>
            <Text style={styles.presetTitle}>Or pick a preset:</Text>
            {presets.map((p, idx) => (
               <TouchableOpacity key={idx} style={styles.presetPill} onPress={() => generateRoutine(p)}>
                  <Text style={styles.presetText}>{p}</Text>
               </TouchableOpacity>
            ))}
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { padding: 20 },
  close: { fontSize: 16, color: '#007AFF', fontWeight: 'bold' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#111', marginBottom: 16, lineHeight: 40 },
  subtitle: { fontSize: 16, color: '#666', lineHeight: 24, marginBottom: 40 },
  input: { backgroundColor: '#F8F9FA', fontSize: 16, padding: 20, borderRadius: 12, minHeight: 120, textAlignVertical: 'top', color: '#000', borderWidth: 1, borderColor: '#EEE', marginBottom: 20 },
  btn: { backgroundColor: '#000', padding: 18, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  presetsBlock: { marginTop: 40 },
  presetTitle: { fontSize: 14, fontWeight: 'bold', color: '#888', marginBottom: 16, textTransform: 'uppercase' },
  presetPill: { backgroundColor: '#F0F0F0', padding: 16, borderRadius: 8, marginBottom: 12 },
  presetText: { color: '#333', fontSize: 16 }
});
