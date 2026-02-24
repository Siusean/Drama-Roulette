'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dimensions } from '../../data/tags';
import { Tag, SelectedTags, LockedState, GeneratedPlot } from '../../types';
import { generatePlot, isAllSelected } from '../../utils/generator';
import WheelColumn from './WheelColumn';
import ControlPanel from './ControlPanel';
import ResultTicket from '../ResultTicket';

interface LotteryMachineProps {
  onGenerate?: (plot: GeneratedPlot) => void;
}

export default function LotteryMachine({ onGenerate }: LotteryMachineProps) {
  // State for selected tags
  const [selectedTags, setSelectedTags] = useState<SelectedTags>({});
  const [lockedState, setLockedState] = useState<LockedState>({});
  const [isSpinning, setIsSpinning] = useState(false);
  const [generatedPlot, setGeneratedPlot] = useState<GeneratedPlot | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Handle tag selection from a wheel
  const handleSelect = useCallback((dimensionId: number, tag: Tag) => {
    setSelectedTags(prev => ({
      ...prev,
      [dimensionId]: tag,
    }));
  }, []);

  // Handle lock toggle
  const handleToggleLock = useCallback((dimensionId: number) => {
    setLockedState(prev => ({
      ...prev,
      [dimensionId]: !prev[dimensionId],
    }));
  }, []);

  // Spin all wheels
  const handleSpinAll = useCallback(() => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setShowResult(false);
    
    // Determine which dimensions need spinning
    const dimensionsToSpin = dimensions.filter(d => !lockedState[d.id]);
    
    if (dimensionsToSpin.length === 0) {
      setIsSpinning(false);
      return;
    }

    // Stagger the spinning - each wheel stops at a different time
    dimensionsToSpin.forEach((dim, index) => {
      const delay = index * 400; // 400ms stagger between each wheel
      
      setTimeout(() => {
        const randomTag = dim.tags[Math.floor(Math.random() * dim.tags.length)];
        handleSelect(dim.id, randomTag);
        
        // If this is the last wheel, stop spinning
        if (index === dimensionsToSpin.length - 1) {
          setTimeout(() => {
            setIsSpinning(false);
          }, 500);
        }
      }, delay);
    });
  }, [isSpinning, lockedState, handleSelect]);

  // Generate plot from selected tags
  const handleGenerate = useCallback(() => {
    if (!isAllSelected(selectedTags, dimensions.length)) return;
    
    const plot = generatePlot(selectedTags);
    setGeneratedPlot(plot);
    setShowResult(true);
    
    if (onGenerate) {
      onGenerate(plot);
    }
  }, [selectedTags, onGenerate]);

  // Count locked wheels
  const lockedCount = Object.values(lockedState).filter(Boolean).length;
  const allSelected = isAllSelected(selectedTags, dimensions.length);

  // Scroll to result when shown
  useEffect(() => {
    if (showResult) {
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 500);
    }
  }, [showResult]);

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-amber-400 bg-clip-text text-transparent mb-2">
          🎬 剧情盲盒
        </h1>
        <p className="text-slate-400 text-sm">
          转动命运的轮盘，生成你的专属短剧剧情
        </p>
      </motion.div>

      {/* Lottery Machine */}
      <motion.div 
        className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl border border-slate-700/50"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Wheels Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6 justify-items-center">
          {dimensions.map((dimension, index) => (
            <motion.div
              key={dimension.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <WheelColumn
                dimension={dimension}
                selectedTag={selectedTags[dimension.id] || null}
                isSpinning={isSpinning && !lockedState[dimension.id]}
                isLocked={lockedState[dimension.id] || false}
                onSpin={() => {}}
                onSelect={(tag) => handleSelect(dimension.id, tag)}
                onToggleLock={() => handleToggleLock(dimension.id)}
                spinDuration={1500}
              />
            </motion.div>
          ))}
        </div>

        {/* Control Panel */}
        <ControlPanel
          onSpinAll={handleSpinAll}
          onGenerate={handleGenerate}
          isSpinning={isSpinning}
          allSelected={allSelected}
          lockedCount={lockedCount}
        />
      </motion.div>

      {/* Result Section */}
      <AnimatePresence>
        {showResult && generatedPlot && (
          <motion.div
            id="result-section"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 20 }}
            className="mt-8"
          >
            <ResultTicket 
              plot={generatedPlot} 
              onRegenerate={handleGenerate}
              onClose={() => setShowResult(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
