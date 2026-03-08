const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  dob: {
    type: String,
    required: [true, 'Date of birth is required']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: [true, 'Gender is required']
  },
  degree: {
    type: String,
    enum: ['B.Tech', 'M.Tech', 'B.Sc', 'M.Sc', 'BCA', 'MCA', 'MBA', 'B.Com', 'M.Com'],
    required: [true, 'Degree is required']
  },
  mobileNumber: {
    type: String,
    required: [true, 'Mobile number is required'],
    match: [/^\d{10}$/, 'Please enter a valid 10-digit mobile number']
  },
  specification: {
    type: String,
    enum: ['IT', 'CSE', 'Mechanical', 'Civil', 'Electrical', 'Electronics', 'Chemical', 'Biotechnology'],
    required: false
  },
  avatarUri: {
    type: String,
    default: null
  },
  enrollmentNumber: {
    type: String,
    unique: true,
    sparse: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Generate enrollment number before saving
studentSchema.pre('save', async function(next) {
  if (!this.enrollmentNumber) {
    const year = new Date().getFullYear();
    const count = await this.constructor.countDocuments();
    this.enrollmentNumber = `STU${year}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Student', studentSchema);