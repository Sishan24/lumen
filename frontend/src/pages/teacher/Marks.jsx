import React, { useEffect, useState } from 'react';
import { assessmentService } from '../../services/assessmentService';
import { marksService } from '../../services/marksService';
import { teacherService } from '../../services/teacherService';
import { Award, Save, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const TeacherMarks = () => {
  const [assessments, setAssessments] = useState([]);
  const [selectedAssessmentId, setSelectedAssessmentId] = useState('');
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [students, setStudents] = useState([]);
  const [markEntries, setMarkEntries] = useState({});
  const [remarks, setRemarks] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const loadAssessments = async () => {
      try {
        const assList = await assessmentService.getAll();
        setAssessments(assList || []);
        if (assList && assList.length > 0) {
          setSelectedAssessmentId(assList[0].id);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadAssessments();
  }, []);

  useEffect(() => {
    if (!selectedAssessmentId) return;

    const loadAssessmentDetails = async () => {
      const a = assessments.find(item => item.id === Number(selectedAssessmentId));
      setSelectedAssessment(a);

      try {
        const [studentList, existingMarks] = await Promise.all([
          teacherService.getStudents(a?.classRoomId),
          marksService.getByAssessment(selectedAssessmentId)
        ]);

        setStudents(studentList || []);

        const marksMap = {};
        const remarksMap = {};
        if (existingMarks) {
          existingMarks.forEach(m => {
            marksMap[m.studentId] = m.marksObtained;
            remarksMap[m.studentId] = m.remarks || '';
          });
        }
        setMarkEntries(marksMap);
        setRemarks(remarksMap);
        setSavedSuccess(false);
      } catch (err) {
        console.error(err);
      }
    };

    loadAssessmentDetails();
  }, [selectedAssessmentId, assessments]);

  const handleScoreChange = (studentId, val) => {
    setMarkEntries(prev => ({ ...prev, [studentId]: val }));
  };

  const handleRemarkChange = (studentId, val) => {
    setRemarks(prev => ({ ...prev, [studentId]: val }));
  };

  const handleSave = async () => {
    if (!selectedAssessmentId) return;
    setSaving(true);
    try {
      const entries = students.map(s => ({
        studentId: s.studentId,
        marksObtained: Number(markEntries[s.studentId] !== undefined ? markEntries[s.studentId] : 0),
        remarks: remarks[s.studentId] || ''
      }));

      await marksService.recordBatch(selectedAssessmentId, entries);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      alert(err.message || 'Failed to save marks');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading assessment grading sheet..." />;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <PageHeader
        title="Marks Management"
        subtitle="Record, update, and publish student scores for course assessments"
        action={
          <Button variant="primary" onClick={handleSave} loading={saving} className="gap-2">
            <Save className="w-4 h-4" /> Save &amp; Publish Marks
          </Button>
        }
      />

      {/* Select Assessment Control */}
      <Card glass className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-96">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
            Select Assessment
          </label>
          <select
            value={selectedAssessmentId}
            onChange={(e) => setSelectedAssessmentId(e.target.value)}
            className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
          >
            {assessments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title} ({a.subjectCode}) — Max {a.maxMarks} Marks
              </option>
            ))}
          </select>
        </div>

        {selectedAssessment && (
          <div className="flex items-center gap-6 text-xs text-slate-600">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Max Score</span>
              <span className="font-bold text-slate-800 text-sm">{selectedAssessment.maxMarks}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Weightage</span>
              <span className="font-bold text-slate-800 text-sm">{selectedAssessment.weightage}%</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Date</span>
              <span className="font-medium text-slate-700">
                {new Date(selectedAssessment.assessmentDate).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}
      </Card>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Marks have been persisted to database and performance metrics recomputed.
        </div>
      )}

      {/* Marks Entry Table */}
      <Card glass className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Student</th>
                <th className="px-5 py-3.5 font-semibold">Roll Number</th>
                <th className="px-5 py-3.5 font-semibold text-center w-36">Marks Obtained</th>
                <th className="px-5 py-3.5 font-semibold">Instructor Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => (
                <tr key={s.studentId} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-semibold text-slate-800">
                    {s.fullName}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-slate-600">
                    {s.rollNumber}
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={selectedAssessment?.maxMarks || 100}
                      value={markEntries[s.studentId] !== undefined ? markEntries[s.studentId] : ''}
                      onChange={(e) => handleScoreChange(s.studentId, e.target.value)}
                      placeholder="0.0"
                      className="w-24 px-2.5 py-1.5 text-xs text-center font-bold bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </td>
                  <td className="px-5 py-3.5">
                    <input
                      type="text"
                      value={remarks[s.studentId] || ''}
                      onChange={(e) => handleRemarkChange(s.studentId, e.target.value)}
                      placeholder="Optional feedback..."
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TeacherMarks;
