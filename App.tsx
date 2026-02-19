
import React, { useState, useEffect } from 'react';
import { AppTab, Course, AttendanceRecord } from './types';
import { INITIAL_COURSES } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CourseList from './components/CourseList';
import TutorChat from './components/TutorChat';
import NotesView from './components/NotesView';
import ExamsView from './components/ExamsView';
import ReportCard from './components/ReportCard';
import Certificate from './components/Certificate';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(INITIAL_COURSES[0].id);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [markedToday, setMarkedToday] = useState(false);

  // Mark Daily Attendance on Entrance
  useEffect(() => {
    if (!markedToday) {
      const today = new Date().toISOString().split('T')[0];
      // Simulate marking global attendance
      setMarkedToday(true);
      // In a real app, this would ping a server. 
      // We'll show a toast notification logic here (omitted for brevity)
    }
  }, [markedToday]);

  const markAttendanceForCourse = (courseId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const alreadyMarked = attendance.find(a => a.courseId === courseId && a.date === today);
    
    if (!alreadyMarked) {
      setAttendance(prev => [...prev, { courseId, date: today, status: 'present' }]);
      setCourses(prev => prev.map(c => 
        c.id === courseId ? { ...c, attendanceCount: Math.min(c.totalSessions, c.attendanceCount + 1) } : c
      ));
    }
  };

  const handleCourseProgress = (courseId: string, increment: number) => {
    setCourses(prev => prev.map(c => 
      c.id === courseId ? { ...c, progress: Math.min(100, c.progress + increment) } : c
    ));
  };

  const selectedCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">AIMS Management Hub</h1>
            <p className="text-slate-500 mt-1">Where Management Meets Intelligence.</p>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-slate-600">AI Attendance: Marked Today</span>
          </div>
        </header>

        <div className="max-w-6xl mx-auto">
          {activeTab === AppTab.DASHBOARD && (
            <Dashboard courses={courses} attendance={attendance} />
          )}
          
          {activeTab === AppTab.COURSES && (
            <CourseList 
              courses={courses} 
              onSelectCourse={(id) => {
                setSelectedCourseId(id);
                setActiveTab(AppTab.TUTOR);
              }} 
            />
          )}

          {activeTab === AppTab.TUTOR && (
            <TutorChat 
              course={selectedCourse} 
              onInteraction={() => markAttendanceForCourse(selectedCourse.id)}
            />
          )}

          {activeTab === AppTab.NOTES && (
            <NotesView course={selectedCourse} />
          )}

          {activeTab === AppTab.EXAMS && (
            <ExamsView 
              course={selectedCourse} 
              onComplete={(score) => handleCourseProgress(selectedCourse.id, 15)} 
            />
          )}

          {activeTab === AppTab.REPORT_CARD && (
            <ReportCard courses={courses} attendance={attendance} />
          )}

          {activeTab === AppTab.CERTIFICATE && (
            <Certificate course={selectedCourse} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
