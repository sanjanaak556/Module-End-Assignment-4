const mongoose = require("mongoose")

const customerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Customer name is required"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
        },
        address: {
            type: String,
        },
        deviceType: {
            type: String, // e.g., "Laptop", "Desktop", "Tablet"
            required: [true, "Device type is required"],
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
)

module.exports = mongoose.model("Customer", customerSchema)
