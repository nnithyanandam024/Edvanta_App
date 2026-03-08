import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

// PLACEHOLDER: Import your SVG components here
// import BackIcon from '../../../assets/BackIcon';

const QRGenerate = ({ navigation, route }) => {
  // Get time slot and date from navigation params
  const { timeSlot, date } = route.params || {};

  // State management
  const [otp, setOtp] = useState('');
  const [qrData, setQrData] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(60); // OTP expires in 60 seconds
  const [isGenerating, setIsGenerating] = useState(true);

  // BACKEND INTEGRATION: Generate OTP and QR code
  useEffect(() => {
    generateOTPAndQR();
  }, []);

const generateOTPAndQR = async () => {
  try {
    setIsGenerating(true);

    // ✅ Use your correct local IP and backend route
    const response = await fetch('http://10.145.44.73:5000/api/attendance/generate-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timeSlot, date }),
    });

    const data = await response.json();
    console.log('OTP API Response:', data);

    if (data.success) {
      // ✅ Assign correctly
      setOtp(data.otp);
      setQrData(data.qrData);
      setTimeRemaining(data.expiryTime);
    } else {
      console.error('Failed to generate OTP:', data.message);
    }

    setIsGenerating(false);
  } catch (error) {
    console.error('Error generating OTP:', error);
    setIsGenerating(false);
  }
};

  // Countdown timer for OTP expiry
  useEffect(() => {
    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else {
      // BACKEND INTEGRATION: Invalidate OTP when expired
      // Call API to invalidate the OTP
      console.log('OTP expired');
    }
  }, [timeRemaining]);

  // Format time remaining
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // BACKEND INTEGRATION: Handle cancel/close
  const handleCancel = async () => {
    try {
      // PLACEHOLDER: Call API to invalidate the OTP
      // await fetch('YOUR_API_URL/attendance/invalidate-otp', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({ otp: otp }),
      // });
      
      navigation.goBack();
    } catch (error) {
      console.error('Error canceling OTP:', error);
      navigation.goBack();
    }
  };

  // BACKEND INTEGRATION: Regenerate OTP
  const handleRegenerate = () => {
    setTimeRemaining(60);
    generateOTPAndQR();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          {/* PLACEHOLDER: Replace with BackIcon SVG */}
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Time Slot Display */}
        <Text style={styles.timeSlotText}>{timeSlot || '8:45 AM to 9:35 AM'}</Text>

        {isGenerating ? (
          <ActivityIndicator size="large" color="#2842C4" style={styles.loader} />
        ) : (
          <>
            {/* QR Code */}
            <View style={styles.qrContainer}>
              <QRCode
                value={qrData}
                size={200}
                backgroundColor="white"
                color="black"
              />
            </View>

            {/* Or Divider */}
            <Text style={styles.orText}>Or</Text>

            {/* OTP Display */}
            <Text style={styles.otpText}>{otp}</Text>

            {/* Timer */}
            <Text style={[
              styles.timerText,
              timeRemaining <= 10 && styles.timerWarning
            ]}>
              OTP Expires in : {formatTime(timeRemaining)} Seconds
            </Text>

            {/* Regenerate Button (shown when OTP expires) */}
            {timeRemaining <= 0 && (
              <TouchableOpacity 
                style={styles.regenerateButton}
                onPress={handleRegenerate}
              >
                <Text style={styles.regenerateButtonText}>Regenerate OTP</Text>
              </TouchableOpacity>
            )}
          </>
        )}

        {/* Cancel Button */}
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={handleCancel}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      {/* BACKEND INTEGRATION: Add real-time attendance tracking */}
      {/* You can show a list of students who have marked attendance using this QR/OTP */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  backIcon: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  timeSlotText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 40,
  },
  loader: {
    marginVertical: 100,
  },
  qrContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    marginBottom: 30,
  },
  orText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 20,
  },
  otpText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1F2937',
    letterSpacing: 4,
    marginBottom: 20,
  },
  timerText: {
    fontSize: 16,
    color: '#EF4444',
    fontWeight: '500',
    marginBottom: 30,
  },
  timerWarning: {
    color: '#DC2626',
    fontWeight: '700',
  },
  regenerateButton: {
    backgroundColor: '#10B981',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 20,
  },
  regenerateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    paddingHorizontal: 80,
    borderRadius: 8,
    position: 'absolute',
    bottom: 40,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QRGenerate;