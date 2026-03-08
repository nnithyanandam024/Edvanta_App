import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';

const SurveyForm = ({ navigation, route }) => {
  const { surveyId, resume } = route.params || {};
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [generalComments, setGeneralComments] = useState('');
  const [showCommentsPage, setShowCommentsPage] = useState(false);

  useEffect(() => {
    // TODO: Backend Integration Point - Fetch survey questions
    fetchSurveyQuestions();
  }, []);

  const fetchSurveyQuestions = async () => {
    try {
      // const response = await fetch(`YOUR_API_ENDPOINT/surveys/${surveyId}/questions`);
      // const data = await response.json();
      // setQuestions(data);
      
      // Mock data for demonstration
      setQuestions([
        {
          id: 1,
          question: "How clear and understandable do you find the faculty's teaching methods?",
          options: [
            'Needs significant improvement',
            'Somewhat effective, but lacks engagement',
            'Clear, but can be improved',
            'Effective and clear.',
            'Excellent and highly beneficial'
          ]
        },
        {
          id: 2,
          question: 'How would you rate the course content relevance?',
          options: [
            'Not relevant at all',
            'Somewhat relevant',
            'Moderately relevant',
            'Very relevant',
            'Extremely relevant'
          ]
        },
        {
          id: 3,
          question: 'How accessible is the faculty for doubts and questions?',
          options: [
            'Not accessible',
            'Rarely accessible',
            'Sometimes accessible',
            'Usually accessible',
            'Always accessible'
          ]
        }
      ]);

      // If resuming, load previous answers
      if (resume) {
        // const savedAnswers = await fetch(`YOUR_API_ENDPOINT/surveys/${surveyId}/answers`);
        // setAnswers(savedAnswers);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
      Alert.alert('Error', 'Failed to load survey questions');
    }
  };

  const handleSelectOption = (option) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestionIndex].id]: option
    }));
  };

  const handleNext = () => {
    const currentQuestion = questions[currentQuestionIndex];
    
    if (!answers[currentQuestion.id]) {
      Alert.alert('Required', 'Please select an option before proceeding');
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowCommentsPage(true);
    }
  };

  const handleBack = () => {
    if (showCommentsPage) {
      setShowCommentsPage(false);
    } else if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleCompleteSurvey = async () => {
    try {
      // TODO: Backend Integration Point - Submit survey responses
      // const response = await fetch(`YOUR_API_ENDPOINT/surveys/${surveyId}/submit`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     answers: answers,
      //     generalComments: generalComments,
      //     completedAt: new Date().toISOString(),
      //   }),
      // });

      Alert.alert(
        'Success',
        'Survey completed successfully!',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('SurveyHome')
          }
        ]
      );
    } catch (error) {
      console.error('Error submitting survey:', error);
      Alert.alert('Error', 'Failed to submit survey');
    }
  };

  if (showCommentsPage) {
    return (
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBack}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Surveys</Text>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.content}>
            <Text style={styles.commentsLabel}>General Comments (optional)</Text>
            
            <View style={styles.commentsCard}>
              <TextInput
                style={styles.commentsInput}
                placeholder="Enter here"
                placeholderTextColor="#999"
                multiline
                numberOfLines={8}
                textAlignVertical="top"
                value={generalComments}
                onChangeText={setGeneralComments}
              />
            </View>

            <TouchableOpacity 
              style={styles.completeButton}
              onPress={handleCompleteSurvey}
            >
              <Text style={styles.completeButtonText}>Complete survey</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  if (!currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Surveys</Text>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading survey...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBack}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Surveys</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Question */}
          <Text style={styles.question}>{currentQuestion.question}</Text>

          {/* Options */}
          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionCard,
                  answers[currentQuestion.id] === option && styles.optionSelected
                ]}
                onPress={() => handleSelectOption(option)}
              >
                <View style={[
                  styles.radioButton,
                  answers[currentQuestion.id] === option && styles.radioButtonSelected
                ]}>
                  {answers[currentQuestion.id] === option && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
                <Text style={[
                  styles.optionText,
                  answers[currentQuestion.id] === option && styles.optionTextSelected
                ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Next Button */}
          <TouchableOpacity 
            style={styles.nextButton}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              Next
            </Text>
            <Text style={styles.nextIcon}>›</Text>
          </TouchableOpacity>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              Question {currentQuestionIndex + 1} of {questions.length}
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }
                ]}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 12,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    lineHeight: 24,
  },
  optionsContainer: {
    marginBottom: 24,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#E8EBFF',
  },
  optionSelected: {
    backgroundColor: '#E8EBFF',
    borderColor: '#2842C4',
    borderWidth: 2,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioButtonSelected: {
    borderColor: '#2842C4',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2842C4',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  optionTextSelected: {
    color: '#2842C4',
    fontWeight: '500',
  },
  nextButton: {
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  nextIcon: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E8EBFF',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2842C4',
    borderRadius: 2,
  },
  commentsLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  commentsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  commentsInput: {
    fontSize: 14,
    color: '#333',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  completeButton: {
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
});

export default SurveyForm;