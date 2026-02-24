'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dimension, Tag } from '../../types';
import TagChip from './TagChip';

interface WheelColumnProps {
  dimension: Dimension;
  selectedTag: Tag | null;
  isSpinning: boolean;
  isLocked: boolean;
  onSpin: () => void;
  onSelect: (tag: Tag) => void;
  onToggleLock: () => void;
  spinDuration?: number;
}

export default function WheelColumn({
  dimension,
  selectedTag,
  isSpinning,
  isLocked,
  onSpin,
  onSelect,
  onToggleLock,
  spinDuration = 2000,
}: WheelColumnProps) {
  const [displayTags, setDisplayTags] = useState<Tag[]>(dimension.tags);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCurrentlySpinning, setIsCurrentlySpinning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize with a random tag
  useEffect(() => {
    if (!selectedTag && dimension.tags.length > 0) {
      const randomIndex = Math.floor(Math.random() * dimension.tags.length);
      setCurrentIndex(randomIndex);
      onSelect(dimension.tags[randomIndex]);
    }
  }, []);

  // Handle spinning
  useEffect(() => {
    if (isSpinning && !isLocked) {
      setIsCurrentlySpinning(true);
      
      // Fast spinning interval
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % dimension.tags.length);
      }, 80);

      // Stop after spinDuration
      setTimeout(() => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        
        // Final random selection
        const finalIndex = Math.floor(Math.random() * dimension.tags.length);
        setCurrentIndex(finalIndex);
        onSelect(dimension.tags[finalIndex]);
        
        setTimeout(() => {
          setIsCurrentlySpinning(false);
        }, 300);
      }, spinDuration);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isSpinning, isLocked, dimension.tags, spinDuration, onSelect]);

  // Get visible tags for display (current + next few)
  const getVisibleTags = () => {
    const tags: Tag[] = [];
    for (let i = -1; i <= 2; i++) {
      const index = (currentIndex + i + dimension.tags.length) % dimension.tags.length;
      tags.push(dimension.tags[index]);
    }
    return tags;
  };

  const visibleTags = getVisibleTags();

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Dimension Header */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-lg">{dimension.icon}</span>
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          {dimension.name}
        </h3>
      </div>

      {/* Wheel Container */}
      <div className="relative w-full max-w-[140px]">
        {/* Top Fade */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-slate-900 to-transparent z-10 rounded-t-lg" />
        
        {/* Wheel Window */}
        <motion.div 
          className={`
            relative h-[160px] overflow-hidden rounded-xl border-2 transition-all duration-300
            ${isLocked 
              ? 'border-amber-500 shadow-lg shadow-amber-500/20' 
              : isCurrentlySpinning 
                ? 'border-violet-500 shadow-lg shadow-violet-500/30'
                : 'border-slate-700 bg-slate-900/50'
            }
          `}
        >
          {/* Highlight Frame */}
          <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-purple-500/5 pointer-events-none" />
          
          {/* Center Highlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-12 bg-gradient-to-r from-violet-600/20 via-purple-600/30 to-violet-600/20 rounded-lg border border-violet-500/30 z-5" />

          {/* Tags Display */}
          <div className="relative flex flex-col items-center justify-center h-full py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="flex flex-col gap-1 items-center"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {visibleTags.map((tag, i) => (
                  <div
                    key={`${tag.id}-${i}`}
                    className={`
                      transition-all duration-150
                      ${i === 1 ? 'scale-110 z-10' : 'scale-90 opacity-60'}
                    `}
                  >
                    <TagChip 
                      tag={tag} 
                      isSelected={i === 1 && !isCurrentlySpinning}
                      isSpinning={isCurrentlySpinning}
                    />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-900 to-transparent z-10 rounded-b-lg" />
      </div>

      {/* Lock Button */}
      <motion.button
        className={`
          mt-2 px-3 py-1.5 rounded-full text-xs font-medium
          flex items-center gap-1.5 transition-all
          ${isLocked 
            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/50' 
            : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:bg-slate-700/50'
          }
        `}
        onClick={onToggleLock}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isLocked ? (
          <>
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            已锁定
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
            </svg>
            锁定
          </>
        )}
      </motion.button>
    </div>
  );
}
