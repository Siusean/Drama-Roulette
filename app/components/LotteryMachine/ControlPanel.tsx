'use client';

import { motion } from 'framer-motion';

interface ControlPanelProps {
  onSpinAll: () => void;
  onGenerate: () => void;
  isSpinning: boolean;
  allSelected: boolean;
  lockedCount: number;
}

export default function ControlPanel({
  onSpinAll,
  onGenerate,
  isSpinning,
  allSelected,
  lockedCount,
}: ControlPanelProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-8">
      {/* Main Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        {/* Spin All Button */}
        <motion.button
          className="
            relative overflow-hidden px-8 py-4 rounded-full
            bg-gradient-to-r from-violet-600 to-purple-600
            text-white font-bold text-lg
            shadow-lg shadow-purple-500/30
            border-2 border-violet-400/50
            disabled:opacity-50 disabled:cursor-not-allowed
          "
          onClick={onSpinAll}
          disabled={isSpinning}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(147, 51, 234, 0.5)' }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {isSpinning ? '转动中...' : '🎲 全部随机'}
          </span>
          
          {/* Shimmer Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </motion.button>

        {/* Generate Button */}
        <motion.button
          className={`
            relative overflow-hidden px-8 py-4 rounded-full
            font-bold text-lg
            shadow-lg
            border-2
            transition-all
            ${allSelected 
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-orange-500/30 border-amber-400/50 hover:shadow-orange-500/50' 
              : 'bg-slate-700 text-slate-400 border-slate-600 cursor-not-allowed'
            }
          `}
          onClick={onGenerate}
          disabled={!allSelected || isSpinning}
          whileHover={allSelected ? { scale: 1.05 } : {}}
          whileTap={allSelected ? { scale: 0.98 } : {}}
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            ✨ 生成剧情
          </span>
        </motion.button>
      </div>

      {/* Status Text */}
      <motion.div 
        className="text-sm text-slate-400 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {lockedCount > 0 && (
          <span className="flex items-center gap-1 text-amber-400">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            {lockedCount}个已锁定
          </span>
        )}
        {!allSelected && (
          <span className="text-amber-500">
            请先完成所有维度的选择
          </span>
        )}
        {allSelected && lockedCount === 0 && (
          <span className="text-green-400">
            ✓ 所有维度已就绪
          </span>
        )}
      </motion.div>
    </div>
  );
}
