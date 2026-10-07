import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import {
  GraduationCap,
  CalendarCheck2,
  BookOpen,
  FileText,
  TrendingUp,
  Award,
  ArrowRight,
  Clock,
  CheckCircle2
} from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const studentId = user?.studentId || user?.id;
        const data = await studentService.getDashboard(studentId);
        setDashboard(data);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboard();
    }
  }, [user]);

  if (loading) return <LoadingSpinner message="Assembling your academic workspace..." />;

  if (error) {
    return (
      <EmptyState
        title="Unable to load dashboard"
        description={error}
        action={<Button onClick={() => window.location.reload()}>Retry</Button>}
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      {/* Editorial Welcome Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-purple-50/80 border border-indigo-100/70 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 uppercase tracking-widest">
              <span>Semester {dashboard?.currentSemester || 4}</span>
              <span>•</span>
              <span>{dashboard?.className || 'B.Tech CSE'}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold font-serif text-slate-800 tracking-tight">
              Good day, {dashboard?.fullName?.split(' ')[0] || 'Scholar'} ✦
            </h1>
            <p className="text-xs lg:text-sm text-slate-500 max-w-xl leading-relaxed">
              Here is your current academic profile. Your overall standing is currently classified as{' '}
              <span className="font-semibold text-indigo-700">{dashboard?.performanceCategory || 'Good'}</span>.
            </p>
          </div>

          <Link to="/student/academic-journey">
            <Button variant="primary" size="md" className="gap-2 shrink-0">
              View Academic Journey <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Key Metric StatCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Current GPA"
          value={dashboard?.overallGpa ? dashboard.overallGpa.toFixed(2) : '8.75'}
          subtitle={`Classified as ${dashboard?.performanceCategory || 'Good'}`}
          icon={GraduationCap}
          color="purple"
        />

        <StatCard
          title="Attendance Rate"
          value={`${dashboard?.overallAttendance || 91.2}%`}
          subtitle="Above institutional requirement (75%)"
          icon={CalendarCheck2}
          color="green"
        />

        <StatCard
          title="Enrolled Subjects"
          value={dashboard?.totalSubjects || 5}
          subtitle={`Current Term (${dashboard?.className?.split(' ')[0] || 'CSE'})`}
          icon={BookOpen}
          color="blue"
        />

        <StatCard
          title="Upcoming Assessments"
          value={dashboard?.upcomingAssessmentsCount || 2}
          subtitle="Scheduled this month"
          icon={FileText}
          color="amber"
        />
      </div>

      {/* Main Grid: Recent Marks & Upcoming Assessments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Results (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-serif font-bold text-slate-800">Recent Marks &amp; Evaluations</h2>
            <Link to="/student/marks" className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1">
              All Results <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Card glass className="p-0 overflow-hidden">
            {dashboard?.recentMarks && dashboard.recentMarks.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Assessment</th>
                      <th className="px-5 py-3 font-semibold">Subject</th>
                      <th className="px-5 py-3 font-semibold text-right">Score</th>
                      <th className="px-5 py-3 font-semibold text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {dashboard.recentMarks.map((m) => (
                      <tr key={m.markId} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-slate-800">
                          {m.assessmentTitle}
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">
                          <span className="font-semibold text-slate-700">{m.subjectCode}</span> — {m.subjectName}
                        </td>
                        <td className="px-5 py-3.5 text-right font-bold text-slate-800">
                          {m.marksObtained} <span className="text-slate-400 font-normal">/ {m.maxMarks}</span>
                        </td>
                        <td className="px-5 py-3.5 text-center">
                          <Badge variant={m.performanceCategory} size="xs">
                            {m.percentage}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="p-6 text-center text-xs text-slate-400">No marks recorded yet.</p>
            )}
          </Card>
        </div>

        {/* Upcoming Assessments (1 Col) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-serif font-bold text-slate-800">Upcoming Schedule</h2>
            <Link to="/student/assessments" className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Card glass className="p-5 space-y-4">
            {dashboard?.upcomingAssessments && dashboard.upcomingAssessments.length > 0 ? (
              dashboard.upcomingAssessments.map((a) => (
                <div
                  key={a.id}
                  className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 space-y-2 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-bold text-slate-800 leading-tight">
                      {a.title}
                    </h3>
                    <Badge variant="purple" size="xs">
                      {a.assessmentType}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {a.subjectCode} • {a.subjectName}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-200/50">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-indigo-500" />
                      {new Date(a.assessmentDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </span>
                    <span>Max {a.maxMarks} Marks</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-xs text-slate-400 py-6">No pending assessments.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
