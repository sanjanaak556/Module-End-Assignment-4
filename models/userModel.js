const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    usertype: { type: String, enum: ["admin", "employee", "manager", "customer"], default: "customer" }

})

module.exports = mongoose.model("User", userSchema)
