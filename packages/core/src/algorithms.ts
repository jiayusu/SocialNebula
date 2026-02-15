/**
 * 社交星云 - 核心算法
 * 
 * 引力计算、向量运算、情绪处理等核心算法
 */

import type {
  Vector,
  FieldCoordinates,
  EmotionComplex,
  Infon,
  Gravity,
  Timestamp,
  Bubble,
} from './types';
import { BaseEmotion, StrataType } from './types';

// ============================================
// 向量运算
// ============================================

/**
 * 计算余弦相似度
 */
export function cosineSimilarity(a: Vector, b: Vector): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have same dimension');
  }
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  
  if (normA === 0 || normB === 0) return 0;
  
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * 计算欧几里得距离
 */
export function euclideanDistance(a: Vector, b: Vector): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have same dimension');
  }
  
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.pow(a[i] - b[i], 2);
  }
  
  return Math.sqrt(sum);
}

/**
 * 将引力转换为距离
 * 高引力 = 短距离
 */
export function gravityToDistance(gravity: Gravity): number {
  return 1 - gravity;
}

/**
 * 场域坐标转向量
 */
export function fieldToVector(field: FieldCoordinates): Vector {
  return [
    field.intimacy,
    field.professional,
    field.interest,
    field.geographic,
    field.temporal,
    field.emotionalResonance,
    field.depth,
  ];
}

/**
 * 向量转场域坐标
 */
export function vectorToField(vector: Vector): FieldCoordinates {
  return {
    intimacy: vector[0] ?? 0,
    professional: vector[1] ?? 0,
    interest: vector[2] ?? 0,
    geographic: vector[3] ?? 0,
    temporal: vector[4] ?? 0,
    emotionalResonance: vector[5] ?? 0,
    depth: vector[6] ?? 0,
  };
}

// ============================================
// 引力计算
// ============================================

/**
 * 计算两个场域坐标间的引力
 * 基于语境相似度
 */
export function calculateGravity(
  source: FieldCoordinates,
  target: FieldCoordinates,
  algorithm: 'cosine' | 'euclidean' = 'cosine'
): Gravity {
  const sourceVec = fieldToVector(source);
  const targetVec = fieldToVector(target);
  
  if (algorithm === 'cosine') {
    return (cosineSimilarity(sourceVec, targetVec) + 1) / 2; // 归一化到0-1
  } else {
    const dist = euclideanDistance(sourceVec, targetVec);
    const maxDist = Math.sqrt(7); // 7维空间的最大距离
    return 1 - Math.min(dist / maxDist, 1);
  }
}

/**
 * 计算信息粒子的综合引力
 * 考虑内容、情绪、场域匹配
 */
export function calculateInfonGravity(
  infon: Infon,
  observerField: FieldCoordinates,
  observerEmotion: EmotionComplex
): Gravity {
  // 场域匹配度
  const fieldGravity = calculateGravity(infon.metadata.fieldAtCreation, observerField);
  
  // 情绪匹配度
  const emotionGravity = calculateEmotionSimilarity(infon.metadata.emotion, observerEmotion);
  
  // 时间衰减 (越新的内容引力越强)
  const age = Date.now() - infon.metadata.createdAt;
  const timeDecay = Math.exp(-age / (7 * 24 * 60 * 60 * 1000)); // 7天半衰期
  
  // 加权综合
  const totalGravity = (
    fieldGravity * 0.4 +
    emotionGravity * 0.3 +
    timeDecay * 0.2 +
    infon.gravity * 0.1
  );
  
  return Math.min(Math.max(totalGravity, 0), 1);
}

// ============================================
// 情绪计算
// ============================================

/**
 * 情绪相似度计算
 */
export function calculateEmotionSimilarity(
  a: EmotionComplex,
  b: EmotionComplex
): number {
  // 主导情绪匹配
  const primaryMatch = a.primary === b.primary ? 1 : 0;
  
  // 强度相似度
  const intensitySim = 1 - Math.abs(a.intensity - b.intensity);
  
  // 次要情绪匹配
  let secondaryMatch = 0;
  if (a.secondary && b.secondary) {
    const commonEmotions = a.secondary.filter(ae =>
      b.secondary!.some(be => be.emotion === ae.emotion)
    );
    secondaryMatch = commonEmotions.length / Math.max(a.secondary.length, b.secondary.length);
  }
  
  // 纯度相似度
  const puritySim = 1 - Math.abs(a.purity - b.purity);
  
  return primaryMatch * 0.5 + intensitySim * 0.2 + secondaryMatch * 0.2 + puritySim * 0.1;
}

