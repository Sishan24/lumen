package com.lumen.dto;

import com.lumen.entity.AttendanceStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentAttendanceDto {

    private Long studentId;
    private Double overallPercentage;
    private Long totalSessions;
    private Long attendedSessions;
    private Long absentSessions;
    private Long lateSessions;
    private Long excusedSessions;
    private List<SubjectAttendanceSummaryDto> subjectSummaries;
    private List<AttendanceRecordDto> recentRecords;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SubjectAttendanceSummaryDto {
        private Long subjectId;
        private String subjectCode;
        private String subjectName;
        private Long totalSessions;
        private Long attendedSessions;
        private Double percentage;
        private String statusBadge; // e.g. "On Track" (>=75%), "Needs Attention" (<75%)
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AttendanceRecordDto {
        private Long id;
        private Long subjectId;
        private String subjectCode;
        private String subjectName;
        private LocalDate date;
        private AttendanceStatus status;
        private String session;
    }
}
