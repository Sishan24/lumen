import React, { useEffect, useState } from 'react';
import { assessmentService } from '../../services/assessmentService';
import { teacherService } from '../../services/teacherService';
import { adminService } from '../../services/adminService';
import { FileText, Plus, Trash2, Calendar, Award } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const TeacherAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subjectId: '',
    classRoomId: '',
    assessmentType: 'INTERNAL',
    maxMarks: 50,
    weightage: 20,
    assessmentDate: ''
  });

  const fetchData = async () => {
    try {
      const [assRes, subRes, clsRes] = await Promise.all([
        assessmentService.getAll(),
        teacherService.getSubjects(),
        adminService.getClasses()
      ]);
      setAssessments(assRes || []);
      setSubjects(subRes || []);
      setClasses(clsRes || []);
      if (subRes && subRes.length > 0 && !formData.subjectId) {
        setFormData(prev => ({ ...prev, subjectId: subRes[0].id }));
      }
      if (clsRes && clsRes.length > 0 && !formData.classRoomId) {
        setFormData(prev => ({ ...prev, classRoomId: clsRes[0].id }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await assessmentService.create({
        ...formData,
        subjectId: Number(formData.subjectId),
        classRoomId: Number(formData.classRoomId),
        maxMarks: Number(formData.maxMarks),
        weightage: Number(formData.weightage),
        assessmentDate: formData.assessmentDate || new Date().toISOString()
      });
      setModalOpen(false);
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to create assessment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this assessment?')) {
      try {
        await assessmentService.delete(id);
        setAssessments(prev => prev.filter(a => a.id !== id));
      } catch (err) {
        alert(err.message || 'Failed to delete assessment');
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading course assessments..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Assessment Management"
        subtitle="Schedule evaluations, configure examination weightages, and publish syllabus instructions"
        action={
          <Button variant="primary" onClick={() => setModalOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Create Assessment
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assessments.map((a) => (
          <Card key={a.id} glass className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-indigo-600 uppercase">
                  {a.subjectCode} • {a.subjectName}
                </span>
                <h3 className="text-base font-serif font-bold text-slate-800 mt-0.5">
                  {a.title}
                </h3>
              </div>
              <Badge variant="purple" size="xs">{a.assessmentType}</Badge>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {a.description || 'No additional instructions provided.'}
            </p>

            <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAF8F5] border border-slate-100 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Max Marks</span>
                <span className="font-bold text-slate-800 mt-0.5 block">{a.maxMarks}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Weightage</span>
                <span className="font-bold text-slate-800 mt-0.5 block">{a.weightage}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Class</span>
                <span className="font-bold text-slate-800 mt-0.5 block truncate">{a.className}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span className="flex items-center gap-1 font-medium text-slate-600">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                {new Date(a.assessmentDate).toLocaleDateString()}
              </span>
              <button
                onClick={() => handleDelete(a.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Create Assessment Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create New Assessment">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Assessment Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. DBMS Normalization Midterm"
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Subject"
              name="subjectId"
              value={formData.subjectId}
              onChange={handleChange}
              options={subjects.map(s => ({ value: s.id, label: `${s.code} - ${s.name}` }))}
              required
            />
            <Select
              label="Class Cohort"
              name="classRoomId"
              value={formData.classRoomId}
              onChange={handleChange}
              options={classes.map(c => ({ value: c.id, label: c.name }))}
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Select
              label="Type"
              name="assessmentType"
              value={formData.assessmentType}
              onChange={handleChange}
              options={[
                { value: 'INTERNAL', label: 'Internal Exam' },
                { value: 'ASSIGNMENT', label: 'Assignment' },
                { value: 'QUIZ', label: 'Quiz' },
                { value: 'EXAM', label: 'Final Exam' }
              ]}
            />
            <Input
              label="Max Marks"
              type="number"
              name="maxMarks"
              value={formData.maxMarks}
              onChange={handleChange}
              required
            />
            <Input
              label="Weightage (%)"
              type="number"
              name="weightage"
              value={formData.weightage}
              onChange={handleChange}
              required
            />
          </div>

          <Input
            label="Assessment Date"
            type="datetime-local"
            name="assessmentDate"
            value={formData.assessmentDate}
            onChange={handleChange}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
              Description &amp; Syllabus Topics
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Outline specific modules, evaluation guidelines..."
              className="w-full px-3.5 py-2.5 text-xs bg-white/90 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" loading={submitting}>Schedule Assessment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeacherAssessments;
