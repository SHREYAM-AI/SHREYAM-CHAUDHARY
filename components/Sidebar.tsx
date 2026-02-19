
import React from 'react';
import { AppTab } from '../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  UserRound, 
  FileText, 
  GraduationCap, 
  LineChart, 
  Award 
} from 'lucide-react';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: AppTab.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: AppTab.COURSES, label: 'My Courses', icon: BookOpen },
    { id: AppTab.TUTOR, label: 'AI Tutor', icon: UserRound },
    { id: AppTab.NOTES, label: 'AI Notes', icon: FileText },
    { id: AppTab.EXAMS, label: 'Exams & Quizzes', icon: GraduationCap },
    { id: AppTab.REPORT_CARD, label: 'Report Card', icon: LineChart },
    { id: AppTab.CERTIFICATE, label: 'Certificates', icon: Award },
  ];

  return (
    <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col transition-all">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
        <span className="hidden md:block text-xl font-bold text-slate-800 tracking-tight">AIMS</span>
      </div>

      <nav className="flex-1 mt-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                isActive 
                ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon size={22} className={isActive ? 'text-indigo-600' : ''} />
              <span className="hidden md:block truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-100 hidden md:block">
        <div className="bg-slate-900 rounded-xl p-4 text-white">
          <p className="text-xs text-slate-400 font-medium uppercase mb-1">Founding Director</p>
          <p className="font-semibold">Shreyam Chaudhary</p>
          <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">Marketing Beast | MBA | BBA</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
