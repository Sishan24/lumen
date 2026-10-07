package com.lumen.repository;

import com.lumen.entity.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Long> {

    List<Marks> findByStudentId(Long studentId);

    List<Marks> findByAssessmentId(Long assessmentId);

    Optional<Marks> findByAssessmentIdAndStudentId(Long assessmentId, Long studentId);

    @Query("SELECT m FROM Marks m WHERE m.student.id = :studentId ORDER BY m.assessment.assessmentDate DESC")
    List<Marks> findRecentMarksByStudentId(@Param("studentId") Long studentId);

    @Query("SELECT m FROM Marks m WHERE m.student.id = :studentId AND m.assessment.subject.id = :subjectId")
    List<Marks> findByStudentIdAndSubjectId(@Param("studentId") Long studentId, @Param("subjectId") Long subjectId);

    @Query("SELECT AVG(m.marksObtained / m.assessment.maxMarks * 100) FROM Marks m WHERE m.student.id = :studentId")
    Double calculateOverallPercentageByStudentId(@Param("studentId") Long studentId);

    @Query("SELECT MAX(m.marksObtained) FROM Marks m WHERE m.assessment.id = :assessmentId")
    Double findMaxMarksByAssessmentId(@Param("assessmentId") Long assessmentId);

    @Query("SELECT MIN(m.marksObtained) FROM Marks m WHERE m.assessment.id = :assessmentId")
    Double findMinMarksByAssessmentId(@Param("assessmentId") Long assessmentId);

    @Query("SELECT AVG(m.marksObtained) FROM Marks m WHERE m.assessment.id = :assessmentId")
    Double findAverageMarksByAssessmentId(@Param("assessmentId") Long assessmentId);
}
