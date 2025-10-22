const express = require("express")
const router = express.Router()
const authController = require("../controllers/authController")
const auth = require("../middleware/auth")

router.post("/register", auth.authuser, auth.authorizeRoles("admin", "employee", "manager"), authController.createUser)
router.post("/login", authController.loginUser)
router.get("/profile", auth.authuser, authController.getProfile)
router.get("/admin/dashboard", auth.authuser, auth.authorizeRoles("admin"), authController.adminDashboard)
router.get("/common/dashboard", auth.authuser, auth.authorizeRoles("admin", "employee", "manager", "customer"), authController.commonDashboard)
router.get("/logout", authController.logoutUser)

// Register first admin (no auth required)
router.post("/register-admin", authController.createFirstAdmin)


module.exports = router
