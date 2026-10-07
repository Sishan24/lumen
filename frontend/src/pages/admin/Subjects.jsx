import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { BookOpen, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminSubjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    credits: 4,
    semester: 4,
    department: 'Computer Science & Engineering'
  });

  const fetchSubjects = async () => {
    try {
      const res = await adminService.getSubjects();
      setSubjects(res || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await adminService.createSubject({
        ...formData,
        credits: Number(formData.credits),
        semester: Number(formData.semester)
      });
      setModalOpen(false);
      setFormData({ name: '', code: '', credits: 4, semester: 4, department: 'Computer Science & Engineering' });
      fetchSubjects();
    } catch (err) {
      alert(err.message || 'Failed to create subject');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course?')) {
      try {
        await adminService.deleteSubject(id);
        setSubjects(prev => prev.filter(s => s.id !== id));
      } catch (err) {
        alert(err.message || 'Failed to delete course');
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading course curriculum..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Curriculum &amp; Coursework"
        subtitle="Manage academic courses, credit allocations, and semester mappings"
        action={
          <Button variant="primary" onClick={() => setModalOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Subject
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s) => (
          <Card key={s.id} glass className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                  {s.code}
                </span>
                <h3 className="text-base font-serif font-bold text-slate-800 mt-2">
                  {s.name}
                </h3>
              </div>
              <button
                onClick={() => handleDelete(s.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500">{s.department}</p>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>{s.credits} Credits • Semester {s.semester}</span>
              <span className="font-medium text-slate-600">{s.teacherName || 'Faculty Unassigned'}</span>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create New Subject">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Subject Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Distributed Computing"
            required
          />
          <Input
            label="Course Code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="e.g. CS406"
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Credits"
              type="number"
              name="credits"
              value={formData.credits}
              onChange={handleChange}
              required
            />
            <Input
              label="Semester"
              type="number"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              required
            />
          </div>
          <Input
            label="Department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" loading={submitting}>Add Course</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSubjects;
