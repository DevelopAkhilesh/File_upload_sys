import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true, // Creates a unique index in MongoDB Atlas
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        // Note: You handle hashing in the controller, 
        // but the DB still needs to store the final string.
    },
    usedStorage: {
        type: Number,
        default: 0 // Track size in bytes (e.g., 1024 = 1KB)
    },
    totalQuota: {
        type: Number,
        default: 104857600 // Default limit (e.g., 100MB)
    }
}, { 
    timestamps: true // Automatically adds createdAt and updatedAt
});

const User = mongoose.model('User', userSchema);

export default User;