const Case = require("../models/caseModel")

// Create a new case
exports.createCase = async (req, res) => {
    try {
        const newCase = await Case.create(req.body);
        res.status(201).json({ message: "Case created successfully", data: newCase })
    } catch (error) {
        res.status(400).json({ message: "Error creating case", error: error.message })
    }
}

// Get all cases
exports.getAllCases = async (req, res) => {
    try {
        const cases = await Case.find().populate("customer assignedTo")
        res.status(200).json(cases)
    } catch (error) {
        res.status(500).json({ message: "Error fetching cases", error: error.message })
    }
}

// Get cases assigned to logged-in customer (customer only)
exports.getMyCases = async (req, res) => {
    try {
        const myCases = await Case.find({ customer: req.user.id }).populate("assignedTo")
        res.status(200).json({ message: "Success", data: myCases })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Update a case
exports.updateCase = async (req, res) => {
    try {
        const updatedCase = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!updatedCase) return res.status(404).json({ message: "Case not found" })
        res.status(200).json({ message: "Case updated successfully", data: updatedCase })
    } catch (error) {
        res.status(400).json({ message: "Error updating case", error: error.message })
    }
}

// Delete a case
exports.deleteCase = async (req, res) => {
    try {
        const deletedCase = await Case.findByIdAndDelete(req.params.id)
        if (!deletedCase) return res.status(404).json({ message: "Case not found" })
        res.status(200).json({ message: "Case deleted successfully", data: deletedCase })
    } catch (error) {
        res.status(500).json({ message: "Error deleting case", error: error.message })
    }
}
