const jwt = require("jsonwebtoken")
require("dotenv").config()

// Protect routes
exports.authuser = (req, res, next) => {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({ message: "Authentication required" })

    try {
        const verified = jwt.verify(token, process.env.secretkey)
        req.user = verified
        next()
    } catch (err) {
        res.status(401).json({ message: "Token invalid or expired" })
    }
}

// Role-based authorization
exports.authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ message: "Please login" })
        if (!roles.includes(req.user.usertype)) {
            return res.status(403).json({ message: "Access denied" })
        }
        next()
    }
}
