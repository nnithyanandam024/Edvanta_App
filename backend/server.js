require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Share io instance across app
app.set('io', io);
// Initialize Google OAuth client
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: '*',
  credentials: true
}));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/attendencedb')
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// ==================== USER SCHEMA & MODEL ====================
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: function () {
      return !this.googleId;
    }
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'student', 'staff', 'parent'],
    default: 'student'
  },
  googleId: {
    type: String,
    sparse: true,
    unique: true
  },
  photo: {
    type: String
  },
  fcmToken: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
    { expiresIn: '7d' }
  );
};

// ==================== AUTHENTICATION ROUTES ====================

// Regular Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (!user.password) {
      return res.status(401).json({
        success: false,
        message: 'This account uses Google Sign-In. Please login with Google.'
      });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please contact support.'
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        photo: user.photo
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// Google Login
app.post('/api/auth/google-login', async (req, res) => {
  try {
    const { idToken, user: googleUser } = req.body;

    if (!idToken || !googleUser) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request data'
      });
    }

    // Verify Google token
    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: idToken,
        audience: process.env.GOOGLE_CLIENT_ID
      });
      payload = ticket.getPayload();
      console.log('Google token verified for:', payload.email);
    } catch (verifyError) {
      console.error('Token verification error:', verifyError);
      return res.status(401).json({
        success: false,
        message: 'Invalid Google token'
      });
    }

    // Check if user exists
    let user = await User.findOne({ email: payload.email.toLowerCase() });

    if (user) {
      // Update Google ID if not set
      if (!user.googleId) {
        user.googleId = payload.sub;
        user.photo = googleUser.photo || payload.picture;
        await user.save();
      }

      if (!user.isActive) {
        return res.status(403).json({
          success: false,
          message: 'Your account has been deactivated. Please contact support.'
        });
      }

      console.log('Existing user logged in:', user.email);
    } else {
      // Create new user - determine role based on email or set default
      let role = 'student'; // Default role

      // Customize role assignment logic
      if (payload.email.includes('admin')) role = 'admin';
      else if (payload.email.includes('staff') || payload.email.includes('teacher')) role = 'staff';
      else if (payload.email.includes('parent')) role = 'parent';

      user = new User({
        email: payload.email.toLowerCase(),
        name: googleUser.name || payload.name,
        googleId: payload.sub,
        photo: googleUser.photo || payload.picture,
        role: role,
        isActive: true
      });

      await user.save();
      console.log('New user created via Google Sign-In:', user.email, '| Role:', user.role);
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        photo: user.photo
      }
    });

  } catch (error) {
    console.error('Google login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during Google login'
    });
  }
});

// Register Route (optional)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: 'Email, password, and name are required'
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    const user = new User({
      email: email.toLowerCase(),
      password,
      name,
      role: role || 'student'
    });

    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

// Verify Token Middleware
const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your-secret-key-change-this-in-production'
    );

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

// Get Current User Route (protected)
app.get('/api/auth/me', verifyToken, async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      role: req.user.role,
      photo: req.user.photo
    }
  });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Settings FCM Token logic
app.patch('/api/users/:id/fcmToken', async (req, res) => {
  try {
    const { fcmToken } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { fcmToken }, { new: true });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, message: 'FCM Token updated' });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Server error updating FCM Token' });
  }
});

// ==================== EXISTING SCHEMAS ====================

// Staff Schema
const staffSchema = new mongoose.Schema({
  name: String,
  dob: String,
  gender: String,
  designation: String,
  mobileNumber: String,
  email: String,
  qualification: String,
  experience: String,
  subject: String,
  avatarUri: String,
  createdAt: { type: Date, default: Date.now }
});

const StaffModel = mongoose.model('StaffModel', staffSchema, 'staffs');

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  dob: String,
  gender: String,
  degree: String,
  mobileNumber: String,
  specification: String,
  avatarUri: String,
  createdAt: { type: Date, default: Date.now }
});

