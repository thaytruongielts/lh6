
import React, { useState, useCallback, useMemo } from 'react';
import { TESTS } from './data';
import ReadingSection from './components/ReadingSection';
import QuestionCard from './components/QuestionCard';

const App: React.FC = () => {
  const [activeTestId, setActiveTestId] = useState<number>(1);
  const [answers, setAnswers] = useState<Record<number, Record<number, string>>>({
    1: {}, 2: {}, 3: {}, 4: {}, 5: {}
  });
  const [submittedTests, setSubmittedTests] = useState<Record<number, boolean>>({});

  const currentTest = useMemo(() => TESTS.find(t => t.id === activeTestId)!, [activeTestId]);

  const handleAnswerChange = (testId: number, questionId: number, val: string) => {
    setAnswers(prev => ({
      ...prev,
      [testId]: {
        ...prev[testId],
        [questionId]: val
      }
    }));
  };

  const checkAnswer = (testId: number, questionId: number, userAns: string) => {
    const test = TESTS.find(t => t.id === testId);
    if (!test) return false;
    for (const section of test.sections) {
      const q = section.questions.find(q => q.id === questionId);
      if (q) {
        return userAns.trim().toLowerCase() === q.correctAnswer.toLowerCase();
      }
    }
    return false;
  };

  const handleSubmit = () => {
    setSubmittedTests(prev => ({ ...prev, [activeTestId]: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset your answers for this test?')) {
      setAnswers(prev => ({ ...prev, [activeTestId]: {} }));
      setSubmittedTests(prev => ({ ...prev, [activeTestId]: false }));
    }
  };

  const stats = useMemo(() => {
    const testAnswers = answers[activeTestId] || {};
    let correct = 0;
    let total = 0;
    currentTest.sections.forEach(s => {
      s.questions.forEach(q => {
        total++;
        if (checkAnswer(activeTestId, q.id, testAnswers[q.id] || "")) {
          correct++;
        }
      });
    });
    const score = total > 0 ? (10 * correct / total).toFixed(1) : "0.0";
    return { correct, total, score };
  }, [answers, activeTestId, currentTest]);

  return (
    <div className="min-h-screen pb-20">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-600 hidden sm:block">English Practice Hub</h1>
          
          <nav className="flex gap-2">
            {TESTS.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTestId(t.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                  activeTestId === t.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Test {t.id}
              </button>
            ))}
          </nav>

          {submittedTests[activeTestId] && (
            <div className="bg-blue-50 px-3 py-1 rounded-lg border border-blue-200">
              <span className="text-sm font-medium text-blue-700">Điểm: <span className="text-lg font-bold">{stats.score}</span>/10</span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        {/* Progress Bar (optional visual candy) */}
        {!submittedTests[activeTestId] && (
          <div className="mb-6 bg-slate-200 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-500 h-full transition-all duration-500"
              style={{ width: `${(Object.keys(answers[activeTestId]).length / stats.total) * 100}%` }}
            />
          </div>
        )}

        <ReadingSection />

        <div className="space-y-12">
          {currentTest.sections.map((section, sIdx) => (
            <section key={sIdx} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-6 flex items-center gap-4">
                <h3 className="text-lg font-bold text-slate-900 bg-slate-200 px-4 py-1 rounded-lg">{section.title}</h3>
                <div className="flex-1 h-px bg-slate-200"></div>
              </div>
              
              <div className="space-y-2">
                {section.questions.map((q) => (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    value={answers[activeTestId][q.id] || ""}
                    onChange={(val) => handleAnswerChange(activeTestId, q.id, val)}
                    isSubmitted={submittedTests[activeTestId]}
                    isCorrect={checkAnswer(activeTestId, q.id, answers[activeTestId][q.id] || "")}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center pb-12">
          {!submittedTests[activeTestId] ? (
            <button
              onClick={handleSubmit}
              className="w-full sm:w-64 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Nộp Bài
            </button>
          ) : (
            <div className="text-center space-y-4">
              <div className="bg-white p-6 rounded-2xl border-2 border-blue-500 shadow-xl inline-block px-12">
                <p className="text-slate-500 text-sm font-medium mb-1">KẾT QUẢ CỦA BẠN</p>
                <div className="text-5xl font-black text-blue-600 leading-tight">
                  {stats.score}<span className="text-2xl text-slate-400 font-normal">/10</span>
                </div>
                <p className="text-slate-600 mt-2 font-medium">
                  Đúng {stats.correct}/{stats.total} câu
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleReset}
                  className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all active:scale-95"
                >
                  Làm Lại Test Này
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="bg-slate-100 py-8 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm italic">
            "Không hiện đáp án, chỉ chấm đúng/sai. Điểm tính theo thang điểm 10."
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
