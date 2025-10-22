const express = require("express")
const router = express.Router()
const customerController = require("../controllers/customerController")
const { authuser, authorizeRoles } = require("../middleware/auth")

router.post("/", authuser, authorizeRoles("admin", "employee", "manager"), customerController.createCustomer)
router.get("/", authuser, authorizeRoles("admin", "employee", "manager"), customerController.getAllCustomers)
router.get("/me", authuser, authorizeRoles("customer","admin"), customerController.getMyProfile)
router.put("/:id", authuser, authorizeRoles("admin", "employee", "manager"), customerController.updateCustomer)
router.patch("/:id", authuser, authorizeRoles("admin", "employee", "manager"), customerController.updateCustomer)
router.delete("/:id", authuser, authorizeRoles("admin", "employee"), customerController.deleteCustomer)

module.exports = router
