import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BookOpen, ChevronDown, CheckCircle2, Star, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

const AcademicJourneyTimeline = ({ journey }) => {
  const [expandedSemester, setExpandedSemester] = useState(
    journey?.currentSemester || 4
  );

  if (!journey || !journey.semesters || journey.semesters.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 text-xs">
        No academic journey records available.
      </div>
    );
  }

  return (
    <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-[15px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-indigo-400 before:via-purple-300 before:to-rose-300">
      {journey.semesters.map((sem, index) => {
        const isExpanded = expandedSemester === sem.semesterNumber;
        const isCurrent = sem.isCurrent;

        return (
          <div key={sem.semesterNumber} className="relative">
            {/* Timeline Node Icon */}
            <div
              className={`absolute -left-[30px] sm:-left-[35px] top-1.5 w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#FCFBF7] shadow-sm transition-transform duration-200 cursor-pointer ${
                isCurrent
                  ? 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white ring-4 ring-indigo-100 scale-110'
                  : 'bg-white text-indigo-600 border-indigo-200 hover:scale-105'
              }`}
              onClick={() => setExpandedSemester(isExpanded ? null : sem.semesterNumber)}
            >
              {isCurrent ? (
                <Star className="w-3.5 h-3.5 fill-current" />
              ) : (
                <span className="text-xs font-serif font-bold">{sem.semesterNumber}</span>
              )}
            </div>

            {/* Semester Card */}
            <Card
              glass
              className={`transition-all duration-300 border ${
                isCurrent
                  ? 'border-indigo-200/80 shadow-md ring-1 ring-indigo-100'
                  : 'border-slate-200/70'
              }`}
            >
              <div
                className="flex items-start justify-between cursor-pointer select-none"
                onClick={() => setExpandedSemester(isExpanded ? null : sem.semesterNumber)}
              >
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-lg font-bold font-serif text-slate-800">
                      {sem.semesterLabel}
                    </h3>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-700 uppercase tracking-wider">
                        Current Term
                      </span>
                    )}
                    <Badge variant={sem.performanceCategory} size="xs">
                      {sem.performanceCategory}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{sem.academicYear}</span>
                    <span>•</span>
                    <span>{sem.subjectsCount} Subjects</span>
                    <span>•</span>
                    <span>{sem.totalCredits} Credits</span>
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-bold text-slate-800">
                      {sem.gpa ? sem.gpa.toFixed(2) : '—'} <span className="text-[10px] text-slate-400 font-normal">GPA</span>
                    </div>
                    <div className="text-xs text-emerald-600 font-medium">
                      {sem.attendancePercentage ? `${sem.attendancePercentage}%` : '—'} att.
                    </div>
                  </div>

                  <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'transform rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Collapsible Details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 pt-5 border-t border-slate-100 space-y-5">
                      {/* Milestones / Highlights */}
                      {sem.milestones && sem.milestones.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-500" /> Key Milestones
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {sem.milestones.map((m, mIdx) => (
                              <div
                                key={mIdx}
                                className="flex items-center gap-2 text-xs text-slate-600 p-2.5 rounded-xl bg-amber-50/40 border border-amber-100/60"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                <span>{m}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Enrolled Subjects Table */}
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Coursework &amp; Results
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] tracking-wider">
                                <th className="pb-2 font-medium">Code</th>
                                <th className="pb-2 font-medium">Subject</th>
                                <th className="pb-2 font-medium text-center">Credits</th>
                                <th className="pb-2 font-medium text-right">Score</th>
                                <th className="pb-2 font-medium text-center">Grade</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                              {sem.subjects.map((sub, sIdx) => (
                                <tr key={sIdx} className="hover:bg-slate-50/50">
                                  <td className="py-2 font-semibold text-slate-700">{sub.code}</td>
                                  <td className="py-2 text-slate-800">{sub.name}</td>
                                  <td className="py-2 text-center text-slate-500">{sub.credits}</td>
                                  <td className="py-2 text-right font-medium text-slate-800">
                                    {sub.percentage ? `${sub.percentage}%` : 'Pending'}
                                  </td>
                                  <td className="py-2 text-center">
                                    <span className="px-2 py-0.5 rounded-md font-bold text-[11px] bg-indigo-50 text-indigo-700">
                                      {sub.grade || '—'}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>
        );
      })}
    </div>
  );
};

export default AcademicJourneyTimeline;
