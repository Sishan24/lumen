import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { assessmentService } from '../../services/assessmentService';
import { FileText, Calendar, Clock, Award, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const StudentAssessments = () => {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const classId = user?.classId || 1;
        const data = await assessmentService.getAll(classId);
        setAssessments(data || []);
      } catch (err) {
        setError(err.message || 'Failed to load assessments');
      } finally {
        setLoading(false);
      }
    };

    fetchAssessments();
  }, [user]);

  if (loading) return <LoadingSpinner message="Loading academic assessments..." />;
  if (error) return <EmptyState title="Error Loading Assessments" description={error} />;

  const filtered = filter === 'ALL'
    ? assessments
    : assessments.filter(a => a.assessmentType === filter);

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Assessments"
        subtitle="Scheduled evaluations, assignments, quizzes, and examination dates"
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            {assessments.length} Total Registered
          </span>
        }
      />

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['ALL', 'INTERNAL', 'ASSIGNMENT', 'QUIZ', 'EXAM'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              filter === type
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white/80 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            {type.charAt(0) + type.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* Assessment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((a) => {
          const isPast = new Date(a.assessmentDate) < new Date();
          return (
            <Card key={a.id} glass hoverEffect className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                    {a.subjectCode} • {a.subjectName}
                  </span>
                  <h3 className="text-base font-serif font-bold text-slate-800 mt-1">
                    {a.title}
                  </h3>
                </div>
                <Badge variant={isPast ? 'gray' : 'purple'} size="xs">
                  {a.assessmentType}
                </Badge>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {a.description || 'No detailed syllabus instructions specified.'}
              </p>

              <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAF8F5] border border-slate-100 text-center text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Max Marks</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{a.maxMarks}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Weightage</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{a.weightage}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Status</span>
                  <span className={`font-semibold mt-0.5 block ${isPast ? 'text-slate-500' : 'text-emerald-600'}`}>
                    {isPast ? 'Completed' : 'Upcoming'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1.5 font-medium text-slate-600">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                  {new Date(a.assessmentDate).toLocaleDateString([], {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
                <span>{a.className}</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default StudentAssessments;
