const User = require("../models/userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
require("dotenv").config()

// Register user
exports.createUser = async (req, res) => {
    try {
        const { firstname, lastname, email, username, password, usertype } = req.body

        // Only admin/employee/manager can create new users
        if (!["admin", "employee", "manager"].includes(req.user?.usertype)) {
            return res.status(403).json({ message: "Not authorized to create users" })
        }
        const userExists = await User.findOne({ email })
        if (userExists) return res.status(400).json({ message: "User already exists" })
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({ firstname, lastname, email, username, password: hashedPassword, usertype })
        res.status(201).json({ message: "User registered successfully", user: newUser })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) return res.status(400).json({ message: "User not found" })

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ message: "Invalid password" })

        const token = jwt.sign({
            id: user._id,
            username: user.username,
            usertype: user.usertype
        }, process.env.secretkey, { expiresIn: "1d" })

        res.cookie("token", token, { httpOnly: true })
        res.status(200).json({ message: "Login successful", token })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Get profile
exports.getProfile = (req, res) => {
    res.status(200).json({ message: "Success", user: req.user })
}

// Admin Dashboard
exports.adminDashboard = (req, res) => {
    res.status(200).json({ message: `Welcome Admin, ${req.user.username}`, user: req.user })
}

// Common dashboard
exports.commonDashboard = (req, res) => {
    res.json({ message: `Welcome ${req.user.usertype}, ${req.user.username}` })
}

// Logout
exports.logoutUser = (req, res) => {
    res.clearCookie("token")
    res.status(200).json({ message: "Logged out successfully" })
}

// First admin registration (no auth required)
exports.createFirstAdmin = async (req, res) => {
    try {
        const { firstname, lastname, email, username, password } = req.body
        // Check if an admin already exists
        const existingAdmin = await User.findOne({ usertype: "admin" })
        if (existingAdmin) {
            return res.status(403).json({ message: "Admin already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const admin = await User.create({
            firstname,
            lastname,
            email,
            username,
            password: hashedPassword,
            usertype: "admin"
        })
        res.status(201).json({ message: "First admin created", user: admin })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

