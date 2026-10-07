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
public class AcademicJourneyDto {

    private Long studentId;
    private String studentName;
    private String rollNumber;
    private Integer currentSemester;
    private Double cumulativeGpa;
    private Double cumulativePercentage;
    private List<SemesterJourneyDto> semesters;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SemesterJourneyDto {
        private Integer semesterNumber;
        private String semesterLabel;
        private String academicYear;
        private boolean isCurrent;
        private Double gpa;
        private Double percentage;
        private Double attendancePercentage;
        private String performanceCategory;
        private Integer totalCredits;
        private Integer subjectsCount;
        private List<SemesterSubjectDto> subjects;
        private List<String> milestones;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SemesterSubjectDto {
        private String code;
        private String name;
        private Integer credits;
        private Double marksObtained;
        private Double maxMarks;
        private Double percentage;
        private String grade;
        private String performanceCategory;
    }
}
