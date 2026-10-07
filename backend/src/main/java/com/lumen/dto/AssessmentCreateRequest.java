package com.lumen.dto;

import com.lumen.entity.AssessmentType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentCreateRequest {

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotNull(message = "Subject is required")
    private Long subjectId;

    @NotNull(message = "Class is required")
    private Long classRoomId;

    @NotNull(message = "Assessment type is required")
    private AssessmentType assessmentType;

    @NotNull(message = "Maximum marks is required")
    @Positive(message = "Maximum marks must be positive")
    private Double maxMarks;

    @Builder.Default
    private Double weightage = 20.0;

    @NotNull(message = "Assessment date is required")
    private LocalDateTime assessmentDate;
}
