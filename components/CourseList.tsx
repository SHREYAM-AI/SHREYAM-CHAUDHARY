
import React from 'react';
import { Course } from '../types';
import { PlayCircle, Clock, BarChart } from 'lucide-react';

interface CourseListProps {
  courses: Course[];
  onSelectCourse: (id: string) => void;
}

const CourseList: React.FC<CourseListProps> = ({ courses, onSelectCourse }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {courses.map((course) => (
        <div 
          key={course.id} 
          className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all group overflow-hidden"
        >
          <div className="h-40 bg-slate-100 relative overflow-hidden">
            <img 
              src={`https://picsum.photos/seed/${course.id}/600/400`} 
              alt={course.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                {course.category}
              </span>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1">{course.title}</h3>
            <p className="text-slate-500 text-sm mb-6 line-clamp-2">{course.description}</p>
            
            <div className="flex items-center gap-4 text-xs text-slate-400 font-medium mb-6">
              <div className="flex items-center gap-1.5">
                <Clock size={14} /> {course.totalSessions} Sessions
              </div>
              <div className="flex items-center gap-1.5">
                <BarChart size={14} /> Intermediate
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => onSelectCourse(course.id)}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                <PlayCircle size={18} /> Continue
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseList;
