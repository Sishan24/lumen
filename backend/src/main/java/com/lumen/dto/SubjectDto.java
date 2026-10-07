package com.lumen.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubjectDto {
    private Long id;
    private String code;
    private String name;
    private Integer credits;
    private Integer semester;
    private String department;
    private Long teacherId;
    private String teacherName;
}