/**
 * 复合情绪到颜色的映射
 * 用于地形渲染
 */
export function emotionToColor(emotion: EmotionComplex): [number, number, number] {
  const colorMap: Record<BaseEmotion, [number, number, number]> = {
    [BaseEmotion.Anxiety]: [100, 149, 237],      // 蓝色 - 焦虑
    [BaseEmotion.Excitement]: [255, 165, 0],     // 橙色 - 兴奋
    [BaseEmotion.Resonance]: [147, 112, 219],    // 紫色 - 共鸣
    [BaseEmotion.Joy]: [255, 223, 0],            // 金色 - 喜悦
    [BaseEmotion.Sadness]: [70, 130, 180],       // 钢蓝 - 悲伤
    [BaseEmotion.Anger]: [220, 20, 60],          // 猩红 - 愤怒
    [BaseEmotion.Fear]: [128, 128, 128],         // 灰色 - 恐惧
    [BaseEmotion.Surprise]: [255, 215, 0],       // 金色 - 惊讶
    [BaseEmotion.Disgust]: [128, 0, 128],        // 紫色 - 厌恶
    [BaseEmotion.Neutral]: [192, 192, 192],      // 银色 - 中性
  };
  
  let r = 0, g = 0, b = 0;
  let totalWeight = 0;
  
  // 主导情绪
  const primaryWeight = emotion.intensity * emotion.purity;
  const primaryColor = colorMap[emotion.primary];
  r += primaryColor[0] * primaryWeight;
  g += primaryColor[1] * primaryWeight;
  b += primaryColor[2] * primaryWeight;
  totalWeight += primaryWeight;
  
  // 次要情绪
  if (emotion.secondary) {
    const secondaryTotalWeight = 1 - emotion.purity;
    for (const sec of emotion.secondary) {
      const secColor = colorMap[sec.emotion];
      const weight = sec.weight * secondaryTotalWeight;
      r += secColor[0] * weight;
      g += secColor[1] * weight;
      b += secColor[2] * weight;
      totalWeight += weight;
    }
  }
  
  if (totalWeight === 0) return colorMap[BaseEmotion.Neutral];
  
  return [
    Math.round(r / totalWeight),
    Math.round(g / totalWeight),
    Math.round(b / totalWeight),
  ];
}

/**
 * 情绪到地形高度的映射
 * 情绪强度越高，地形越高
 */
export function emotionToElevation(emotion: EmotionComplex): number {
  // 基础高度基于情绪强度
  const baseHeight = emotion.intensity * 10;
  
  // 某些情绪增加额外高度
  const boostMap: Partial<Record<BaseEmotion, number>> = {
    [BaseEmotion.Excitement]: 3,
    [BaseEmotion.Joy]: 2,
    [BaseEmotion.Resonance]: 4,
    [BaseEmotion.Surprise]: 2,
  };
  
  const boost = boostMap[emotion.primary] ?? 0;
  
  // 纯度越高，地形越尖锐
  const purityFactor = emotion.purity;
  
  return baseHeight + boost * purityFactor;
}

// ============================================
// 地质层计算
// ============================================

/**
 * 根据时间戳确定地质层类型
 */
export function timestampToStrata(timestamp: Timestamp): StrataType {
  const age = Date.now() - timestamp;
  const day = 24 * 60 * 60 * 1000;
  const month = 30 * day;
  const year = 365 * day;
  
  if (age < 7 * day) return StrataType.Surface;
  if (age < 12 * month) return StrataType.Weathered;
  if (age < 10 * year) return StrataType.Mineral;
  return StrataType.Fossil;
}

/**
 * 计算层的温度 (活跃度)
 * 越新的层越"热"
 */
export function calculateStrataTemperature(layer: StrataType): number {
  const tempMap: Record<StrataType, number> = {
    [StrataType.Surface]: 100,    // 炽热岩浆
    [StrataType.Weathered]: 60,   // 温热岩石
    [StrataType.Mineral]: 30,     // 冷却晶体
    [StrataType.Fossil]: 10,      // 冰冷化石
  };
  return tempMap[layer];
}

