import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { teacherService } from '../../services/teacherService';
import { Users, BookOpen, FileText, CalendarCheck2, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await teacherService.getDashboard();
        setData(res);
      } catch (err) {
        setError(err.message || 'Failed to load teacher dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <LoadingSpinner message="Loading faculty portal..." />;
  if (error) return <EmptyState title="Error" description={error} />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-50/80 via-indigo-50/50 to-blue-50/80 border border-purple-100/70 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 uppercase tracking-widest">
              <span>Faculty Portal</span>
              <span>•</span>
              <span>{data?.department || 'Computer Science'}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold font-serif text-slate-800 tracking-tight">
              Welcome, {data?.teacherName || 'Faculty Member'} ✦
            </h1>
            <p className="text-xs lg:text-sm text-slate-500 max-w-xl">
              {data?.designation || 'Associate Professor'} — You have {data?.totalStudentsAssigned || 0} students enrolled across {data?.totalSubjectsTaught || 0} assigned courses.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/teacher/assessments">
              <Button variant="primary" size="md" className="gap-2">
                <Plus className="w-4 h-4" /> New Assessment
              </Button>
            </Link>
            <Link to="/teacher/marks">
              <Button variant="secondary" size="md">
                Enter Marks
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value={data?.totalStudentsAssigned || 3}
          subtitle="Enrolled under your courses"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Active Courses"
          value={data?.totalSubjectsTaught || 5}
          subtitle="Assigned this semester"
          icon={BookOpen}
          color="purple"
        />
        <StatCard
          title="Class Average Score"
          value={`${data?.classAverageScore || 83.4}%`}
          subtitle="Across all evaluations"
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Class Attendance"
          value={`${data?.classAverageAttendance || 89.5}%`}
          subtitle="Average cohort attendance"
          icon={CalendarCheck2}
          color="amber"
        />
      </div>

      {/* Main Grid: Upcoming Assessments & Recent Students */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-serif font-bold text-slate-800">Your Scheduled Assessments</h2>
            <Link to="/teacher/assessments" className="text-xs text-indigo-600 font-semibold hover:text-indigo-800 flex items-center gap-1">
              Manage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Card glass className="p-0 overflow-hidden divide-y divide-slate-100">
            {data?.upcomingAssessments && data.upcomingAssessments.length > 0 ? (
              data.upcomingAssessments.map((a) => (
                <div key={a.id} className="p-4 hover:bg-slate-50/60 transition-colors flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800">{a.title}</span>
                      <Badge variant="purple" size="xs">{a.assessmentType}</Badge>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {a.subjectCode} • {a.className} • Max {a.maxMarks} marks
                    </p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {new Date(a.assessmentDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              ))
            ) : (
              <p className="p-6 text-center text-xs text-slate-400">No scheduled assessments.</p>
            )}
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-serif font-bold text-slate-800">Student Cohort Snapshot</h2>
            <Link to="/teacher/students" className="text-xs text-indigo-600 font-semibold hover:text-indigo-800 flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Card glass className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Roll No</th>
                    <th className="px-4 py-3 font-semibold text-right">Avg Score</th>
                    <th className="px-4 py-3 font-semibold text-center">Standing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data?.recentStudents && data.recentStudents.map((s) => (
                    <tr key={s.studentId} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3 font-medium text-slate-800">{s.fullName}</td>
                      <td className="px-4 py-3 font-mono text-slate-500">{s.rollNumber}</td>
                      <td className="px-4 py-3 text-right font-bold text-slate-700">{s.averageScore}%</td>
                      <td className="px-4 py-3 text-center">
                        <Badge variant={s.performanceCategory} size="xs">
                          {s.performanceCategory}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
