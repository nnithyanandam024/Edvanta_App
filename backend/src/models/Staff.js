const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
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
  designation: {
    type: String,
    enum: ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer', 
           'Senior Lecturer', 'HOD', 'Dean', 'Lab Assistant', 'Teaching Assistant'],
    required: [true, 'Designation is required']
  },
  mobileNumber: {
    type: String,
    required: [true, 'Mobile number is required'],
    match: [/^\d{10}$/, 'Please enter a valid 10-digit mobile number']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  qualification: {
    type: String,
    enum: ['Ph.D', 'M.Tech', 'M.Sc', 'M.Phil', 'MBA', 'MCA', 'B.Tech', 'B.Sc', 'B.E'],
    required: false
  },
  experience: {
    type: Number,
    min: 0,
    default: 0
  },
  subject: {
    type: String,
    enum: ['Computer Science', 'Information Technology', 'Mechanical Engineering', 
           'Civil Engineering', 'Electrical Engineering', 'Electronics', 
           'Mathematics', 'Physics', 'Chemistry', 'Management'],
    required: false
  },
  avatarUri: {
    type: String,
    default: null
  },
  employeeId: {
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

// Generate employee ID before saving
staffSchema.pre('save', async function(next) {
  if (!this.employeeId) {
    const year = new Date().getFullYear();
    const count = await this.constructor.countDocuments();
    this.employeeId = `EMP${year}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Staff', staffSchema);