/**
 * 地层共振检测
 * 当前语境与历史内容的相似度
 */
export function detectStrataResonance(
  currentField: FieldCoordinates,
  currentEmotion: EmotionComplex,
  historicalInfons: Infon[]
): { infonId: string; similarity: number }[] {
  return historicalInfons.map(infon => {
    const fieldSim = calculateGravity(currentField, infon.metadata.fieldAtCreation);
    const emotionSim = calculateEmotionSimilarity(currentEmotion, infon.metadata.emotion);
    const similarity = fieldSim * 0.6 + emotionSim * 0.4;
    
    return {
      infonId: infon.id,
      similarity,
    };
  }).filter(r => r.similarity > 0.8) // 只返回高相似度
    .sort((a, b) => b.similarity - a.similarity);
}

// ============================================
// 语境泡算法
// ============================================

/**
 * 语义相似度阈值
 */
const SEMANTIC_SIMILARITY_THRESHOLD = 0.85;

/**
 * 检测是否应该形成新Bubble
 */
export function shouldFormBubble(
  recentInfons: Infon[],
  keyword: string,
  timeWindow: number = 48 * 60 * 60 * 1000 // 48小时
): boolean {
  const now = Date.now();
  const relevantInfons = recentInfons.filter(infon =>
    now - infon.metadata.createdAt < timeWindow &&
    (infon.content.type === 'text' && 
     infon.content.content.toLowerCase().includes(keyword.toLowerCase()))
  );
  
  // 需要3+人提及
  const uniqueAuthors = new Set(relevantInfons.map(i => i.authorId));
  return uniqueAuthors.size >= 3;
}

/**
 * 计算Bubble热度
 * 基于活跃度、参与人数、内容数量
 */
export function calculateBubbleHeat(bubble: Bubble): number {
  const now = Date.now();
  const age = now - bubble.createdAt;
  const hour = 60 * 60 * 1000;
  
  // 时间衰减因子
  const timeFactor = Math.exp(-age / (24 * hour));
  
  // 最近活跃度
  const lastActiveAge = now - bubble.lastActive;
  const recentActivityFactor = Math.exp(-lastActiveAge / hour);
  
  // 参与人数因子
  const participantFactor = Math.min(bubble.participants.length / 10, 1);
  
  // 内容数量因子
  const contentFactor = Math.min(bubble.infons.length / 50, 1);
  
  return (
    timeFactor * 0.3 +
    recentActivityFactor * 0.3 +
    participantFactor * 0.2 +
    contentFactor * 0.2
  );
}

/**
 * 检测Bubble间的潜在连接
 */
export function detectBubbleConnections(
  bubbleA: Bubble,
  bubbleB: Bubble
): Gravity | null {
  if (!bubbleA.semanticCenter || !bubbleB.semanticCenter) return null;
  
  const gravity = cosineSimilarity(
    bubbleA.semanticCenter,
    bubbleB.semanticCenter
  );
  
  return gravity > SEMANTIC_SIMILARITY_THRESHOLD ? (gravity + 1) / 2 : null;
}

// ============================================
// 暗物质算法 (隐私保护)
// ============================================

/**
 * 差分隐私噪声生成
 */
export function generateDifferentialPrivacyNoise(epsilon: number = 1.0): number {
  // 拉普拉斯机制
  const u = Math.random() - 0.5;
  return -Math.sign(u) * Math.log(1 - 2 * Math.abs(u)) / epsilon;
}

/**
 * 暗物质累积计算
 * 在本地设备上进行
 */
export function calculateDarkMatterAccumulation(
  observations: { type: string; duration: number; intensity: number }[]
): number {
  let accumulation = 0;
  
  for (const obs of observations) {
    // 根据类型和时间计算贡献
    const typeWeights: Record<string, number> = {
      'dwell': 0.1,      // 每秒
      'scroll': 0.05,    // 每像素
      'interrupt': 0.3,  // 每次
      'proximity': 0.2,  // 每米/秒
      'pattern': 0.5,    // 基础值
    };
    
    const weight = typeWeights[obs.type] ?? 0.1;
    accumulation += obs.duration * weight * obs.intensity;
  }
  
  // 添加差分隐私噪声
  const noise = generateDifferentialPrivacyNoise();
  return Math.max(0, accumulation + noise);
}

