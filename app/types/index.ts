// 标签类型定义

export interface Tag {
  id: string;
  name: string;
  dimensionId: number;
  heatScore?: number;
  trendScore?: number;
}

export interface Dimension {
  id: number;
  name: string;
  nameEn: string;
  tags: Tag[];
  icon?: string;
}

export interface SelectedTags {
  [dimensionId: number]: Tag;
}

export interface LockedState {
  [dimensionId: number]: boolean;
}

export interface SpinningState {
  [dimensionId: number]: boolean;
}

export interface GeneratedPlot {
  id: string;
  hook: string;
  characters: string;
  conflict1: string;
  conflict2: string;
  conflict3: string;
  ending: string;
  fullText: string;
  selectedTags: SelectedTags;
  createdAt: Date;
}

export interface PlotTemplate {
  hooks: string[];
  characterIntros: string[];
  conflict1s: string[];
  conflict2s: string[];
  conflict3s: string[];
  endings: string[];
}

export type SpinningMode = 'auto' | 'manual';

export type Theme = 'dark' | 'light';
