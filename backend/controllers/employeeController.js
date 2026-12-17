
const Employee = require("../models/Employee");

// CREATE - Add a new employee
const addEmployee = async (req, res) => {
    try {
        const { name, email, department, role, salary, joinDate } = req.body;

        // Check if all fields are provided
        if (!name || !email || !department || !role || !salary || !joinDate) {
            return res.status(400).json({
                message: "Please provide all employee details"
            });
        }

        // Check for duplicate email
        const existingEmployee = await Employee.findOne({ email });

        if (existingEmployee) {
            return res.status(400).json({
                message: "An employee with this email already exists"
            });
        }

        const employee = await Employee.create({
            name,
            email,
            department,
            role,
            salary,
            joinDate
        });

        res.status(201).json({
            message: "Employee added successfully",
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding employee",
            error: error.message
        });
    }
};


// READ - Get all employees
const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Employees retrieved successfully",
            count: employees.length,
            employees
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving employees",
            error: error.message
        });
    }
};


// READ - Get one employee by ID
const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee retrieved successfully",
            employee
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid employee ID"
            });
        }

        res.status(500).json({
            message: "Error retrieving employee",
            error: error.message
        });
    }
};


// UPDATE - Update employee details
const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee updated successfully",
            employee
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid employee ID"
            });
        }

        if (error.code === 11000) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: "Error updating employee",
            error: error.message
        });
    }
};


// DELETE - Delete an employee
const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid employee ID"
            });
        }

        res.status(500).json({
            message: "Error deleting employee",
            error: error.message
        });
    }
};


// Export all controller functions
module.exports = {
    addEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
