package com.lumen.service;

import com.lumen.dto.AttendanceEntryDto;
import com.lumen.dto.BatchAttendanceRequest;
import com.lumen.dto.StudentAttendanceDto;
import com.lumen.entity.*;
import com.lumen.exception.ResourceNotFoundException;
import com.lumen.repository.AttendanceRepository;
import com.lumen.repository.StudentRepository;
import com.lumen.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;

    public Double calculateStudentAttendancePercentage(Long studentId) {
        long total = attendanceRepository.countTotalByStudentId(studentId);
        if (total == 0) {
            return 100.0; // default initial clean record
        }
        long present = attendanceRepository.countByStudentIdAndStatus(studentId, AttendanceStatus.PRESENT);
        long late = attendanceRepository.countByStudentIdAndStatus(studentId, AttendanceStatus.LATE);
        // Late counts as 0.75 attended session
        double attendedEquivalent = present + (late * 0.75);
        double pct = (attendedEquivalent / total) * 100.0;
        return round(pct, 1);
    }

    public StudentAttendanceDto getStudentAttendance(Long studentId) {
        List<Attendance> attendances = attendanceRepository.findByStudentId(studentId);
        
        long total = attendances.size();
        long present = attendances.stream().filter(a -> a.getStatus() == AttendanceStatus.PRESENT).count();
        long absent = attendances.stream().filter(a -> a.getStatus() == AttendanceStatus.ABSENT).count();
        long late = attendances.stream().filter(a -> a.getStatus() == AttendanceStatus.LATE).count();
        long excused = attendances.stream().filter(a -> a.getStatus() == AttendanceStatus.EXCUSED).count();

        Double overallPct = calculateStudentAttendancePercentage(studentId);

        // Group by subject
        Map<Long, List<Attendance>> bySubject = attendances.stream()
                .collect(Collectors.groupingBy(a -> a.getSubject().getId()));

        List<StudentAttendanceDto.SubjectAttendanceSummaryDto> subjectSummaries = new ArrayList<>();
        for (Map.Entry<Long, List<Attendance>> entry : bySubject.entrySet()) {
            List<Attendance> sList = entry.getValue();
            Subject subject = sList.get(0).getSubject();
            long sTotal = sList.size();
            long sPresent = sList.stream().filter(a -> a.getStatus() == AttendanceStatus.PRESENT).count();
            long sLate = sList.stream().filter(a -> a.getStatus() == AttendanceStatus.LATE).count();
            double sAttended = sPresent + (sLate * 0.75);
            double sPct = sTotal > 0 ? (sAttended / sTotal) * 100.0 : 100.0;
            sPct = round(sPct, 1);

            subjectSummaries.add(StudentAttendanceDto.SubjectAttendanceSummaryDto.builder()
                    .subjectId(subject.getId())
                    .subjectCode(subject.getCode())
                    .subjectName(subject.getName())
                    .totalSessions(sTotal)
                    .attendedSessions(sPresent + sLate)
                    .percentage(sPct)
                    .statusBadge(sPct >= 75.0 ? "On Track" : "Needs Attention")
                    .build());
        }

        // Recent records (up to 20 most recent)
        List<StudentAttendanceDto.AttendanceRecordDto> recentRecords = attendances.stream()
                .sorted(Comparator.comparing(Attendance::getAttendanceDate).reversed())
                .limit(20)
                .map(a -> StudentAttendanceDto.AttendanceRecordDto.builder()
                        .id(a.getId())
                        .subjectId(a.getSubject().getId())
                        .subjectCode(a.getSubject().getCode())
                        .subjectName(a.getSubject().getName())
                        .date(a.getAttendanceDate())
                        .status(a.getStatus())
                        .session(a.getSession())
                        .build())
                .collect(Collectors.toList());

        return StudentAttendanceDto.builder()
                .studentId(studentId)
                .overallPercentage(overallPct)
                .totalSessions(total)
                .attendedSessions(present + late)
                .absentSessions(absent)
                .lateSessions(late)
                .excusedSessions(excused)
                .subjectSummaries(subjectSummaries)
                .recentRecords(recentRecords)
                .build();
    }

    @Transactional
    public void recordBatchAttendance(BatchAttendanceRequest request) {
        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Subject", "id", request.getSubjectId()));

        for (AttendanceEntryDto entry : request.getRecords()) {
            Student student = studentRepository.findById(entry.getStudentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Student", "id", entry.getStudentId()));

            Optional<Attendance> existing = attendanceRepository.findByStudentIdAndSubjectIdAndAttendanceDateAndSession(
                    student.getId(), subject.getId(), request.getDate(), request.getSession()
            );

            Attendance attendance;
            if (existing.isPresent()) {
                attendance = existing.get();
                attendance.setStatus(entry.getStatus());
            } else {
                attendance = Attendance.builder()
                        .student(student)
                        .subject(subject)
                        .attendanceDate(request.getDate())
                        .status(entry.getStatus())
                        .session(request.getSession())
                        .build();
            }
            attendanceRepository.save(attendance);
        }
    }

    private double round(double val, int places) {
        BigDecimal bd = BigDecimal.valueOf(val);
        bd = bd.setScale(places, RoundingMode.HALF_UP);
        return bd.doubleValue();
    }
}
