# LUMEN

### Academic Management & Performance Platform

> **"See your academic journey differently."**

LUMEN is a full-stack academic management and performance platform designed to bring the essential dimensions of a student's academic life—attendance, assessments, marks, subjects, performance and academic activity—into one cohesive digital environment.

Built as a deliberate transition from frontend engineering into backend development, LUMEN places equal emphasis on **sound software architecture, reliable backend services, structured data management, and an expressive user experience**.

The platform provides dedicated experiences for **Students, Teachers, and Administrators**, supported by a secure RESTful backend and a relational database.

---

## ✦ The Idea Behind LUMEN

Academic information is often distributed across disconnected systems: attendance registers, examination records, assessment sheets, spreadsheets, and institutional portals.

LUMEN approaches this fragmentation differently.

It brings these academic interactions together within a single, intuitive platform where information is not merely recorded, but presented in a manner that makes it easier to understand and navigate.

The objective is deliberately practical:

> **To build a dependable academic management system with the clarity of a modern digital product.**

LUMEN is not positioned as an artificial-intelligence product. Instead, it focuses on fundamental software engineering: **well-designed backend systems, meaningful business logic, secure APIs, and an elegant, human interface.**

---

# ✧ Key Features

### 🎓 Student Experience
* **Personalized Academic Workspace:** Real-time GPA/Average, current semester stats, and attendance summaries.
* **Academic Journey Timeline:** A signature vertical timeline displaying semester-by-semester history, subjects, marks, and milestones.
* **Subject & Syllabus Exploration:** Course breakdown, credit allocations, and assigned instructors.
* **Attendance Tracking:** Calculated attendance percentage with circular indicators and subject breakdown.
* **Assessment Results & Marks:** Transparent view of internal assessments, assignments, exams, and teacher remarks.
* **Performance Analytics:** Visualized academic trends via Recharts (radial, line, and bar analytics).
* **Notifications:** Database-backed alerts for new assessments, published marks, and schedule updates.

### 👩‍🏫 Teacher Experience
* **Student Management:** View and search enrolled students, filter by class, and review individual profiles.
* **Subject Oversight:** Manage subject curriculums, schedules, and student enrollments.
* **Assessment Management:** Create and schedule assessments (Exams, Quizzes, Assignments, Internals) with max marks and weightage.
* **Marks Entry & Grading:** Secure recording and updating of student scores with instant performance calculations.
* **Attendance Management:** Record daily student attendance (Present, Absent, Late, Excused).
* **Class Performance Analytics:** Evaluate class averages, score distributions, and identify students needing attention.

### 🏛️ Administrator Experience
* **System-wide Statistics:** Real-time platform metrics (total students, faculty, classes, average attendance, institutional average).
* **User Management:** Create, assign roles, activate, or deactivate accounts.
* **Curriculum & Class Management:** Configure academic years, departments, classes, and subjects.
* **Academic Configuration:** Manage performance evaluation thresholds and institutional rules.

---

# ◇ Academic Performance Rules

LUMEN incorporates a backend-driven performance layer rather than relying on client-side calculations:

* Overall Weighted Percentage
* Subject-wise Performance
* Semester Comparisons
* Attendance Percentage: `(Attended Sessions / Total Sessions) × 100`
* Highest and Lowest Performing Subjects

### Performance Classification

| Performance Score (%) | Classification  |
| --------------------- | --------------- |
| 90 – 100              | Excellent       |
| 75 – 89               | Good            |
| 60 – 74               | Developing      |
| Below 60              | Needs Attention |

All calculations are executed server-side in Spring Boot services, ensuring the **server remains the authoritative source of truth**.

---

# ✦ Technology Stack

### Frontend
* **React 18** — Component-driven user interface
* **Vite** — Next-generation frontend build tooling
* **Tailwind CSS** — Bespoke dreamy academic design system
* **Framer Motion** — Refined interface animations and page transitions
* **Recharts** — Academic performance and trend data visualizations
* **Lucide React** — Elegant icon set
* **Axios** — Centralized REST API communication with JWT interceptors
* **React Router v6** — Role-guarded client-side routing

### Backend
* **Java 17+** — Enterprise core language
* **Spring Boot 3** — Backend application framework
* **Spring Web** — RESTful API services
* **Spring Data JPA & Hibernate** — Data persistence and ORM
* **Spring Security 6** — Role-based authorization & security filter chain
* **JWT (JSON Web Token)** — Stateless authentication
* **BCrypt** — Secure password hashing
* **Jakarta Bean Validation** — Robust request validation
* **Lombok** — Boilerplate reduction

### Database
* **MySQL 8.0+** (Production/Dev default)
* **H2 Database** (Zero-configuration in-memory/file fallback for immediate local testing)

---

# ◇ System Architecture

