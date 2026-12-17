
/* ------------------------------
   1. Get HTML Elements
------------------------------ */

const employeeTableBody = document.getElementById("employeeTableBody");

const employeeModal = document.getElementById("employeeModal");
const employeeForm = document.getElementById("employeeForm");

const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelBtn = document.getElementById("cancelBtn");

const modalTitle = document.getElementById("modalTitle");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

/* ------------------------------
   2. Store Employee Data
------------------------------ */

let employees = [];


/* ------------------------------
   3. Format Salary
------------------------------ */

const formatSalary = (salary) => {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(salary);

};


/* ------------------------------
   4. Prevent HTML Injection
------------------------------ */

const escapeHTML = (value) => {

    return String(value ?? "").replace(/[&<>"']/g, (character) => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];

    });

};


/* ------------------------------
   5. Display Employees
------------------------------ */

const displayEmployees = (employeeList) => {

    if (employeeList.length === 0) {

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No employees found.
                </td>
            </tr>
        `;

        return;
    }


    employeeTableBody.innerHTML = employeeList.map((employee) => {

        return `
            <tr>

                <td>${escapeHTML(employee.name)}</td>

                <td>${escapeHTML(employee.email)}</td>

                <td>${escapeHTML(employee.department)}</td>

                <td>${escapeHTML(employee.role)}</td>

                <td>${formatSalary(employee.salary)}</td>

                <td>
                    <div class="action-buttons">

                        <button
                            class="edit-btn"
                            data-id="${escapeHTML(employee._id)}">
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            data-id="${escapeHTML(employee._id)}">
                            Delete
                        </button>

                    </div>
                </td>

            </tr>
        `;

    }).join("");

};


/* ------------------------------
   6. Update Dashboard Statistics
------------------------------ */

const updateStatistics = () => {

    // Total number of employees
    document.getElementById("totalEmployees").textContent =
        employees.length;


    // Count unique departments
    const departments = [
        ...new Set(employees.map(employee => employee.department))
    ];

    document.getElementById("totalDepartments").textContent =
        departments.length;


    // Calculate average salary
    const totalSalary = employees.reduce((total, employee) => {
        return total + Number(employee.salary);
    }, 0);

    const averageSalary = employees.length
        ? totalSalary / employees.length
        : 0;

    document.getElementById("averageSalary").textContent =
        formatSalary(averageSalary);

};


/* ------------------------------
   7. Load Employees from Backend
------------------------------ */

const loadEmployees = async () => {

    try {

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    Loading employees...
                </td>
            </tr>
        `;

        employees = await getEmployeesAPI();

        filterAndSortEmployees();

        updateStatistics();

    } catch (error) {

        console.error("Error loading employees:", error);

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    Unable to load employees. Please try again.
                </td>
            </tr>
        `;

        alert(error.message);

    }

};


/* ------------------------------
   8. Open and Close Modal
------------------------------ */

const openModal = () => {

    employeeModal.classList.add("show");

};

const closeModal = () => {

    employeeModal.classList.remove("show");

    employeeForm.reset();

    document.getElementById("employeeId").value = "";

    modalTitle.textContent = "Add Employee";

};


/* ------------------------------
   9. Add Employee Button
------------------------------ */

addEmployeeBtn.addEventListener("click", () => {

    employeeForm.reset();

    document.getElementById("employeeId").value = "";

    modalTitle.textContent = "Add Employee";

    openModal();

});


/* ------------------------------
   10. Close Modal Buttons
------------------------------ */

closeModalBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);


// Close modal when clicking outside the form
employeeModal.addEventListener("click", (event) => {

    if (event.target === employeeModal) {
        closeModal();
    }

});


/* ------------------------------
   11. Add or Update Employee
------------------------------ */

employeeForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    // Collect form values
    const employeeData = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        department: document.getElementById("department").value.trim(),

        role: document.getElementById("role").value.trim(),

        salary: Number(document.getElementById("salary").value),

        joinDate: document.getElementById("joinDate").value

    };


    // Get employee ID if editing
    const employeeId = document.getElementById("employeeId").value;


    try {

        if (employeeId) {

            // Update existing employee
            await updateEmployeeAPI(employeeId, employeeData);

            alert("Employee updated successfully!");

        } else {

            // Add new employee
            await addEmployeeAPI(employeeData);

            alert("Employee added successfully!");

        }


        closeModal();

        await loadEmployees();

    } catch (error) {

        console.error("Error saving employee:", error);

        alert(error.message);

    }

});


/* ------------------------------
   12. Edit and Delete Employees
------------------------------ */

employeeTableBody.addEventListener("click", async (event) => {

    const employeeId = event.target.dataset.id;


    // Edit Employee
    if (event.target.classList.contains("edit-btn")) {

        const employee = employees.find((item) => {
            return item._id === employeeId;
        });

        if (!employee) return;


        document.getElementById("employeeId").value = employee._id;

        document.getElementById("name").value = employee.name;

        document.getElementById("email").value = employee.email;

        document.getElementById("department").value = employee.department;

        document.getElementById("role").value = employee.role;

        document.getElementById("salary").value = employee.salary;

        document.getElementById("joinDate").value =
            new Date(employee.joinDate).toISOString().split("T")[0];


        modalTitle.textContent = "Edit Employee";

        openModal();

    }


    // Delete Employee
    if (event.target.classList.contains("delete-btn")) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;


        try {

            await deleteEmployeeAPI(employeeId);

            alert("Employee deleted successfully!");

            await loadEmployees();

        } catch (error) {

            console.error("Error deleting employee:", error);

            alert(error.message);

        }

    }

});



/* ------------------------------
   13. Search and Sort Employees
------------------------------ */

// Apply search and sorting together
const filterAndSortEmployees = () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    // Filter employees
    let filteredEmployees = employees.filter((employee) => {

        return (
            employee.name.toLowerCase().includes(searchValue) ||
            employee.email.toLowerCase().includes(searchValue) ||
            employee.department.toLowerCase().includes(searchValue) ||
            employee.role.toLowerCase().includes(searchValue)
        );

    });

    // Sort employees
    const sortValue = sortSelect.value;

    if (sortValue === "name") {

        filteredEmployees.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    } else if (sortValue === "salaryLow") {

        filteredEmployees.sort((a, b) =>
            Number(a.salary) - Number(b.salary)
        );

    } else if (sortValue === "salaryHigh") {

        filteredEmployees.sort((a, b) =>
            Number(b.salary) - Number(a.salary)
        );

    } else if (sortValue === "department") {

        filteredEmployees.sort((a, b) =>
            a.department.localeCompare(b.department)
        );

    }

    displayEmployees(filteredEmployees);

};


// Search employees when typing
searchInput.addEventListener("input", filterAndSortEmployees);


// Sort employees when an option is selected
sortSelect.addEventListener("change", filterAndSortEmployees);



/* ------------------------------
   14. Start Dashboard
------------------------------ */

// Load employees when the page opens
loadEmployees();

/* ------------------------------
   15. Sidebar Navigation
------------------------------ */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});
