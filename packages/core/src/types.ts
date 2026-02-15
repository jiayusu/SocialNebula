/**
 * 社交星云 - 核心类型定义
 * 
 * 基于语境场域理论的社交操作系统核心类型系统
 */

// ============================================
// 基础类型
// ============================================

/** 唯一标识符 */
export type UUID = string;

/** 时间戳 */
export type Timestamp = number;

/** 向量坐标 (高维空间) */
export type Vector = number[];

/** 引力强度 (0-1浮点) */
export type Gravity = number;

/** 社交距离 (0-100) */
export type SocialDistance = number;

// ============================================
// 情绪与语境类型
// ============================================

/** 基础情绪类型 */
export enum BaseEmotion {
  Joy = 'joy',           // 喜悦
  Sadness = 'sadness',   // 悲伤
  Anger = 'anger',       // 愤怒
  Fear = 'fear',         // 恐惧
  Surprise = 'surprise', // 惊讶
  Disgust = 'disgust',   // 厌恶
  Neutral = 'neutral',   // 中性
  Anxiety = 'anxiety',   // 焦虑
  Excitement = 'excitement', // 兴奋
  Resonance = 'resonance',   // 共鸣
}

/** 情绪复合体 - 允许情绪混合 */
export interface EmotionComplex {
  /** 主导情绪 */
  primary: BaseEmotion;
  /** 情绪强度 (0-1) */
  intensity: number;
  /** 次要情绪混合 */
  secondary?: {
    emotion: BaseEmotion;
    weight: number;
  }[];
  /** 情绪纯度 (混合程度) */
  purity: number;
}

/** 场域维度坐标 */
export interface FieldCoordinates {
  /** 亲密度维度 */
  intimacy: number;      // 0-1
  /** 职业维度 */
  professional: number;  // 0-1
  /** 兴趣维度 */
  interest: number;      // 0-1
  /** 地域维度 */
  geographic: number;    // 0-1
  /** 时间维度 */
  temporal: number;      // 0-1
  /** 情绪共鸣维度 */
  emotionalResonance: number; // 0-1
  /** 话题深度维度 */
  depth: number;         // 0-1
}

/** 完整场域状态 */
export interface FieldState {
  coordinates: FieldCoordinates;
  /** 当前活跃维度 */
  activeDimensions: (keyof FieldCoordinates)[];
  /** 场域动态变化率 */
  volatility: number;
}

// ============================================
// 核心概念：信息粒子 (Infon)
// ============================================

/** 信息粒子元语境 */
export interface InfonMetadata {
  /** 创建时间 */
  createdAt: Timestamp;
  /** 情绪状态 */
  emotion: EmotionComplex;
  /** 生物状态 (可选) */
  bioState?: {
    heartRate?: number;
    sleepQuality?: number;
    activityLevel?: number;
  };
  /** 环境状态 */
  ambient?: {
    location?: string;
    weather?: string;
    timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night';
    noiseLevel?: number;
  };
  /** 创建时的场域坐标 */
  fieldAtCreation: FieldCoordinates;
  /** 向量嵌入 */
  embedding?: Vector;
}

/** 信息粒子内容类型 */
export type InfonContent =
  | { type: 'text'; content: string }
  | { type: 'image'; url: string; alt?: string }
  | { type: 'audio'; url: string; duration: number }
  | { type: 'video'; url: string; duration: number; thumbnail?: string }
  | { type: 'location'; lat: number; lng: number; name?: string }
  | { type: 'mixed'; items: InfonContent[] };

/** 信息粒子 - 最小社交单位 */
export interface Infon {
  id: UUID;
  /** 创建者 */
  authorId: UUID;
  /** 内容 */
  content: InfonContent;
  /** 元语境 */
  metadata: InfonMetadata;
  /** 引力强度 (动态计算) */
  gravity: Gravity;
  /** 关联标签 */
  gravityWell: string[];
  /** 可见性场域范围 */
  visibility: FieldCoordinates;
}

// ============================================
// 核心概念：场域 (Field)
// ============================================

/** 场域配置 */
export interface FieldConfig {
  /** 维度数量 (默认50+) */
  dimensions: number;
  /** 维度定义 */
  dimensionLabels: string[];
  /** 引力计算算法 */
  gravityAlgorithm: 'cosine' | 'euclidean' | 'custom';
  /** 衰减系数 */
  decayFactor: number;
}

/** 场域中的位置 */
export interface FieldPosition {
  id: UUID;
  userId: UUID;
  coordinates: Vector;
  timestamp: Timestamp;
  confidence: number;
}

// ============================================
// 核心概念：地质层 (Strata)
// ============================================

