import { GeneratedPlot } from '../types';

const STORAGE_KEY = 'drama_roulette_saved';
const FAVORITES_KEY = 'drama_roulette_favorites';

// 保存生成的剧情到本地存储
export const savePlot = (plot: GeneratedPlot): void => {
  try {
    const existing = getSavedPlots();
    const updated = [plot, ...existing].slice(0, 50); // 最多保存50条
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save plot:', error);
  }
};

// 获取保存的剧情列表
export const getSavedPlots = (): GeneratedPlot[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to get saved plots:', error);
    return [];
  }
};

// 删除保存的剧情
export const deletePlot = (plotId: string): void => {
  try {
    const existing = getSavedPlots();
    const updated = existing.filter(p => p.id !== plotId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to delete plot:', error);
  }
};

// 清除所有保存的剧情
export const clearAllPlots = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear plots:', error);
  }
};

// 收藏剧情
export const favoritePlot = (plotId: string): void => {
  try {
    const favorites = getFavorites();
    if (!favorites.includes(plotId)) {
      favorites.push(plotId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Failed to favorite plot:', error);
  }
};

// 取消收藏
export const unfavoritePlot = (plotId: string): void => {
  try {
    const favorites = getFavorites();
    const updated = favorites.filter(id => id !== plotId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to unfavorite plot:', error);
  }
};

// 获取收藏列表
export const getFavorites = (): string[] => {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to get favorites:', error);
    return [];
  }
};

// 检查是否已收藏
export const isFavorited = (plotId: string): boolean => {
  return getFavorites().includes(plotId);
};

// 复制文本到剪贴板
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};
