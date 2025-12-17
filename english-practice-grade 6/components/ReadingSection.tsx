
import React from 'react';
import { READING_TEXT } from '../data';

const ReadingSection: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.246 18.477 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        {READING_TEXT.title}
      </h2>
      <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
        <pre className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed text-base">
          {READING_TEXT.content}
        </pre>
      </div>
    </div>
  );
};

export default ReadingSection;
