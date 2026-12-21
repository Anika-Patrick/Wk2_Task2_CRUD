# Wk2_Task2_CRUD
A full-stack Employee Management System built using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB, supporting complete CRUD operations.

1. About the Project:
TEAMTRACK – Employee Management System is a full-stack web application developed to manage employee information efficiently.The application allows an administrator to add, view, search, update and delete employee records through a simple and user-friendly dashboard.
It uses a REST API built with Node.js and Express.js to communicate with a MongoDB database, where employee information is stored and managed.
The main objective of this project is to understand how frontend applications interact with backend APIs and databases to perform CRUD (Create, Read, Update and Delete) operations.

2. Project Features:
- Dashboard: Displays an overview of employee information, including total employees, number of departments and average salary.
- Add Employee: Allows the administrator to add new employees with details such as name, email, department, job role, salary and joining date.
- View Employees: Retrieves and displays employee records stored in the MongoDB database.
- Search Employees: Allows employees to be searched using their name, email, department or job role.
- Sort Employees: Provides options to sort employee records by name, department and salary.
- Edit Employee: Allows existing employee details to be updated through a pre-filled form.
- Delete Employee: Allows employee records to be deleted after confirmation.
- Form Validation: Uses HTML form validation and backend validation to ensure employee details are entered correctly.
- REST API Integration: Connects the frontend with the backend using JavaScript Fetch API.
- Database Integration: Uses MongoDB Atlas to store and retrieve employee records.
- Error Handling: Displays appropriate messages when operations fail or employee records cannot be retrieved.

3. Tools and Technologies Used:
HTML5 – Creating the structure of the dashboard and employee forms.
CSS3 – Styling the dashboard, sidebar, employee table, forms and responsive layouts.
JavaScript – Handling CRUD operations, search, sorting, form submission and frontend interactions.
Node.js – Running the backend application and handling server-side operations.
Express.js – Creating REST API routes and handling HTTP requests.
MongoDB Atlas – Cloud database used to store employee information.
Postman – Testing API endpoints such as GET, POST, PUT and DELETE.

4. Project Structure:
Wk2_Task2_CRUD/
│
├── frontend/
│   │
│   ├── index.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── api.js
│       └── employees.js
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── employeeController.js
│   │
│   ├── models/
│   │   └── Employee.js
│   │
│   ├── routes/
│   │   └── employeeRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env
│   └── .env.example
│
├── postman/
│   └── TeamTrack_API.json
│
├── screenshots/
│   ├── 01-dashboard.png
│   ├── 02-add-employee.png
│   ├── 03-employee-list.png
│   ├── 04-edit-employee.png
│   ├── 05-delete-employee.png
│   └── 06-postman-api.png
│
├── .gitignore
└── README.md


6. Setup Instructions:

S1: Clone the repository
git clone https://github.com/Anika-Patrick/Wk2_Task2_CRUD.git

S2: Open the project folder
cd Wk2_Task2_CRUD

S3: Open the project in VS Code

S4: Install backend dependencies
cd backend
npm install

S5: Start the backend server
npm run dev
The backend will run at:
http://localhost:5000

S6: Run the frontend
Open frontend/index.html using the Live Server extension in VS Code.
The application will open in your browser and communicate with the backend running on port 5000.

S7: Test API endpoints
Import postman/TeamTrack_API.json into Postman to test the available employee API requests.

7. Contact Information:
Project: TEAMTRACK – Employee Management System
Task: WeIntern Week 2 – Task 2 (CRUD Application)
GitHub: https://github.com/Anika-Patrick