const StudentModel = mongoose.model('StudentModel', studentSchema, 'students');

// Attendance Schema
const attendanceSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  name: { type: String, required: true },
  otp: { type: String, required: true },
  timeSlot: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, default: 'Present' },
  createdAt: { type: Date, default: Date.now }
});

const AttendanceModel = mongoose.model('AttendanceModel', attendanceSchema, 'attendances');

// ==================== ATTENDANCE SYSTEM ====================

const activeOTPs = new Map();

// Generate OTP & QR
app.post('/api/attendance/generate-otp', async (req, res) => {
  try {
    const { timeSlot, date } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    activeOTPs.set(otp, {
      timeSlot,
      date,
      createdAt: Date.now(),
      expiresAt: Date.now() + 60 * 1000,
    });

    setTimeout(() => activeOTPs.delete(otp), 60 * 1000);

    const qrData = JSON.stringify({
      otp,
      timeSlot,
      date,
      timestamp: new Date().toISOString(),
    });

    console.log(`OTP Generated: ${otp} for ${timeSlot} (${date})`);

    res.status(200).json({
      success: true,
      otp,
      qrData,
      expiryTime: 60,
    });
  } catch (err) {
    console.error('Error generating OTP:', err);
    res.status(500).json({ success: false, message: 'Failed to generate OTP' });
  }
});

// Verify OTP or QR and mark attendance
app.post('/api/attendance/mark', async (req, res) => {
  try {
    const { studentId, name, otp, timeSlot, date } = req.body;

    const record = activeOTPs.get(otp);

    if (!record) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    const existing = await AttendanceModel.findOne({
      studentId,
      date,
      timeSlot,
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Attendance already marked for this session',
      });
    }

    const newAttendance = new AttendanceModel({
      studentId,
      name,
      otp,
      timeSlot,
      date,
      status: 'Present',
    });

    await newAttendance.save();
    console.log(`Attendance marked for ${name} (${studentId}) at ${timeSlot}`);

    // Emit live socket event
    const io = req.app.get('io');
    if (io) {
      // Assuming a generic class mapping or we broadcast to all if classId isn't deeply mapped in this legacy db
      io.to('class_654321098765432109876543').emit('attendance:update', {
        studentId,
        studentName: name,
        rollNo: studentId, // or actual roll no if stored
        status: 'Present',
        timestamp: new Date()
      });
    }

    res.status(201).json({ success: true, message: 'Attendance marked successfully' });
  } catch (err) {
    console.error('Error marking attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to mark attendance' });
  }
});

// OTP verification endpoint
app.post('/api/attendance/verify-otp', async (req, res) => {
  try {
    const { studentId, name, otp } = req.body;

    const record = activeOTPs.get(otp);

    if (!record) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    const existing = await AttendanceModel.findOne({
      studentId,
      date: record.date,
      timeSlot: record.timeSlot,
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Attendance already marked for this session',
      });
    }

    const newAttendance = new AttendanceModel({
      studentId,
      name,
      otp,
      date: record.date,
      timeSlot: record.timeSlot,
      status: 'Present',
    });

    await newAttendance.save();
    console.log(`OTP verified and attendance marked for ${name}`);

    // Emit live socket event
    const io = req.app.get('io');
    if (io) {
      io.to('class_654321098765432109876543').emit('attendance:update', {
        studentId,
        studentName: name,
        rollNo: studentId,
        status: 'Present',
        timestamp: new Date()
      });
    }

    res.status(200).json({ success: true, message: 'Attendance marked successfully' });
  } catch (err) {
    console.error('Error verifying OTP:', err);
    res.status(500).json({ success: false, message: 'OTP verification failed' });
  }
});

