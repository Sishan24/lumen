package com.lumen.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeacherStudentSummaryDto {

    private Long studentId;
    private String fullName;
    private String email;
    private String rollNumber;
    private Long classRoomId;
    private String className;
    private Integer currentSemester;
    private Double attendancePercentage;
    private Double averageScore;
    private String performanceCategory;
}
