
import React from 'react';
import { Question, QuestionType } from '../types';

interface QuestionCardProps {
  question: Question;
  value: string;
  onChange: (val: string) => void;
  isSubmitted: boolean;
  isCorrect?: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, value, onChange, isSubmitted, isCorrect }) => {
  const getStatusColor = () => {
    if (!isSubmitted) return 'border-slate-200';
    return isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50';
  };

  return (
    <div className={`p-4 mb-4 border-l-4 rounded-r-lg shadow-sm transition-all duration-300 ${getStatusColor()} bg-white`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-slate-800 leading-relaxed pr-8">{question.questionText}</h4>
        {isSubmitted && (
          <span className={`flex-shrink-0 font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </span>
        )}
      </div>

      <div className="mt-3">
        {question.type === QuestionType.MULTIPLE_CHOICE || question.type === QuestionType.TRUE_FALSE ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {question.options?.map((opt) => {
              const optLetter = opt.split('.')[0].trim();
              const isSelected = value === optLetter || value === opt;
              return (
                <button
                  key={opt}
                  disabled={isSubmitted}
                  onClick={() => onChange(optLetter.length === 1 ? optLetter : opt)}
                  className={`text-left px-4 py-2 rounded-md border transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                  } ${isSubmitted ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="relative">
            <input
              type="text"
              disabled={isSubmitted}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Type your answer here..."
              className={`w-full px-4 py-2 border-2 rounded-md outline-none transition-all ${
                isSubmitted ? 'bg-slate-50 border-transparent' : 'focus:border-blue-500 border-slate-200'
              }`}
            />
          </div>
        )}
      </div>

      {isSubmitted && (
        <p className={`mt-2 text-sm font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
          {isCorrect ? 'Đúng!' : 'Sai!'}
        </p>
      )}
    </div>
  );
};

export default QuestionCard;
