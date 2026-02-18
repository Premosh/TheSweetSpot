import User from "../models/userModel.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { verifyEmail } from "../emailVerify/verifyEmail.js"
import Session from "../models/sessionModel.js"
import { sendOTPMail } from "../emailVerify/sendOTPMail.js"

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Please fill all fields" })
        }
        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({ name, email, password: hashedPassword })
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '10m' })
        verifyEmail(token, email)
        user.token = token
        await user.save()
        res.status(200).json({ success: true, message: "User registered successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Error registering user", error })
    }
}

export const verify = async (req, res) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: "Unauthorized token due to missing or invalid token" })
        }
        const token = authHeader.split(' ')[1]
        let decoded
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET)
        } catch (err) {
            if (err.name === 'TokenExpiredError') {
                return res.status(401).json({ success: false, message: "Unauthorized token due to expired token" })
            }
            return res.status(401).json({ success: false, message: "Token verification failed" })
        }
        const user = await User.findById(decoded.id)
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        user.token = null
        user.isVerified = true
        await user.save()
        res.status(200).json({ success: true, message: "Email verified successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Error verifying email", error })
    }
}

export const reVerify = async (req, res) => {
    try {
        const { email } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '10m' })
        verifyEmail(token, email)
        user.token = token
        await user.save()
        res.status(200).json({ success: true, message: "Verification email sent successfully", token: user.token})
    } catch (error) {
        res.status(500).json({ success: false, message: "Error sending verification email", error })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Please fill all fields" })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid credentials" })
        }
        if (!user.isVerified) {
            return res.status(401).json({ success: false, message: "Please verify your email before logging in" })
        }
        const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })
        const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
        user.isLoggedIn = true
        await user.save()

        //Check existing session and delete it before creating a new one
        const existingSession = await Session.findOne({ userId: user._id })
        if (existingSession) {
            await Session.deleteOne({ userId: user._id })
        }

        // Create a new session for the user
        await Session.create({ userId: user._id })
        res.status(200).json({ success: true, message: "Login successful", user: user, accessToken, refreshToken })
    } catch (error) {
        res.status(500).json({ success: false, message: "Error logging in user", error })
    }
}

export const logout = async (req, res) => {
    try {
        const userId = req.id
        await Session.deleteMany({ userId })
        await User.findByIdAndUpdate(userId, { isLoggedIn: false })
        res.status(200).json({ success: true, message: "Logout successful" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Error logging out user", error })
    }
}

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)
        user.otp = otp
        user.otpExpiry = otpExpiry
        await user.save()
        await sendOTPMail(otp, email)
        res.status(200).json({ success: true, message: "OTP sent to email successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message})
    }
}

export const verifyOTP = async (req, res) => {
    try {
        const {otp} =req.body
        const email = req.params.email
        if (!otp) {
            return res.status(400).json({ success: false, message: "Please provide OTP" })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        if (user.otp !== otp) {
            return res.status(400).json({ success: false, message: "Invalid OTP" })
        }
        if (user.otpExpiry < new Date()) {
            return res.status(400).json({ success: false, message: "OTP expired" })
        }
        user.otp = null
        user.otpExpiry = null
        await user.save()
        res.status(200).json({ success: true, message: "OTP verified successfully" })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message})
    }
}

export const resetPassword = async (req, res) => {
    try {
        const {newPassword, confirmPassword} = req.body
        const email = req.params.email
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        if (!newPassword || !confirmPassword) {
            return res.status(400).json({ success: false, message: "Please fill all fields" })
        }
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ success: false, message: "Passwords do not match" })
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        user.password = hashedPassword
        await user.save()
        res.status(200).json({ success: true, message: "Password reset successful" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message})
    }
}

export const allUsers = async (_, res) => {
    try {
        const users = await User.find()
        res.status(200).json({ success: true, users })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message})
    }
}

export const getUserByID = async (req, res) => {
    try {
        const {userId} = req.params
        const user = await User.findById(userId).select('-password -token -otp -otpExpiry')
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        res.status(200).json({ success: true, user })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message})
    }
}