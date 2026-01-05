import React, { useState, useMemo } from 'react';
import { QUESTIONS } from './constants';
import { UserAnswers, MBTIDimension } from './types';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [finished, setFinished] = useState(false);

  // Calculate progress percentage
  const progress = useMemo(() => {
    return ((currentStep) / QUESTIONS.length) * 100;
  }, [currentStep]);

  const handleAnswer = (value: string) => {
    const questionId = QUESTIONS[currentStep].id;
    setAnswers(prev => ({ ...prev, [questionId]: value }));

    if (currentStep < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 250); // slight delay for visual feedback
    } else {
      setFinished(true);
    }
  };

  const calculateResult = (): string => {
    const scores = {
      E: 0, I: 0,
      S: 0, N: 0,
      T: 0, F: 0,
      J: 0, P: 0
    };

    Object.values(answers).forEach(val => {
      if (val in scores) {
        scores[val as keyof typeof scores]++;
      }
    });

    const mbti = [
      scores.E >= scores.I ? 'E' : 'I',
      scores.S >= scores.N ? 'S' : 'N',
      scores.T >= scores.F ? 'T' : 'F',
      scores.J >= scores.P ? 'J' : 'P'
    ].join('');

    return mbti;
  };

  const handleReset = () => {
    setStarted(false);
    setCurrentStep(0);
    setAnswers({});
    setFinished(false);
  };

  // Welcome Screen
  if (!started) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 text-center max-w-md w-full bg-white/60 backdrop-blur-lg rounded-[2.5rem] p-10 shadow-2xl border border-white"
        >
          <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform -rotate-6">
            <Sparkles className="text-white w-10 h-10" />
          </div>
          
          <h1 className="text-4xl font-cute text-slate-800 mb-4 tracking-tight">
            마음의 거울
            <span className="block text-lg text-indigo-500 font-sans font-bold mt-2 tracking-widest">MBTI TEST</span>
          </h1>
          
          <p className="text-slate-600 mb-10 leading-relaxed">
            나의 진짜 모습은 무엇일까요?<br/>
            귀엽고 심플한 질문들을 통해<br/>
            당신의 성격 유형을 알아보세요! ✨
          </p>

          <button
            onClick={() => setStarted(true)}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 group"
          >
            시작하기 
            <Play className="w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    );
  }

  // Result Screen
  if (finished) {
    return <ResultScreen mbtiType={calculateResult()} onReset={handleReset} />;
  }

  // Question Screen
  return (
    <div className="min-h-screen flex flex-col items-center pt-10 pb-6 relative">
      <div className="w-full max-w-md px-8 mb-6">
        <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
          <span>Start</span>
          <span>Progress {Math.round(progress)}%</span>
          <span>End</span>
        </div>
        <div className="h-3 bg-white rounded-full overflow-hidden shadow-inner">
          <motion.div 
            className="h-full bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <QuestionCard 
          key={currentStep}
          question={QUESTIONS[currentStep]}
          onAnswer={handleAnswer}
        />
      </AnimatePresence>
    </div>
  );
}