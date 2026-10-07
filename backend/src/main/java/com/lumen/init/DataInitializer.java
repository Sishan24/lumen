package com.lumen.init;

import com.lumen.entity.*;
import com.lumen.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final ClassRoomRepository classRoomRepository;
    private final SubjectRepository subjectRepository;
    private final AssessmentRepository assessmentRepository;
    private final MarksRepository marksRepository;
    private final AttendanceRepository attendanceRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0) {
            log.info("Database already contains data. Skipping initial seeding.");
            return;
        }

        log.info("Starting LUMEN database initialization with academic demo data...");

        // 1. Create Classrooms
        ClassRoom cseClass = ClassRoom.builder()
                .name("B.Tech Computer Science & Engineering (Class 2024)")
                .code("CSE-2024-A")
                .academicYear("2024-2028")
                .department("Computer Science & Engineering")
                .build();
        cseClass = classRoomRepository.save(cseClass);

        ClassRoom itClass = ClassRoom.builder()
                .name("B.Tech Information Technology (Class 2024)")
                .code("IT-2024-A")
                .academicYear("2024-2028")
                .department("Information Technology")
                .build();
        itClass = classRoomRepository.save(itClass);

        // 2. Create Admin User
        User adminUser = User.builder()
                .email("admin@lumen.edu")
                .password(passwordEncoder.encode("Admin@123"))
                .fullName("Prof. Alistair Sterling")
                .role(Role.ADMIN)
                .phone("+1-555-0101")
                .isActive(true)
                .build();
        adminUser = userRepository.save(adminUser);

        // 3. Create Teacher User
        User teacherUser = User.builder()
                .email("teacher@lumen.edu")
                .password(passwordEncoder.encode("Teacher@123"))
                .fullName("Dr. Elena Vance")
                .role(Role.TEACHER)
                .phone("+1-555-0102")
                .isActive(true)
                .build();
        teacherUser = userRepository.save(teacherUser);

        Teacher teacher = Teacher.builder()
                .user(teacherUser)
                .employeeId("FAC-2018-042")
                .department("Computer Science & Engineering")
                .designation("Associate Professor & Academic Lead")
                .build();
        teacher = teacherRepository.save(teacher);

        // 4. Create Primary Student User
        User studentUser = User.builder()
                .email("student@lumen.edu")
                .password(passwordEncoder.encode("Student@123"))
                .fullName("Aria Montgomery")
                .role(Role.STUDENT)
                .phone("+1-555-0103")
                .isActive(true)
                .build();
        studentUser = userRepository.save(studentUser);

        Student student1 = Student.builder()
                .user(studentUser)
                .rollNumber("CS-2024-042")
                .admissionNumber("ADM-2024-8891")
                .currentSemester(4)
                .classRoom(cseClass)
                .build();
        student1 = studentRepository.save(student1);

        // 5. Create Peer Students
        User peer1User = User.builder()
                .email("liam@lumen.edu")
                .password(passwordEncoder.encode("Student@123"))
                .fullName("Liam Hayes")
                .role(Role.STUDENT)
                .phone("+1-555-0104")
                .isActive(true)
                .build();
        peer1User = userRepository.save(peer1User);

        Student student2 = Student.builder()
                .user(peer1User)
                .rollNumber("CS-2024-043")
                .admissionNumber("ADM-2024-8892")
                .currentSemester(4)
                .classRoom(cseClass)
                .build();
        student2 = studentRepository.save(student2);

        User peer2User = User.builder()
                .email("maya@lumen.edu")
                .password(passwordEncoder.encode("Student@123"))
                .fullName("Maya Lin")
                .role(Role.STUDENT)
                .phone("+1-555-0105")
                .isActive(true)
                .build();
        peer2User = userRepository.save(peer2User);

        Student student3 = Student.builder()
                .user(peer2User)
                .rollNumber("CS-2024-044")
                .admissionNumber("ADM-2024-8893")
                .currentSemester(4)
                .classRoom(cseClass)
                .build();
        student3 = studentRepository.save(student3);

        // 6. Create Subjects (Semester 4 curriculum)
        Subject sub1 = subjectRepository.save(Subject.builder()
                .code("CS401")
                .name("Database Management Systems")
                .credits(4)
                .semester(4)
                .department("Computer Science & Engineering")
                .teacher(teacher)
                .build());

        Subject sub2 = subjectRepository.save(Subject.builder()
                .code("CS402")
                .name("Operating Systems & Kernel Architecture")
                .credits(4)
                .semester(4)
                .department("Computer Science & Engineering")
                .teacher(teacher)
                .build());

        Subject sub3 = subjectRepository.save(Subject.builder()
                .code("CS403")
                .name("Design & Analysis of Algorithms")
                .credits(4)
                .semester(4)
                .department("Computer Science & Engineering")
                .teacher(teacher)
                .build());

        Subject sub4 = subjectRepository.save(Subject.builder()
                .code("CS404")
                .name("Computer Networks & Protocols")
                .credits(3)
                .semester(4)
                .department("Computer Science & Engineering")
                .teacher(teacher)
                .build());

        Subject sub5 = subjectRepository.save(Subject.builder()
                .code("CS405")
                .name("Software Engineering & Architecture")
                .credits(3)
                .semester(4)
                .department("Computer Science & Engineering")
                .teacher(teacher)
                .build());

        // Previous Semester Subjects for Historical Journey
        subjectRepository.save(Subject.builder().code("CS101").name("Introduction to Programming").credits(4).semester(1).department("CSE").build());
        subjectRepository.save(Subject.builder().code("MA101").name("Calculus & Linear Algebra").credits(4).semester(1).department("Mathematics").build());
        subjectRepository.save(Subject.builder().code("CS201").name("Data Structures & Algorithms").credits(4).semester(2).department("CSE").build());
        subjectRepository.save(Subject.builder().code("CS202").name("Digital Logic & Computer Organization").credits(4).semester(2).department("CSE").build());
        subjectRepository.save(Subject.builder().code("CS301").name("Theory of Computation").credits(4).semester(3).department("CSE").build());
        subjectRepository.save(Subject.builder().code("CS302").name("Object-Oriented Design & Java").credits(4).semester(3).department("CSE").build());

        // 7. Create Assessments
        Assessment a1 = assessmentRepository.save(Assessment.builder()
                .title("DBMS Midterm Evaluation")
                .description("Relational Algebra, SQL queries, Normalization up to BCNF")
                .subject(sub1)
                .classRoom(cseClass)
                .assessmentType(AssessmentType.INTERNAL)
                .maxMarks(50.0)
                .weightage(25.0)
                .assessmentDate(LocalDateTime.now().minusDays(14))
                .build());

        Assessment a2 = assessmentRepository.save(Assessment.builder()
                .title("Operating Systems Process Scheduling Lab")
                .description("Implementation of Round Robin, Priority, and Multi-level Queue Scheduling")
                .subject(sub2)
                .classRoom(cseClass)
                .assessmentType(AssessmentType.ASSIGNMENT)
                .maxMarks(30.0)
                .weightage(15.0)
                .assessmentDate(LocalDateTime.now().minusDays(7))
                .build());

        Assessment a3 = assessmentRepository.save(Assessment.builder()
                .title("Algorithms Dynamic Programming Quiz")
                .description("Knapsack, Longest Common Subsequence, Matrix Chain Multiplication")
                .subject(sub3)
                .classRoom(cseClass)
                .assessmentType(AssessmentType.QUIZ)
                .maxMarks(20.0)
                .weightage(10.0)
                .assessmentDate(LocalDateTime.now().minusDays(3))
                .build());

        Assessment a4 = assessmentRepository.save(Assessment.builder()
                .title("Computer Networks Socket Programming Project")
                .description("Multi-threaded TCP/UDP chat application with reliable data transfer")
                .subject(sub4)
                .classRoom(cseClass)
                .assessmentType(AssessmentType.ASSIGNMENT)
                .maxMarks(40.0)
                .weightage(20.0)
                .assessmentDate(LocalDateTime.now().plusDays(5))
                .build());

        Assessment a5 = assessmentRepository.save(Assessment.builder()
                .title("Software Engineering Sprint 2 Architecture Review")
                .description("Clean Architecture & UML Component Diagrams")
                .subject(sub5)
                .classRoom(cseClass)
                .assessmentType(AssessmentType.INTERNAL)
                .maxMarks(50.0)
                .weightage(20.0)
                .assessmentDate(LocalDateTime.now().plusDays(12))
                .build());

        // 8. Create Marks for Student 1 (Aria) and peers
        marksRepository.save(Marks.builder()
                .assessment(a1)
                .student(student1)
                .marksObtained(46.5)
                .remarks("Exceptional mastery of query optimization and BCNF proofs.")
                .build());

        marksRepository.save(Marks.builder()
                .assessment(a1)
                .student(student2)
                .marksObtained(39.0)
                .remarks("Good conceptual understanding; re-check lossless join decompositions.")
                .build());

        marksRepository.save(Marks.builder()
                .assessment(a1)
                .student(student3)
                .marksObtained(42.0)
                .remarks("Solid effort on query decomposition.")
                .build());

        marksRepository.save(Marks.builder()
                .assessment(a2)
                .student(student1)
                .marksObtained(28.0)
                .remarks("Clean modular implementation; tested corner cases thoroughly.")
                .build());

        marksRepository.save(Marks.builder()
                .assessment(a2)
                .student(student2)
                .marksObtained(24.5)
                .remarks("Working solution; improve memory cleanup.")
                .build());

        marksRepository.save(Marks.builder()
                .assessment(a3)
                .student(student1)
                .marksObtained(18.5)
                .remarks("Excellent recurrence relation formulation.")
                .build());

        marksRepository.save(Marks.builder()
                .assessment(a3)
                .student(student2)
                .marksObtained(15.0)
                .remarks("Fair performance.")
                .build());

        // 9. Create Attendance records across the last 15 days
        Subject[] currentSubs = {sub1, sub2, sub3, sub4, sub5};
        LocalDate today = LocalDate.now();

        for (int i = 1; i <= 15; i++) {
            LocalDate date = today.minusDays(i);
            // Skip weekends
            if (date.getDayOfWeek().getValue() >= 6) continue;

            for (Subject sub : currentSubs) {
                // Aria Montgomery (mostly present, occasional late)
                AttendanceStatus status1 = (i % 7 == 0) ? AttendanceStatus.LATE :
                                          (i == 13) ? AttendanceStatus.ABSENT : AttendanceStatus.PRESENT;

                attendanceRepository.save(Attendance.builder()
                        .student(student1)
                        .subject(sub)
                        .attendanceDate(date)
                        .status(status1)
                        .session("Regular")
                        .build());

                // Liam Hayes
                AttendanceStatus status2 = (i % 5 == 0) ? AttendanceStatus.ABSENT : AttendanceStatus.PRESENT;
                attendanceRepository.save(Attendance.builder()
                        .student(student2)
                        .subject(sub)
                        .attendanceDate(date)
                        .status(status2)
                        .session("Regular")
                        .build());
            }
        }

        // 10. Notifications for Student Aria
        notificationRepository.save(Notification.builder()
                .user(studentUser)
                .title("New Assessment Scheduled")
                .message("Computer Networks Socket Programming Project has been scheduled for " + a4.getAssessmentDate().toLocalDate())
                .type(NotificationType.ASSESSMENT)
                .isRead(false)
                .build());

        notificationRepository.save(Notification.builder()
                .user(studentUser)
                .title("Marks Published: DBMS Midterm")
                .message("Your score of 46.5 / 50.0 for DBMS Midterm Evaluation has been verified.")
                .type(NotificationType.MARKS)
                .isRead(false)
                .build());

        notificationRepository.save(Notification.builder()
                .user(studentUser)
                .title("Weekly Attendance Summary")
                .message("Your aggregate attendance is 91.2%. Outstanding consistency across all subjects.")
                .type(NotificationType.ATTENDANCE)
                .isRead(true)
                .build());

        log.info("LUMEN database initialization completed successfully.");
    }
}