/** 地质层类型 */
export enum StrataType {
  Surface = 'surface',       // 表层 (0-7天)
  Weathered = 'weathered',   // 风化层 (1-12月)
  Mineral = 'mineral',       // 矿脉层 (1-10年)
  Fossil = 'fossil',         // 化石层 (10年+)
}

/** 地质层属性 */
export interface StrataLayer {
  type: StrataType;
  /** 时间范围 */
  timeRange: {
    start: Timestamp;
    end: Timestamp;
  };
  /** 包含的信息粒子 */
  infons: UUID[];
  /** 视觉纹理类型 */
  texture: 'magma' | 'rock' | 'crystal' | 'fossil';
  /** 温度/活跃度 */
  temperature: number;
  /** 密度 (内容聚合度) */
  density: number;
  /** 关键节点 */
  keyNodes: UUID[];
}

/** 地质视图状态 */
export interface GeologyView {
  /** 当前视角深度 */
  currentDepth: number;
  /** 可见层 */
  visibleLayers: StrataLayer[];
  /** 隆起的内容 */
  protrusions: UUID[];
  /** 当前语境匹配度 */
  contextMatch: number;
}

// ============================================
// 核心概念：语境泡 (Bubble)
// ============================================

/** 语境泡生命周期状态 */
export enum BubbleState {
  Active = 'active',       // 活跃期
  Dormant = 'dormant',     // 冬眠期
  Amber = 'amber',         // 琥珀态 (只读)
  Resurrected = 'resurrected', // 复活态
}

/** 语境泡 */
export interface Bubble {
  id: UUID;
  /** 触发关键词/主题 */
  keywords: string[];
  /** 语义中心 */
  semanticCenter: Vector;
  /** 参与者 */
  participants: UUID[];
  /** 聚合的内容 */
  infons: UUID[];
  /** 状态 */
  state: BubbleState;
  /** 热度 (0-1) */
  heat: number;
  /** 创建时间 */
  createdAt: Timestamp;
  /** 最后活跃 */
  lastActive: Timestamp;
  /** 生命周期配置 */
  lifecycle: {
    /** 自动冬眠阈值 */
    dormancyThreshold: number;
    /** 琥珀化时间 */
    amberTime: Timestamp;
  };
  /** 与其他Bubble的引力连接 */
  connections: {
    bubbleId: UUID;
    gravity: Gravity;
    type: 'parent' | 'child' | 'sibling';
  }[];
}

// ============================================
// 核心概念：暗物质 (Dark Matter)
// ============================================

/** 暗物质类型 */
export enum DarkMatterType {
  Dwell = 'dwell',         // 停留
  Scroll = 'scroll',       // 滚动速度
  Interrupt = 'interrupt', // 输入中断
  Proximity = 'proximity', // 位置接近
  Pattern = 'pattern',     // 行为模式
}

/** 暗物质数据 (本地计算) */
export interface DarkMatter {
  id: UUID;
  /** 观测者 */
  observerId: UUID;
  /** 被观测对象 */
  subjectId: UUID;
  /** 类型 */
  type: DarkMatterType;
  /** 强度 */
  intensity: number;
  /** 时间戳 */
  timestamp: Timestamp;
  /** 累积值 */
  accumulation: number;
  /** 噪声 (差分隐私) */
  noise: number;
}

/** 引力井 (暗物质累积结果) */
export interface GravityWell {
  userId: UUID;
  /** 总累积强度 */
  totalGravity: number;
  /** 来源分布 */
  sources: {
    type: DarkMatterType;
    contribution: number;
  }[];
  /** 最后更新 */
  lastUpdate: Timestamp;
  /** 是否超过阈值 */
  isCritical: boolean;
}

/** 黑洞区域 (隐私设置) */
export interface BlackHoleZone {
  id: UUID;
  userId: UUID;
  /** 保护的内容 */
  protectedContent: UUID[];
  /** 保护的关系 */
  protectedRelations: UUID[];
  /** 完全不产生暗物质 */
  noDarkMatter: boolean;
}

// ============================================
// 核心概念：关系透镜
// ============================================

/** 透镜维度 */
export enum LensDimension {
  Professional = 'professional',
  Intimate = 'intimate',
  Interest = 'interest',
  Geographic = 'geographic',
  Temporal = 'temporal',
}

/** 透镜配置 */
export interface LensConfig {
  /** 维度 */
  dimension: LensDimension;
  /** 权重 */
  weight: number;
  /** 自定义滤镜 */
  filter?: {
    keywords?: string[];
    timeRange?: { start: Timestamp; end: Timestamp };
    emotionFilter?: BaseEmotion[];
  };
}

