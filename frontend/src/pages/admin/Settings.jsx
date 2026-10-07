import React from 'react';
import { Settings, ShieldCheck, Database, Award, CheckCircle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const AdminSettings = () => {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500 max-w-4xl">
      <PageHeader
        title="Academic Configuration"
        subtitle="Global parameters, grading boundaries, and security policies"
      />

      {/* Grading Thresholds */}
      <Card glass className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Award className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-serif font-bold text-slate-800">
            Performance Classification Thresholds
          </h3>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          These deterministic boundary rules are evaluated exclusively server-side in Spring Boot (`PerformanceService.java`):
        </p>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
            <span className="font-semibold text-emerald-800">Excellent</span>
            <span className="font-mono font-bold text-emerald-900">90.0% – 100.0%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50/70 border border-blue-100">
            <span className="font-semibold text-blue-800">Good</span>
            <span className="font-mono font-bold text-blue-900">75.0% – 89.9%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50/70 border border-amber-100">
            <span className="font-semibold text-amber-800">Developing</span>
            <span className="font-mono font-bold text-amber-900">60.0% – 74.9%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-rose-50/70 border border-rose-100">
            <span className="font-semibold text-rose-800">Needs Attention</span>
            <span className="font-mono font-bold text-rose-900">Below 60.0%</span>
          </div>
        </div>
      </Card>

      {/* Institutional Attendance Rule */}
      <Card glass className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <h3 className="text-base font-serif font-bold text-slate-800">
            Attendance Regulatory Requirements
          </h3>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          Students must maintain at least <strong>75.0%</strong> aggregate attendance to remain eligible for end-semester examinations. Calculated server-side as <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">(attendedSessions / totalSessions) × 100</code>.
        </p>
      </Card>

      {/* Security Architecture */}
      <Card glass className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-serif font-bold text-slate-800">
            Security &amp; Persistence Configuration
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-slate-100 space-y-1">
            <span className="font-bold text-slate-700 block">Stateless JWT Auth</span>
            <span className="text-slate-500 block">HMAC-SHA256 signature with 24h expiration</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-slate-100 space-y-1">
            <span className="font-bold text-slate-700 block">Password Hashing</span>
            <span className="text-slate-500 block">BCrypt cryptographic hashing</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-slate-100 space-y-1">
            <span className="font-bold text-slate-700 block">Relational Database</span>
            <span className="text-slate-500 block">MySQL 8.0+ / H2 with Hibernate JPA</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-slate-100 space-y-1">
            <span className="font-bold text-slate-700 block">Server-Side Authorization</span>
            <span className="text-slate-500 block">Spring Method Security (@PreAuthorize)</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminSettings;
