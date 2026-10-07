package com.lumen.controller;

import com.lumen.dto.ApiResponse;
import com.lumen.dto.BatchAttendanceRequest;
import com.lumen.service.AttendanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping("/batch")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<String>> recordBatchAttendance(@Valid @RequestBody BatchAttendanceRequest request) {
        attendanceService.recordBatchAttendance(request);
        return ResponseEntity.ok(ApiResponse.success("Attendance recorded successfully", null));
    }
}
