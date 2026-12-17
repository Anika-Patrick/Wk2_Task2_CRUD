
const express = require("express");

const router = express.Router();

const {
    addEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employeeController");

// CREATE
router.post("/", addEmployee);

// READ ALL
router.get("/", getEmployees);

// READ ONE
router.get("/:id", getEmployeeById);

// UPDATE
router.put("/:id", updateEmployee);

// DELETE
router.delete("/:id", deleteEmployee);

module.exports = router;
