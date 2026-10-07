import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { Layers, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    academicYear: '2024-2028',
    department: 'Computer Science & Engineering'
  });

  const fetchClasses = async () => {
    try {
      const res = await adminService.getClasses();
      setClasses(res || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await adminService.createClass(formData);
      setModalOpen(false);
      setFormData({ name: '', code: '', academicYear: '2024-2028', department: 'Computer Science & Engineering' });
      fetchClasses();
    } catch (err) {
      alert(err.message || 'Failed to create classroom');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this classroom?')) {
      try {
        await adminService.deleteClass(id);
        setClasses(prev => prev.filter(c => c.id !== id));
      } catch (err) {
        alert(err.message || 'Failed to delete classroom');
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading classrooms..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Classroom Cohorts"
        subtitle="Manage academic sections, degree branches, and student cohort mappings"
        action={
          <Button variant="primary" onClick={() => setModalOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Classroom
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((c) => (
          <Card key={c.id} glass className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                  {c.code}
                </span>
                <h3 className="text-base font-serif font-bold text-slate-800 mt-2">
                  {c.name}
                </h3>
              </div>
              <button
                onClick={() => handleDelete(c.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500">{c.department}</p>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Academic Year</span>
              <span className="font-semibold text-slate-700">{c.academicYear}</span>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Classroom">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Classroom Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. B.Tech Computer Science (Section B)"
            required
          />
          <Input
            label="Unique Code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="e.g. CSE-2024-B"
            required
          />
          <Input
            label="Academic Year Cycle"
            name="academicYear"
            value={formData.academicYear}
            onChange={handleChange}
            required
          />
          <Input
            label="Department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" loading={submitting}>Create</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminClasses;