```text
                    ┌───────────────────────────┐
                    │      React 18 + Vite      │
                    │  Tailwind • Framer Motion │
                    │     Recharts • Axios      │
                    └─────────────┬─────────────┘
                                  │
                             REST / JSON
                                  │
                    ┌─────────────▼─────────────┐
                    │     Spring Boot 3 REST    │
                    │                           │
                    │ Controllers               │
                    │      ↓                    │
                    │ Services (Business Logic) │
                    │      ↓                    │
                    │ Repositories (Data JPA)   │
                    └─────────────┬─────────────┘
                                  │
                                 JPA
                                  │
                    ┌─────────────▼─────────────┐
                    │      MySQL / Relational   │
                    │                           │
                    │ Users • Students          │
                    │ Teachers • Classes        │
                    │ Subjects • Assessments    │
                    │ Marks • Attendance        │
                    │ Notifications             │
                    └───────────────────────────┘
```

The architecture strictly follows:
`Controller → Service → Repository → Database`

Controllers handle HTTP requests and DTOs; business logic resides strictly in Services; Repositories manage database queries.

---

# 📁 Repository Structure

```text
LUMEN/
├── frontend/
│   ├── src/
│   │   ├── components/       # Common UI, Layouts, Charts, Timelines
│   │   ├── pages/            # Public, Student, Teacher, and Admin views
│   │   ├── services/         # Axios instance and domain API services
│   │   ├── context/          # Auth and Notification contexts
│   │   ├── App.jsx           # Master route configuration
│   │   ├── main.jsx          # React DOM root
│   │   └── index.css         # Tailwind & custom aesthetic styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/lumen/
│   │   │   │   ├── config/      # Security, CORS, WebMvc configuration
│   │   │   │   ├── controller/  # REST API endpoints
│   │   │   │   ├── dto/         # Request & response representations
│   │   │   │   ├── entity/      # JPA database entities
│   │   │   │   ├── exception/   # Global exception handling
│   │   │   │   ├── init/        # DataInitializer seed data runner
│   │   │   │   ├── repository/  # Spring Data JPA repositories
│   │   │   │   ├── security/    # JWT filters, UserPrincipal, providers
│   │   │   │   ├── service/     # Business calculations & operations
│   │   │   │   └── LumenApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── application-mysql.properties
│   │   └── test/
│   └── pom.xml
│
├── docs/
│   ├── architecture.md       # Comprehensive system architecture
│   ├── api-documentation.md  # Detailed API specifications
│   ├── database.md           # Schema, ER design & constraints
│   └── setup.md              # Setup and execution guide
│
├── .gitignore
├── README.md
└── LICENSE
```

---

# 🔑 Authentication & Demo Credentials

When the backend initializes, `DataInitializer` populates the database with realistic sample data across all roles.

| Role | Email | Password | Access Area |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@lumen.edu` | `Admin@123` | Institutional Oversight & Management |
| **Teacher** | `teacher@lumen.edu` | `Teacher@123` | Student, Marks & Assessment Tools |
| **Student** | `student@lumen.edu` | `Student@123` | Personal Academic Journey & Records |

*(Note: These credentials are provided for development and demonstration purposes only.)*

---

# 🚀 Getting Started

### Prerequisites
* **Node.js**: v18+ (Node 20+ recommended)
* **Java JDK**: 17 or higher
* **Maven**: 3.8+ (or Maven Wrapper)
* **MySQL**: 8.0+ (Optional if using default H2 configuration)

### 1. Database Setup (MySQL)
Create the database:
```sql
CREATE DATABASE lumen CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Configure your credentials in `backend/src/main/resources/application.properties` or activate the `mysql` profile:
```properties
spring.profiles.active=mysql
spring.datasource.username=root
spring.datasource.password=your_password
```

### 2. Start the Backend
```bash
cd backend
mvn clean spring-boot:run
```
The REST API will start at: `http://localhost:8080`

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The client application will start at: `http://localhost:5173`

---

# 📖 Documentation

* [Architecture Documentation](docs/architecture.md)
* [API Documentation](docs/api-documentation.md)
* [Database Design & Schema](docs/database.md)
* [Setup & Installation Guide](docs/setup.md)

---

# 🛡️ Security Highlights

* **Stateless JWT Authorization:** Tokens carry role claims validated against Spring Security filter chains.
* **Server-side Authorization:** Access control enforced with `@PreAuthorize` annotations on backend controllers.
* **Ownership Verification:** Students can only query their own records; URL parameter manipulation is blocked at the service layer.
* **Password Security:** One-way BCrypt hashing with configurable work factor.
* **Global Validation & Sanitization:** Jakarta Bean Validation rejects malformed input before processing.

---

# 👩‍💻 Author

**Sishan**  
B.Tech — Computer Science & Engineering (Artificial Intelligence)  
*Full-Stack & Backend Development Portfolio*
