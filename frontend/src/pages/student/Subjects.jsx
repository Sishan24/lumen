import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { BookOpen, User, Award, Layers } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const StudentSubjects = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const studentId = user?.studentId || user?.id;
        const data = await studentService.getSubjects(studentId);
        setSubjects(data || []);
      } catch (err) {
        setError(err.message || 'Failed to load enrolled subjects');
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, [user]);

  if (loading) return <LoadingSpinner message="Retrieving semester curriculum..." />;
  if (error) return <EmptyState title="Error Loading Subjects" description={error} />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Enrolled Subjects"
        subtitle={`Registered curriculum courses for Semester ${user?.currentSemester || 4}`}
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            {subjects.length} Active Courses
          </span>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s) => (
          <Card key={s.id} glass hoverEffect className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                  {s.code}
                </span>
                <Badge variant="blue" size="xs">
                  {s.credits} Credits
                </Badge>
              </div>

              <h3 className="text-base font-serif font-bold text-slate-800 leading-snug">
                {s.name}
              </h3>
              <p className="text-xs text-slate-500">
                Department of {s.department}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-[10px]">
                  {s.teacherName ? s.teacherName.charAt(0) : 'F'}
                </div>
                <span className="font-medium text-slate-700 text-xs">
                  {s.teacherName || 'Faculty Assigned'}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Sem {s.semester}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StudentSubjects;
