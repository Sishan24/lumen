package com.lumen.repository;

import com.lumen.entity.Assessment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {

    List<Assessment> findByClassRoomId(Long classRoomId);

    List<Assessment> findBySubjectId(Long subjectId);

    List<Assessment> findByClassRoomIdAndSubjectId(Long classRoomId, Long subjectId);

    List<Assessment> findByClassRoomIdAndAssessmentDateAfterOrderByAssessmentDateAsc(Long classRoomId, LocalDateTime now);

    List<Assessment> findBySubjectTeacherId(Long teacherId);
}
