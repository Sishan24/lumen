package com.lumen.dto;

import com.lumen.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserSummaryDto {
    private Long id;
    private String email;
    private String fullName;
    private Role role;
    private String phone;
    private String avatarUrl;

    // Student fields if role is STUDENT
    private Long studentId;
    private String rollNumber;
    private String admissionNumber;
    private Integer currentSemester;
    private Long classId;
    private String className;

    // Teacher fields if role is TEACHER
    private Long teacherId;
    private String employeeId;
    private String department;
    private String designation;
}
