package com.lumen.controller;

import com.lumen.dto.ApiResponse;
import com.lumen.dto.SubjectDto;
import com.lumen.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@RequiredArgsConstructor
public class SubjectController {

    private final AdminService adminService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<SubjectDto>>> getAllSubjects() {
        List<SubjectDto> subjects = adminService.getAllSubjects();
        return ResponseEntity.ok(ApiResponse.success(subjects));
    }
}
