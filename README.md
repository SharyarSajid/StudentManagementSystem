# Student Management System

A full-stack Student Management System designed to handle university or school operations efficiently. This platform consists of a modern frontend and a robust backend API to manage students, attendance, administrators, and users based on different roles.

## Project Structure

This repository contains two main modules:

1. **Backend (`UniversityApi`)**: A .NET Core Web API that handles data access, business logic, endpoints, and database interactions.
2. **Frontend (`university-frontend`)**: A modern web application built with React to interact with the backend API and provide an intuitive user interface.

## Tech Stack

- **Backend (API)**: 
  - .NET Core / C#
  - Entity Framework Core (Code-First Migrations)
  - Models for core entities: `Admin`, `Attendance`, `Role`, `Student`, `User`.
- **Frontend (Client)**: 
  - React (created with Create React App)
  - Axios (for API communication)
  - React Router DOM (for navigation)

## Features (Proposed overview)

- **User & Role Management**: System handles different user roles including Administrative staff and standard Users.
- **Student Records**: Maintain complete records for students within the institution.
- **Attendance Tracking**: Includes functionality to manage and record daily attendance for students.

## Getting Started

### Prerequisites

- Node.js (for the frontend)
- .NET SDK (for the backend API)
- SQL Server (or your configured database provider)

### Setup the Backend (UniversityApi)

1. Open a terminal and navigate to the `UniversityApi` directory.
2. Ensure your database connection string in `appsettings.json` or `appsettings.Development.json` is correctly configured.
3. Apply Entity Framework migrations to create the database:
   ```bash
   dotnet ef database update
   ```
4. Run the API:
   ```bash
   dotnet run
   ```

### Setup the Frontend (university-frontend)

1. Open a separate terminal and navigate to the `university-frontend` directory.
2. Install the necessary Node dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. The frontend will typically be accessible on `http://localhost:3000`. Ensure that backend API URLs match the frontend environment variables (`.env`).

## License

This project is licensed under the [MIT License](LICENSE).
