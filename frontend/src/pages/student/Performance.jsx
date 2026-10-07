import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { TrendingUp, Award, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import SubjectRadarChart from '../../components/charts/SubjectRadarChart';
import SemesterTrendChart from '../../components/charts/SemesterTrendChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const StudentPerformance = () => {
  const { user } = useAuth();
  const [perf, setPerf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const studentId = user?.studentId || user?.id;
        const data = await studentService.getPerformance(studentId);
        setPerf(data);
      } catch (err) {
        setError(err.message || 'Failed to load performance metrics');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchPerformance();
    }
  }, [user]);

  if (loading) return <LoadingSpinner message="Calculating performance analytics..." />;
  if (error) return <EmptyState title="Error Loading Performance" description={error} />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Performance Analytics"
        subtitle="Backend-evaluated score models, semester trends, and subject proficiencies"
        badge={
          <Badge variant={perf?.performanceCategory} size="sm">
            {perf?.performanceCategory || 'Good'} Standing
          </Badge>
        }
      />

      {/* Highlights: Highest Subject & Subject Needing Attention */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card glass className="flex items-start gap-4 border-l-4 border-l-emerald-500">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Highest Performing Subject</span>
            <h3 className="text-xl font-bold font-serif text-slate-800 mt-1">
              {perf?.highestPerformingSubject || 'Database Management Systems'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Evaluated Score: <span className="font-bold text-slate-700">{perf?.highestSubjectScore || 93.0}%</span> • Exemplary mastery
            </p>
          </div>
        </Card>

        <Card glass className="flex items-start gap-4 border-l-4 border-l-amber-500">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600">Focus Subject</span>
            <h3 className="text-xl font-bold font-serif text-slate-800 mt-1">
              {perf?.subjectNeedingAttention || 'Theory of Computation'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Evaluated Score: <span className="font-bold text-slate-700">{perf?.lowestSubjectScore || 78.5}%</span> • Additional practice recommended
            </p>
          </div>
        </Card>
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card glass className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-serif font-bold text-slate-800">Curriculum Proficiency Radar</h3>
              <p className="text-xs text-slate-400">Your score vs class cohort average</p>
            </div>
            <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
              Sem 4
            </span>
          </div>
          <SubjectRadarChart data={perf?.subjectMetrics} />
        </Card>

        <Card glass className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-serif font-bold text-slate-800">Academic Trajectory Across Semesters</h3>
              <p className="text-xs text-slate-400">Progression of overall percentage &amp; attendance</p>
            </div>
            <span className="text-xs font-mono bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
              Trend
            </span>
          </div>
          <SemesterTrendChart data={perf?.semesterTrends} />
        </Card>
      </div>

      {/* Backend Performance Evaluation Rules Reference */}
      <Card glass className="space-y-4">
        <h3 className="text-base font-serif font-bold text-slate-800 flex items-center gap-2">
          <span>Server-Side Performance Classification Rules</span>
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Performance metrics are governed by deterministic backend business rules rather than subjective client logic:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-center">
          <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
            <span className="font-bold text-emerald-700 block text-sm">90 – 100%</span>
            <span className="text-emerald-800 font-semibold mt-1 block">Excellent</span>
          </div>
          <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100">
            <span className="font-bold text-blue-700 block text-sm">75 – 89%</span>
            <span className="text-blue-800 font-semibold mt-1 block">Good</span>
          </div>
          <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100">
            <span className="font-bold text-amber-700 block text-sm">60 – 74%</span>
            <span className="text-amber-800 font-semibold mt-1 block">Developing</span>
          </div>
          <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100">
            <span className="font-bold text-rose-700 block text-sm">Below 60%</span>
            <span className="text-rose-800 font-semibold mt-1 block">Needs Attention</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StudentPerformance;
