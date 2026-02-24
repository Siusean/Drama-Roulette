'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LotteryMachine from './components/LotteryMachine';
import NameGenerator from './components/NameGenerator';
import { GeneratedPlot } from './types';
import { CPNames } from './components/NameGenerator';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'plot' | 'name'>('plot');
  const [savedPlots, setSavedPlots] = useState<GeneratedPlot[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  // Handle when a plot is generated
  const handleGeneratePlot = (plot: GeneratedPlot) => {
    console.log('Plot generated:', plot.id);
  };

  // Handle when names are generated
  const handleGenerateName = (names: CPNames) => {
    console.log('Names generated:', names);
  };

  // Load saved plots
  const loadSavedPlots = () => {
    if (typeof window !== 'undefined') {
      const { getSavedPlots } = require('./utils/storage');
      setSavedPlots(getSavedPlots());
    }
  };

  // Load saved plots on mount and when drawer opens
  useEffect(() => {
    loadSavedPlots();
  }, [showSaved]);

  // Handle show saved
  const handleShowSaved = () => {
    loadSavedPlots();
    setShowSaved(!showSaved);
  };

  // Delete a saved plot
  const handleDeletePlot = (plotId: string) => {
    const { deletePlot } = require('./utils/storage');
    deletePlot(plotId);
    loadSavedPlots();
  };

  // Get saved count safely
  const getSavedCount = () => {
    if (typeof window !== 'undefined') {
      const { getSavedPlots } = require('./utils/storage');
      return getSavedPlots().length;
    }
    return 0;
  };

  return (
    <div className="min-h-screen">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 py-6 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo/Brand */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-amber-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-2xl">🎲</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">短剧剧情盲盒摇摇乐</h1>
              <p className="text-xs text-slate-400">Drama Roulette</p>
            </div>
          </motion.div>

          {/* Saved Button */}
          <motion.button
            className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 rounded-full text-sm text-slate-300 transition-colors"
            onClick={handleShowSaved}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            灵感库
            {savedPlots.length > 0 && (
              <span className="bg-violet-600 text-white text-xs px-2 py-0.5 rounded-full">
                {savedPlots.length}
              </span>
            )}
          </motion.button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="relative z-10 px-4 mb-6">
        <div className="max-w-6xl mx-auto flex justify-center">
          <div className="inline-flex bg-slate-800/50 rounded-full p-1 border border-slate-700">
            <button
              className={`
                px-6 py-2 rounded-full text-sm font-medium transition-all
                ${activeTab === 'plot' 
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white'
                }
              `}
              onClick={() => setActiveTab('plot')}
            >
              🎬 剧情抽奖
            </button>
            <button
              className={`
                px-6 py-2 rounded-full text-sm font-medium transition-all
                ${activeTab === 'name' 
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white'
                }
              `}
              onClick={() => setActiveTab('name')}
            >
              👫 名字盲盒
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 px-4 pb-12">
        {activeTab === 'plot' ? (
          <LotteryMachine onGenerate={handleGeneratePlot} />
        ) : (
          <NameGenerator onGenerate={handleGenerateName} />
        )}
      </main>

      {/* Saved Plots Drawer */}
      {showSaved && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSaved(false)}
          />
          
          {/* Drawer */}
          <motion.div
            className="relative w-full max-w-2xl max-h-[80vh] bg-slate-900 rounded-t-3xl overflow-hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
          >
            {/* Handle */}
            <div className="flex justify-center py-4">
              <div className="w-12 h-1.5 bg-slate-700 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 pb-4 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white">灵感库</h2>
              <button 
                className="text-slate-400 hover:text-white"
                onClick={() => setShowSaved(false)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {savedPlots.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-4">📝</div>
                  <p className="text-slate-400">暂无保存的灵感</p>
                  <p className="text-slate-500 text-sm mt-2">生成剧情后可保存到这里</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedPlots.map((plot) => (
                    <div 
                      key={plot.id}
                      className="bg-slate-800/50 rounded-lg p-4 border border-slate-700"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-white">
                            {plot.selectedTags[1]?.name} · {plot.selectedTags[2]?.name}
                          </h3>
                          <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                            {plot.hook}
                          </p>
                          <p className="text-xs text-slate-500 mt-2">
                            {new Date(plot.createdAt).toLocaleDateString('zh-CN')}
                          </p>
                        </div>
                        <button
                          className="text-slate-400 hover:text-red-400"
                          onClick={() => handleDeletePlot(plot.id)}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-slate-500 text-sm">
        <p>🎬 短剧剧情盲盒摇摇乐 | 让创意无限滚动</p>
      </footer>
    </div>
  );
}
