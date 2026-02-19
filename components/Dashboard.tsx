
import React from 'react';
import { Course, AttendanceRecord } from '../types';
import { Users, Clock, CheckCircle, BarChart3 } from 'lucide-react';

interface DashboardProps {
  courses: Course[];
  attendance: AttendanceRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ courses, attendance }) => {
  const averageProgress = Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / courses.length);
  const totalAttendance = courses.reduce((acc, c) => acc + c.attendanceCount, 0);
  const totalCapacity = courses.reduce((acc, c) => acc + c.totalSessions, 0);
  const attendancePercentage = Math.round((totalAttendance / totalCapacity) * 100) || 0;

  const stats = [
    { label: 'Active Courses', value: courses.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Avg. Progress', value: `${averageProgress}%`, icon: BarChart3, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Attendance', value: `${attendancePercentage}%`, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Certificates', value: courses.filter(c => c.progress >= 100).length, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attendance Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Course Attendance</h2>
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.id}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-700">{course.title}</span>
                  <span className="text-slate-500">{course.attendanceCount} / {course.totalSessions} Sessions</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-indigo-500 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${(course.attendanceCount / course.totalSessions) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Progress */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Learning Journey</h2>
          <div className="space-y-6">
            {courses.slice(0, 3).map((course) => (
              <div key={course.id} className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex-shrink-0 flex items-center justify-center text-slate-400 font-bold border border-slate-100">
                  {course.title[0]}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">{course.title}</h3>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full rounded-full"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-bold text-slate-500">{course.progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
