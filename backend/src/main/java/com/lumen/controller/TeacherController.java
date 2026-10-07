package com.lumen.controller;

import com.lumen.dto.ApiResponse;
import com.lumen.dto.SubjectDto;
import com.lumen.dto.TeacherDashboardDto;
import com.lumen.dto.TeacherStudentSummaryDto;
import com.lumen.entity.Teacher;
import com.lumen.security.UserPrincipal;
import com.lumen.service.TeacherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher")
@PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
@RequiredArgsConstructor
public class TeacherController {

    private final TeacherService teacherService;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<TeacherDashboardDto>> getDashboard(@AuthenticationPrincipal UserPrincipal principal) {
        Teacher teacher = teacherService.getTeacherByUserId(principal.getId());
        TeacherDashboardDto dashboard = teacherService.getTeacherDashboard(teacher.getId());
        return ResponseEntity.ok(ApiResponse.success(dashboard));
    }

    @GetMapping("/students")
    public ResponseEntity<ApiResponse<List<TeacherStudentSummaryDto>>> getStudents(
            @RequestParam(required = false) Long classId,
            @RequestParam(required = false) String search) {
        List<TeacherStudentSummaryDto> students = teacherService.getStudents(classId, search);
        return ResponseEntity.ok(ApiResponse.success(students));
    }

    @GetMapping("/subjects")
    public ResponseEntity<ApiResponse<List<SubjectDto>>> getTeacherSubjects(@AuthenticationPrincipal UserPrincipal principal) {
        Teacher teacher = teacherService.getTeacherByUserId(principal.getId());
        List<SubjectDto> subjects = teacherService.getTeacherSubjects(teacher.getId());
        return ResponseEntity.ok(ApiResponse.success(subjects));
    }
}
