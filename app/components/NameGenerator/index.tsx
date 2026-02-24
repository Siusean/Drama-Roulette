'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateCPNames, maleProfiles, femaleProfiles } from '../../data/names';

interface NameGeneratorProps {
  onGenerate?: (names: CPNames) => void;
}

export interface CPNames {
  maleName: string;
  maleProfile: string;
  femaleName: string;
  femaleProfile: string;
}

export default function NameGenerator({ onGenerate }: NameGeneratorProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [generatedNames, setGeneratedNames] = useState<CPNames | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [maleNameDisplay, setMaleNameDisplay] = useState('');
  const [femaleNameDisplay, setFemaleNameDisplay] = useState('');

  // Spin names
  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setShowResult(false);
    
    // Generate names first
    const result = generateCPNames();
    
    // Create properly typed names object
    const names: CPNames = {
      maleName: result.maleName,
      maleProfile: result.maleProfile.name,
      femaleName: result.femaleName,
      femaleProfile: result.femaleProfile.name
    };
    
    setGeneratedNames(names);
    
    // Animate the names appearing
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
    let iterations = 0;
    const maxIterations = 15;
    
    const interval = setInterval(() => {
      setMaleNameDisplay(
        names.maleName.split('').map(() => 
          chars[Math.floor(Math.random() * chars.length)]
        ).join('')
      );
      setFemaleNameDisplay(
        names.femaleName.split('').map(() => 
          chars[Math.floor(Math.random() * chars.length)]
        ).join('')
      );
      
      iterations++;
      if (iterations >= maxIterations) {
        clearInterval(interval);
        setMaleNameDisplay(names.maleName);
        setFemaleNameDisplay(names.femaleName);
        setIsSpinning(false);
        setShowResult(true);
        
        if (onGenerate) {
          onGenerate(names);
        }
      }
    }, 80);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Name Generator Card */}
      <motion.div 
        className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 rounded-3xl p-8 shadow-2xl border border-slate-700/50"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400 bg-clip-text text-transparent mb-2">
            👫 名字盲盒
          </h2>
          <p className="text-slate-400 text-sm">
            生成适配人设的CP名字
          </p>
        </motion.div>

        {/* Name Display */}
        <div className="flex justify-center items-stretch gap-4 mb-8">
          {/* Male Name */}
          <div className="flex-1">
            <div className="text-center mb-2">
              <span className="text-xs text-blue-400 font-medium">男主角</span>
            </div>
            <motion.div 
              className={`
                relative h-20 flex items-center justify-center rounded-xl border-2 overflow-hidden
                ${isSpinning 
                  ? 'border-blue-500 bg-blue-500/10' 
                  : showResult && generatedNames
                    ? 'border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/20'
                    : 'border-slate-700 bg-slate-800/50'
                }
              `}
              animate={isSpinning ? { scale: [1, 1.02, 1] } : {}}
              transition={{ repeat: isSpinning ? Infinity : 0, duration: 0.5 }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={maleNameDisplay}
                  className="text-2xl md:text-3xl font-bold text-white"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {maleNameDisplay || '点击生成'}
                </motion.span>
              </AnimatePresence>
            </motion.div>
            {showResult && generatedNames && (
              <motion.p 
                className="text-center text-xs text-blue-400 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {generatedNames.maleProfile}
              </motion.p>
            )}
          </div>

          {/* VS */}
          <div className="flex items-center">
            <span className="text-2xl">💕</span>
          </div>

          {/* Female Name */}
          <div className="flex-1">
            <div className="text-center mb-2">
              <span className="text-xs text-pink-400 font-medium">女主角</span>
            </div>
            <motion.div 
              className={`
                relative h-20 flex items-center justify-center rounded-xl border-2 overflow-hidden
                ${isSpinning 
                  ? 'border-pink-500 bg-pink-500/10' 
                  : showResult && generatedNames
                    ? 'border-rose-500 bg-rose-500/10 shadow-lg shadow-rose-500/20'
                    : 'border-slate-700 bg-slate-800/50'
                }
              `}
              animate={isSpinning ? { scale: [1, 1.02, 1] } : {}}
              transition={{ repeat: isSpinning ? Infinity : 0, duration: 0.5 }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={femaleNameDisplay}
                  className="text-2xl md:text-3xl font-bold text-white"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {femaleNameDisplay || '点击生成'}
                </motion.span>
              </AnimatePresence>
            </motion.div>
            {showResult && generatedNames && (
              <motion.p 
                className="text-center text-xs text-pink-400 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {generatedNames.femaleProfile}
              </motion.p>
            )}
          </div>
        </div>

        {/* Generate Button */}
        <div className="flex justify-center">
          <motion.button
            className="
              relative overflow-hidden px-10 py-4 rounded-full
              bg-gradient-to-r from-pink-600 via-rose-600 to-amber-500
              text-white font-bold text-lg
              shadow-lg shadow-rose-500/30
              border-2 border-pink-400/50
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            onClick={handleSpin}
            disabled={isSpinning}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(244, 63, 94, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              {isSpinning ? '生成中...' : '🎁 开启盲盒'}
            </span>
            
            {/* Shimmer Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            />
          </motion.button>
        </div>
      </motion.div>

      {/* Profile Tags */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 rounded-xl p-4">
          <h3 className="text-sm font-medium text-blue-400 mb-2">男生人设</h3>
          <div className="flex flex-wrap gap-1.5">
            {maleProfiles.map(profile => (
              <span 
                key={profile.id}
                className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full"
              >
                {profile.name}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4">
          <h3 className="text-sm font-medium text-pink-400 mb-2">女生人设</h3>
          <div className="flex flex-wrap gap-1.5">
            {femaleProfiles.map(profile => (
              <span 
                key={profile.id}
                className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full"
              >
                {profile.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
