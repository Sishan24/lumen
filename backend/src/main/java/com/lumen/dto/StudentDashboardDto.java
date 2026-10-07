package com.lumen.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentDashboardDto {

    private Long studentId;
    private String fullName;
    private String email;
    private String rollNumber;
    private String admissionNumber;
    private Integer currentSemester;
    private Long classId;
    private String className;

    // Academic performance summary
    private Double overallGpa;
    private Double overallPercentage;
    private String performanceCategory;
    private Double overallAttendance;
    private Integer totalSubjects;
    private Integer upcomingAssessmentsCount;

    // Detailed lists
    private List<StudentMarksDto> recentMarks;
    private List<AssessmentDto> upcomingAssessments;
    private List<SubjectPerformanceDto> subjectPerformance;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SubjectPerformanceDto {
        private Long subjectId;
        private String subjectCode;
        private String subjectName;
        private Integer credits;
        private Double averageScore;
        private Double attendancePercentage;
        private String performanceCategory;
    }
}
