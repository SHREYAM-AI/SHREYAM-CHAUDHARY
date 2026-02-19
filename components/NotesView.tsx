
import React, { useState, useEffect } from 'react';
import { Course } from '../types';
import { generateDetailedNotes } from '../services/geminiService';
import { FileText, Loader2, Download, Book } from 'lucide-react';

interface NotesViewProps {
  course: Course;
}

const NotesView: React.FC<NotesViewProps> = ({ course }) => {
  const [selectedTopic, setSelectedTopic] = useState(course.topics[0]);
  const [notes, setNotes] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchNotes(selectedTopic);
  }, [selectedTopic, course.id]);

  const fetchNotes = async (topic: string) => {
    setLoading(true);
    const generated = await generateDetailedNotes(`${course.title}: ${topic}`);
    setNotes(generated);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="md:col-span-1 space-y-4">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Book size={20} className="text-indigo-600" />
          Topics
        </h3>
        <div className="space-y-2">
          {course.topics.map((topic) => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all border ${
                selectedTopic === topic 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="md:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[60vh]">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <FileText size={20} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">{selectedTopic}</h4>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Detailed AI Notes</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-indigo-600 text-xs font-bold hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-all">
            <Download size={14} /> Export PDF
          </button>
        </div>

        <div className="flex-1 p-6 md:p-10 prose prose-slate max-w-none overflow-y-auto">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-50">
              <Loader2 size={40} className="animate-spin text-indigo-600" />
              <p className="font-medium text-slate-600">Generating comprehensive notes...</p>
            </div>
          ) : (
            <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">
              {notes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesView;
