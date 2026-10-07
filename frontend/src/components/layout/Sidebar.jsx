import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Compass,
  CalendarCheck2,
  GraduationCap,
  TrendingUp,
  FileText,
  BookOpen,
  User,
  Users,
  Award,
  Settings,
  Layers,
  Sparkles
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const role = user?.role;

  const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/academic-journey', label: 'Academic Journey', icon: Compass, highlight: true },
    { to: '/student/performance', label: 'Performance', icon: TrendingUp },
    { to: '/student/attendance', label: 'Attendance', icon: CalendarCheck2 },
    { to: '/student/marks', label: 'Marks & Results', icon: Award },
    { to: '/student/assessments', label: 'Assessments', icon: FileText },
    { to: '/student/subjects', label: 'Subjects', icon: BookOpen },
    { to: '/student/profile', label: 'Profile', icon: User },
  ];

  const teacherLinks = [
    { to: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/teacher/students', label: 'Students', icon: Users },
    { to: '/teacher/assessments', label: 'Assessments', icon: FileText },
    { to: '/teacher/marks', label: 'Marks Entry', icon: Award },
    { to: '/teacher/attendance', label: 'Attendance', icon: CalendarCheck2 },
    { to: '/teacher/performance', label: 'Class Analytics', icon: TrendingUp },
    { to: '/teacher/subjects', label: 'Subjects', icon: BookOpen },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/classes', label: 'Classrooms', icon: Layers },
    { to: '/admin/subjects', label: 'Curriculum & Subjects', icon: BookOpen },
    { to: '/admin/settings', label: 'Academic Settings', icon: Settings },
  ];

  let links = studentLinks;
  if (role === 'TEACHER') links = teacherLinks;
  if (role === 'ADMIN') links = adminLinks;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-64 bg-white/70 backdrop-blur-md border-r border-slate-200/60 p-4 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col justify-between`}
      >
        <div className="space-y-6">
          {/* Workspace label */}
          <div className="px-3 pt-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {role === 'STUDENT' ? 'Student Workspace' : role === 'TEACHER' ? 'Faculty Portal' : 'Administration'}
            </span>
          </div>

          {/* Navigation links */}
          <nav className="space-y-1">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 text-indigo-700 font-semibold border-l-4 border-indigo-600 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-slate-800" />
                  <span>{item.label}</span>
                  {item.highlight && (
                    <span className="ml-auto flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom subtle quote / brand card */}
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-50/60 to-purple-50/60 border border-indigo-100/60">
          <div className="flex items-center gap-1.5 text-indigo-700 text-xs font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>LUMEN</span>
          </div>
          <p className="text-[11px] text-slate-500 italic leading-snug">
            "See your academic journey differently."
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
