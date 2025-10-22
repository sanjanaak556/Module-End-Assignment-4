const express = require("express")
const router = express.Router()
const caseController = require("../controllers/caseController")
const { authuser, authorizeRoles } = require("../middleware/auth")

router.post("/", authuser, authorizeRoles("admin", "employee", "manager"), caseController.createCase)
router.get("/", authuser, authorizeRoles("admin", "employee", "manager"), caseController.getAllCases)
router.get("/mycases", authuser, authorizeRoles("customer"), caseController.getMyCases)
router.put("/:id", authuser, authorizeRoles("admin", "employee", "manager"), caseController.updateCase)
router.delete("/:id", authuser, authorizeRoles("admin", "employee", "manager"), caseController.deleteCase)

module.exports = router
