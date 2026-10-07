package com.lumen.dto;

import com.lumen.entity.AssessmentType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentDto {
    private Long id;
    private String title;
    private String description;
    private Long subjectId;
    private String subjectCode;
    private String subjectName;
    private Long classRoomId;
    private String className;
    private AssessmentType assessmentType;
    private Double maxMarks;
    private Double weightage;
    private LocalDateTime assessmentDate;
    private LocalDateTime createdAt;
    // Optional field when queried in student context
    private Double studentMarksObtained;
    private String studentRemarks;
}
