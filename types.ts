
export interface User {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  progress: number;
  attendanceCount: number;
  totalSessions: number;
  topics: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface MockTestResult {
  score: number;
  total: number;
  feedback: string;
  date: string;
}

export interface AttendanceRecord {
  courseId: string;
  date: string;
  status: 'present' | 'absent';
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  COURSES = 'courses',
  TUTOR = 'tutor',
  NOTES = 'notes',
  EXAMS = 'exams',
  REPORT_CARD = 'report-card',
  CERTIFICATE = 'certificate'
}
