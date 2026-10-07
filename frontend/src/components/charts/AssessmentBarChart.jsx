import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const AssessmentBarChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-xs text-slate-400">
        No assessment breakdown available
      </div>
    );
  }

  const chartData = data.slice(0, 6).map(item => ({
    name: item.assessmentTitle?.length > 14 ? item.assessmentTitle.substring(0, 14) + '...' : item.assessmentTitle,
    obtained: item.marksObtained,
    max: item.maxMarks,
    pct: item.percentage
  }));

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              fontSize: '12px'
            }}
          />
          <Bar dataKey="obtained" name="Marks Obtained" fill="#6366F1" radius={[6, 6, 0, 0]} />
          <Bar dataKey="max" name="Maximum Marks" fill="#E2E8F0" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssessmentBarChart;
