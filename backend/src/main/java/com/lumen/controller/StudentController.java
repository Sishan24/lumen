package com.lumen.controller;

import com.lumen.dto.*;
import com.lumen.entity.Student;
import com.lumen.security.UserPrincipal;
import com.lumen.service.AttendanceService;
import com.lumen.service.MarksService;
import com.lumen.service.PerformanceService;
import com.lumen.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;
    private final AttendanceService attendanceService;
    private final MarksService marksService;
    private final PerformanceService performanceService;

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserSummaryDto>> getStudentProfile(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        UserSummaryDto profile = studentService.getStudentProfile(id);
        return ResponseEntity.ok(ApiResponse.success(profile));
    }

    @GetMapping("/{id}/dashboard")
    public ResponseEntity<ApiResponse<StudentDashboardDto>> getDashboard(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        StudentDashboardDto dashboard = studentService.getStudentDashboard(id);
        return ResponseEntity.ok(ApiResponse.success(dashboard));
    }

    @GetMapping("/{id}/attendance")
    public ResponseEntity<ApiResponse<StudentAttendanceDto>> getAttendance(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        StudentAttendanceDto attendance = attendanceService.getStudentAttendance(id);
        return ResponseEntity.ok(ApiResponse.success(attendance));
    }

    @GetMapping("/{id}/marks")
    public ResponseEntity<ApiResponse<List<StudentMarksDto>>> getMarks(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        List<StudentMarksDto> marks = marksService.getMarksByStudentId(id);
        return ResponseEntity.ok(ApiResponse.success(marks));
    }

    @GetMapping("/{id}/performance")
    public ResponseEntity<ApiResponse<StudentPerformanceDto>> getPerformance(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        Student student = studentService.getStudentOrThrow(id);
        StudentPerformanceDto performance = performanceService.getStudentPerformanceAnalytics(
                id, student.getCurrentSemester()
        );
        return ResponseEntity.ok(ApiResponse.success(performance));
    }

    @GetMapping("/{id}/subjects")
    public ResponseEntity<ApiResponse<List<SubjectDto>>> getEnrolledSubjects(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        List<SubjectDto> subjects = studentService.getEnrolledSubjects(id);
        return ResponseEntity.ok(ApiResponse.success(subjects));
    }

    @GetMapping("/{id}/academic-journey")
    public ResponseEntity<ApiResponse<AcademicJourneyDto>> getAcademicJourney(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        studentService.verifyStudentAccess(id, principal);
        AcademicJourneyDto journey = studentService.getAcademicJourney(id);
        return ResponseEntity.ok(ApiResponse.success(journey));
    }
}
