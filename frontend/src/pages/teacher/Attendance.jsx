import React, { useEffect, useState } from 'react';
import { attendanceService } from '../../services/attendanceService';
import { teacherService } from '../../services/teacherService';
import { adminService } from '../../services/adminService';
import { CalendarCheck2, Save, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const TeacherAttendance = () => {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const [subList, stuList] = await Promise.all([
          teacherService.getSubjects(),
          teacherService.getStudents()
        ]);
        setSubjects(subList || []);
        if (subList && subList.length > 0) {
          setSelectedSubjectId(subList[0].id);
        }
        setStudents(stuList || []);

        const initialStatuses = {};
        if (stuList) {
          stuList.forEach(s => {
            initialStatuses[s.studentId] = 'PRESENT';
          });
        }
        setStatuses(initialStatuses);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const handleStatusChange = (studentId, status) => {
    setStatuses(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    if (!selectedSubjectId) return;
    setSaving(true);
    try {
      const records = students.map(s => ({
        studentId: s.studentId,
        status: statuses[s.studentId] || 'PRESENT'
      }));

      await attendanceService.recordBatch(selectedSubjectId, selectedDate, records);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert(err.message || 'Failed to submit attendance');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading attendance register..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Attendance Register"
        subtitle="Record daily course attendance and update institutional compliance logs"
        action={
          <Button variant="primary" onClick={handleSave} loading={saving} className="gap-2">
            <Save className="w-4 h-4" /> Save Attendance Log
          </Button>
        }
      />

      {/* Subject and Date Selector */}
      <Card glass className="p-5 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-full sm:w-80">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Subject
          </label>
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} — {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-60">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Attendance Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
          />
        </div>
      </Card>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Attendance records for {selectedDate} have been saved successfully.
        </div>
      )}

      {/* Attendance Matrix Table */}
      <Card glass className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Student Name</th>
                <th className="px-5 py-3.5 font-semibold">Roll Number</th>
                <th className="px-5 py-3.5 font-semibold text-center">Status Selection</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => {
                const currentStatus = statuses[s.studentId] || 'PRESENT';
                return (
                  <tr key={s.studentId} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4 font-semibold text-slate-800">{s.fullName}</td>
                    <td className="px-5 py-4 font-mono text-slate-600">{s.rollNumber}</td>
                    <td className="px-5 py-4 text-center">
                      <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
                        {['PRESENT', 'LATE', 'ABSENT', 'EXCUSED'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleStatusChange(s.studentId, st)}
                            className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                              currentStatus === st
                                ? st === 'PRESENT'
                                  ? 'bg-emerald-600 text-white shadow-xs'
                                  : st === 'LATE'
                                  ? 'bg-amber-500 text-white shadow-xs'
                                  : st === 'ABSENT'
                                  ? 'bg-rose-600 text-white shadow-xs'
                                  : 'bg-blue-600 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TeacherAttendance;
