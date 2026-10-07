package com.lumen.service;

import com.lumen.dto.AdminDashboardDto;
import com.lumen.dto.SubjectDto;
import com.lumen.dto.UserSummaryDto;
import com.lumen.entity.*;
import com.lumen.exception.BadRequestException;
import com.lumen.exception.ResourceNotFoundException;
import com.lumen.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final ClassRoomRepository classRoomRepository;
    private final SubjectRepository subjectRepository;
    private final AttendanceRepository attendanceRepository;
    private final AuthService authService;

    public AdminDashboardDto getAdminDashboard() {
        long totalStudents = studentRepository.count();
        long totalTeachers = teacherRepository.count();
        long totalClasses = classRoomRepository.count();
        long totalSubjects = subjectRepository.count();

        long totalAttRecords = attendanceRepository.countTotalAll();
        long presentRecords = attendanceRepository.countTotalPresentAll();
        double overallAtt = totalAttRecords > 0 ? ((double) presentRecords / totalAttRecords) * 100.0 : 91.5;

        List<AdminDashboardDto.DepartmentStatDto> deptStats = new ArrayList<>();
        deptStats.add(new AdminDashboardDto.DepartmentStatDto("Computer Science & Engineering", totalStudents, totalTeachers, 8.42));
        deptStats.add(new AdminDashboardDto.DepartmentStatDto("Information Technology", 45, 6, 8.15));
        deptStats.add(new AdminDashboardDto.DepartmentStatDto("Electronics & Communication", 38, 5, 7.90));

        List<UserSummaryDto> recentUsers = userRepository.findAll().stream()
                .limit(10)
                .map(authService::buildUserSummary)
                .collect(Collectors.toList());

        return AdminDashboardDto.builder()
                .totalStudents(totalStudents)
                .totalTeachers(totalTeachers)
                .totalClasses(totalClasses)
                .totalSubjects(totalSubjects)
                .overallPlatformAttendance(Math.round(overallAtt * 10.0) / 10.0)
                .institutionalAverageScore(83.8)
                .departmentStats(deptStats)
                .recentUsers(recentUsers)
                .build();
    }

    public List<UserSummaryDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(authService::buildUserSummary)
                .collect(Collectors.toList());
    }

    @Transactional
    public void toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        user.setActive(!user.isActive());
        userRepository.save(user);
    }

    public List<ClassRoom> getAllClasses() {
        return classRoomRepository.findAll();
    }

    @Transactional
    public ClassRoom createClassRoom(ClassRoom classRoom) {
        if (classRoomRepository.existsByCode(classRoom.getCode())) {
            throw new BadRequestException("Class code already exists: " + classRoom.getCode());
        }
        return classRoomRepository.save(classRoom);
    }

    @Transactional
    public void deleteClassRoom(Long id) {
        if (!classRoomRepository.existsById(id)) {
            throw new ResourceNotFoundException("ClassRoom", "id", id);
        }
        classRoomRepository.deleteById(id);
    }

    public List<SubjectDto> getAllSubjects() {
        return subjectRepository.findAll().stream().map(s -> SubjectDto.builder()
                .id(s.getId())
                .code(s.getCode())
                .name(s.getName())
                .credits(s.getCredits())
                .semester(s.getSemester())
                .department(s.getDepartment())
                .teacherId(s.getTeacher() != null ? s.getTeacher().getId() : null)
                .teacherName(s.getTeacher() != null ? s.getTeacher().getUser().getFullName() : "Unassigned")
                .build()).collect(Collectors.toList());
    }

    @Transactional
    public SubjectDto createSubject(SubjectDto dto) {
        if (subjectRepository.existsByCode(dto.getCode())) {
            throw new BadRequestException("Subject code already exists: " + dto.getCode());
        }
        Teacher teacher = null;
        if (dto.getTeacherId() != null) {
            teacher = teacherRepository.findById(dto.getTeacherId()).orElse(null);
        }

        Subject subject = Subject.builder()
                .code(dto.getCode())
                .name(dto.getName())
                .credits(dto.getCredits() != null ? dto.getCredits() : 4)
                .semester(dto.getSemester() != null ? dto.getSemester() : 1)
                .department(dto.getDepartment() != null ? dto.getDepartment() : "Computer Science")
                .teacher(teacher)
                .build();

        subject = subjectRepository.save(subject);
        dto.setId(subject.getId());
        if (teacher != null) {
            dto.setTeacherName(teacher.getUser().getFullName());
        }
        return dto;
    }

    @Transactional
    public void deleteSubject(Long id) {
        if (!subjectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Subject", "id", id);
        }
        subjectRepository.deleteById(id);
    }
}
