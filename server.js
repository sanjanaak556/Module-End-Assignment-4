const express = require("express")
const app = express()
require('dotenv').config()
const connectDb = require('./config/db')

// connect to MongoDB
connectDb()

app.use(express.json())

// Default route
app.get('/', (req, res) => {
    res.send("Welcome to Laptop Repair CRM Backend!")
})

// Import routes
const customerRoutes = require("./routes/customerRoutes")
const caseRoutes = require("./routes/caseRoutes")
const authRoutes = require("./routes/authRoutes")

// Use routes
app.use("/api/customers", customerRoutes)
app.use("/api/cases", caseRoutes)
app.use("/api/auth", authRoutes)

app.listen(process.env.PORT, () => {
    console.log(`listening at port ${process.env.PORT}`)
})