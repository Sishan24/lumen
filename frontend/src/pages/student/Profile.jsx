import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, Hash, Layers, Calendar, Award } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

const StudentProfile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500 max-w-4xl">
      <PageHeader
        title="Student Profile"
        subtitle="Institutional registration credentials and personal record details"
      />

      {/* Main Avatar Profile Banner */}
      <Card glass className="p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold font-serif shadow-lg shadow-indigo-200">
            {user?.fullName?.charAt(0) || 'S'}
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <h2 className="text-2xl font-serif font-bold text-slate-800">
                {user?.fullName || 'Aria Montgomery'}
              </h2>
              <Badge variant="blue" size="sm">Active Student</Badge>
            </div>
            <p className="text-xs text-slate-500">{user?.email}</p>
            <p className="text-xs text-indigo-700 font-medium pt-1">
              {user?.className || 'B.Tech Computer Science & Engineering'} • Semester {user?.currentSemester || 4}
            </p>
          </div>
        </div>
      </Card>

      {/* Profile Field Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card glass className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            Academic Identification
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500 flex items-center gap-2">
                <Hash className="w-3.5 h-3.5 text-slate-400" /> Roll Number
              </span>
              <span className="font-mono font-bold text-slate-800">{user?.rollNumber || 'CS-2024-042'}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500 flex items-center gap-2">
                <Hash className="w-3.5 h-3.5 text-slate-400" /> Admission Number
              </span>
              <span className="font-mono font-bold text-slate-800">{user?.admissionNumber || 'ADM-2024-8891'}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> Current Term
              </span>
              <span className="font-semibold text-slate-800">Semester {user?.currentSemester || 4}</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-slate-500 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-slate-400" /> Cohort Class
              </span>
              <span className="font-semibold text-slate-800">{user?.className || 'CSE-2024-A'}</span>
            </div>
          </div>
        </Card>

        <Card glass className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            Contact &amp; Authentication
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> Email
              </span>
              <span className="font-medium text-slate-800">{user?.email}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" /> Phone
              </span>
              <span className="font-medium text-slate-800">{user?.phone || '+1-555-0103'}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
              <span className="text-slate-500 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-slate-400" /> Role Authority
              </span>
              <Badge variant="purple" size="xs">STUDENT</Badge>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-slate-500">Account Security</span>
              <span className="text-emerald-600 font-semibold">BCrypt Encrypted</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StudentProfile;
