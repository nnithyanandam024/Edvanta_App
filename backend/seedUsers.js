const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/attendencedb';

// User Schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'student', 'staff', 'parent'],
        default: 'student'
    },
    phone: {
        type: String,
        trim: true
    },
    profileImage: {
        type: String,
        default: null
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Users = mongoose.model('Users', userSchema, 'users');

// Initial users data
const initialUsers = [
    {
        name: 'Admin User',
        email: 'admin@gmail.com',
        password: 'admin123',
        role: 'admin',
        phone: '1234567890',
        isActive: true
    },
    {
        name: 'Student User',
        email: 'student@gmail.com',
        password: 'student123',
        role: 'student',
        phone: '1234567891',
        isActive: true
    },
    {
        name: 'Staff User',
        email: 'staff@gmail.com',
        password: 'staff123',
        role: 'staff',
        phone: '1234567892',
        isActive: true
    },
    {
        name: 'Parent User',
        email: 'parent@gmail.com',
        password: 'parent123',
        role: 'parent',
        phone: '1234567893',
        isActive: true
    }
];

const seedUsers = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB Connected');

        // Clear existing users (optional - comment out if you want to keep existing data)
        await Users.deleteMany({});
        console.log('Cleared existing users');

        // Hash passwords and create users
        for (let userData of initialUsers) {
            // Hash password
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            
            // Create user
            const user = await Users.create({
                ...userData,
                password: hashedPassword
            });

            console.log(`Created user: ${user.email} (${user.role})`);
        }

        console.log('\nAll users seeded successfully!');
        console.log('\nLogin credentials:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Admin:   admin@gmail.com   / admin123');
        console.log('Student: student@gmail.com / student123');
        console.log('Staff:   staff@gmail.com   / staff123');
        console.log('Parent:  parent@gmail.com  / parent123');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding users:', error);
        process.exit(1);
    }
};

// Run the seed function
seedUsers();