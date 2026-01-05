import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AIResult } from '../types';
import { fetchMBTIAnalysis } from '../services/geminiService';
import { RefreshCcw, Share2, Loader2, Star, Heart, Zap } from 'lucide-react';

interface ResultScreenProps {
  mbtiType: string;
  onReset: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ mbtiType, onReset }) => {
  const [result, setResult] = useState<AIResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadResult = async () => {
      try {
        const data = await fetchMBTIAnalysis(mbtiType);
        if (isMounted) {
          setResult(data);
          setLoading(false);
        }
      } catch (e) {
        console.error(e);
        if (isMounted) setLoading(false);
      }
    };
    loadResult();
    return () => { isMounted = false; };
  }, [mbtiType]);

  const handleShare = () => {
    if (navigator.share && result) {
      navigator.share({
        title: `나의 MBTI 유형은 ${mbtiType}!`,
        text: `${result.nickname} - ${result.summary}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert("공유하기 기능이 지원되지 않는 브라우저입니다.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="w-16 h-16 text-indigo-500 mb-6" />
        </motion.div>
        <h2 className="text-2xl font-cute text-indigo-600 mb-2">당신의 성격을 분석 중이에요...</h2>
        <p className="text-slate-500">Gemini가 열심히 생각하고 있어요! ✨</p>
      </div>
    );
  }

  if (!result) return <div>Error loading results.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg mx-auto p-6 pb-20"
    >
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-8 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-bold mb-4 backdrop-blur-sm tracking-widest">
            MY TYPE
          </span>
          <h1 className="text-5xl font-black mb-2 tracking-tighter drop-shadow-md">{mbtiType}</h1>
          <p className="text-2xl font-cute opacity-90">{result.nickname}</p>
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-8">
          
          <div className="text-center">
             <p className="text-lg text-slate-600 leading-relaxed font-medium">
               {result.summary}
             </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
             {/* Strengths */}
             <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
               <h3 className="flex items-center text-blue-600 font-bold mb-3 font-cute text-lg">
                 <Star className="w-5 h-5 mr-2 fill-blue-600" /> 나의 장점
               </h3>
               <div className="flex flex-wrap gap-2">
                 {result.strengths.map((s, i) => (
                   <span key={i} className="px-3 py-1 bg-white text-blue-600 rounded-full text-sm font-bold shadow-sm">
                     {s}
                   </span>
                 ))}
               </div>
             </div>

             {/* Weaknesses */}
             <div className="bg-red-50 p-5 rounded-2xl border border-red-100">
               <h3 className="flex items-center text-red-500 font-bold mb-3 font-cute text-lg">
                 <Zap className="w-5 h-5 mr-2 fill-red-500" /> 보완하면 좋은 점
               </h3>
               <div className="flex flex-wrap gap-2">
                 {result.weaknesses.map((w, i) => (
                   <span key={i} className="px-3 py-1 bg-white text-red-500 rounded-full text-sm font-bold shadow-sm">
                     {w}
                   </span>
                 ))}
               </div>
             </div>
          </div>

          {/* Compatibility */}
          <div className="bg-pink-50 p-5 rounded-2xl border border-pink-100 text-center">
             <h3 className="flex items-center justify-center text-pink-600 font-bold mb-2 font-cute text-lg">
               <Heart className="w-5 h-5 mr-2 fill-pink-600" /> 찰떡궁합
             </h3>
             <p className="text-slate-700 font-bold text-xl">{result.bestMatch}</p>
          </div>

           {/* Advice */}
           <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 text-center relative">
             <div className="text-4xl absolute -top-4 left-1/2 -translate-x-1/2">💌</div>
             <p className="text-slate-700 font-medium italic mt-2">"{result.advice}"</p>
           </div>
        </div>

        {/* Actions */}
        <div className="bg-slate-50 p-6 flex gap-4 border-t border-slate-100">
          <button 
            onClick={onReset}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-colors"
          >
            <RefreshCcw className="w-4 h-4" /> 다시하기
          </button>
          <button 
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-600 transition-colors"
          >
            <Share2 className="w-4 h-4" /> 공유하기
          </button>
        </div>

      </div>
    </motion.div>
  );
};

export default ResultScreen;