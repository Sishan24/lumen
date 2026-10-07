# API Documentation — LUMEN

Base URL: `http://localhost:8080/api`

All protected endpoints require the HTTP Header:
`Authorization: Bearer <jwt-token>`

---

## 1. Response Envelope

All API endpoints return a standardized JSON structure:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... }
}
```

Error response:
```json
{
  "success": false,
  "message": "Resource not found with id: 42",
  "status": 404,
  "timestamp": "2026-10-07T09:30:00"
}
```

---

## 2. Authentication Endpoints

### 2.1 Register New User
* **Method:** `POST`
* **Path:** `/api/auth/register`
* **Access:** Public
* **Request Body:**
```json
{
  "email": "student@lumen.edu",
  "password": "Password@123",
  "fullName": "Jane Doe",
  "role": "STUDENT",
  "phone": "+1-555-0199",
  "rollNumber": "CS2026-042",
  "admissionNumber": "ADM-2024-001",
  "currentSemester": 4,
  "classId": 1
}
```
* **Response:** 201 Created with `AuthResponse` (JWT token + user details).

### 2.2 Login User
* **Method:** `POST`
* **Path:** `/api/auth/login`
* **Access:** Public
* **Request Body:**
```json
{
  "email": "student@lumen.edu",
  "password": "Password@123"
}
```
* **Response:** 200 OK with `AuthResponse` (`accessToken`, `tokenType`: "Bearer", `user`: {...}).

### 2.3 Get Current Authenticated User
* **Method:** `GET`
* **Path:** `/api/auth/me`
* **Access:** Authenticated (Any role)
* **Response:** 200 OK with current user profile, student/teacher details.

---

## 3. Student Endpoints

### 3.1 Get Student Profile
* **Method:** `GET`
* **Path:** `/api/students/{id}`
* **Access:** `STUDENT` (own record), `TEACHER`, `ADMIN`

### 3.2 Get Student Dashboard Summary
* **Method:** `GET`
* **Path:** `/api/students/{id}/dashboard`
* **Access:** `STUDENT` (own record), `TEACHER`, `ADMIN`
* **Response Data:**
```json
{
  "studentId": 1,
  "fullName": "Aria Montgomery",
  "rollNumber": "CS-2024-012",
  "currentSemester": 4,
  "className": "B.Tech CSE Semester 4",
  "overallGpa": 8.75,
  "overallPercentage": 87.5,
  "performanceCategory": "Good",
  "overallAttendance": 91.2,
  "totalSubjects": 6,
  "upcomingAssessmentsCount": 3,
  "recentMarks": [ ... ],
  "upcomingAssessments": [ ... ],
  "subjectPerformance": [ ... ]
}
```

### 3.3 Get Student Attendance Details
* **Method:** `GET`
* **Path:** `/api/students/{id}/attendance`
* **Access:** `STUDENT` (own record), `TEACHER`, `ADMIN`
* **Returns:** Overall percentage, attended sessions, total sessions, subject-by-subject attendance array, and session logs.

### 3.4 Get Student Marks
* **Method:** `GET`
* **Path:** `/api/students/{id}/marks`
* **Access:** `STUDENT` (own record), `TEACHER`, `ADMIN`
* **Returns:** Assessment scores, grade points, class highest, class lowest, and teacher remarks.

### 3.5 Get Student Performance Analytics
* **Method:** `GET`
* **Path:** `/api/students/{id}/performance`
* **Access:** `STUDENT` (own record), `TEACHER`, `ADMIN`
* **Returns:** Radar/bar chart metrics, semester comparisons, highest subject, subject requiring attention.

### 3.6 Get Academic Journey Timeline
* **Method:** `GET`
* **Path:** `/api/students/{id}/academic-journey`
* **Access:** `STUDENT` (own record), `TEACHER`, `ADMIN`
* **Returns:** Chronological array of semesters (Sem 1 to Current), each with GPA, percentage, attendance, subjects completed, and academic milestones.

---

## 4. Teacher Endpoints

### 4.1 Teacher Dashboard Summary
* **Method:** `GET`
* **Path:** `/api/teacher/dashboard`
* **Access:** `TEACHER`
* **Returns:** Total assigned students, managed subjects, upcoming scheduled assessments, average class attendance, average class score.

### 4.2 List Enrolled Students
* **Method:** `GET`
* **Path:** `/api/teacher/students?classId=1&search=Aria`
* **Access:** `TEACHER`
* **Returns:** List of students with roll numbers, attendance %, average score %, and performance category.

### 4.3 Get Teacher Subjects
* **Method:** `GET`
* **Path:** `/api/teacher/subjects`
* **Access:** `TEACHER`

---

## 5. Assessment Endpoints

### 5.1 List Assessments
* **Method:** `GET`
* **Path:** `/api/assessments?classId=1&subjectId=2`
* **Access:** Authenticated

### 5.2 Create Assessment
* **Method:** `POST`
* **Path:** `/api/assessments`
* **Access:** `TEACHER`, `ADMIN`
* **Request Body:**
```json
{
  "title": "Data Structures Mid-Term",
  "description": "Modules 1-3 covering Trees, Graphs, and Hash Maps",
  "subjectId": 1,
  "classId": 1,
  "assessmentType": "INTERNAL",
  "maxMarks": 50,
  "weightage": 25,
  "assessmentDate": "2026-10-25T10:00:00"
}
```

### 5.3 Update Assessment
* **Method:** `PUT`
* **Path:** `/api/assessments/{id}`
* **Access:** `TEACHER`, `ADMIN`

### 5.4 Delete Assessment
* **Method:** `DELETE`
* **Path:** `/api/assessments/{id}`
* **Access:** `TEACHER`, `ADMIN`

---

## 6. Marks Management Endpoints

### 6.1 Record or Update Marks (Batch)
* **Method:** `POST`
* **Path:** `/api/marks/batch`
* **Access:** `TEACHER`, `ADMIN`
* **Request Body:**
```json
{
  "assessmentId": 1,
  "entries": [
    { "studentId": 1, "marksObtained": 44.5, "remarks": "Excellent conceptual clarity" },
    { "studentId": 2, "marksObtained": 38.0, "remarks": "Review graph traversal algorithms" }
  ]
}
```

### 6.2 Get Assessment Marks
* **Method:** `GET`
* **Path:** `/api/marks/assessment/{assessmentId}`
* **Access:** `TEACHER`, `ADMIN`

---

## 7. Attendance Endpoints

### 7.1 Record Attendance (Batch)
* **Method:** `POST`
* **Path:** `/api/attendance/batch`
* **Access:** `TEACHER`, `ADMIN`
* **Request Body:**
```json
{
  "subjectId": 1,
  "date": "2026-10-07",
  "session": "Morning - Theory",
  "records": [
    { "studentId": 1, "status": "PRESENT" },
    { "studentId": 2, "status": "LATE" }
  ]
}
```

### 7.2 Get Class Attendance by Subject and Date
* **Method:** `GET`
* **Path:** `/api/attendance/subject/{subjectId}?date=2026-10-07`
* **Access:** `TEACHER`, `ADMIN`

---

## 8. Admin Endpoints

### 8.1 System Statistics
* **Method:** `GET`
* **Path:** `/api/admin/dashboard`
* **Access:** `ADMIN`
* **Returns:** Total students, teachers, subjects, classrooms, overall platform attendance %, institutional average score.

### 8.2 User Management
* **Method:** `GET` `/api/admin/users`
* **Method:** `POST` `/api/admin/users`
* **Method:** `PUT` `/api/admin/users/{id}/toggle-status`
* **Access:** `ADMIN`

### 8.3 Class and Subject Management
* **Method:** `GET`, `POST`, `PUT`, `DELETE` `/api/admin/classes`
* **Method:** `GET`, `POST`, `PUT`, `DELETE` `/api/admin/subjects`
* **Access:** `ADMIN`

---

## 9. Notification Endpoints

### 9.1 Get User Notifications
* **Method:** `GET`
* **Path:** `/api/notifications`
* **Access:** Authenticated (returns current user's notifications)

### 9.2 Mark Notification as Read
* **Method:** `PATCH`
* **Path:** `/api/notifications/{id}/read`
* **Access:** Authenticated

### 9.3 Mark All as Read
* **Method:** `PATCH`
* **Path:** `/api/notifications/read-all`
* **Access:** Authenticated
