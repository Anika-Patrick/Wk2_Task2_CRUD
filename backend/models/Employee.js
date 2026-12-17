
const mongoose = require("mongoose");

// Employee schema
const employeeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    department: {
        type: String,
        required: true,
        trim: true
    },

    role: {
        type: String,
        required: true,
        trim: true
    },

    salary: {
        type: Number,
        required: true,
        min: 1
    },

    joinDate: {
        type: Date,
        required: true
    }

}, { timestamps: true });

// Create Employee model
const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
