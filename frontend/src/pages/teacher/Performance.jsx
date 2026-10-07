import React, { useEffect, useState } from 'react';
import { teacherService } from '../../services/teacherService';
import { TrendingUp, Users, Award, BarChart3 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const TeacherPerformance = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await teacherService.getStudents();
        setStudents(res || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  if (loading) return <LoadingSpinner message="Calculating class performance distributions..." />;

  const excellentCount = students.filter(s => s.performanceCategory === 'Excellent').length;
  const goodCount = students.filter(s => s.performanceCategory === 'Good').length;
  const devCount = students.filter(s => s.performanceCategory === 'Developing').length;
  const attentionCount = students.filter(s => s.performanceCategory === 'Needs Attention').length;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Class Performance Analysis"
        subtitle="Cohort-wide grade distributions, assessment outcomes, and academic interventions"
      />

      {/* Cohort Grade Distribution Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card glass className="text-center p-5 border-t-4 border-t-emerald-500">
          <span className="text-xs uppercase font-semibold text-slate-400">Excellent (90-100%)</span>
          <h3 className="text-3xl font-serif font-bold text-slate-800 mt-2">{excellentCount}</h3>
          <p className="text-xs text-emerald-600 mt-1 font-medium">Top Cohort Scholars</p>
        </Card>

        <Card glass className="text-center p-5 border-t-4 border-t-blue-500">
          <span className="text-xs uppercase font-semibold text-slate-400">Good (75-89%)</span>
          <h3 className="text-3xl font-serif font-bold text-slate-800 mt-2">{goodCount}</h3>
          <p className="text-xs text-blue-600 mt-1 font-medium">Consistent Performers</p>
        </Card>

        <Card glass className="text-center p-5 border-t-4 border-t-amber-500">
          <span className="text-xs uppercase font-semibold text-slate-400">Developing (60-74%)</span>
          <h3 className="text-3xl font-serif font-bold text-slate-800 mt-2">{devCount}</h3>
          <p className="text-xs text-amber-600 mt-1 font-medium">Capable with Revision</p>
        </Card>

        <Card glass className="text-center p-5 border-t-4 border-t-rose-500">
          <span className="text-xs uppercase font-semibold text-slate-400">Needs Attention (&lt;60%)</span>
          <h3 className="text-3xl font-serif font-bold text-slate-800 mt-2">{attentionCount}</h3>
          <p className="text-xs text-rose-600 mt-1 font-medium">Requires Mentoring</p>
        </Card>
      </div>

      {/* Students Ranked by Average Score */}
      <Card glass className="space-y-4">
        <h3 className="text-base font-serif font-bold text-slate-800">Ranked Cohort Standings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px]">
              <tr>
                <th className="px-5 py-3 font-semibold">Rank</th>
                <th className="px-5 py-3 font-semibold">Student Name</th>
                <th className="px-5 py-3 font-semibold">Roll Number</th>
                <th className="px-5 py-3 font-semibold text-right">Attendance</th>
                <th className="px-5 py-3 font-semibold text-right">Computed Average</th>
                <th className="px-5 py-3 font-semibold text-center">Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students
                .slice()
                .sort((a, b) => b.averageScore - a.averageScore)
                .map((s, idx) => (
                  <tr key={s.studentId} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5 font-bold font-serif text-slate-700">#{idx + 1}</td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800">{s.fullName}</td>
                    <td className="px-5 py-3.5 font-mono text-slate-500">{s.rollNumber}</td>
                    <td className="px-5 py-3.5 text-right font-medium text-emerald-600">{s.attendancePercentage}%</td>
                    <td className="px-5 py-3.5 text-right font-bold text-slate-800 text-sm">{s.averageScore}%</td>
                    <td className="px-5 py-3.5 text-center">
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
  );
};

export default TeacherPerformance;
