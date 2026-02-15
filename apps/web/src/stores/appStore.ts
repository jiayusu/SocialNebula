/**
 * 社交星云 - 全局状态管理
 */

import { create } from 'zustand';
import type { 
  UserProfile, 
  FieldCoordinates, 
  EmotionComplex, 
  Infon, 
  Bubble,
  StrataLayer 
} from '@social-nebula/core';
import { DEFAULT_FIELD_STATE, BaseEmotion } from '@social-nebula/core';

interface AppState {
  // 用户信息
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;

  // 当前场域坐标
  currentField: FieldCoordinates;
  setCurrentField: (field: Partial<FieldCoordinates>) => void;

  // 当前情绪
  currentEmotion: EmotionComplex;
  setCurrentEmotion: (emotion: EmotionComplex) => void;

  // 信息粒子
  infons: Infon[];
  addInfon: (infon: Infon) => void;
  setInfons: (infons: Infon[]) => void;

  // 语境泡
  bubbles: Bubble[];
  addBubble: (bubble: Bubble) => void;
  setBubbles: (bubbles: Bubble[]) => void;

  // 地质层
  strataLayers: StrataLayer[];
  setStrataLayers: (layers: StrataLayer[]) => void;

  // 视图模式
  viewMode: 'nebula' | 'terrain' | 'strata' | 'bubbles';
  setViewMode: (mode: 'nebula' | 'terrain' | 'strata' | 'bubbles') => void;

  // 导航深度 (地质层)
  navigationDepth: number;
  setNavigationDepth: (depth: number) => void;

  // 选中的信息粒子
  selectedInfon: Infon | null;
  setSelectedInfon: (infon: Infon | null) => void;

  // 是否显示深度视图
  isDeepView: boolean;
  setIsDeepView: (isDeep: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),

  currentField: DEFAULT_FIELD_STATE,
  setCurrentField: (field) => set((state) => ({
    currentField: { ...state.currentField, ...field }
  })),

  currentEmotion: {
    primary: BaseEmotion.Neutral,
    intensity: 0.5,
    purity: 0.8,
  },
  setCurrentEmotion: (emotion) => set({ currentEmotion: emotion }),

  infons: [],
  addInfon: (infon) => set((state) => ({
    infons: [infon, ...state.infons]
  })),
  setInfons: (infons) => set({ infons }),

  bubbles: [],
  addBubble: (bubble) => set((state) => ({
    bubbles: [bubble, ...state.bubbles]
  })),
  setBubbles: (bubbles) => set({ bubbles }),

  strataLayers: [],
  setStrataLayers: (layers) => set({ strataLayers: layers }),

  viewMode: 'nebula',
  setViewMode: (mode) => set({ viewMode: mode }),

  navigationDepth: 0,
  setNavigationDepth: (depth) => set({ navigationDepth: depth }),

  selectedInfon: null,
  setSelectedInfon: (infon) => set({ selectedInfon: infon }),

  isDeepView: false,
  setIsDeepView: (isDeep) => set({ isDeepView: isDeep }),
}));
