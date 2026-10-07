import React, { useEffect, useState } from 'react';
import { teacherService } from '../../services/teacherService';
import { adminService } from '../../services/adminService';
import { Users, Search, Filter } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const TeacherStudents = () => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    try {
      const data = await teacherService.getStudents(selectedClass || null, search || null);
      setStudents(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadClasses = async () => {
      try {
        const cls = await adminService.getClasses();
        setClasses(cls || []);
      } catch (err) {
        console.error(err);
      }
    };
    loadClasses();
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [selectedClass, search]);

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Student Management"
        subtitle="Search, filter, and monitor individual and cohort performance indicators"
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            {students.length} Students Listed
          </span>
        }
      />

      {/* Filter and Search Bar */}
      <Card glass className="p-4 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by student name or roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div className="w-full sm:w-60">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-700 font-medium"
          >
            <option value="">All Registered Classes</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* Student Table */}
      <Card glass className="p-0 overflow-hidden">
        {loading ? (
          <div className="py-12">
            <LoadingSpinner message="Searching student cohort..." />
          </div>
        ) : students.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Student Name</th>
                  <th className="px-5 py-3.5 font-semibold">Roll Number</th>
                  <th className="px-5 py-3.5 font-semibold">Class / Department</th>
                  <th className="px-5 py-3.5 font-semibold text-center">Semester</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Attendance</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Score Average</th>
                  <th className="px-5 py-3.5 font-semibold text-center">Academic Standing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => (
                  <tr key={s.studentId} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {s.fullName}
                      <span className="block text-[10px] text-slate-400 font-normal">{s.email}</span>
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-700">{s.rollNumber}</td>
                    <td className="px-5 py-4 text-slate-600">{s.className}</td>
                    <td className="px-5 py-4 text-center text-slate-600">Sem {s.currentSemester}</td>
                    <td className="px-5 py-4 text-right font-medium text-emerald-600">
                      {s.attendancePercentage}%
                    </td>
                    <td className="px-5 py-4 text-right font-bold text-slate-800">
                      {s.averageScore}%
                    </td>
                    <td className="px-5 py-4 text-center">
                      <Badge variant={s.performanceCategory} size="xs">
                        {s.performanceCategory}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8">
            <EmptyState
              icon={Users}
              title="No students found"
              description="No students matched your search criteria or class selection."
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default TeacherStudents;