// Get Recently Marked Attendance
app.get('/api/attendance/recent', async (req, res) => {
  try {
    const { date } = req.query;
    const query = date ? { date } : {};

    const records = await AttendanceModel.find(query)
      .sort({ createdAt: -1 })
      .limit(10);

    const formattedRecords = records.map(record => ({
      id: record._id.toString(),
      name: record.name,
      userId: record.studentId,
      time: new Date(record.createdAt).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      date: new Date(record.createdAt).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: '2-digit'
      }),
      avatar: null
    }));

    res.status(200).json({ success: true, records: formattedRecords });
  } catch (err) {
    console.error('Error fetching recent attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch recent attendance' });
  }
});

// Get Attendance Records for a Student
app.get('/api/attendance/:studentId', async (req, res) => {
  try {
    const { studentId } = req.params;
    const records = await AttendanceModel.find({ studentId }).sort({ createdAt: -1 });

    const total = records.length;
    const present = records.filter(r => r.status === 'Present').length;
    const absent = total - present;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : '0.00';

    const formattedRecords = records.map(record => ({
      id: record._id.toString(),
      time: record.timeSlot,
      session: record.timeSlot.includes('PM') && parseInt(record.timeSlot) >= 1 ? 'Afternoon' : 'Forenoon',
      markedBy: 'Staff',
      status: record.status,
      date: record.date
    }));

    res.status(200).json({
      success: true,
      records: formattedRecords,
      stats: {
        percentage: `${percentage}%`,
        present,
        absent
      }
    });
  } catch (err) {
    console.error('Error fetching attendance:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch attendance records' });
  }
});

// STAFF ENROLLMENT
app.post('/api/staff', async (req, res) => {
  try {
    const newStaff = new StaffModel(req.body);
    await newStaff.save();
    res.status(201).json({ success: true, message: 'Staff enrolled successfully!' });
  } catch (error) {
    console.error('Error saving staff:', error);
    res.status(500).json({ success: false, message: 'Failed to enroll staff.' });
  }
});

// STUDENT ENROLLMENT
app.post('/api/students', async (req, res) => {
  try {
    const newStudent = new StudentModel(req.body);
    await newStudent.save();
    res.status(201).json({ success: true, message: 'Student enrolled successfully!' });
  } catch (error) {
    console.error('Error saving student:', error);
    res.status(500).json({ success: false, message: 'Failed to enroll student.' });
  }
});

// ==================== NEW ROUTES (PHASE 1.1 + 1.3) ====================
const timetableRoutes = require('./src/routes/timetable');
app.use('/api/timetable', timetableRoutes);

const alertRoutes = require('./src/routes/alerts');
app.use('/api/alerts', alertRoutes);

const analyticsRoutes = require('./src/routes/analytics');
app.use('/api/analytics', analyticsRoutes);

const feedRoutes = require('./src/routes/feed');
app.use('/api/feed', feedRoutes);

const activityRoutes = require('./src/routes/activities');
app.use('/api/activities', activityRoutes);

const routineRoutes = require('./src/routes/routine');
app.use('/api/routine', routineRoutes);

const chatbotRoutes = require('./src/routes/chatbot');
app.use('/api/chatbot', chatbotRoutes);

const gamificationRoutes = require('./src/routes/gamification');
app.use('/api/gamification', gamificationRoutes);

const quizRoutes = require('./src/routes/quizzes');
app.use('/api/quizzes', quizRoutes);

const leaderboardRoutes = require('./src/routes/leaderboard');
app.use('/api/leaderboard', leaderboardRoutes);

const forumRoutes = require('./src/routes/forum');
app.use('/api/forum', forumRoutes);

const exportRoutes = require('./src/routes/export');
app.use('/api/export', exportRoutes);

const calendarRoutes = require('./src/routes/calendar');
app.use('/api/calendar', calendarRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

// Initialize Cron Jobs
const initCronJobs = require('./src/services/cron');
initCronJobs(io);

// Socket.io connection logic
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('joinRoom', (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });

  socket.on('leaveRoom', (roomId) => {
    socket.leave(roomId);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API URL: http://localhost:${PORT}/api`);
  console.log(`Google OAuth configured: ${process.env.GOOGLE_CLIENT_ID ? '✅' : '❌'}`);
});