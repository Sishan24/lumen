# Setup & Execution Guide — LUMEN

This guide provides instructions to run both backend and frontend applications locally.

---

## 1. Prerequisites

Make sure you have installed:
* **Java Development Kit (JDK)**: Version 17 or higher
* **Apache Maven**: Version 3.8 or higher
* **Node.js**: Version 18+ and **npm**
* **MySQL**: Version 8.0+ (Optional if using the default H2 database)

---

## 2. Backend Setup (Spring Boot)

### Step 2.1 — Configure Database
The backend default profile uses **H2 file-based persistence** so you can immediately run without configuring MySQL.

To use **MySQL**:
1. Create the MySQL database:
   ```sql
   CREATE DATABASE lumen CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. In `backend/src/main/resources/application.properties`, activate the MySQL profile or configure your credentials:
   ```properties
   spring.profiles.active=mysql
   spring.datasource.url=jdbc:mysql://localhost:3306/lumen?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   spring.jpa.hibernate.ddl-auto=update
   ```

### Step 2.2 — Run Spring Boot Backend
Navigate to the `backend/` directory:
```bash
cd backend
mvn clean spring-boot:run
```
Alternatively, build the executable JAR:
```bash
mvn clean package -DskipTests
java -jar target/lumen-0.0.1-SNAPSHOT.jar
```
Backend will start on: `http://localhost:8080`

When the backend starts for the first time, `DataInitializer` seeds the database with initial users, courses, assessments, and marks.

---

## 3. Frontend Setup (React + Vite)

### Step 3.1 — Install Dependencies
Navigate to the `frontend/` directory:
```bash
cd frontend
npm install
```

### Step 3.2 — Configure Environment
Ensure `frontend/.env` is configured (or copy `.env.example`):
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### Step 3.3 — Start Vite Development Server
```bash
npm run dev
```
The application will be live at: `http://localhost:5173`

---

## 4. Test User Credentials

| Role | Email | Password | Description |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@lumen.edu` | `Admin@123` | Institutional dashboard, users & classes |
| **Teacher** | `teacher@lumen.edu` | `Teacher@123` | Class management, assessments & marks entry |
| **Student** | `student@lumen.edu` | `Student@123` | Personal academic journey, grades & attendance |

---

## 5. API Verification via Curl or Postman

### Login:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"student@lumen.edu\",\"password\":\"Student@123\"}"
```

### Get Authenticated User Details:
```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer <TOKEN_RECEIVED_FROM_LOGIN>"
```
