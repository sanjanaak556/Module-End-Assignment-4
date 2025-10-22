const express = require("express")
const router = express.Router()
const customerController = require("../controllers/customerController")
const { authuser, authorizeRoles } = require("../middleware/auth")

router.post("/customers", authuser, authorizeRoles("admin", "employee", "manager"), customerController.createCustomer)
router.get("/customers", authuser, authorizeRoles("admin", "employee", "manager"), customerController.getAllCustomers)
router.get("/customers/me", authuser, authorizeRoles("customer"), customerController.getMyProfile)
router.put("/customers/:id", authuser, authorizeRoles("admin", "employee", "manager"), customerController.updateCustomer)
router.patch("/customers/:id", authuser, authorizeRoles("admin", "employee", "manager"), customerController.updateCustomer)
router.delete("/customers/:id", authuser, authorizeRoles("admin", "employee"), customerController.deleteCustomer)

module.exports = router