/** 关系状态 */
export interface RelationState {
  userId: UUID;
  targetId: UUID;
  /** 距离滑杆值 (0-100) */
  distance: SocialDistance;
  /** 场域坐标 */
  fieldPosition: FieldCoordinates;
  /** 互动历史引力 */
  gravityHistory: {
    timestamp: Timestamp;
    gravity: Gravity;
  }[];
  /** 标签 */
  tags: string[];
}

/** 内容折射结果 */
export interface RefractedContent {
  originalInfon: Infon;
  /** 该透镜下的相关历史内容 */
  relatedContent: Infon[];
  /** 情绪色彩 */
  emotionalTint: EmotionComplex;
  /** 可见度 (基于距离) */
  visibility: number;
  /** 摘要级别 (0=完整, 1=摘要, 2=仅标题) */
  abstractionLevel: number;
}

// ============================================
// 用户与身份
// ============================================

/** 用户档案 */
export interface UserProfile {
  id: UUID;
  /** 显示名称 */
  displayName: string;
  /** 头像 */
  avatar?: string;
  /** 当前场域坐标 */
  currentField: FieldCoordinates;
  /** 人生阶段标签 */
  lifeStage: string[];
  /** 引力井配置 */
  gravityConfig: {
    /** 暗物质敏感度 */
    darkMatterSensitivity: number;
    /** 临界提醒阈值 */
    criticalThreshold: number;
  };
  /** 隐私设置 */
  privacy: {
    /** 黑洞区域 */
    blackHoles: BlackHoleZone[];
    /** 默认社交距离 */
    defaultDistance: SocialDistance;
  };
}

/** 用户状态 */
export interface UserState {
  userId: UUID;
  /** 在线状态 */
  isOnline: boolean;
  /** 当前情绪 */
  currentEmotion: EmotionComplex;
  /** 当前场域位置 */
  fieldPosition: FieldCoordinates;
  /** 活跃Bubble */
  activeBubbles: UUID[];
  /** 最后活跃 */
  lastActive: Timestamp;
}

// ============================================
// 情绪地形系统
// ============================================

/** 地形顶点 */
export interface TerrainVertex {
  x: number;
  y: number;
  z: number;
  /** 情绪值 */
  emotion: EmotionComplex;
  /** 互动强度 */
  interactionStrength: number;
}

/** 情绪地形 */
export interface EmotionalTerrain {
  infonId: UUID;
  /** 顶点网格 */
  vertices: TerrainVertex[][];
  /** 颜色映射 */
  colorMap: {
    anxiety: [number, number, number];    // 蓝色 RGB
    excitement: [number, number, number]; // 橙色 RGB
    resonance: [number, number, number];  // 紫色 RGB
  };
  /** 最高海拔 */
  maxElevation: number;
  /** 共鸣区域 */
  resonanceZones: {
    center: [number, number];
    radius: number;
    strength: number;
  }[];
  /** 与你历史地形的相似度 */
  personalSimilarity: number;
}

// ============================================
// 系统事件
// ============================================

/** 系统事件类型 */
export type NebulaEvent =
  | { type: 'infon_created'; infon: Infon }
  | { type: 'infon_interacted'; infonId: UUID; userId: UUID; interaction: string }
  | { type: 'bubble_formed'; bubble: Bubble }
  | { type: 'bubble_state_changed'; bubbleId: UUID; from: BubbleState; to: BubbleState }
  | { type: 'gravity_changed'; userId: UUID; targetId: UUID; newGravity: Gravity }
  | { type: 'resonance_detected'; infonId: UUID; similarity: number }
  | { type: 'dark_matter_critical'; observerId: UUID; subjectId: UUID; gravity: number }
  | { type: 'strata_protrusion'; layer: StrataType; infonIds: UUID[] };

// ============================================
// API 类型
// ============================================

/** 创建信息粒子请求 */
export interface CreateInfonRequest {
  content: InfonContent;
  emotion: EmotionComplex;
  visibility: FieldCoordinates;
  gravityWell: string[];
}

/** 更新社交距离请求 */
export interface UpdateDistanceRequest {
  targetId: UUID;
  newDistance: SocialDistance;
}

/** 语境导航请求 */
export interface ContextNavigationRequest {
  /** 自然语言描述 */
  query: string;
  /** 期望的情绪 */
  targetEmotion?: EmotionComplex;
  /** 时间范围 */
  timeRange?: { start: Timestamp; end: Timestamp };
}

/** 导航结果 */
export interface NavigationResult {
  /** 匹配的信息粒子 */
  infons: Infon[];
  /** 匹配度分数 */
  matchScores: number[];
  /** 导航路径 (地层深度) */
  navigationPath: StrataType[];
}
