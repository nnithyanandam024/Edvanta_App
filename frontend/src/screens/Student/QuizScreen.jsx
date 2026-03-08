import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Dimensions, Animated, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import LottieView from 'lottie-react-native';

const { width } = Dimensions.get('window');

export default function QuizScreen({ navigation, route }) {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState(null);
  const [shakeAnim] = useState(new Animated.Value(0));

  const studentId = '654321098765432109876543'; // Dummy
  const topic = route?.params?.topic || 'general';

  useEffect(() => {
    fetchQuiz();
  }, []);

  const fetchQuiz = async () => {
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/quizzes?topic=${topic}`);
      if (res.data?.success) {
         setQuestions(res.data.data.questions);
      }
    } catch(err) {
      console.error(err);
      Alert.alert('Error', 'Could not load quiz');
    }
    setLoading(false);
  };

  const handleSelect = (qId, optionIdx) => {
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleNext = () => {
    if (selectedAnswers[questions[currentIdx].id] === undefined) {
      // Shake animation
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true })
      ]).start();
      return;
    }

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      submitQuiz();
    }
  };

  const submitQuiz = async () => {
    setSubmitting(true);
    try {
      const payload = {
         studentId,
         answers: selectedAnswers
      };
      const res = await axios.post('http://10.0.2.2:5000/api/quizzes/submit', payload);
      
      if (res.data?.success) {
         setResults(res.data.data);
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to submit quiz');
    }
    setSubmitting(false);
  };

  if (loading) {
     return <View style={styles.center}><ActivityIndicator color="#000" size="large" /></View>;
  }

  if (results) {
     return (
       <SafeAreaView style={[styles.container, styles.resultContainer]}>
         {/* Using an emoji placeholder since actual lottie json is not locally present by default */}
         <Text style={{fontSize: 80, marginBottom: 20}}>
            {results.isPerfect ? '🎉' : (results.score > 0 ? '👏' : '📚')}
         </Text>
         <Text style={styles.resultTitle}>Quiz Complete!</Text>
         <Text style={styles.resultScore}>You scored {results.score} / {results.total}</Text>
         <View style={styles.coinCard}>
            <Text style={styles.coinTitle}>Coins Earned</Text>
            <Text style={styles.coinVal}>+{results.coinsEarned} 🪙</Text>
            {results.isPerfect && <Text style={styles.perfectBonus}>Includes +5 Perfect Bonus!</Text>}
         </View>
         <Text style={styles.newTotal}>Total Balance: {results.newTotalCoins} 🪙</Text>
         <TouchableOpacity style={styles.btn} onPress={() => navigation?.goBack()}>
            <Text style={styles.btnText}>Back to Dashboard</Text>
         </TouchableOpacity>
       </SafeAreaView>
     );
  }

  if (questions.length === 0) return null;

  const q = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}><Text style={styles.cancelTxt}>Cancel</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Daily Quiz</Text>
        <Text style={styles.progressTxt}>{currentIdx + 1}/{questions.length}</Text>
      </View>
      
      <View style={styles.progressBg}>
         <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <Animated.View style={[styles.questionArea, { transform: [{ translateX: shakeAnim }] }]}>
         <Text style={styles.qText}>{q.question}</Text>
         
         {q.options.map((opt, idx) => {
            const isSelected = selectedAnswers[q.id] === idx;
            return (
              <TouchableOpacity 
                key={idx} 
                style={[styles.optionBtn, isSelected && styles.optionBtnSelected]}
                onPress={() => handleSelect(q.id, idx)}
                activeOpacity={0.8}
              >
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                   {isSelected && <View style={styles.radioInner} />}
                </View>
                <Text style={[styles.optionTxt, isSelected && styles.optionTxtSelected]}>{opt}</Text>
              </TouchableOpacity>
            )
         })}
      </Animated.View>

      <View style={styles.footer}>
         <TouchableOpacity style={styles.nextBtn} onPress={handleNext} disabled={submitting}>
            {submitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.nextTxt}>{currentIdx === questions.length - 1 ? 'Submit' : 'Next'}</Text>}
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
  cancelTxt: { fontSize: 16, color: '#888' },
  headerTitle: { fontSize: 16, fontWeight: 'bold' },
  progressTxt: { fontSize: 16, color: '#888', fontWeight: 'bold' },
  progressBg: { height: 4, backgroundColor: '#EEE', marginHorizontal: 20, borderRadius: 2 },
  progressFill: { height: 4, backgroundColor: '#000', borderRadius: 2 },
  
  questionArea: { flex: 1, padding: 24, justifyContent: 'center' },
  qText: { fontSize: 24, fontWeight: 'bold', color: '#111', marginBottom: 40, lineHeight: 34 },
  optionBtn: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#FFF', borderRadius: 12, marginBottom: 16, borderWidth: 2, borderColor: '#EEE' },
  optionBtnSelected: { borderColor: '#000', backgroundColor: '#F8F9FA' },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#CCC', marginRight: 16, justifyContent: 'center', alignItems: 'center' },
  radioSelected: { borderColor: '#000' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#000' },
  optionTxt: { fontSize: 18, color: '#333' },
  optionTxtSelected: { fontWeight: 'bold', color: '#000' },

  footer: { padding: 20, borderTopWidth: 1, borderColor: '#EEE', backgroundColor: '#FFF' },
  nextBtn: { backgroundColor: '#000', padding: 18, borderRadius: 30, alignItems: 'center' },
  nextTxt: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },

  // Results
  resultContainer: { alignItems: 'center', padding: 30 },
  resultTitle: { fontSize: 32, fontWeight: 'bold', marginBottom: 8, color: '#000' },
  resultScore: { fontSize: 20, color: '#666', marginBottom: 40 },
  coinCard: { backgroundColor: '#FFF9C4', padding: 30, borderRadius: 20, alignItems: 'center', minWidth: 200, borderWidth: 2, borderColor: '#FFF59D', marginBottom: 20 },
  coinTitle: { fontSize: 14, color: '#F57F17', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  coinVal: { fontSize: 48, fontWeight: 'bold', color: '#FBC02D' },
  perfectBonus: { fontSize: 12, color: '#F57F17', marginTop: 8, fontWeight: 'bold' },
  newTotal: { fontSize: 16, color: '#888', marginBottom: 50 },
  btn: { backgroundColor: '#000', padding: 18, borderRadius: 30, width: '100%', alignItems: 'center' },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});
