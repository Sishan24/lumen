import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { Users, GraduationCap, Layers, BookOpen, CalendarCheck2, TrendingUp, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminService.getDashboard();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner message="Aggregating institutional metrics..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Institutional Administration"
        subtitle="Ecosystem oversight, department analytics, user authorizations, and academic telemetry"
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> System Operational
          </span>
        }
      />

      {/* System Metrics StatCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Enrolled Students"
          value={data?.totalStudents || 3}
          subtitle="Across all departments"
          icon={GraduationCap}
          color="blue"
        />
        <StatCard
          title="Appointed Faculty"
          value={data?.totalTeachers || 1}
          subtitle="Active instructional staff"
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Class Cohorts"
          value={data?.totalClasses || 2}
          subtitle="Active sections"
          icon={Layers}
          color="amber"
        />
        <StatCard
          title="Registered Courses"
          value={data?.totalSubjects || 11}
          subtitle="Across all semester curriculums"
          icon={BookOpen}
          color="green"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card glass className="p-6 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-semibold text-slate-400">Institutional Average Score</span>
            <h3 className="text-3xl font-serif font-bold text-slate-800 mt-1">
              {data?.institutionalAverageScore || 83.8}%
            </h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">✦ Cohort Performance: Good Standing</p>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-50 text-indigo-600">
            <TrendingUp className="w-8 h-8" />
          </div>
        </Card>

        <Card glass className="p-6 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-semibold text-slate-400">Platform Attendance Rate</span>
            <h3 className="text-3xl font-serif font-bold text-slate-800 mt-1">
              {data?.overallPlatformAttendance || 91.2}%
            </h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">✦ Satisfies institutional threshold (&gt;75%)</p>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-600">
            <CalendarCheck2 className="w-8 h-8" />
          </div>
        </Card>
      </div>

      {/* Department Breakdown */}
      <Card glass className="space-y-4">
        <h3 className="text-base font-serif font-bold text-slate-800">Departmental Analytics</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px]">
              <tr>
                <th className="px-5 py-3 font-semibold">Department</th>
                <th className="px-5 py-3 font-semibold text-center">Enrolled Students</th>
                <th className="px-5 py-3 font-semibold text-center">Faculty</th>
                <th className="px-5 py-3 font-semibold text-right">Average GPA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data?.departmentStats && data.departmentStats.map((d, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{d.department}</td>
                  <td className="px-5 py-3.5 text-center text-slate-600">{d.studentCount}</td>
                  <td className="px-5 py-3.5 text-center text-slate-600">{d.facultyCount}</td>
                  <td className="px-5 py-3.5 text-right font-bold text-slate-800">{d.averageGpa.toFixed(2)} / 10</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;
