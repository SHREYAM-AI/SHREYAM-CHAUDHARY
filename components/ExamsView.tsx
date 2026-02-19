
import React, { useState } from 'react';
import { Course } from '../types';
import { generateMockTest } from '../services/geminiService';
import { GraduationCap, Loader2, CheckCircle2, AlertCircle, RefreshCcw } from 'lucide-react';

interface ExamsViewProps {
  course: Course;
  onComplete: (score: number) => void;
}

const ExamsView: React.FC<ExamsViewProps> = ({ course, onComplete }) => {
  const [test, setTest] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const startTest = async () => {
    setLoading(true);
    setSubmitted(false);
    setAnswers([]);
    const generated = await generateMockTest(course.title);
    setTest(generated);
    setLoading(false);
  };

  const handleSelect = (qIdx: number, oIdx: number) => {
    const newAnswers = [...answers];
    newAnswers[qIdx] = oIdx;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    let s = 0;
    test.questions.forEach((q: any, i: number) => {
      if (answers[i] === q.correctIndex) s++;
    });
    setScore(s);
    setSubmitted(true);
    onComplete(s);
  };

  if (!test && !loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center max-w-2xl mx-auto shadow-sm">
        <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <GraduationCap size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Ready for the {course.title} Exam?</h2>
        <p className="text-slate-500 mb-8">Our AI will generate a unique set of questions based on your curriculum and past interactions.</p>
        <button 
          onClick={startTest}
          className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
          Generate AI Exam
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
        <p className="font-bold text-slate-700">AI is crafting your exam questions...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{course.title} Mock Exam</h2>
          <p className="text-sm text-slate-500">{test.questions.length} Questions • Multiple Choice</p>
        </div>
        {submitted && (
          <div className="text-center">
            <p className="text-xs uppercase font-bold text-slate-400 mb-1">Final Score</p>
            <p className="text-3xl font-black text-indigo-600">{score} / {test.questions.length}</p>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {test.questions.map((q: any, i: number) => (
          <div key={i} className={`bg-white p-8 border rounded-2xl transition-all shadow-sm ${submitted ? 'opacity-100' : 'hover:border-indigo-300'}`}>
            <h3 className="font-bold text-slate-800 text-lg mb-6 flex gap-3">
              <span className="text-indigo-600">Q{i+1}.</span>
              {q.question}
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((opt: string, oIdx: number) => {
                const isSelected = answers[i] === oIdx;
                const isCorrect = q.correctIndex === oIdx;
                
                let btnClass = "border-slate-200 text-slate-700 hover:bg-slate-50";
                if (isSelected && !submitted) btnClass = "bg-indigo-50 border-indigo-600 text-indigo-700";
                if (submitted) {
                  if (isCorrect) btnClass = "bg-emerald-50 border-emerald-500 text-emerald-700";
                  else if (isSelected && !isCorrect) btnClass = "bg-rose-50 border-rose-500 text-rose-700";
                  else btnClass = "opacity-50 border-slate-200";
                }

                return (
                  <button
                    key={oIdx}
                    disabled={submitted}
                    onClick={() => handleSelect(i, oIdx)}
                    className={`text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${btnClass}`}
                  >
                    <span>{opt}</span>
                    {submitted && isCorrect && <CheckCircle2 size={18} className="text-emerald-500" />}
                    {submitted && isSelected && !isCorrect && <AlertCircle size={18} className="text-rose-500" />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-6 p-4 bg-slate-50 rounded-xl text-sm border border-slate-100">
                <p className="font-bold text-slate-800 mb-1">AI Explanation:</p>
                <p className="text-slate-600">{q.explanation}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-4 pb-10">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={answers.filter(a => a !== undefined).length < test.questions.length}
            className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:shadow-none"
          >
            Submit Final Answers
          </button>
        ) : (
          <button
            onClick={startTest}
            className="flex-1 bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2"
          >
            <RefreshCcw size={20} /> Retake Different Test
          </button>
        )}
      </div>
    </div>
  );
};

export default ExamsView;
