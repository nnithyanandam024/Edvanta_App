import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Alert,
} from 'react-native';

// TODO: Import SVG icons
// import CalendarIcon from './assets/icons/CalendarIcon';

const SurveyHome = ({ navigation }) => {
  const [surveyData, setSurveyData] = useState(null);
  const [recentHistory, setRecentHistory] = useState([]);

  useEffect(() => {
    // TODO: Backend Integration Point - Fetch current survey and history
    fetchSurveyData();
    fetchRecentHistory();
  }, []);

  const fetchSurveyData = async () => {
    try {
      // const response = await fetch('YOUR_API_ENDPOINT/surveys/current');
      // const data = await response.json();
      // setSurveyData(data);
      
      // Mock data for demonstration
      setSurveyData({
        name: 'Ram Kumar',
        rollNumber: '+9176232206',
        feedbackTime: '45 mins',
      });
    } catch (error) {
      console.error('Error fetching survey data:', error);
      Alert.alert('Error', 'Failed to load survey data');
    }
  };

  const fetchRecentHistory = async () => {
    try {
      // const response = await fetch('YOUR_API_ENDPOINT/surveys/history');
      // const data = await response.json();
      // setRecentHistory(data);
      
      // Mock data for demonstration
      setRecentHistory([
        {
          id: 1,
          date: '12/08/23',
          name: 'Ram Kumar',
          rollNumber: '+9176232206',
          period: '20/08/24 - 23/08/24',
          status: 'Incomplete',
        },
        {
          id: 2,
          date: '12/08/23',
          name: 'Ram Kumar',
          rollNumber: '+9176232206',
          period: '20/08/24 - 23/08/24',
          status: 'Completed',
        },
        {
          id: 3,
          date: '10/08/23',
          name: 'Ram Kumar',
          rollNumber: '+9176232206',
          period: '20/08/24 - 23/08/24',
          status: 'Completed',
        },
      ]);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const handleStartSurvey = () => {
    // TODO: Backend Integration Point - Start new survey
    navigation.navigate('SurveyForm', { surveyId: surveyData?.id });
  };

  const handleHistoryItemClick = (item) => {
    if (item.status === 'Incomplete') {
      // Navigate to continue survey
      navigation.navigate('SurveyForm', { surveyId: item.id, resume: true });
    } else {
      // Show survey results or details
      Alert.alert('Survey Details', 'View completed survey details');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Surveys</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Survey Section */}
          <Text style={styles.sectionTitle}>Survey</Text>
          
          {surveyData && (
            <View style={styles.surveyCard}>
              <View style={styles.surveyHeader}>
                <Image
                  source={{ uri: 'https://via.placeholder.com/50' }}
                  style={styles.avatar}
                />
                <View style={styles.surveyInfo}>
                  <Text style={styles.surveyName}>{surveyData.name}</Text>
                  <Text style={styles.surveyRoll}>{surveyData.rollNumber}</Text>
                </View>
                <View style={styles.feedbackBadge}>
                  <Text style={styles.feedbackLabel}>Feedback</Text>
                  {/* TODO: Add Clock Icon */}
                  <Text style={styles.feedbackTime}>⏱ {surveyData.feedbackTime}</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.startButton}
                onPress={handleStartSurvey}
              >
                <Text style={styles.startButtonText}>Start now</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Recent History Section */}
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Recent History</Text>
            <TouchableOpacity style={styles.calendarButton}>
              {/* TODO: Add Calendar Icon */}
              <Text style={styles.calendarIcon}>📅</Text>
            </TouchableOpacity>
          </View>

          {/* History List */}
          {recentHistory.map((item) => (
            <TouchableOpacity 
              key={item.id}
              style={styles.historyCard}
              onPress={() => handleHistoryItemClick(item)}
            >
              <Text style={styles.historyDate}>{item.date}</Text>
              
              <View style={styles.historyContent}>
                <Image
                  source={{ uri: 'https://via.placeholder.com/40' }}
                  style={styles.historyAvatar}
                />
                <View style={styles.historyInfo}>
                  <Text style={styles.historyName}>{item.name}</Text>
                  <Text style={styles.historyRoll}>{item.rollNumber}</Text>
                  <Text style={styles.historyPeriod}>📅 {item.period}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  item.status === 'Completed' ? styles.statusCompleted : styles.statusIncomplete
                ]}>
                  <View style={[
                    styles.statusDot,
                    item.status === 'Completed' ? styles.dotCompleted : styles.dotIncomplete
                  ]} />
                  <Text style={[
                    styles.statusText,
                    item.status === 'Completed' ? styles.textCompleted : styles.textIncomplete
                  ]}>
                    {item.status}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  surveyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  surveyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8EBFF',
  },
  surveyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  surveyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  surveyRoll: {
    fontSize: 14,
    color: '#666',
  },
  feedbackBadge: {
    alignItems: 'flex-end',
  },
  feedbackLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  feedbackTime: {
    fontSize: 12,
    color: '#2842C4',
    fontWeight: '600',
  },
  startButton: {
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  calendarButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  calendarIcon: {
    fontSize: 20,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  historyDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  historyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8EBFF',
  },
  historyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  historyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  historyRoll: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  historyPeriod: {
    fontSize: 12,
    color: '#666',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusCompleted: {
    backgroundColor: '#E8F5E9',
  },
  statusIncomplete: {
    backgroundColor: '#FFEBEE',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  dotCompleted: {
    backgroundColor: '#4CAF50',
  },
  dotIncomplete: {
    backgroundColor: '#F44336',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  textCompleted: {
    color: '#4CAF50',
  },
  textIncomplete: {
    color: '#F44336',
  },
});

export default SurveyHome;