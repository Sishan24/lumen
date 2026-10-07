package com.lumen.service;

import com.lumen.dto.AuthRequest;
import com.lumen.dto.AuthResponse;
import com.lumen.dto.RegisterRequest;
import com.lumen.dto.UserSummaryDto;
import com.lumen.entity.*;
import com.lumen.exception.BadRequestException;
import com.lumen.exception.ResourceNotFoundException;
import com.lumen.repository.*;
import com.lumen.security.JwtTokenProvider;
import com.lumen.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final ClassRoomRepository classRoomRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthResponse login(AuthRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        return AuthResponse.builder()
                .accessToken(jwt)
                .tokenType("Bearer")
                .user(buildUserSummary(user))
                .build();
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already registered: " + request.getEmail());
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .role(request.getRole())
                .phone(request.getPhone())
                .isActive(true)
                .build();

        user = userRepository.save(user);

        if (request.getRole() == Role.STUDENT) {
            String roll = request.getRollNumber() != null ? request.getRollNumber() : "STU-" + System.currentTimeMillis() % 10000;
            String adm = request.getAdmissionNumber() != null ? request.getAdmissionNumber() : "ADM-" + System.currentTimeMillis() % 10000;
            
            ClassRoom classRoom = null;
            if (request.getClassId() != null) {
                classRoom = classRoomRepository.findById(request.getClassId()).orElse(null);
            }

            Student student = Student.builder()
                    .user(user)
                    .rollNumber(roll)
                    .admissionNumber(adm)
                    .currentSemester(request.getCurrentSemester() != null ? request.getCurrentSemester() : 1)
                    .classRoom(classRoom)
                    .build();
            studentRepository.save(student);
        } else if (request.getRole() == Role.TEACHER) {
            String empId = request.getEmployeeId() != null ? request.getEmployeeId() : "FAC-" + System.currentTimeMillis() % 10000;
            Teacher teacher = Teacher.builder()
                    .user(user)
                    .employeeId(empId)
                    .department(request.getDepartment() != null ? request.getDepartment() : "General")
                    .designation(request.getDesignation() != null ? request.getDesignation() : "Assistant Professor")
                    .build();
            teacherRepository.save(teacher);
        }

        String jwt = tokenProvider.generateTokenFromUserId(user.getId(), user.getEmail(), user.getRole().name());

        return AuthResponse.builder()
                .accessToken(jwt)
                .tokenType("Bearer")
                .user(buildUserSummary(user))
                .build();
    }

    public UserSummaryDto getCurrentUser(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));
        return buildUserSummary(user);
    }

    public UserSummaryDto buildUserSummary(User user) {
        UserSummaryDto.UserSummaryDtoBuilder builder = UserSummaryDto.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole())
                .phone(user.getPhone())
                .avatarUrl(user.getAvatarUrl());

        if (user.getRole() == Role.STUDENT) {
            studentRepository.findByUserId(user.getId()).ifPresent(student -> {
                builder.studentId(student.getId())
                        .rollNumber(student.getRollNumber())
                        .admissionNumber(student.getAdmissionNumber())
                        .currentSemester(student.getCurrentSemester());
                if (student.getClassRoom() != null) {
                    builder.classId(student.getClassRoom().getId())
                            .className(student.getClassRoom().getName());
                }
            });
        } else if (user.getRole() == Role.TEACHER) {
            teacherRepository.findByUserId(user.getId()).ifPresent(teacher -> {
                builder.teacherId(teacher.getId())
                        .employeeId(teacher.getEmployeeId())
                        .department(teacher.getDepartment())
                        .designation(teacher.getDesignation());
            });
        }

        return builder.build();
    }
}
