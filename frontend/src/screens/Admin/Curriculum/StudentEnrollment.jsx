import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  Modal,
  Platform,
  Image,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { launchImageLibrary } from 'react-native-image-picker';

const StudentEnrollment = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: '',
    degree: '',
    mobileNumber: '',
    specification: '',
    avatarUri: null,
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [showDegreeModal, setShowDegreeModal] = useState(false);
  const [showSpecModal, setShowSpecModal] = useState(false);

  const genderOptions = ['Male', 'Female', 'Other'];
  const degreeOptions = ['B.Tech', 'M.Tech', 'B.Sc', 'M.Sc', 'BCA', 'MCA', 'MBA', 'B.Com', 'M.Com'];
  const specificationOptions = ['IT', 'CSE', 'Mechanical', 'Civil', 'Electrical', 'Electronics', 'Chemical', 'Biotechnology'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    if (date) {
      setSelectedDate(date);
      const formattedDate = date.toLocaleDateString('en-GB'); // DD/MM/YYYY format
      handleInputChange('dob', formattedDate);
    }
  };

  const handleAvatarUpload = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('Error', 'Failed to pick image');
      } else if (response.assets && response.assets[0]) {
        handleInputChange('avatarUri', response.assets[0].uri);
      }
    });
  };

  const handleUploadFromSheet = () => {
    Alert.alert('Upload', 'Bulk upload functionality will be implemented here');
  };
const handleConfirm = async () => {
  if (
    !formData.name ||
    !formData.dob ||
    !formData.gender ||
    !formData.degree ||
    !formData.mobileNumber
  ) {
    Alert.alert('Error', 'Please fill in all required fields');
    return;
  }

  try {
    const response = await fetch('http://10.145.44.73:5000/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (result.success) {
      Alert.alert('Success', 'Student enrolled successfully');
      navigation.goBack();
    } else {
      Alert.alert('Error', result.message || 'Failed to enroll student');
    }
  } catch (error) {
    Alert.alert('Error', 'Failed to enroll student');
    console.error('❌ Enrollment error:', error);
  }
};

  const handleCancel = () => {
    navigation.goBack();
  };

  const SelectModal = ({ visible, onClose, options, onSelect, title }) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{title}</Text>
          <ScrollView style={styles.optionsList}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.optionItem}
                onPress={() => {
                  onSelect(option);
                  onClose();
                }}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );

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
        <Text style={styles.headerTitle}>Student Enrollment</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Form Card */}
          <View style={styles.formCard}>
            {/* Avatar Section */}
            <View style={styles.avatarSection}>
              <View style={styles.avatarPlaceholder}>
                {formData.avatarUri ? (
                  <Image 
                    source={{ uri: formData.avatarUri }} 
                    style={styles.avatarImage}
                  />
                ) : (
                  <Text style={styles.avatarEmoji}>👨‍🎓</Text>
                )}
              </View>
              <TouchableOpacity 
                style={styles.addPhotoButton}
                onPress={handleAvatarUpload}
              >
                <Text style={styles.addPhotoIcon}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Form Fields */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter name"
                placeholderTextColor="#999"
                value={formData.name}
                onChangeText={(text) => handleInputChange('name', text)}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>DOB</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={formData.dob ? styles.inputText : styles.placeholderText}>
                  {formData.dob || 'Select date of birth'}
                </Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleDateChange}
                  maximumDate={new Date()}
                />
              )}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Gender</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowGenderModal(true)}
              >
                <Text style={formData.gender ? styles.inputText : styles.placeholderText}>
                  {formData.gender || 'Select gender'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Degree</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowDegreeModal(true)}
              >
                <Text style={formData.degree ? styles.inputText : styles.placeholderText}>
                  {formData.degree || 'Select degree'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Mobile number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={formData.mobileNumber}
                onChangeText={(text) => handleInputChange('mobileNumber', text)}
                maxLength={10}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Specification</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowSpecModal(true)}
              >
                <Text style={formData.specification ? styles.inputText : styles.placeholderText}>
                  {formData.specification || 'Select specification'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Upload Button */}
          <TouchableOpacity 
            style={styles.uploadButton}
            onPress={handleUploadFromSheet}
          >
            <Text style={styles.uploadIcon}>+</Text>
            <Text style={styles.uploadText}>Upload Student{'\n'}details from sheet</Text>
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={handleCancel}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Modals */}
      <SelectModal
        visible={showGenderModal}
        onClose={() => setShowGenderModal(false)}
        options={genderOptions}
        onSelect={(value) => handleInputChange('gender', value)}
        title="Select Gender"
      />

      <SelectModal
        visible={showDegreeModal}
        onClose={() => setShowDegreeModal(false)}
        options={degreeOptions}
        onSelect={(value) => handleInputChange('degree', value)}
        title="Select Degree"
      />

      <SelectModal
        visible={showSpecModal}
        onClose={() => setShowSpecModal(false)}
        options={specificationOptions}
        onSelect={(value) => handleInputChange('specification', value)}
        title="Select Specification"
      />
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
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarEmoji: {
    fontSize: 40,
  },
  addPhotoButton: {
    position: 'absolute',
    right: '35%',
    bottom: 0,
    backgroundColor: '#2842C4',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  addPhotoIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#2842C4',
    borderStyle: 'dotted',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FAFAFA',
    justifyContent: 'center',
  },
  inputText: {
    color: '#333',
    fontSize: 14,
  },
  placeholderText: {
    color: '#999',
    fontSize: 14,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#2842C4',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  uploadIcon: {
    fontSize: 24,
    color: '#2842C4',
    marginRight: 12,
  },
  uploadText: {
    fontSize: 14,
    color: '#2842C4',
    fontWeight: '600',
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#E8EBFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelText: {
    color: '#2842C4',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    maxHeight: '60%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2842C4',
    marginBottom: 16,
    textAlign: 'center',
  },
  optionsList: {
    maxHeight: 300,
  },
  optionItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});

export default StudentEnrollment;