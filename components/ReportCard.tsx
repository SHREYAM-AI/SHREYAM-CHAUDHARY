
import React, { useState, useEffect } from 'react';
import { Course, AttendanceRecord } from '../types';
import { generateReportCardAnalysis } from '../services/geminiService';
import { TrendingUp, Award, Clock, Loader2, Sparkles } from 'lucide-react';

interface ReportCardProps {
  courses: Course[];
  attendance: AttendanceRecord[];
}

const ReportCard: React.FC<ReportCardProps> = ({ courses, attendance }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      const data = courses.map(c => ({
        title: c.title,
        progress: c.progress,
        attendance: `${c.attendanceCount}/${c.totalSessions}`
      }));
      const res = await generateReportCardAnalysis(data);
      setAnalysis(res);
      setLoading(false);
    };
    fetchAnalysis();
  }, [courses]);

  return (
    <div className="space-y-8">
      <div className="bg-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 p-4">
          <Sparkles size={200} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">AI Performance Report</h2>
            <p className="text-indigo-100">Comprehensive analysis of your management learning journey.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/30 text-center">
            <p className="text-xs uppercase font-bold tracking-widest text-indigo-200">Overall Grade</p>
            <p className="text-4xl font-extrabold">A+</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <TrendingUp className="text-indigo-600" /> Academic Breakdown
            </h3>
            <div className="space-y-6">
              {courses.map(course => (
                <div key={course.id} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <h4 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
                      <p className="text-xs text-slate-500">{course.category}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-indigo-600">{course.progress}% Completed</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full transition-all duration-1000" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Sparkles className="text-amber-500" /> AI Insights
            </h3>
            {loading ? (
              <div className="py-12 flex flex-col items-center justify-center space-y-3">
                <Loader2 className="animate-spin text-indigo-600" />
                <p className="text-xs text-slate-500 font-medium">Analyzing behavior...</p>
              </div>
            ) : (
              <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {analysis}
              </div>
            )}
          </div>

          <div className="bg-emerald-600 p-6 rounded-2xl text-white shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Award className="text-emerald-200" />
              <h3 className="font-bold">Next Steps</h3>
            </div>
            <p className="text-sm text-emerald-100 leading-relaxed">
              You are excelling in Finance (Tally). We recommend taking the **"Investment Analytics"** elective next month.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;
