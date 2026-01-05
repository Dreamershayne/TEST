import React from 'react';
import { motion } from 'framer-motion';
import { Question, AnswerOption } from '../types';
import { Sparkles } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  onAnswer: (value: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  return (
    <div className="w-full max-w-md mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 relative overflow-hidden">
           {/* Decorative background element */}
           <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-200 rounded-full opacity-30 blur-2xl"></div>
           <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pink-200 rounded-full opacity-30 blur-2xl"></div>

          <h2 className="text-2xl font-bold text-center text-slate-800 mb-8 font-cute leading-relaxed relative z-10">
            <span className="block text-sm text-indigo-500 mb-2 font-sans tracking-widest uppercase">Question {question.id}</span>
            {question.question}
          </h2>

          <div className="space-y-4 relative z-10">
            {question.options.map((option: AnswerOption, index) => (
              <button
                key={index}
                onClick={() => onAnswer(option.value)}
                className="w-full p-4 text-left rounded-xl bg-indigo-50 hover:bg-indigo-100 border-2 border-transparent hover:border-indigo-300 transition-all duration-200 group relative"
              >
                <span className="text-lg text-slate-700 font-medium group-hover:text-indigo-700 transition-colors">
                  {option.text}
                </span>
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default QuestionCard;