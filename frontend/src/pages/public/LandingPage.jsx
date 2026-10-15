import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Compass,
  GraduationCap,
  Users,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  CheckCircle2
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#FCFBF7] bg-dreamy-mesh selection:bg-indigo-100 selection:text-indigo-900 text-slate-800">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 glass-header px-6 lg:px-16 py-4 flex items-center justify-between border-b border-slate-200/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
            <Sparkles className="w-5 h-5 text-amber-200" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-slate-800">LUMEN</span>
            <span className="hidden sm:inline-block text-[11px] text-slate-400 font-medium ml-2 uppercase tracking-widest">
              Academic Platform
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link to="/register">
            <Button variant="primary" size="sm">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-16 pt-16 pb-24 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/80 border border-indigo-100 text-indigo-700 text-xs font-medium shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Academic Management &amp; Performance Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-slate-900 tracking-tight leading-[1.15]">
            See your academic journey <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              differently.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Bringing the essential dimensions of academic life—attendance, assessments, marks,
            curriculum, and semester milestones—into one cohesive, beautifully engineered digital environment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/login">
              <Button size="lg" className="w-full sm:w-auto px-8 gap-2 shadow-lg shadow-indigo-200">
                Explore The Platform <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="#features">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Discover Features
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Dashboard Preview Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 rounded-3xl p-3 bg-gradient-to-b from-indigo-100/50 via-purple-100/30 to-transparent border border-white/80 shadow-elevated"
        >
          <div className="rounded-2xl bg-white/95 p-6 sm:p-8 border border-slate-200/70 shadow-sm text-left">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-xs text-slate-400 ml-2 font-mono">lumen.edu/student/academic-journey</span>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                Live System Preview
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-slate-100">
                <span className="text-xs text-slate-400 uppercase font-semibold">Cumulative GPA</span>
                <p className="text-3xl font-serif font-bold text-slate-800 mt-1">8.75 <span className="text-xs text-slate-400 font-sans">/ 10</span></p>
                <p className="text-xs text-emerald-600 mt-2 font-medium">✦ Classified: Excellent</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-slate-100">
                <span className="text-xs text-slate-400 uppercase font-semibold">Aggregate Attendance</span>
                <p className="text-3xl font-serif font-bold text-slate-800 mt-1">91.2%</p>
                <p className="text-xs text-indigo-600 mt-2 font-medium">✦ 76 of 82 Sessions Attended</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-slate-100">
                <span className="text-xs text-slate-400 uppercase font-semibold">Active Term</span>
                <p className="text-3xl font-serif font-bold text-slate-800 mt-1">Semester 4</p>
                <p className="text-xs text-purple-600 mt-2 font-medium">✦ B.Tech Computer Science</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why LUMEN Section */}
      <section id="features" className="px-6 lg:px-16 py-20 bg-white/60 border-y border-slate-200/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold font-serif text-slate-900">
              Built on sound software engineering principles
            </h2>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              LUMEN replaces fragmented spreadsheets and disconnected systems with a reliable
              relational backend and an expressive, humane user experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hoverEffect className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-800">Server as Source of Truth</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Attendance percentages, performance categories, and grade calculations reside securely on the Spring Boot backend, never vulnerable to client-side manipulation.
              </p>
            </Card>

            <Card hoverEffect className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-800">Academic Journey Timeline</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rather than flat static records, semesters unfold as an interactive chronological story, showing subjects, achievements, and milestone progression.
              </p>
            </Card>

            <Card hoverEffect className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-800">Role-Driven Architecture</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Three specialized spaces for Students, Faculty, and Administrators, backed by stateless JWT authentication and strict server-level authorization guards.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Role Experiences Section */}
      <section className="px-6 lg:px-16 py-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">
              For Students &amp; Faculty
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-slate-900 leading-snug">
              Every academic dimension in high definition
            </h2>
            <div className="space-y-4">
              {[
                { title: "Dynamic Attendance Engine", desc: "Automatic rate calculations, session breakdown, and early absence warnings." },
                { title: "Transparent Assessments & Marks", desc: "View internal scores, assignments, class distributions, and faculty feedback." },
                { title: "Coursework & Curriculum Oversight", desc: "Subject credit tracking, semester syllabus, and assigned faculty profiles." },
                { title: "Real-time Notifications", desc: "Instant database alerts for exam announcements and published results." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-tr from-indigo-50/80 via-white to-purple-50/60 border border-slate-200 shadow-soft space-y-6">
            <h3 className="text-lg font-serif font-bold text-slate-800">Quick Test Credentials</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Explore the pre-configured academic profiles right away:
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-800">Student Portal</span>
                  <p className="text-[11px] text-slate-500 font-mono">student@lumen.edu</p>
                </div>
                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">Student@123</span>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-800">Teacher Portal</span>
                  <p className="text-[11px] text-slate-500 font-mono">teacher@lumen.edu</p>
                </div>
                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">Teacher@123</span>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-800">Administrator Portal</span>
                  <p className="text-[11px] text-slate-500 font-mono">admin@lumen.edu</p>
                </div>
                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">Admin@123</span>
              </div>
            </div>

            <Link to="/login" className="block pt-2">
              <Button variant="primary" className="w-full">
                Launch Interactive Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 bg-white/60 py-10 px-6 lg:px-16 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-slate-700">LUMEN</span>
            <span>— Academic Management &amp; Performance Platform</span>
          </div>
          <p>© 2026 Sishan. Crafted with Spring Boot, MySQL &amp; React.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
