import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import StudentIcon from '../../../assets/Admin/StudentIcon.svg';
import MentorIcon from '../../../assets/Admin/MentorIcon.svg';

const EnrollmentHome = ({ navigation }) => {
  const handleStudentEnrollment = () => {
    navigation.navigate('StudentEnrollment');
  };

  const handleMentorEnrollment = () => {
    navigation.navigate('StaffEnrollment');
  };

  return (
    <SafeAreaView style={styles.container}>
   
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enrollment</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Student Enrollment Card */}
        <TouchableOpacity 
          style={[styles.card, styles.studentCard]}
          onPress={handleStudentEnrollment}
          activeOpacity={0.7}
        >
          <View style={styles.iconPlaceholder}>
            <StudentIcon width={32} height={32} />
            {/* <Text style={styles.iconText}>👨‍🎓</Text> */}
          </View>
          <Text style={styles.cardText}>Student Enrollment</Text>
        </TouchableOpacity>

        {/* Mentor Enrollment Card */}
        <TouchableOpacity 
          style={[styles.card, styles.mentorCard]}
          onPress={handleMentorEnrollment}
          activeOpacity={0.7}
        >
          <View style={styles.iconPlaceholder}>
            <MentorIcon width={32} height={32} />
            {/* <Text style={styles.iconText}>🎓</Text> */}
          </View>
          <Text style={styles.cardText}>Mentor Enrollment</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  studentCard: {
    backgroundColor: '#C5F3F3',
  },
  mentorCard: {
    backgroundColor: '#F5D5F5',
  },
  iconPlaceholder: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 28,
  },
  cardText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
});

export default EnrollmentHome;