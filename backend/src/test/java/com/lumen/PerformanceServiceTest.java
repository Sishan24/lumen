package com.lumen;

import com.lumen.repository.AttendanceRepository;
import com.lumen.repository.MarksRepository;
import com.lumen.repository.SubjectRepository;
import com.lumen.service.PerformanceService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;

@ExtendWith(MockitoExtension.class)
class PerformanceServiceTest {

    @Mock
    private MarksRepository marksRepository;

    @Mock
    private AttendanceRepository attendanceRepository;

    @Mock
    private SubjectRepository subjectRepository;

    private PerformanceService performanceService;

    @BeforeEach
    void setUp() {
        performanceService = new PerformanceService(marksRepository, attendanceRepository, subjectRepository);
    }

    @Test
    void testPerformanceClassifications() {
        // Business Rules:
        // 90-100: Excellent
        // 75-89.9: Good
        // 60-74.9: Developing
        // Below 60: Needs Attention
        assertEquals("Excellent", performanceService.classifyPerformance(95.0));
        assertEquals("Excellent", performanceService.classifyPerformance(90.0));
        assertEquals("Good", performanceService.classifyPerformance(89.9));
        assertEquals("Good", performanceService.classifyPerformance(75.0));
        assertEquals("Developing", performanceService.classifyPerformance(74.5));
        assertEquals("Developing", performanceService.classifyPerformance(60.0));
        assertEquals("Needs Attention", performanceService.classifyPerformance(59.9));
        assertEquals("Needs Attention", performanceService.classifyPerformance(42.0));
    }

    @Test
    void testCalculateGpa() {
        assertEquals(9.5, performanceService.calculateGpa(95.0));
        assertEquals(8.75, performanceService.calculateGpa(87.5));
        assertEquals(7.2, performanceService.calculateGpa(72.0));
        assertEquals(0.0, performanceService.calculateGpa(null));
    }
}
