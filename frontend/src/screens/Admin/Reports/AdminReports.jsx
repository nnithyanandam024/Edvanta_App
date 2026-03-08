import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

// Placeholder for SVG imports
import CalendarIcon from '../../../assets/Admin/CalendarIcon.svg';
import DownloadIcon from '../../../assets/Admin/Download.svg';
import DropdownIcon from '../../../assets/Admin/Dropdown.svg';
import AvatarIcon from '../../../assets/Admin/Avatar.svg';

const AdminReport = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [showDepartmentPicker, setShowDepartmentPicker] = useState(false);
  
  const [reportData, setReportData] = useState({
    frequentAbsentees: [
      { 
        id: 1, 
        name: 'Prakash Raj', 
        employeeId: '2024VI023',
        time: '8:47 AM',
        date: '04/02/25',
        initials: 'PR' 
      },
      { 
        id: 2, 
        name: 'Prakash Raj', 
        employeeId: '2024VI023',
        time: '8:47 AM',
        date: '04/02/25',
        initials: 'PR' 
      },
      { 
        id: 3, 
        name: 'Prakash Raj', 
        employeeId: '2024VI023',
        time: '8:46 AM',
        date: '04/02/25',
        initials: 'PR' 
      },
    ],
    absenteesList: [
      { 
        id: 1, 
        name: 'Prakash Raj', 
        employeeId: '2024VI023',
        time: '8:47 AM',
        date: '04/02/25',
        initials: 'PR' 
      },
      { 
        id: 2, 
        name: 'Prakash Raj', 
        employeeId: '2024VI023',
        time: '8:47 AM',
        date: '04/02/25',
        initials: 'PR' 
      },
      { 
        id: 3, 
        name: 'Prakash Raj', 
        employeeId: '2024VI023',
        time: '8:46 AM',
        date: '04/02/25',
        initials: 'PR' 
      },
    ],
  });

  const departments = [
    'All Departments',
    'Engineering',
    'Marketing',
    'Sales',
    'HR',
    'Finance',
  ];

  // Format date for display (DD MMM YYYY)
  const formatDate = (date) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  // Format date for API call (YYYY-MM-DD)
  const formatDateForAPI = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // BACKEND INTEGRATION POINT
  const fetchReportData = async (date, department) => {
    try {
      const dateString = formatDateForAPI(date);
      console.log('Fetching report data:', { date: dateString, department });
      
      // TODO: Replace with actual API call
      // const response = await fetch(
      //   `YOUR_API_ENDPOINT/reports?date=${dateString}&department=${encodeURIComponent(department)}`
      // );
      // const data = await response.json();
      // setReportData(data);
      
      // Demo: Simulate data
      // In production, this will be replaced with actual API response
      console.log('Using demo data for date:', dateString, 'department:', department);
      
    } catch (error) {
      console.error('Error fetching report data:', error);
      Alert.alert('Error', 'Failed to fetch report data');
    }
  };

  // Fetch data when date or department changes
  useEffect(() => {
    fetchReportData(selectedDate, selectedDepartment);
  }, [selectedDate, selectedDepartment]);

  // Handle date change
  const onDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    if (date) {
      setSelectedDate(date);
    }
  };

  // Toggle date picker
  const toggleDatePicker = () => {
    setShowDatePicker(!showDatePicker);
  };

  // BACKEND INTEGRATION POINT
  const generateReport = async (format) => {
    try {
      const dateString = formatDateForAPI(selectedDate);
      
      // TODO: Replace with actual API call
      // const response = await fetch('YOUR_API_ENDPOINT/generate-report', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     date: dateString, 
      //     department: selectedDepartment,
      //     format: format // 'pdf' or 'excel'
      //   }),
      // });
      // const result = await response.json();
      // const fileUrl = result.fileUrl;
      // Use react-native-share or react-native-fs to download/share the file

      Alert.alert(
        'Generate Report',
        `Generating ${format.toUpperCase()} report for ${formatDate(selectedDate)} - ${selectedDepartment}`,
        [{ text: 'OK' }]
      );
      
      console.log('Generating report:', { 
        date: dateString, 
        department: selectedDepartment, 
        format 
      });
    } catch (error) {
      console.error('Error generating report:', error);
      Alert.alert('Error', 'Failed to generate report');
    }
  };

  // BACKEND INTEGRATION POINT
  const exportList = async (listType) => {
    try {
      const dateString = formatDateForAPI(selectedDate);
      
      // TODO: Replace with actual API call
      // const response = await fetch('YOUR_API_ENDPOINT/export-list', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     date: dateString, 
      //     department: selectedDepartment,
      //     listType: listType // 'frequent' or 'absentees'
      //   }),
      // });
      // const result = await response.json();
      // Handle download/share

      Alert.alert(
        'Export List',
        `Exporting ${listType} list for ${formatDate(selectedDate)}`,
        [{ text: 'OK' }]
      );
      
      console.log('Exporting list:', { 
        date: dateString, 
        department: selectedDepartment, 
        listType 
      });
    } catch (error) {
      console.error('Error exporting list:', error);
      Alert.alert('Error', 'Failed to export list');
    }
  };

  const renderPersonItem = (person) => (
    <View key={person.id} style={styles.personItem}>
      <View style={styles.personLeft}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{person.initials}</Text>
        </View>
        <View style={styles.personInfo}>
          <Text style={styles.personName}>{person.name}</Text>
          <Text style={styles.personId}>{person.employeeId}</Text>
        </View>
      </View>
      <View style={styles.personRight}>
        <Text style={styles.personTime}>{person.time}</Text>
        <Text style={styles.personDate}>{person.date}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reports</Text>
      </View>

      {/* Date and Department Card */}
      <View style={styles.controlsCard}>
        <TouchableOpacity 
          style={styles.dateButton}
          onPress={toggleDatePicker}
          activeOpacity={0.7}
        >
          <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
          <CalendarIcon width={20} height={20} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.departmentButton}
          onPress={() => setShowDepartmentPicker(!showDepartmentPicker)}
          activeOpacity={0.7}
        >
          <Text style={styles.departmentText}>Choose Dept</Text>
          <DropdownIcon width={20} height={20} />
        </TouchableOpacity>
      </View>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onDateChange}
          maximumDate={new Date()}
          textColor="#000000"
        />
      )}

      {/* Department Picker */}
      {showDepartmentPicker && (
        <View style={styles.departmentPicker}>
          {departments.map((dept, index) => (
            <TouchableOpacity
              key={index}
              style={styles.departmentOption}
              onPress={() => {
                setSelectedDepartment(dept);
                setShowDepartmentPicker(false);
              }}
            >
              <Text style={[
                styles.departmentOptionText,
                selectedDepartment === dept && styles.departmentOptionTextSelected
              ]}>
                {dept}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Generate Report Button */}
      <TouchableOpacity 
        style={styles.generateButton}
        onPress={() => {
          Alert.alert(
            'Generate Report',
            'Choose format:',
            [
              { text: 'PDF', onPress: () => generateReport('pdf') },
              { text: 'Excel', onPress: () => generateReport('excel') },
              { text: 'Cancel', style: 'cancel' }
            ]
          );
        }}
      >
        <Text style={styles.generateButtonText}>Generate Report (Pdf/Excel)  <DownloadIcon width={16} height={16} /></Text> 
      </TouchableOpacity>

      {/* Frequent Absentees List */}
      <View style={styles.listCard}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Frequent Absentees List</Text>
          <TouchableOpacity 
            style={styles.exportButton}
            onPress={() => exportList('frequent')}
          >
            <Text style={styles.exportButtonText}>Export</Text>
          </TouchableOpacity>
        </View>

        {reportData.frequentAbsentees.length > 0 ? (
          reportData.frequentAbsentees.map(renderPersonItem)
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No frequent absentees</Text>
          </View>
        )}
      </View>

      {/* Absentees List */}
      <View style={styles.listCard}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Absentees List</Text>
          <TouchableOpacity 
            style={styles.exportButton}
            onPress={() => exportList('absentees')}
          >
            <Text style={styles.exportButtonText}>Export</Text>
          </TouchableOpacity>
        </View>

        {reportData.absenteesList.length > 0 ? (
          reportData.absenteesList.map(renderPersonItem)
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No absentees for this date</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    paddingVertical: 5,
  },
  controlsCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    gap: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  dateButton: {
    flex: 1,
    backgroundColor: '#ffffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  departmentButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  departmentText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  departmentPicker: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  departmentOption: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  departmentOptionText: {
    fontSize: 14,
    color: '#374151',
  },
  departmentOptionTextSelected: {
    color: '#2842C4',
    fontWeight: '600',
  },
  generateButton: {
    backgroundColor: '#2842C4',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  generateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  listCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  exportButton: {
    backgroundColor: '#2842C4',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  exportButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  personItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  personLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  personId: {
    fontSize: 13,
    color: '#9ca3af',
  },
  personRight: {
    alignItems: 'flex-end',
  },
  personTime: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  personDate: {
    fontSize: 13,
    color: '#9ca3af',
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
});

export default AdminReport;