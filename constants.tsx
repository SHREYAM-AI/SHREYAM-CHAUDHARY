
import { Course } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'mgmt-101',
    title: 'Principles of Management',
    category: 'Core Management',
    description: 'AI case simulations on foundational management principles.',
    progress: 45,
    attendanceCount: 12,
    totalSessions: 20,
    topics: ['Planning', 'Organizing', 'Leading', 'Controlling']
  },
  {
    id: 'tally-pro',
    title: 'Advanced Tally ERP & Prime',
    category: 'Finance & Fintech',
    description: 'Mastering modern accounting with Tally automation tools.',
    progress: 80,
    attendanceCount: 18,
    totalSessions: 20,
    topics: ['GST', 'Payroll', 'Voucher Entry', 'Balance Sheets']
  },
  {
    id: 'marketing-ai',
    title: 'AI-Driven Marketing Management',
    category: 'Marketing & Growth',
    description: 'Leveraging machine learning for consumer behavior analysis.',
    progress: 30,
    attendanceCount: 6,
    totalSessions: 15,
    topics: ['Consumer Data', 'ML Models', 'Growth Hacking']
  },
  {
    id: 'ops-sc',
    title: 'Smart Operations & Supply Chain',
    category: 'Operations',
    description: 'Predictive analytics in inventory and demand planning.',
    progress: 10,
    attendanceCount: 2,
    totalSessions: 25,
    topics: ['Lean Six Sigma', 'Demand Forecasting', 'IoT in Supply Chain']
  }
];

export const SIGNATURE_TEXT = "S. Choudhary";
export const FOUNDER_NAME = "Shreyam Chaudhary";
