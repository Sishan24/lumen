import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Card from '../../components/common/Card';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'STUDENT',
    phone: '',
    rollNumber: '',
    admissionNumber: '',
    currentSemester: 1,
    department: 'Computer Science'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone: formData.phone,
        rollNumber: formData.role === 'STUDENT' ? (formData.rollNumber || 'STU-' + Math.floor(Math.random() * 9000 + 1000)) : null,
        admissionNumber: formData.role === 'STUDENT' ? (formData.admissionNumber || 'ADM-' + Math.floor(Math.random() * 9000 + 1000)) : null,
        currentSemester: formData.role === 'STUDENT' ? Number(formData.currentSemester) : null,
        department: formData.department
      };

      const user = await register(payload);
      if (user.role === 'STUDENT') {
        navigate('/student/dashboard');
      } else if (user.role === 'TEACHER') {
        navigate('/teacher/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBF7] bg-dreamy-mesh flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-amber-200" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-slate-800">LUMEN</span>
        </Link>
        <h2 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">
          Create an Academic Account
        </h2>
        <p className="mt-1.5 text-xs text-slate-500">
          Begin tracking academic progress, assessments, and attendance
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <Card glass className="p-8 space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Julian Hayes"
              required
            />

            <Input
              label="Institutional Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. j.hayes@lumen.edu"
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              required
            />

            <Select
              label="Academic Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={[
                { value: 'STUDENT', label: 'Student' },
                { value: 'TEACHER', label: 'Faculty / Teacher' },
              ]}
            />

            {formData.role === 'STUDENT' ? (
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Semester"
                  type="number"
                  name="currentSemester"
                  min="1"
                  max="8"
                  value={formData.currentSemester}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Roll No (Opt)"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  placeholder="CS-2024-..."
                />
              </div>
            ) : (
              <Input
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
              />
            )}

            <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
              Create Account <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-semibold">
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
