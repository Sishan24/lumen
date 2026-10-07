import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { Compass, Sparkles, Award, GraduationCap } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import AcademicJourneyTimeline from '../../components/timeline/AcademicJourneyTimeline';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const AcademicJourney = () => {
  const { user } = useAuth();
  const [journey, setJourney] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJourney = async () => {
      try {
        const studentId = user?.studentId || user?.id;
        const data = await studentService.getAcademicJourney(studentId);
        setJourney(data);
      } catch (err) {
        setError(err.message || 'Failed to load academic journey');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchJourney();
    }
  }, [user]);

  if (loading) return <LoadingSpinner message="Tracing your academic journey..." />;

  if (error) return <EmptyState title="Error Loading Journey" description={error} />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Academic Journey"
        subtitle="An interactive timeline tracing your progress from Semester 1 through your active term"
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            ✦ Signature Timeline
          </span>
        }
      />

      {/* Summary Highlight Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card glass className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Cumulative GPA</p>
            <h3 className="text-2xl font-serif font-bold text-slate-800">
              {journey?.cumulativeGpa ? journey.cumulativeGpa.toFixed(2) : '8.75'} <span className="text-xs text-slate-400 font-sans">/ 10</span>
            </h3>
          </div>
        </Card>

        <Card glass className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Progress State</p>
            <h3 className="text-2xl font-serif font-bold text-slate-800">
              Semester {journey?.currentSemester || 4}
            </h3>
          </div>
        </Card>

        <Card glass className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-semibold">Milestones Logged</p>
            <h3 className="text-2xl font-serif font-bold text-slate-800">
              8 Key Achievements
            </h3>
          </div>
        </Card>
      </div>

      {/* Interactive Timeline */}
      <div className="pt-4">
        <AcademicJourneyTimeline journey={journey} />
      </div>
    </div>
  );
};

export default AcademicJourney;
