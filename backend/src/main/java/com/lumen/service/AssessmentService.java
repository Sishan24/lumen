package com.lumen.service;

import com.lumen.dto.AssessmentCreateRequest;
import com.lumen.dto.AssessmentDto;
import com.lumen.entity.Assessment;
import com.lumen.entity.ClassRoom;
import com.lumen.entity.Marks;
import com.lumen.entity.Subject;
import com.lumen.exception.ResourceNotFoundException;
import com.lumen.repository.AssessmentRepository;
import com.lumen.repository.ClassRoomRepository;
import com.lumen.repository.MarksRepository;
import com.lumen.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final SubjectRepository subjectRepository;
    private final ClassRoomRepository classRoomRepository;
    private final MarksRepository marksRepository;

    @Transactional
    public AssessmentDto createAssessment(AssessmentCreateRequest request) {
        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Subject", "id", request.getSubjectId()));

        ClassRoom classRoom = classRoomRepository.findById(request.getClassRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("ClassRoom", "id", request.getClassRoomId()));

        Assessment assessment = Assessment.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .subject(subject)
                .classRoom(classRoom)
                .assessmentType(request.getAssessmentType())
                .maxMarks(request.getMaxMarks())
                .weightage(request.getWeightage() != null ? request.getWeightage() : 20.0)
                .assessmentDate(request.getAssessmentDate())
                .build();

        assessment = assessmentRepository.save(assessment);
        return mapToDto(assessment, null);
    }

    @Transactional
    public AssessmentDto updateAssessment(Long id, AssessmentCreateRequest request) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", id));

        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Subject", "id", request.getSubjectId()));

        ClassRoom classRoom = classRoomRepository.findById(request.getClassRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("ClassRoom", "id", request.getClassRoomId()));

        assessment.setTitle(request.getTitle());
        assessment.setDescription(request.getDescription());
        assessment.setSubject(subject);
        assessment.setClassRoom(classRoom);
        assessment.setAssessmentType(request.getAssessmentType());
        assessment.setMaxMarks(request.getMaxMarks());
        assessment.setWeightage(request.getWeightage());
        assessment.setAssessmentDate(request.getAssessmentDate());

        assessment = assessmentRepository.save(assessment);
        return mapToDto(assessment, null);
    }

    @Transactional
    public void deleteAssessment(Long id) {
        if (!assessmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Assessment", "id", id);
        }
        assessmentRepository.deleteById(id);
    }

    public AssessmentDto getAssessmentById(Long id, Long studentId) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", id));
        return mapToDto(assessment, studentId);
    }

    public List<AssessmentDto> getAssessments(Long classRoomId, Long subjectId, Long studentId) {
        List<Assessment> list;
        if (classRoomId != null && subjectId != null) {
            list = assessmentRepository.findByClassRoomIdAndSubjectId(classRoomId, subjectId);
        } else if (classRoomId != null) {
            list = assessmentRepository.findByClassRoomId(classRoomId);
        } else if (subjectId != null) {
            list = assessmentRepository.findBySubjectId(subjectId);
        } else {
            list = assessmentRepository.findAll();
        }

        return list.stream()
                .map(a -> mapToDto(a, studentId))
                .collect(Collectors.toList());
    }

    public List<AssessmentDto> getUpcomingAssessmentsForClass(Long classRoomId, Long studentId) {
        List<Assessment> list = assessmentRepository.findByClassRoomIdAndAssessmentDateAfterOrderByAssessmentDateAsc(
                classRoomId, LocalDateTime.now()
        );
        return list.stream()
                .map(a -> mapToDto(a, studentId))
                .collect(Collectors.toList());
    }

    public AssessmentDto mapToDto(Assessment a, Long studentId) {
        AssessmentDto.AssessmentDtoBuilder builder = AssessmentDto.builder()
                .id(a.getId())
                .title(a.getTitle())
                .description(a.getDescription())
                .subjectId(a.getSubject().getId())
                .subjectCode(a.getSubject().getCode())
                .subjectName(a.getSubject().getName())
                .classRoomId(a.getClassRoom().getId())
                .className(a.getClassRoom().getName())
                .assessmentType(a.getAssessmentType())
                .maxMarks(a.getMaxMarks())
                .weightage(a.getWeightage())
                .assessmentDate(a.getAssessmentDate())
                .createdAt(a.getCreatedAt());

        if (studentId != null) {
            Optional<Marks> mark = marksRepository.findByAssessmentIdAndStudentId(a.getId(), studentId);
            mark.ifPresent(m -> {
                builder.studentMarksObtained(m.getMarksObtained())
                        .studentRemarks(m.getRemarks());
            });
        }

        return builder.build();
    }
}
