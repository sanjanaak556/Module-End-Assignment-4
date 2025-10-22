const Customer = require("../models/customerModel")

// CREATE a new customer
exports.createCustomer = async (req, res) => {
    try {
        const { name, email, password, phone, address, deviceType, status } = req.body

        const existingCustomer = await Customer.findOne({ email })
        if (existingCustomer) {
            return res.status(400).json({ message: "Customer already exists with this email" })
        }

        const newCustomer = new Customer({
            name,
            email,
            password,
            phone,
            address,
            deviceType,
            status,
        })

        await newCustomer.save()
        res.status(201).json({ message: "Customer added successfully", customer: newCustomer })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// GET all customers
exports.getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find()
        res.status(200).json({ message: "All customers fetched", customers })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Get profile for logged-in customer 
exports.getMyProfile = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id)
        if (!customer) return res.status(404).json({ message: "Customer not found" })
        res.status(200).json({ message: "Success", data: customer })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// UPDATE (PUT) customer by ID
exports.updateCustomer = async (req, res) => {
    try {
        const { id } = req.params
        const updatedCustomer = await Customer.findByIdAndUpdate(id, req.body, { new: true })

        if (!updatedCustomer) {
            return res.status(404).json({ message: "Customer not found" })
        }

        res.status(200).json({ message: "Customer updated successfully", customer: updatedCustomer })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// PATCH (partial update)
exports.patchCustomer = async (req, res) => {
    try {
        const { id } = req.params
        const updatedCustomer = await Customer.findByIdAndUpdate(id, req.body, { new: true })

        if (!updatedCustomer) {
            return res.status(404).json({ message: "Customer not found" })
        }

        res.status(200).json({ message: "Customer details partially updated", customer: updatedCustomer })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
};

// DELETE customer
exports.deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCustomer = await Customer.findByIdAndDelete(id)

        if (!deletedCustomer) {
            return res.status(404).json({ message: "Customer not found" })
        }

        res.status(200).json({ message: "Customer deleted successfully" })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}
