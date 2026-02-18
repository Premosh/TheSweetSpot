import User from "../models/userModel.js"
import jwt from "jsonwebtoken"

export const isAuthenticated = async (req, res, next) => {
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
            return res.status(401).json({ success: false, message: "Access denied due to invalid token" })
        }
        const user = await User.findById(decoded.id)
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        req.user = user
        req.id = user._id
        next()
    } catch (error) {
        res.status(500).json({ success: false, message: "Error authenticating user", error })
    }

}

export const isAdmin = async (req, res, next) => {
    if(req.user && req.user.role === 'admin') {
        next()
    }
    else{
        return res.status(400).json({message: "Access denied; You do not have the permissions"})
    }
}
