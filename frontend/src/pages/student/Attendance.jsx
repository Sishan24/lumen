import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { CalendarCheck2, CheckCircle, Clock, AlertCircle, Calendar } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ProgressRing from '../../components/common/ProgressRing';
import ProgressBar from '../../components/common/ProgressBar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const StudentAttendance = () => {
  const { user } = useAuth();
  const [att, setAtt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const studentId = user?.studentId || user?.id;
        const data = await studentService.getAttendance(studentId);
        setAtt(data);
      } catch (err) {
        setError(err.message || 'Failed to load attendance records');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchAttendance();
    }
  }, [user]);

  if (loading) return <LoadingSpinner message="Retrieving attendance register..." />;
  if (error) return <EmptyState title="Error Loading Attendance" description={error} />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Attendance Records"
        subtitle="Institutional requirement is 75% aggregate attendance across all registered courses"
        badge={
          <Badge variant={att?.overallPercentage >= 75 ? 'mint' : 'red'} size="sm">
            {att?.overallPercentage >= 75 ? 'Requirement Satisfied' : 'Attendance Warning'}
          </Badge>
        }
      />

      {/* Hero Overview Ring Card */}
      <Card glass className="p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <ProgressRing
              percentage={att?.overallPercentage || 91.2}
              size={130}
              strokeWidth={12}
              color="gradient"
              label="Aggregate"
            />
            <div className="space-y-1">
              <span className="text-xs uppercase font-semibold text-slate-400">Status Overview</span>
              <h3 className="text-2xl font-serif font-bold text-slate-800">
                {att?.overallPercentage || 91.2}% Attendance
              </h3>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                You have attended <span className="font-semibold text-slate-700">{att?.attendedSessions || 0}</span> of{' '}
                <span className="font-semibold text-slate-700">{att?.totalSessions || 0}</span> scheduled class sessions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-center">
              <span className="text-xs text-emerald-600 uppercase font-semibold block">Present</span>
              <span className="text-xl font-bold text-emerald-800 mt-1 block">{att?.attendedSessions || 0}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-100 text-center">
              <span className="text-xs text-rose-600 uppercase font-semibold block">Absent</span>
              <span className="text-xl font-bold text-rose-800 mt-1 block">{att?.absentSessions || 0}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-100 text-center">
              <span className="text-xs text-amber-600 uppercase font-semibold block">Late</span>
              <span className="text-xl font-bold text-amber-800 mt-1 block">{att?.lateSessions || 0}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-center">
              <span className="text-xs text-blue-600 uppercase font-semibold block">Excused</span>
              <span className="text-xl font-bold text-blue-800 mt-1 block">{att?.excusedSessions || 0}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Subject-Wise Breakdown Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-slate-800">Subject-Wise Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {att?.subjectSummaries && att.subjectSummaries.map((sub) => (
            <Card key={sub.subjectId} glass className="p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold text-indigo-600">{sub.subjectCode}</span>
                  <h4 className="text-sm font-bold text-slate-800 mt-0.5">{sub.subjectName}</h4>
                </div>
                <Badge variant={sub.percentage >= 75 ? 'mint' : 'red'} size="xs">
                  {sub.statusBadge}
                </Badge>
              </div>

              <ProgressBar
                percentage={sub.percentage}
                color={sub.percentage >= 75 ? 'mint' : 'pink'}
                showPercentage={true}
              />

              <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1 border-t border-slate-100">
                <span>{sub.attendedSessions} attended</span>
                <span>{sub.totalSessions} total sessions</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Session Logs */}
      <div className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-slate-800">Recent Attendance Logs</h2>
        <Card glass className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Subject</th>
                  <th className="px-5 py-3 font-semibold">Session</th>
                  <th className="px-5 py-3 font-semibold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {att?.recentRecords && att.recentRecords.slice(0, 10).map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-3 font-medium text-slate-700 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {r.date}
                    </td>
                    <td className="px-5 py-3 text-slate-800">
                      <span className="font-semibold text-slate-700">{r.subjectCode}</span> — {r.subjectName}
                    </td>
                    <td className="px-5 py-3 text-slate-500">{r.session}</td>
                    <td className="px-5 py-3 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          r.status === 'PRESENT'
                            ? 'bg-emerald-50 text-emerald-700'
                            : r.status === 'LATE'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StudentAttendance;
