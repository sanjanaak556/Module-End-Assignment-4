const express = require("express")
const router = express.Router()
const caseController = require("../controllers/caseController")
const { authuser, authorizeRoles } = require("../middleware/auth")

router.post("/case", authuser, authorizeRoles("admin", "employee", "manager"), caseController.createCase)
router.get("/case", authuser, authorizeRoles("admin", "employee", "manager"), caseController.getAllCases)
router.get("/case/mycases", authuser, authorizeRoles("customer"), caseController.getMyCases)
router.put("/case/:id", authuser, authorizeRoles("admin", "employee", "manager"), caseController.updateCase)
router.delete("/case/:id", authuser, authorizeRoles("admin", "employee", "manager"), caseController.deleteCase)

module.exports = router
