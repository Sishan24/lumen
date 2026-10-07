package com.lumen.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BatchMarksRequest {

    @NotNull(message = "Assessment ID is required")
    private Long assessmentId;

    @NotEmpty(message = "Marks entries cannot be empty")
    @Valid
    private List<MarkEntryDto> entries;
}
