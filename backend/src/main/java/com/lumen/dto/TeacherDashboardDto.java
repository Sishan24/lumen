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
public class TeacherDashboardDto {

    private Long teacherId;
    private String teacherName;
    private String employeeId;
    private String department;
    private String designation;

    private Long totalStudentsAssigned;
    private Integer totalSubjectsTaught;
    private Integer upcomingAssessmentsCount;
    private Double classAverageScore;
    private Double classAverageAttendance;

    private List<SubjectDto> subjects;
    private List<AssessmentDto> upcomingAssessments;
    private List<TeacherStudentSummaryDto> recentStudents;
}
