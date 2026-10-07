import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { Award, CheckCircle, Clock } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import AssessmentBarChart from '../../components/charts/AssessmentBarChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const StudentMarks = () => {
  const { user } = useAuth();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const studentId = user?.studentId || user?.id;
        const data = await studentService.getMarks(studentId);
        setMarks(data || []);
      } catch (err) {
        setError(err.message || 'Failed to load marks');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchMarks();
    }
  }, [user]);

  if (loading) return <LoadingSpinner message="Retrieving assessment records..." />;
  if (error) return <EmptyState title="Error Loading Marks" description={error} />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Marks &amp; Evaluations"
        subtitle="Detailed internal assessments, laboratory evaluations, and instructor feedback"
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            {marks.length} Assessments Graded
          </span>
        }
      />

      {/* Visual Chart Comparison */}
      <Card glass className="space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-base font-serif font-bold text-slate-800">Assessment Score Distribution</h3>
          <p className="text-xs text-slate-400">Score obtained versus maximum potential marks</p>
        </div>
        <AssessmentBarChart data={marks} />
      </Card>

      {/* Detailed Marks Table */}
      <div className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-slate-800">Evaluated Coursework</h2>
        <Card glass className="p-0 overflow-hidden">
          {marks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Assessment</th>
                    <th className="px-5 py-3.5 font-semibold">Subject</th>
                    <th className="px-5 py-3.5 font-semibold text-right">Score</th>
                    <th className="px-5 py-3.5 font-semibold text-center">Percentage</th>
                    <th className="px-5 py-3.5 font-semibold text-center">Class High / Avg</th>
                    <th className="px-5 py-3.5 font-semibold">Instructor Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {marks.map((m) => (
                    <tr key={m.markId} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {m.assessmentTitle}
                        <span className="block text-[10px] text-slate-400 font-normal mt-0.5">
                          {m.assessmentType} • {new Date(m.assessmentDate).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-700 font-medium">
                        {m.subjectCode} — {m.subjectName}
                      </td>
                      <td className="px-5 py-4 text-right font-bold text-slate-800 text-sm">
                        {m.marksObtained} <span className="text-xs text-slate-400 font-normal">/ {m.maxMarks}</span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <Badge variant={m.performanceCategory} size="xs">
                          {m.percentage}% • {m.performanceCategory}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-center text-slate-500 font-mono text-[11px]">
                        {m.classHighest} / {m.classAverage}
                      </td>
                      <td className="px-5 py-4 text-slate-600 italic text-[11px] max-w-xs">
                        "{m.remarks || 'No remarks provided'}"
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-8 text-center text-xs text-slate-400">No marks recorded yet.</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default StudentMarks;
