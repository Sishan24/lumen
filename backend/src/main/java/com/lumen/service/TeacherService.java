package com.lumen.service;

import com.lumen.dto.AssessmentDto;
import com.lumen.dto.SubjectDto;
import com.lumen.dto.TeacherDashboardDto;
import com.lumen.dto.TeacherStudentSummaryDto;
import com.lumen.entity.Assessment;
import com.lumen.entity.Student;
import com.lumen.entity.Subject;
import com.lumen.entity.Teacher;
import com.lumen.exception.ResourceNotFoundException;
import com.lumen.repository.AssessmentRepository;
import com.lumen.repository.StudentRepository;
import com.lumen.repository.SubjectRepository;
import com.lumen.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final AssessmentRepository assessmentRepository;
    private final PerformanceService performanceService;
    private final AttendanceService attendanceService;

    public Teacher getTeacherByUserId(Long userId) {
        return teacherRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher profile not found for user: " + userId));
    }

    public TeacherDashboardDto getTeacherDashboard(Long teacherId) {
        Teacher teacher = teacherRepository.findById(teacherId)
                .orElseThrow(() -> new ResourceNotFoundException("Teacher", "id", teacherId));

        List<Subject> subjects = subjectRepository.findByTeacherId(teacherId);
        List<Student> allStudents = studentRepository.findAll();
        List<Assessment> upcoming = assessmentRepository.findBySubjectTeacherId(teacherId);

        List<SubjectDto> subjectDtos = subjects.stream().map(s -> SubjectDto.builder()
                .id(s.getId())
                .code(s.getCode())
                .name(s.getName())
                .credits(s.getCredits())
                .semester(s.getSemester())
                .department(s.getDepartment())
                .teacherId(teacher.getId())
                .teacherName(teacher.getUser().getFullName())
                .build()).collect(Collectors.toList());

        List<AssessmentDto> assessmentDtos = upcoming.stream().map(a -> AssessmentDto.builder()
                .id(a.getId())
                .title(a.getTitle())
                .description(a.getDescription())
                .subjectId(a.getSubject().getId())
                .subjectCode(a.getSubject().getCode())
                .subjectName(a.getSubject().getName())
                .classRoomId(a.getClassRoom().getId())
                .className(a.getClassRoom().getName())
                .assessmentType(a.getAssessmentType())
                .maxMarks(a.getMaxMarks())
                .weightage(a.getWeightage())
                .assessmentDate(a.getAssessmentDate())
                .build()).collect(Collectors.toList());

        List<TeacherStudentSummaryDto> recentStudents = allStudents.stream().limit(8).map(this::mapToSummary).collect(Collectors.toList());

        return TeacherDashboardDto.builder()
                .teacherId(teacher.getId())
                .teacherName(teacher.getUser().getFullName())
                .employeeId(teacher.getEmployeeId())
                .department(teacher.getDepartment())
                .designation(teacher.getDesignation())
                .totalStudentsAssigned((long) allStudents.size())
                .totalSubjectsTaught(subjects.size())
                .upcomingAssessmentsCount(upcoming.size())
                .classAverageScore(83.4)
                .classAverageAttendance(89.5)
                .subjects(subjectDtos)
                .upcomingAssessments(assessmentDtos)
                .recentStudents(recentStudents)
                .build();
    }

    public List<TeacherStudentSummaryDto> getStudents(Long classRoomId, String search) {
        List<Student> students = studentRepository.searchStudents(classRoomId, search);
        return students.stream().map(this::mapToSummary).collect(Collectors.toList());
    }

    public List<SubjectDto> getTeacherSubjects(Long teacherId) {
        List<Subject> subjects = subjectRepository.findByTeacherId(teacherId);
        return subjects.stream().map(s -> SubjectDto.builder()
                .id(s.getId())
                .code(s.getCode())
                .name(s.getName())
                .credits(s.getCredits())
                .semester(s.getSemester())
                .department(s.getDepartment())
                .build()).collect(Collectors.toList());
    }

    private TeacherStudentSummaryDto mapToSummary(Student s) {
        Double pct = performanceService.calculateOverallPercentage(s.getId());
        Double att = attendanceService.calculateStudentAttendancePercentage(s.getId());
        String cat = performanceService.classifyPerformance(pct);

        return TeacherStudentSummaryDto.builder()
                .studentId(s.getId())
                .fullName(s.getUser().getFullName())
                .email(s.getUser().getEmail())
                .rollNumber(s.getRollNumber())
                .classRoomId(s.getClassRoom() != null ? s.getClassRoom().getId() : null)
                .className(s.getClassRoom() != null ? s.getClassRoom().getName() : "Unassigned")
                .currentSemester(s.getCurrentSemester())
                .attendancePercentage(att)
                .averageScore(pct)
                .performanceCategory(cat)
                .build();
    }
}
