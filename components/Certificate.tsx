
import React from 'react';
import { Course } from '../types';
import { SIGNATURE_TEXT, FOUNDER_NAME } from '../constants';
import { Award, ShieldCheck, Share2, Download } from 'lucide-react';

interface CertificateProps {
  course: Course;
}

const Certificate: React.FC<CertificateProps> = ({ course }) => {
  const isEligible = course.progress >= 80;

  return (
    <div className="flex flex-col items-center">
      {!isEligible && (
        <div className="w-full max-w-2xl mb-8 bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-4 text-amber-800">
          <Award className="flex-shrink-0" />
          <p className="text-sm">You need at least 80% course progress to unlock your official verified certificate. Current: <b>{course.progress}%</b></p>
        </div>
      )}

      <div className={`relative w-full max-w-4xl bg-white p-1 md:p-12 rounded-lg shadow-2xl overflow-hidden border-8 border-slate-100 ${!isEligible ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
        {/* Certificate Decoration */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-600 -translate-x-16 -translate-y-16 rotate-45"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 translate-x-16 -translate-y-16 rotate-45"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-600 -translate-x-16 translate-y-16 rotate-45"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-600 translate-x-16 translate-y-16 rotate-45"></div>

        <div className="border-2 border-slate-200 p-8 md:p-16 relative">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg border-4 border-white mb-4">
              <Award size={40} />
            </div>

            <h1 className="text-4xl md:text-5xl font-serif text-slate-900 tracking-tight">Certificate of Completion</h1>
            
            <div className="w-24 h-1 bg-indigo-600"></div>

            <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-sm">This is to certify that</p>
            
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-700 italic border-b-2 border-slate-100 px-12 pb-2">Student Learner</h2>
            
            <p className="max-w-xl text-lg text-slate-600 leading-relaxed">
              has successfully completed the AI-enhanced professional course in
            </p>

            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 uppercase tracking-wide">
              {course.title}
            </h3>

            <p className="text-slate-500 text-sm italic">
              Conferred by AI-Powered Management School (AIMS) <br /> 
              Dated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div className="w-full flex justify-between items-end mt-12 pt-8 border-t border-slate-100">
              <div className="text-left">
                <div className="flex items-center gap-2 text-indigo-600 mb-1">
                  <ShieldCheck size={16} />
                  <span className="text-[10px] font-bold uppercase">Verified Credential</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">ID: AIMS-2025-{(Math.random() * 100000).toFixed(0)}</p>
              </div>

              <div className="text-center">
                <p className="font-serif text-3xl text-slate-900 mb-1">{SIGNATURE_TEXT}</p>
                <div className="w-40 h-px bg-slate-300 mx-auto mb-2"></div>
                <p className="text-xs font-bold text-slate-800 uppercase tracking-widest">{FOUNDER_NAME}</p>
                <p className="text-[10px] text-slate-500 font-medium">Founder & Director, Marketing Beast</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isEligible && (
        <div className="mt-8 flex gap-4">
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg">
            <Download size={20} /> Download PDF
          </button>
          <button className="flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all">
            <Share2 size={20} /> Share LinkedIN
          </button>
        </div>
      )}
    </div>
  );
};

export default Certificate;
