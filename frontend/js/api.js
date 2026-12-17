
/* ------------------------------
   API Configuration
------------------------------ */

const API_URL = "http://localhost:5000/api/employees";


/* ------------------------------
   GET - Fetch All Employees
------------------------------ */

const getEmployeesAPI = async () => {

    const response = await fetch(API_URL);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch employees");
    }

    return data.employees;
};


/* ------------------------------
   POST - Add Employee
------------------------------ */

const addEmployeeAPI = async (employeeData) => {

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employeeData)

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to add employee");
    }

    return data;
};


/* ------------------------------
   PUT - Update Employee
------------------------------ */

const updateEmployeeAPI = async (id, employeeData) => {

    const response = await fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employeeData)

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to update employee");
    }

    return data;
};


/* ------------------------------
   DELETE - Remove Employee
------------------------------ */

const deleteEmployeeAPI = async (id) => {

    const response = await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to delete employee");
    }

    return data;
};
