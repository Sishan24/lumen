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
public class AdminDashboardDto {

    private long totalStudents;
    private long totalTeachers;
    private long totalClasses;
    private long totalSubjects;
    private Double overallPlatformAttendance;
    private Double institutionalAverageScore;

    private List<DepartmentStatDto> departmentStats;
    private List<UserSummaryDto> recentUsers;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DepartmentStatDto {
        private String department;
        private long studentCount;
        private long facultyCount;
        private Double averageGpa;
    }
}
