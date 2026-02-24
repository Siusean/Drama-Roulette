'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GeneratedPlot } from '../../types';
import { savePlot, copyToClipboard, favoritePlot, isFavorited, unfavoritePlot } from '../../utils/storage';

interface ResultTicketProps {
  plot: GeneratedPlot;
  onRegenerate: () => void;
  onClose: () => void;
}

export default function ResultTicket({ plot, onRegenerate, onClose }: ResultTicketProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [favorited, setFavorited] = useState(isFavorited(plot.id));

  // Copy to clipboard
  const handleCopy = async () => {
    const success = await copyToClipboard(plot.fullText);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Save to local storage
  const handleSave = () => {
    savePlot(plot);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // Toggle favorite
  const handleFavorite = () => {
    if (favorited) {
      unfavoritePlot(plot.id);
    } else {
      favoritePlot(plot.id);
    }
    setFavorited(!favorited);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Ticket Container */}
      <motion.div
        className="relative w-full max-w-lg mx-auto"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15, delay: 0.1 }}
      >
        {/* Top Serrated Edge */}
        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-slate-800 to-transparent z-10" />
          
          {/* Paper Body */}
          <div className="bg-[#FFFEF2] rounded-lg shadow-2xl overflow-hidden">
            {/* Header Strip */}
            <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎬</span>
                  <span className="text-white font-bold text-lg">剧情梗概</span>
                </div>
                <div className="text-white/80 text-xs">
                  {new Date(plot.createdAt).toLocaleDateString('zh-CN')}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Genre & Plot */}
              <div className="text-center pb-4 border-b border-amber-200/50">
                <h3 className="text-xl font-bold text-slate-800">
                  {plot.selectedTags[1]?.name} · {plot.selectedTags[2]?.name}
                </h3>
              </div>

              {/* Hook */}
              <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
                <p className="text-sm font-medium text-amber-800 mb-1">🔥 钩子</p>
                <p className="text-slate-700">{plot.hook}</p>
              </div>

              {/* Characters */}
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">👤 人物</p>
                <p className="text-slate-700">{plot.characters}</p>
              </div>

              {/* Conflicts */}
              <div className="space-y-3">
                <div className="bg-violet-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-violet-600 mb-1">第一幕</p>
                  <p className="text-slate-700 text-sm">{plot.conflict1}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-purple-600 mb-1">第二幕</p>
                  <p className="text-slate-700 text-sm">{plot.conflict2}</p>
                </div>
                <div className="bg-fuchsia-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-fuchsia-600 mb-1">第三幕</p>
                  <p className="text-slate-700 text-sm">{plot.conflict3}</p>
                </div>
              </div>

              {/* Ending */}
              <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                <p className="text-sm font-medium text-green-800 mb-1">✨ 结局</p>
                <p className="text-slate-700">{plot.ending}</p>
              </div>

              {/* Tags Footer */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex flex-wrap gap-2 justify-center">
                  {Object.values(plot.selectedTags).map((tag) => (
                    <span 
                      key={tag.id}
                      className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Serrated Edge (visual) */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-slate-800 to-transparent z-10" />
        </div>

        {/* Shadow */}
        <div className="absolute inset-0 bg-black/20 -z-10 translate-y-4 blur-md" />
      </motion.div>

      {/* Action Buttons */}
      <motion.div 
        className="flex flex-wrap justify-center gap-3 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {/* Copy Button */}
        <motion.button
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-full text-sm font-medium transition-colors"
          onClick={handleCopy}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {copied ? (
            <>
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              已复制
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              复制文案
            </>
          )}
        </motion.button>

        {/* Save Button */}
        <motion.button
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-full text-sm font-medium transition-colors"
          onClick={handleSave}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {saved ? (
            <>
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              已保存
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              保存灵感
            </>
          )}
        </motion.button>

        {/* Favorite Button */}
        <motion.button
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            favorited 
              ? 'bg-pink-500/20 text-pink-400 border border-pink-500/50' 
              : 'bg-slate-700 hover:bg-slate-600 text-white'
          }`}
          onClick={handleFavorite}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg 
            className="w-4 h-4" 
            fill={favorited ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          {favorited ? '已收藏' : '收藏'}
        </motion.button>

        {/* Regenerate Button */}
        <motion.button
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full text-sm font-medium shadow-lg shadow-purple-500/25"
          onClick={onRegenerate}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          再来一张
        </motion.button>

        {/* Close Button */}
        <motion.button
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full text-sm font-medium"
          onClick={onClose}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          收起
        </motion.button>
      </motion.div>
    </div>
  );
}
