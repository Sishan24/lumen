# Database Design & Schema — LUMEN

LUMEN uses a relational schema designed around core academic domain concepts.

## 1. Entity-Relationship Overview

```text
       ┌──────────┐
       │   User   │◄──────────────┐
       └────┬─────┘               │
            │ 1:1                 │ 1:N
     ┌──────┴──────┐         ┌────┴──────────┐
     ▼             ▼         │  Notification │
┌─────────┐   ┌─────────┐    └───────────────┘
│ Student │   │ Teacher │
└────┬────┘   └────┬────┘
     │             │ 1:N
     │ N:1         ▼
     │        ┌─────────┐
     │   ┌───►│ Subject │
     │   │    └────┬────┘
     ▼   │ N:1     │ 1:N
┌───────────┐      ▼
│ ClassRoom │ ┌────────────┐
└───────────┘ │ Assessment │
              └────┬───────┘
                   │ 1:N
                   ▼
              ┌─────────┐
              │  Marks  │
              └─────────┘

Student ──(1:N)──► Marks
Student ──(1:N)──► Attendance ◄──(N:1)── Subject
```

---

## 2. Table Specifications

### 2.1 `users`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `email` VARCHAR(150) NOT NULL UNIQUE
* `password` VARCHAR(255) NOT NULL (BCrypt hash)
* `full_name` VARCHAR(150) NOT NULL
* `role` ENUM('STUDENT', 'TEACHER', 'ADMIN') NOT NULL
* `phone` VARCHAR(30)
* `avatar_url` VARCHAR(255)
* `is_active` BOOLEAN DEFAULT TRUE
* `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
* `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

### 2.2 `class_rooms`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `name` VARCHAR(100) NOT NULL (e.g. "B.Tech CSE - Section A")
* `code` VARCHAR(50) NOT NULL UNIQUE (e.g. "CSE-2024-A")
* `academic_year` VARCHAR(20) NOT NULL (e.g. "2024-2028")
* `department` VARCHAR(100) NOT NULL
* `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### 2.3 `teachers`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `user_id` BIGINT NOT NULL UNIQUE, FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
* `employee_id` VARCHAR(50) NOT NULL UNIQUE
* `department` VARCHAR(100) NOT NULL
* `designation` VARCHAR(100) NOT NULL

### 2.4 `students`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `user_id` BIGINT NOT NULL UNIQUE, FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
* `class_room_id` BIGINT, FOREIGN KEY (`class_room_id`) REFERENCES `class_rooms`(`id`) ON DELETE SET NULL
* `roll_number` VARCHAR(50) NOT NULL UNIQUE
* `admission_number` VARCHAR(50) NOT NULL UNIQUE
* `current_semester` INT NOT NULL DEFAULT 1

### 2.5 `subjects`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `code` VARCHAR(30) NOT NULL UNIQUE (e.g. "CS401")
* `name` VARCHAR(150) NOT NULL (e.g. "Database Management Systems")
* `credits` INT NOT NULL DEFAULT 4
* `semester` INT NOT NULL
* `department` VARCHAR(100) NOT NULL
* `teacher_id` BIGINT, FOREIGN KEY (`teacher_id`) REFERENCES `teachers`(`id`) ON DELETE SET NULL

### 2.6 `assessments`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `title` VARCHAR(150) NOT NULL
* `description` TEXT
* `subject_id` BIGINT NOT NULL, FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON DELETE CASCADE
* `class_room_id` BIGINT NOT NULL, FOREIGN KEY (`class_room_id`) REFERENCES `class_rooms`(`id`) ON DELETE CASCADE
* `assessment_type` ENUM('EXAM', 'QUIZ', 'ASSIGNMENT', 'INTERNAL') NOT NULL
* `max_marks` DOUBLE NOT NULL
* `weightage` DOUBLE NOT NULL DEFAULT 20.0
* `assessment_date` DATETIME NOT NULL
* `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

### 2.7 `marks`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `assessment_id` BIGINT NOT NULL, FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON DELETE CASCADE
* `student_id` BIGINT NOT NULL, FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON DELETE CASCADE
* `marks_obtained` DOUBLE NOT NULL
* `remarks` VARCHAR(255)
* `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
* `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
* UNIQUE KEY `uk_assessment_student` (`assessment_id`, `student_id`)

### 2.8 `attendances`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `student_id` BIGINT NOT NULL, FOREIGN KEY (`student_id`) REFERENCES `students`(`id`) ON DELETE CASCADE
* `subject_id` BIGINT NOT NULL, FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON DELETE CASCADE
* `attendance_date` DATE NOT NULL
* `status` ENUM('PRESENT', 'ABSENT', 'LATE', 'EXCUSED') NOT NULL
* `session` VARCHAR(50) DEFAULT 'Regular'
* UNIQUE KEY `uk_student_subject_date` (`student_id`, `subject_id`, `attendance_date`, `session`)

### 2.9 `notifications`
* `id` BIGINT PRIMARY KEY AUTO_INCREMENT
* `user_id` BIGINT NOT NULL, FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
* `title` VARCHAR(150) NOT NULL
* `message` TEXT NOT NULL
* `type` ENUM('ANNOUNCEMENT', 'ASSESSMENT', 'MARKS', 'ATTENDANCE', 'GENERAL') NOT NULL
* `is_read` BOOLEAN DEFAULT FALSE
* `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
