import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';

const HOURS = Array.from({ length: 12 }, (_, i) => i + 7); // 7 AM to 6 PM (11 blocks total visually represented)
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function TimetableBuilder() {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Selection state
  const [selectedCell, setSelectedCell] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [subjectName, setSubjectName] = useState('');
  const [staffId, setStaffId] = useState('');
  const [roomNumber, setRoomNumber] = useState('');

  // Fixed test class Id
  const testClassId = '654321098765432109876543'; // Dummy ObjectId

  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/timetable/${testClassId}`);
      if (res.data?.success) {
        setTimetable(res.data.data);
      }
    } catch (err) {
      console.error('Fetch timetable error', err);
    }
    setLoading(false);
  };

  const handleCellPress = (dayIndex, hourIndex) => {
    const existing = timetable.find(t => t.dayOfWeek === dayIndex && t.slotIndex === hourIndex);
    setSelectedCell({ dayIndex, hourIndex, _id: existing?._id });
    setSubjectName(existing?.subjectName || '');
    setStaffId(existing?.staffId?._id || existing?.staffId || '');
    setRoomNumber(existing?.roomNumber || '');
    setModalVisible(true);
  };

  const handleSave = async () => {
    try {
      if (selectedCell._id) {
        await axios.put(`http://10.0.2.2:5000/api/timetable/${selectedCell._id}`, {
          subjectName, staffId, roomNumber
        });
      } else {
        await axios.post(`http://10.0.2.2:5000/api/timetable`, {
          classId: testClassId,
          section: 'A',
          dayOfWeek: selectedCell.dayIndex,
          slotIndex: selectedCell.hourIndex,
          subjectName,
          staffId: staffId || '654321098765432109876543', // dummy staff
          roomNumber
        });
      }
      setModalVisible(false);
      fetchTimetable();
    } catch (err) {
      console.error('Save slot error', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Timetable Builder</Text>
      {loading ? <ActivityIndicator size="large" color="#ffffff" style={{marginTop: 50}}/> : (
        <ScrollView horizontal>
          <ScrollView>
            <View style={styles.grid}>
              {/* Header Row */}
              <View style={styles.row}>
                <View style={styles.timeAxisLabel}></View>
                {DAYS.map((day, dIdx) => (
                  <View key={dIdx} style={styles.dayHeader}>
                    <Text style={styles.dayText}>{day}</Text>
                  </View>
                ))}
              </View>

              {/* Grid Rows */}
              {HOURS.map((hour, hIdx) => (
                <View key={hIdx} style={styles.row}>
                  <View style={styles.timeAxisLabel}>
                    <Text style={styles.timeText}>{hour > 12 ? hour - 12 : hour} {hour >= 12 ? 'PM' : 'AM'}</Text>
                  </View>
                  {DAYS.map((day, dIdx) => {
                    const slot = timetable.find(t => t.dayOfWeek === dIdx && t.slotIndex === hIdx);
                    // Generate color hash
                    const colorBar = slot ? '#' + Math.floor(Math.abs(Math.sin(slot.subjectName.length) * 16777215)).toString(16).padEnd(6, '0') : 'transparent';
                    
                    return (
                      <TouchableOpacity 
                        key={dIdx} 
                        style={[styles.cell, slot && styles.filledCell]}
                        onPress={() => handleCellPress(dIdx, hIdx)}
                      >
                        {slot && <View style={[styles.colorBar, {backgroundColor: colorBar}]} />}
                        <Text style={styles.cellSubj}>{slot ? slot.subjectName : ''}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
          </ScrollView>
        </ScrollView>
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Slot</Text>
            <TextInput style={styles.input} placeholderTextColor="#666" placeholder="Subject Name" value={subjectName} onChangeText={setSubjectName}/>
            <TextInput style={styles.input} placeholderTextColor="#666" placeholder="Room Number" value={roomNumber} onChangeText={setRoomNumber}/>
            <TextInput style={styles.input} placeholderTextColor="#666" placeholder="Staff ID" value={staffId} onChangeText={setStaffId}/>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.btnCancel}>
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSave} style={styles.btnSave}>
                <Text style={styles.btnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  header: { color: '#FFF', fontSize: 24, padding: 20, fontWeight: 'bold' },
  grid: { padding: 10 },
  row: { flexDirection: 'row' },
  timeAxisLabel: { width: 60, justifyContent: 'center', alignItems: 'center', borderRightWidth: 1, borderColor: '#333' },
  timeText: { color: '#888', fontSize: 12 },
  dayHeader: { width: 100, height: 40, justifyContent: 'center', alignItems: 'center' },
  dayText: { color: '#FFF', fontWeight: '600' },
  cell: { width: 100, height: 80, borderBottomWidth: 1, borderRightWidth: 1, borderColor: '#333', padding: 5, overflow: 'hidden' },
  filledCell: { backgroundColor: '#1A1A1A' },
  colorBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  cellSubj: { color: '#FFF', fontSize: 12, marginLeft: 6, marginTop: 4, fontWeight: 'bold' },
  modalBg: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.7)' },
  modalContent: { backgroundColor: '#111', padding: 20, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  modalTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: '#222', color: '#FFF', padding: 12, borderRadius: 8, marginBottom: 10 },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 },
  btnCancel: { padding: 12, marginRight: 10 },
  btnSave: { padding: 12, backgroundColor: '#0066FF', borderRadius: 8 },
  btnText: { color: '#FFF', fontWeight: 'bold' },
});
