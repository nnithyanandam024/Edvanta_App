import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  Modal,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const LeaveForm = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    leaveType: '',
    fromDate: '',
    toDate: '',
    fromTime: '',
    toTime: '',
    description: '',
  });

  const [showFromDatePicker, setShowFromDatePicker] = useState(false);
  const [showToDatePicker, setShowToDatePicker] = useState(false);
  const [showFromTimePicker, setShowFromTimePicker] = useState(false);
  const [showToTimePicker, setShowToTimePicker] = useState(false);
  const [selectedFromDate, setSelectedFromDate] = useState(new Date());
  const [selectedToDate, setSelectedToDate] = useState(new Date());
  const [selectedFromTime, setSelectedFromTime] = useState(new Date());
  const [selectedToTime, setSelectedToTime] = useState(new Date());
  const [showLeaveTypeModal, setShowLeaveTypeModal] = useState(false);

  const leaveTypeOptions = [
    'Sick Leave',
    'Casual Leave',
    'Emergency Leave',
    'Medical Leave',
    'Personal Leave',
    'Bereavement Leave',
    'Maternity Leave',
    'Paternity Leave',
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFromDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowFromDatePicker(false);
    }
    
    if (date) {
      setSelectedFromDate(date);
      const formattedDate = formatDate(date);
      handleInputChange('fromDate', formattedDate);
    }
  };

  const handleToDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowToDatePicker(false);
    }
    
    if (date) {
      setSelectedToDate(date);
      const formattedDate = formatDate(date);
      handleInputChange('toDate', formattedDate);
    }
  };

  const handleFromTimeChange = (event, time) => {
    if (Platform.OS === 'android') {
      setShowFromTimePicker(false);
    }
    
    if (time) {
      setSelectedFromTime(time);
      const formattedTime = formatTime(time);
      handleInputChange('fromTime', formattedTime);
    }
  };

  const handleToTimeChange = (event, time) => {
    if (Platform.OS === 'android') {
      setShowToTimePicker(false);
    }
    
    if (time) {
      setSelectedToTime(time);
      const formattedTime = formatTime(time);
      handleInputChange('toTime', formattedTime);
    }
  };

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatTime = (time) => {
    let hours = time.getHours();
    const minutes = String(time.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    return `${hours}:${minutes} ${ampm}`;
  };

  const handleConfirm = async () => {
    if (!formData.name || !formData.leaveType || !formData.fromDate || !formData.toDate) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      // BACKEND INTEGRATION: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/leave/apply', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData),
      // });
      
      Alert.alert('Success', 'Leave request submitted successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to submit leave request');
      console.error(error);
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
        <Text style={styles.headerTitle}>Leave Apply</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Form Card */}
          <View style={styles.formCard}>
            {/* Name Field */}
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

            {/* Leave Type Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Leave type</Text>
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => setShowLeaveTypeModal(true)}
              >
                <Text style={formData.leaveType ? styles.inputText : styles.placeholderText}>
                  {formData.leaveType || 'Select leave type'}
                </Text>
                <Text style={styles.dropdownIcon}>▼</Text>
              </TouchableOpacity>
            </View>

            {/* From Date Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>From</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowFromDatePicker(true)}
              >
                <Text style={formData.fromDate ? styles.inputText : styles.placeholderText}>
                  {formData.fromDate || 'DD/MM/YYYY'}
                </Text>
              </TouchableOpacity>
              {showFromDatePicker && (
                <DateTimePicker
                  value={selectedFromDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleFromDateChange}
                  minimumDate={new Date()}
                />
              )}
            </View>

            {/* To Date Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>To</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowToDatePicker(true)}
              >
                <Text style={formData.toDate ? styles.inputText : styles.placeholderText}>
                  {formData.toDate || 'DD/MM/YYYY'}
                </Text>
              </TouchableOpacity>
              {showToDatePicker && (
                <DateTimePicker
                  value={selectedToDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleToDateChange}
                  minimumDate={selectedFromDate}
                />
              )}
            </View>

            {/* Time Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Time</Text>
              <View style={styles.timeContainer}>
                <TouchableOpacity
                  style={styles.timeInput}
                  onPress={() => setShowFromTimePicker(true)}
                >
                  <Text style={formData.fromTime ? styles.inputText : styles.placeholderText}>
                    {formData.fromTime || 'From : 0:00 PM'}
                  </Text>
                </TouchableOpacity>
                <Text style={styles.timeSeparator}>To</Text>
                <TouchableOpacity
                  style={styles.timeInput}
                  onPress={() => setShowToTimePicker(true)}
                >
                  <Text style={formData.toTime ? styles.inputText : styles.placeholderText}>
                    {formData.toTime || '10:30 PM'}
                  </Text>
                </TouchableOpacity>
              </View>
              {showFromTimePicker && (
                <DateTimePicker
                  value={selectedFromTime}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleFromTimeChange}
                />
              )}
              {showToTimePicker && (
                <DateTimePicker
                  value={selectedToTime}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleToTimeChange}
                />
              )}
            </View>

            {/* Description Field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Description (optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter description"
                placeholderTextColor="#999"
                value={formData.description}
                onChangeText={(text) => handleInputChange('description', text)}
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>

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

      {/* Leave Type Modal */}
      <SelectModal
        visible={showLeaveTypeModal}
        onClose={() => setShowLeaveTypeModal(false)}
        options={leaveTypeOptions}
        onSelect={(value) => handleInputChange('leaveType', value)}
        title="Select Leave Type"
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
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  selectInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FAFAFA',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownIcon: {
    fontSize: 10,
    color: '#999',
  },
  inputText: {
    color: '#333',
    fontSize: 14,
  },
  placeholderText: {
    color: '#999',
    fontSize: 14,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#FAFAFA',
  },
  timeSeparator: {
    marginHorizontal: 12,
    fontSize: 14,
    color: '#666',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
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

export default LeaveForm;