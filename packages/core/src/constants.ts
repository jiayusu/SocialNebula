/**
 * 社交星云 - 系统常量
 */

import type { FieldCoordinates } from './types';

// ============================================
// 场域配置
// ============================================

/** 默认场域维度数 */
export const DEFAULT_FIELD_DIMENSIONS = 50;

/** 场域维度标签 */
export const FIELD_DIMENSION_LABELS = [
  'intimacy',        // 亲密度
  'professional',    // 职业
  'interest',        // 兴趣
  'geographic',      // 地域
  'temporal',        // 时间
  'emotionalResonance', // 情绪共鸣
  'depth',           // 话题深度
  'energy',          // 能量水平
  'authenticity',    // 真实性
  'reciprocity',     // 互惠性
  // ... 更多维度
];

/** 默认场域配置 */
export const DEFAULT_FIELD_STATE: FieldCoordinates = {
  intimacy: 0.5,
  professional: 0.5,
  interest: 0.5,
  geographic: 0.5,
  temporal: 0.5,
  emotionalResonance: 0.5,
  depth: 0.5,
};

// ============================================
// 引力计算配置
// ============================================

/** 引力衰减半衰期 (毫秒) - 7天 */
export const GRAVITY_DECAY_HALFLIFE = 7 * 24 * 60 * 60 * 1000;

/** 引力计算权重 */
export const GRAVITY_WEIGHTS = {
  fieldMatch: 0.4,
  emotionMatch: 0.3,
  timeDecay: 0.2,
  baseGravity: 0.1,
};

// ============================================
// 社交距离配置
// ============================================

/** 社交距离阶段 */
export const SOCIAL_DISTANCE_STAGES = {
  CLOSE_FRIEND: { min: 0, max: 30, label: '密友', description: '高频率推送，细节完整' },
  ACQUAINTANCE: { min: 30, max: 70, label: '熟人', description: '摘要推送，延迟聚合' },
  WEAK_TIE: { min: 70, max: 100, label: '弱连接', description: '仅重大事件穿透，半透明显示' },
  DEEP_SPACE: { min: 100, max: Infinity, label: '深空', description: '保留历史但断开实时连接' },
};

// ============================================
// 地质层配置
// ============================================

/** 地质层时间边界 (毫秒) */
export const STRATA_TIME_BOUNDARIES = {
  SURFACE: 7 * 24 * 60 * 60 * 1000,      // 7天
  WEATHERED: 12 * 30 * 24 * 60 * 60 * 1000, // 12月
  MINERAL: 10 * 365 * 24 * 60 * 60 * 1000,  // 10年
};

/** 地质层视觉配置 */
export const STRATA_VISUALS = {
  SURFACE: {
    texture: 'magma',
    color: [255, 69, 0],      // 炽热红
    temperature: 100,
    opacity: 1.0,
  },
  WEATHERED: {
    texture: 'rock',
    color: [139, 125, 107],   // 岩石棕
    temperature: 60,
    opacity: 0.8,
  },
  MINERAL: {
    texture: 'crystal',
    color: [64, 224, 208],    // 青晶色
    temperature: 30,
    opacity: 0.6,
  },
  FOSSIL: {
    texture: 'fossil',
    color: [112, 128, 144],   // 化石灰
    temperature: 10,
    opacity: 0.4,
  },
};

// ============================================
// 语境泡配置
// ============================================

/** Bubble形成阈值 */
export const BUBBLE_FORMATION_THRESHOLD = {
  MIN_PARTICIPANTS: 3,
  TIME_WINDOW: 48 * 60 * 60 * 1000, // 48小时
  SEMANTIC_SIMILARITY: 0.85,
};

/** Bubble生命周期 */
export const BUBBLE_LIFECYCLE = {
  ACTIVE_THRESHOLD: 0.3,        // 热度低于此值进入冬眠
  AMBER_TIME: 7 * 24 * 60 * 60 * 1000, // 7天后琥珀化
  RESURRECTION_WINDOW: 30 * 24 * 60 * 60 * 1000, // 30天内可复活
};

// ============================================
// 暗物质配置
// ============================================

/** 暗物质类型权重 */
export const DARK_MATTER_WEIGHTS = {
  DWELL: 0.1,       // 每秒
  SCROLL: 0.05,     // 每像素
  INTERRUPT: 0.3,   // 每次
  PROXIMITY: 0.2,   // 每米/秒
  PATTERN: 0.5,     // 基础值
};

/** 差分隐私参数 */
export const DIFFERENTIAL_PRIVACY = {
  EPSILON: 1.0,
  DELTA: 1e-5,
};

/** 临界引力阈值 */
export const CRITICAL_GRAVITY_THRESHOLD = 10.0;

/** 连续关注天数阈值 */
export const CONTINUOUS_ATTENTION_DAYS = 7;

// ============================================
// 情绪地形配置
// ============================================

/** 地形分辨率 */
export const TERRAIN_RESOLUTION = 64;

/** 共鸣检测阈值 */
export const RESONANCE_THRESHOLD = 0.8;

/** 情绪颜色映射 */
export const EMOTION_COLOR_MAP = {
  ANXIETY: [100, 149, 237],     // 蓝色
  EXCITEMENT: [255, 165, 0],    // 橙色
  RESONANCE: [147, 112, 219],   // 紫色
  JOY: [255, 223, 0],           // 金色
  SADNESS: [70, 130, 180],      // 钢蓝
  ANGER: [220, 20, 60],         // 猩红
  FEAR: [128, 128, 128],        // 灰色
  SURPRISE: [255, 215, 0],      // 金色
  DISGUST: [128, 0, 128],       // 紫色
  NEUTRAL: [192, 192, 192],     // 银色
};

// ============================================
// API配置
// ============================================

/** 分页配置 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

/** WebSocket事件 */
export const WS_EVENTS = {
  INFON_CREATED: 'infon:created',
  INFON_INTERACTED: 'infon:interacted',
  BUBBLE_FORMED: 'bubble:formed',
  BUBBLE_STATE_CHANGED: 'bubble:state_changed',
  GRAVITY_CHANGED: 'gravity:changed',
  RESONANCE_DETECTED: 'resonance:detected',
  DARK_MATTER_CRITICAL: 'dark_matter:critical',
  STRATA_PROTRUSION: 'strata:protrusion',
};

// ============================================
// 用户体验配置
// ============================================

/** 首次启动引导步骤 */
export const ONBOARDING_STEPS = [
  {
    id: 'nebula_init',
    title: '星云初始化',
    description: '不导入通讯录，询问人生阶段',
  },
  {
    id: 'gravity_test',
    title: '引力测试',
    description: '展示5个不同情绪内容，滑动反应',
  },
  {
    id: 'memory_archaeology',
    title: '关系考古',
    description: '选择性授权历史数据',
  },
];

/** 每日气象图配置 */
export const WEATHER_MAP_CONFIG = {
  STORM_EYE: {
    label: '风暴眼',
    description: '需要立即处理的紧急连接',
    color: [255, 0, 0],
  },
  AURORA: {
    label: '极光带',
    description: '可能感兴趣的弱连接互动',
    color: [0, 255, 127],
  },
  CALM_ZONE: {
    label: '静风区',
    description: '可安全忽略的低优先级内容',
    color: [135, 206, 235],
  },
};
