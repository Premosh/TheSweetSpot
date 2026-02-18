import express, { Router } from 'express'
import { register, verify, reVerify, login, logout, forgotPassword, verifyOTP, resetPassword, allUsers, getUserByID} from '../controllers/userController.js'
import { isAdmin, isAuthenticated } from '../middleware/isAuthenticated.js'

const  router = express.Router()

router.post('/register', register)
router.post('/verify', verify)
router.post('/re-verify', reVerify)
router.post('/login', login)
router.post('/logout',isAuthenticated, logout)
router.post('/forgot-password', forgotPassword)
router.post('/verify-otp/:email', verifyOTP)
router.post('/reset-password/:email', resetPassword)
router.get('/all-users',isAuthenticated, isAdmin, allUsers)
router.get('/get-user-by-id/:userId', getUserByID)

export default router