import React, { useEffect, useState } from 'react';
import { teacherService } from '../../services/teacherService';
import { BookOpen, Users, Layers, Award } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const TeacherSubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await teacherService.getSubjects();
        setSubjects(res || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <LoadingSpinner message="Loading course curriculum..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Assigned Subjects"
        subtitle="Curriculum and active academic courses under your faculty supervision"
        badge={
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            {subjects.length} Courses Assigned
          </span>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s) => (
          <Card key={s.id} glass hoverEffect className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                {s.code}
              </span>
              <Badge variant="purple" size="xs">
                {s.credits} Credits
              </Badge>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-slate-800 leading-snug">
                {s.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Semester {s.semester} • {s.department || 'Computer Science'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Departmental Course</span>
              <span className="font-semibold text-indigo-600">Active Term</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeacherSubjects;
