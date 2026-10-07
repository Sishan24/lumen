package com.lumen.repository;

import com.lumen.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {

    Optional<Subject> findByCode(String code);

    List<Subject> findByTeacherId(Long teacherId);

    List<Subject> findBySemester(Integer semester);

    List<Subject> findByDepartment(String department);

    boolean existsByCode(String code);
}
