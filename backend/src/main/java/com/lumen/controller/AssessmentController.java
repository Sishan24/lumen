package com.lumen.controller;

import com.lumen.dto.ApiResponse;
import com.lumen.dto.AssessmentCreateRequest;
import com.lumen.dto.AssessmentDto;
import com.lumen.security.UserPrincipal;
import com.lumen.service.AssessmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")
@RequiredArgsConstructor
public class AssessmentController {

    private final AssessmentService assessmentService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<AssessmentDto>>> getAssessments(
            @RequestParam(required = false) Long classId,
            @RequestParam(required = false) Long subjectId,
            @AuthenticationPrincipal UserPrincipal principal) {
        Long studentId = (principal != null && principal.getRole().name().equals("STUDENT")) ? principal.getId() : null;
        List<AssessmentDto> list = assessmentService.getAssessments(classId, subjectId, studentId);
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AssessmentDto>> getAssessmentById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        Long studentId = (principal != null && principal.getRole().name().equals("STUDENT")) ? principal.getId() : null;
        AssessmentDto dto = assessmentService.getAssessmentById(id, studentId);
        return ResponseEntity.ok(ApiResponse.success(dto));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<AssessmentDto>> createAssessment(@Valid @RequestBody AssessmentCreateRequest request) {
        AssessmentDto created = assessmentService.createAssessment(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Assessment created successfully", created));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<AssessmentDto>> updateAssessment(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentCreateRequest request) {
        AssessmentDto updated = assessmentService.updateAssessment(id, request);
        return ResponseEntity.ok(ApiResponse.success("Assessment updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteAssessment(@PathVariable Long id) {
        assessmentService.deleteAssessment(id);
        return ResponseEntity.ok(ApiResponse.success("Assessment deleted successfully", null));
    }
}
