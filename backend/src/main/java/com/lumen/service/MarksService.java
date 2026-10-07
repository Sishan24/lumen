package com.lumen.service;

import com.lumen.dto.BatchMarksRequest;
import com.lumen.dto.MarkEntryDto;
import com.lumen.dto.StudentMarksDto;
import com.lumen.entity.Assessment;
import com.lumen.entity.Marks;
import com.lumen.entity.Student;
import com.lumen.exception.ResourceNotFoundException;
import com.lumen.repository.AssessmentRepository;
import com.lumen.repository.MarksRepository;
import com.lumen.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MarksService {

    private final MarksRepository marksRepository;
    private final AssessmentRepository assessmentRepository;
    private final StudentRepository studentRepository;
    private final PerformanceService performanceService;

    @Transactional
    public void recordBatchMarks(BatchMarksRequest request) {
        Assessment assessment = assessmentRepository.findById(request.getAssessmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", request.getAssessmentId()));

        for (MarkEntryDto entry : request.getEntries()) {
            Student student = studentRepository.findById(entry.getStudentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Student", "id", entry.getStudentId()));

            Optional<Marks> existing = marksRepository.findByAssessmentIdAndStudentId(assessment.getId(), student.getId());

            Marks marks;
            if (existing.isPresent()) {
                marks = existing.get();
                marks.setMarksObtained(entry.getMarksObtained());
                marks.setRemarks(entry.getRemarks());
            } else {
                marks = Marks.builder()
                        .assessment(assessment)
                        .student(student)
                        .marksObtained(entry.getMarksObtained())
                        .remarks(entry.getRemarks())
                        .build();
            }
            marksRepository.save(marks);
        }
    }

    public List<StudentMarksDto> getMarksByStudentId(Long studentId) {
        List<Marks> marksList = marksRepository.findRecentMarksByStudentId(studentId);

        return marksList.stream().map(m -> {
            Assessment a = m.getAssessment();
            Double maxMarks = a.getMaxMarks();
            Double obtained = m.getMarksObtained();
            Double pct = (maxMarks > 0) ? (obtained / maxMarks) * 100.0 : 0.0;
            pct = round(pct, 1);

            Double classHigh = marksRepository.findMaxMarksByAssessmentId(a.getId());
            Double classLow = marksRepository.findMinMarksByAssessmentId(a.getId());
            Double classAvg = marksRepository.findAverageMarksByAssessmentId(a.getId());

            return StudentMarksDto.builder()
                    .markId(m.getId())
                    .assessmentId(a.getId())
                    .assessmentTitle(a.getTitle())
                    .assessmentType(a.getAssessmentType())
                    .subjectId(a.getSubject().getId())
                    .subjectCode(a.getSubject().getCode())
                    .subjectName(a.getSubject().getName())
                    .marksObtained(obtained)
                    .maxMarks(maxMarks)
                    .percentage(pct)
                    .weightage(a.getWeightage())
                    .remarks(m.getRemarks())
                    .assessmentDate(a.getAssessmentDate())
                    .classHighest(classHigh != null ? round(classHigh, 1) : obtained)
                    .classLowest(classLow != null ? round(classLow, 1) : obtained)
                    .classAverage(classAvg != null ? round(classAvg, 1) : obtained)
                    .performanceCategory(performanceService.classifyPerformance(pct))
                    .build();
        }).collect(Collectors.toList());
    }

    public List<MarkEntryDto> getMarksByAssessmentId(Long assessmentId) {
        List<Marks> marksList = marksRepository.findByAssessmentId(assessmentId);
        return marksList.stream()
                .map(m -> MarkEntryDto.builder()
                        .studentId(m.getStudent().getId())
                        .marksObtained(m.getMarksObtained())
                        .remarks(m.getRemarks())
                        .build())
                .collect(Collectors.toList());
    }

    private double round(double val, int places) {
        BigDecimal bd = BigDecimal.valueOf(val);
        bd = bd.setScale(places, RoundingMode.HALF_UP);
        return bd.doubleValue();
    }
}
