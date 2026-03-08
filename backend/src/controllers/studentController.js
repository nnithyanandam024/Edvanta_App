const User = require('../models/Users');

const studentController = {
  // Create new student
  createStudent: async (req, res) => {
    try {
      const {
        name,
        dob,
        gender,
        degree,
        mobileNumber,
        specification,
        email,
      } = req.body;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Student with this email already exists',
        });
      }

      // Generate enrollment number
      const enrollmentNumber = await generateEnrollmentNumber();

      // Create new student user
      const newStudent = new User({
        name,
        email,
        password: generateTemporaryPassword(),
        role: 'student',
        phone: mobileNumber,
        enrollmentNumber,
        course: degree,
        department: specification,
        // Additional student-specific fields
        profileImage: req.file ? req.file.path : null,
      });

      await newStudent.save();

      // Remove password from response
      const studentResponse = newStudent.toObject();
      delete studentResponse.password;

      res.status(201).json({
        success: true,
        message: 'Student enrolled successfully',
        data: studentResponse,
      });
    } catch (error) {
      console.error('Student enrollment error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  },

  // Get all students
  getAllStudents: async (req, res) => {
    try {
      const students = await User.find({ role: 'student' })
        .select('-password')
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        data: students,
      });
    } catch (error) {
      console.error('Get students error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },

  // Get student by ID
  getStudentById: async (req, res) => {
    try {
      const student = await User.findOne({ 
        _id: req.params.id, 
        role: 'student' 
      }).select('-password');

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      res.status(200).json({
        success: true,
        data: student,
      });
    } catch (error) {
      console.error('Get student by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },

  // Update student
  updateStudent: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const updatedStudent = await User.findOneAndUpdate(
        { _id: id, role: 'student' },
        updateData,
        { new: true, runValidators: true }
      ).select('-password');

      if (!updatedStudent) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: updatedStudent,
      });
    } catch (error) {
      console.error('Update student error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },

  // Delete student
  deleteStudent: async (req, res) => {
    try {
      const student = await User.findOneAndDelete({ 
        _id: req.params.id, 
        role: 'student' 
      });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: 'Student not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Student deleted successfully',
      });
    } catch (error) {
      console.error('Delete student error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },
};

// Helper function to generate enrollment number
async function generateEnrollmentNumber() {
  const prefix = 'ENR';
  const year = new Date().getFullYear().toString().slice(-2);
  
  // Find the latest student to increment the sequence
  const latestStudent = await User.findOne({ role: 'student' })
    .sort({ enrollmentNumber: -1 });
  
  let sequence = 1;
  if (latestStudent && latestStudent.enrollmentNumber) {
    const lastSequence = parseInt(latestStudent.enrollmentNumber.slice(-4));
    sequence = lastSequence + 1;
  }
  
  return `${prefix}${year}${sequence.toString().padStart(4, '0')}`;
}

// Helper function to generate temporary password
function generateTemporaryPassword() {
  const length = 8;
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}

module.exports = studentController;