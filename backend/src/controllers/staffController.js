const User = require('../models/Users');

const staffController = {
  // Create new staff member
  createStaff: async (req, res) => {
    try {
      const {
        name,
        dob,
        gender,
        designation,
        mobileNumber,
        email,
        qualification,
        experience,
        subject,
      } = req.body;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Staff member with this email already exists',
        });
      }

      // Generate employee ID
      const employeeId = await generateEmployeeId();

      // Create new staff user
      const newStaff = new User({
        name,
        email,
        password: generateTemporaryPassword(), // You might want to send this via email
        role: 'staff',
        phone: mobileNumber,
        employeeId,
        department: subject, // Using subject as department
        // Additional staff-specific fields can be added here
        profileImage: req.file ? req.file.path : null, // If using file upload
      });

      await newStaff.save();

      // Remove password from response
      const staffResponse = newStaff.toObject();
      delete staffResponse.password;

      res.status(201).json({
        success: true,
        message: 'Staff member enrolled successfully',
        data: staffResponse,
      });
    } catch (error) {
      console.error('Staff enrollment error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  },

  // Get all staff members
  getAllStaff: async (req, res) => {
    try {
      const staffMembers = await User.find({ role: 'staff' })
        .select('-password')
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        data: staffMembers,
      });
    } catch (error) {
      console.error('Get staff error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },

  // Get staff by ID
  getStaffById: async (req, res) => {
    try {
      const staff = await User.findOne({ 
        _id: req.params.id, 
        role: 'staff' 
      }).select('-password');

      if (!staff) {
        return res.status(404).json({
          success: false,
          message: 'Staff member not found',
        });
      }

      res.status(200).json({
        success: true,
        data: staff,
      });
    } catch (error) {
      console.error('Get staff by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },

  // Update staff member
  updateStaff: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const updatedStaff = await User.findOneAndUpdate(
        { _id: id, role: 'staff' },
        updateData,
        { new: true, runValidators: true }
      ).select('-password');

      if (!updatedStaff) {
        return res.status(404).json({
          success: false,
          message: 'Staff member not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Staff member updated successfully',
        data: updatedStaff,
      });
    } catch (error) {
      console.error('Update staff error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },

  // Delete staff member
  deleteStaff: async (req, res) => {
    try {
      const staff = await User.findOneAndDelete({ 
        _id: req.params.id, 
        role: 'staff' 
      });

      if (!staff) {
        return res.status(404).json({
          success: false,
          message: 'Staff member not found',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Staff member deleted successfully',
      });
    } catch (error) {
      console.error('Delete staff error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  },
};

// Helper function to generate employee ID
async function generateEmployeeId() {
  const prefix = 'EMP';
  const year = new Date().getFullYear().toString().slice(-2);
  
  // Find the latest staff member to increment the sequence
  const latestStaff = await User.findOne({ role: 'staff' })
    .sort({ employeeId: -1 });
  
  let sequence = 1;
  if (latestStaff && latestStaff.employeeId) {
    const lastSequence = parseInt(latestStaff.employeeId.slice(-4));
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

module.exports = staffController;