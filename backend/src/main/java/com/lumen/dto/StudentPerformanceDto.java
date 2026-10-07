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
public class StudentPerformanceDto {

    private Long studentId;
    private Double overallPercentage;
    private Double gpa;
    private String performanceCategory;
    private String highestPerformingSubject;
    private Double highestSubjectScore;
    private String subjectNeedingAttention;
    private Double lowestSubjectScore;

    // Subject breakdown for charts
    private List<SubjectMetric> subjectMetrics;
    
    // Semester comparisons
    private List<SemesterTrend> semesterTrends;

    // Assessment type distribution
    private List<AssessmentTypeMetric> assessmentTypeMetrics;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SubjectMetric {
        private String subjectName;
        private String subjectCode;
        private Double studentScore;
        private Double classAverage;
        private Double maxPossible;
        private String category;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SemesterTrend {
        private Integer semester;
        private String semesterLabel;
        private Double percentage;
        private Double gpa;
        private Double attendancePercentage;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AssessmentTypeMetric {
        private String type;
        private Double averagePercentage;
        private Integer totalAssessments;
    }
}
