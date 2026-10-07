package com.lumen.repository;

import com.lumen.entity.Student;
import com.lumen.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByUser(User user);

    Optional<Student> findByUserId(Long userId);

    Optional<Student> findByRollNumber(String rollNumber);

    List<Student> findByClassRoomId(Long classRoomId);

    @Query("SELECT s FROM Student s WHERE " +
           "(:classRoomId IS NULL OR s.classRoom.id = :classRoomId) AND " +
           "(:search IS NULL OR LOWER(s.user.fullName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.rollNumber) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<Student> searchStudents(@Param("classRoomId") Long classRoomId, @Param("search") String search);

    boolean existsByRollNumber(String rollNumber);

    boolean existsByAdmissionNumber(String admissionNumber);
}
