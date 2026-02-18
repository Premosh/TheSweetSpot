import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    profilePicture: {
        type: String,
        default: ""
    },
    profilePicturePublicId: {
        type: String,
        default: ""
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['customer', 'admin'],
        default: 'customer'
    },
    address: {
        type: String,
        default: ""
    },
    token: {
        type: String,
        default: ""
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isLoggedIn: {
        type: Boolean,
        default: false
    },
    otp: {
        type: String,
        default: ""
    },
    otpExpiry: {
        type: Date,
        default: null
    },
    phoneNumber: {
        type: String,
        default: ""
    }
}, { timestamps: true })
const User = mongoose.model("User", userSchema)
export default User;