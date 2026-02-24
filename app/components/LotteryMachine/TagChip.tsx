'use client';

import { motion } from 'framer-motion';
import { Tag } from '../../types';

interface TagChipProps {
  tag: Tag;
  isSelected?: boolean;
  isSpinning?: boolean;
  onClick?: () => void;
}

export default function TagChip({ tag, isSelected = false, isSpinning = false, onClick }: TagChipProps) {
  return (
    <motion.div
      className={`
        relative px-4 py-2 rounded-lg text-sm font-medium cursor-pointer
        transition-all duration-200 select-none
        ${isSpinning ? 'opacity-50 blur-[1px]' : ''}
        ${isSelected 
          ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-purple-500/30 border-2 border-amber-400' 
          : 'bg-slate-800/80 text-slate-200 border border-slate-600/50 hover:bg-slate-700/80 hover:border-slate-500'
        }
      `}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {tag.name}
      {isSelected && (
        <motion.span 
          className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
    </motion.div>
  );
}
