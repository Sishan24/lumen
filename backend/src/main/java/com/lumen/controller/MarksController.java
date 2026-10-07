package com.lumen.controller;

import com.lumen.dto.ApiResponse;
import com.lumen.dto.BatchMarksRequest;
import com.lumen.dto.MarkEntryDto;
import com.lumen.service.MarksService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@RequiredArgsConstructor
public class MarksController {

    private final MarksService marksService;

    @PostMapping("/batch")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<String>> recordBatchMarks(@Valid @RequestBody BatchMarksRequest request) {
        marksService.recordBatchMarks(request);
        return ResponseEntity.ok(ApiResponse.success("Marks recorded successfully", null));
    }

    @GetMapping("/assessment/{assessmentId}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<MarkEntryDto>>> getMarksByAssessment(@PathVariable Long assessmentId) {
        List<MarkEntryDto> marks = marksService.getMarksByAssessmentId(assessmentId);
        return ResponseEntity.ok(ApiResponse.success(marks));
    }
}
