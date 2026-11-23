# User Management System (UMS)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%2B%20MUI%205-61DAFB?logo=react&logoColor=000)](user-management-frontend/)
[![Spring Boot 3](https://img.shields.io/badge/Backend-Spring%20Boot%203.1%20%2B%20Java%2017-6DB33F?logo=springboot&logoColor=fff)](user-management/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=fff)](user-management/src/main/java/com/example/usermanagement/Data/User.java)

A full-stack **User Management System** built with a **React 18 + Material UI** frontend, a **Spring Boot 3 (Java 17)** REST microservice backend, and **MongoDB** document persistence.

It provides a complete employee directory and account administration workflow—including administrator sign-in, live search & paginated listings, unique-username registration, inline modal editing, and account deletion.

---

## Highlights

- **Full CRUD Employee Directory**: View, search, paginate, create, update, and delete employee accounts seamlessly.
- **Spring Boot 3 REST Microservice**: Clean layered architecture (`CorsFilter` → `UserController` → `UserRepository`) powered by Spring Data MongoDB.
- **Session-Aware React SPA**: Protected React Router v6 routes backed by `sessionStorage`, form validation, toast notifications, and modal profile editing.
- **12-Factor Environment Config**: Configurable `SERVER_PORT`, `MONGODB_URI`, `CORS_ALLOWED_ORIGIN`, and `REACT_APP_API_URL` with safe defaults for local development.
- **Readiness Probe**: Built-in `GET /health` endpoint for container orchestrators and uptime checks.

---

## Live UI Showcase

| Administrator Sign-In | Employee Directory Dashboard |
| :---: | :---: |
| ![Login Screen](docs/screenshots/login.png) | ![Employee Directory](docs/screenshots/employee-directory.png) |

| Edit Employee Modal | Register New Employee |
| :---: | :---: |
| ![Edit Employee Modal](docs/screenshots/edit-user-modal.png) | ![Add New Employee](docs/screenshots/add-user.png) |

---

## System Architecture

The application separates presentation, API business logic, and document storage into three independent tiers:

![System Architecture](docs/images/architecture.png)

---

## REST API Reference

Base URL: `http://localhost:8080` (configurable via `SERVER_PORT` / `REACT_APP_API_URL`)

| Endpoint | Method | Query / Body | Description |
| :--- | :---: | :--- | :--- |
| `/health` | `GET` | — | Service readiness check (`{ "status": "ok", "service": "user-management" }`) |
| `/login` | `POST` | `{ username, password }` | Authenticate user credentials |
| `/getAllUser` | `GET` | — | Retrieve all registered user documents |
| `/getUser` | `GET` | `?userId=<id>` | Retrieve a single user by MongoDB ID |
| `/getUser` | `GET` | `?username=<name>` | Check whether a username already exists |
| `/getUser` | `GET` | `?username=<name>&password=<pass>` | Legacy credential lookup (kept for backward compatibility) |
| `/addUser` | `POST` | `User` JSON body | Create and persist a new user |
| `/updateUser` | `PUT` | `User` JSON body (with `userId`) | Update an existing user document |
| `/deleteUser/{userId}` | `DELETE` | Path param `userId` | Delete a user by ID |

### MongoDB Document Schema (`nibm.user`)

```json
{
  "_id": "ObjectId (mapped to userId)",
  "name": "Shahein Ockersz",
  "telephone": "0771234567",
  "email": "shahein.ockersz@example.com",
  "address": "42 Galle Road, Colombo 03",
  "username": "shahein",
  "password": "<password>"
}
```

---

## Getting Started

### Prerequisites

- **Java 17+** (Maven Wrapper `./mvnw` is included—no separate Maven install needed)
- **Node.js 18+** & **npm**
- **MongoDB** (local instance on `mongodb://localhost:27017` or a MongoDB Atlas cluster)

### 1. Clone the Repository

```bash
git clone https://github.com/Ockersz/UMS-react-springboot-mongodb.git
cd UMS-react-springboot-mongodb
```

### 2. Start the Spring Boot Backend (`user-management/`)

*(Optional)* Override defaults with environment variables before launching:

```bash
export SERVER_PORT=8080
export MONGODB_URI=mongodb://localhost:27017/nibm
export CORS_ALLOWED_ORIGIN=http://localhost:3000
```

Run the backend via the included Maven Wrapper:

```bash
cd user-management
./mvnw spring-boot:run          # macOS / Linux
mvnw.cmd spring-boot:run        # Windows
```

Verify the API is live: `GET http://localhost:8080/health` → `{ "status": "ok", "service": "user-management" }`.

> **First-Time Login Tip:** Since the database starts empty, seed an initial admin user via `POST http://localhost:8080/addUser` (using `curl` or Postman) so you can sign in on the Login screen:
> ```bash
> curl -X POST http://localhost:8080/addUser \
>   -H "Content-Type: application/json" \
>   -d '{"name":"Admin User","telephone":"0771234567","email":"admin@example.com","address":"Colombo","username":"admin","password":"changeme"}'
> ```

### 3. Start the React Frontend (`user-management-frontend/`)

Open a second terminal:

```bash
cd user-management-frontend
cp .env.example .env
npm install --legacy-peer-deps
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser and sign in.

---

## Project Structure

```text
UMS-react-springboot-mongodb/
├── user-management/                        # Spring Boot 3.1.2 (Java 17) REST API
│   ├── pom.xml                             # Maven dependencies (Web + Data MongoDB)
│   ├── mvnw / mvnw.cmd                     # Maven Wrapper scripts
│   └── src/main/
│       ├── java/com/example/usermanagement/
│       │   ├── UserManagementApplication.java
│       │   ├── CorsFilter.java             # Jakarta Servlet CORS & OPTIONS filter
│       │   ├── Controller/UserController.java
│       │   └── Data/
│       │       ├── User.java               # @Document entity
│       │       └── UserRepository.java     # MongoRepository + custom @Query methods
│       └── resources/
│           └── application.properties      # Env-configurable port, MongoDB URI & CORS
├── user-management-frontend/               # React 18 + Material UI 5 SPA
│   ├── .env.example                        # Frontend API base URL template
│   ├── package.json
│   └── src/
│       ├── App.js                          # ThemeProvider & protected routes
│       ├── config/api.js                   # Centralized API_BASE_URL
│       └── components/
│           ├── Login.js                    # Split-screen authentication view
│           ├── EmployeeList.js             # KPI dashboard, search & DataTable
│           ├── Employee.js                 # Add New Employee form
│           ├── UpdateEmployee.js           # Edit Employee modal dialog
│           └── DialogBox.js                # Reusable confirmation dialog
├── docs/
│   ├── images/architecture.png             # 3-tier system architecture diagram
│   └── screenshots/                        # Live captured UI screenshots
├── .editorconfig
├── .gitignore
├── LICENSE                                 # MIT License
└── README.md
```

---

## Why This Was Built

Built as a full-stack **Enterprise Application Development** project to demonstrate clean integration between a **Java Spring Boot** microservice, a **NoSQL MongoDB** datastore, and a modern **React + Material UI** single-page client—covering RESTful CRUD design, CORS handling, client-side validation, and responsive data tables.

---

## Security Notes

- This project is intended as a learning and portfolio reference. Before deploying to production, add **Spring Security** with **BCrypt password hashing** and **JWT/session tokens** instead of plaintext password storage and client-side `sessionStorage` guards.
- Never commit `.env` files or production MongoDB Atlas credentials.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