/**
 * 检查是否超过临界阈值
 */
export function isCriticalGravity(
  accumulation: number,
  threshold: number
): boolean {
  // 添加随机性防止精确追踪
  const randomizedThreshold = threshold * (0.9 + Math.random() * 0.2);
  return accumulation > randomizedThreshold;
}

// ============================================
// 关系透镜算法
// ============================================

/**
 * 根据社交距离计算内容抽象级别
 * 0 = 完整内容
 * 1 = 摘要
 * 2 = 仅标题/标签
 */
export function distanceToAbstractionLevel(distance: number): number {
  if (distance < 30) return 0;      // 密友
  if (distance < 70) return 1;      // 熟人
  return 2;                          // 弱连接
}

/**
 * 内容摘要生成 (简化版)
 * 实际应用中会使用NLP模型
 */
export function generateContentSummary(content: string, level: number): string {
  if (level === 0) return content;
  
  const sentences = content.split(/[。！？.!?]/).filter(s => s.trim());
  
  if (level === 1) {
    // 提取前2句
    return sentences.slice(0, 2).join('...') + (sentences.length > 2 ? '...' : '');
  }
  
  // 仅提取关键词 (简化实现)
  const words = content.split(/\s+/);
  const keywords = words.filter(w => w.length > 2).slice(0, 5);
  return keywords.join(' · ');
}

// ============================================
// 情绪地形生成
// ============================================

/**
 * 生成情绪地形顶点
 */
export function generateTerrainVertices(
  interactions: { emotion: EmotionComplex; strength: number; position: [number, number] }[],
  resolution: number = 32
): number[][] {
  const vertices: number[][] = [];
  
  for (let i = 0; i <= resolution; i++) {
    const row: number[] = [];
    for (let j = 0; j <= resolution; j++) {
      const x = (i / resolution) * 2 - 1;
      const y = (j / resolution) * 2 - 1;
      
      let elevation = 0;
      
      // 叠加所有互动的影响
      for (const interaction of interactions) {
        const [px, py] = interaction.position;
        const dist = Math.sqrt((x - px) ** 2 + (y - py) ** 2);
        const influence = Math.exp(-dist * 5) * interaction.strength;
        elevation += emotionToElevation(interaction.emotion) * influence;
      }
      
      row.push(elevation);
    }
    vertices.push(row);
  }
  
  return vertices;
}

/**
 * 检测地形共鸣区域
 */
export function detectResonanceZones(
  terrain: number[][],
  threshold: number = 0.8
): { center: [number, number]; radius: number; strength: number }[] {
  const zones: { center: [number, number]; radius: number; strength: number }[] = [];
  const visited = new Set<string>();
  
  for (let i = 0; i < terrain.length; i++) {
    for (let j = 0; j < terrain[i].length; j++) {
      const key = `${i},${j}`;
      if (visited.has(key)) continue;
      
      const height = terrain[i][j];
      const maxHeight = Math.max(...terrain.flat());
      const normalizedHeight = height / maxHeight;
      
      if (normalizedHeight > threshold) {
        // 找到共鸣中心
        let sumI = i, sumJ = j, count = 1;
        const queue: [number, number][] = [[i, j]];
        visited.add(key);
        
        while (queue.length > 0) {
          const [ci, cj] = queue.shift()!;
          
          // 检查邻居
          const neighbors = [[ci-1, cj], [ci+1, cj], [ci, cj-1], [ci, cj+1]];
          for (const [ni, nj] of neighbors) {
            if (ni >= 0 && ni < terrain.length && nj >= 0 && nj < terrain[0].length) {
              const nkey = `${ni},${nj}`;
              if (!visited.has(nkey) && terrain[ni][nj] / maxHeight > threshold * 0.5) {
                visited.add(nkey);
                queue.push([ni, nj]);
                sumI += ni;
                sumJ += nj;
                count++;
              }
            }
          }
        }
        
        zones.push({
          center: [sumI / count / terrain.length, sumJ / count / terrain[0].length],
          radius: Math.sqrt(count) / Math.max(terrain.length, terrain[0].length),
          strength: normalizedHeight,
        });
      }
    }
  }
  
  return zones;
}
