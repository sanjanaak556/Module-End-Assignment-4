const mongoose = require("mongoose")

const caseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Case title is required"],
        },
        description: {
            type: String,
            required: [true, "Case description is required"],
        },
        status: {
            type: String,
            enum: ["Open", "In Progress", "Closed"],
            default: "Open",
        },
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: true,
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Employee",
        },
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
        },
    },
)

module.exports = mongoose.model("Case", caseSchema)
