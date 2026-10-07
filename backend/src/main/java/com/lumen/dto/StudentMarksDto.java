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
public class StudentMarksDto {

    private Long markId;
    private Long assessmentId;
    private String assessmentTitle;
    private AssessmentType assessmentType;
    private Long subjectId;
    private String subjectCode;
    private String subjectName;
    private Double marksObtained;
    private Double maxMarks;
    private Double percentage;
    private Double weightage;
    private String remarks;
    private LocalDateTime assessmentDate;
    private Double classHighest;
    private Double classLowest;
    private Double classAverage;
    private String performanceCategory;
}
