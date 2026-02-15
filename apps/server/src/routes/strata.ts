/**
 * 记忆地质层 API 路由
 */

import { Router } from 'express';
import type { StrataLayer, GeologyView, Infon } from '@social-nebula/core';
import { 
  timestampToStrata, 
  calculateStrataTemperature,
  detectStrataResonance,
  StrataType 
} from '@social-nebula/core';

const router = Router();

// 内存存储
const infonsStore: Map<string, Infon> = new Map();

/**
 * 获取地质层视图
 * GET /api/strata/view
 */
router.get('/view', (req, res) => {
  const currentField = req.query.field ? JSON.parse(req.query.field as string) : null;
  const currentEmotion = req.query.emotion ? JSON.parse(req.query.emotion as string) : null;

  const allInfons = Array.from(infonsStore.values());

  // 按地质层分组
  const layers: Record<StrataType, StrataLayer> = {
    [StrataType.Surface]: {
      type: StrataType.Surface,
      timeRange: { start: Date.now() - 7 * 24 * 60 * 60 * 1000, end: Date.now() },
      infons: [],
      texture: 'magma',
      temperature: calculateStrataTemperature(StrataType.Surface),
      density: 0,
      keyNodes: [],
    },
    [StrataType.Weathered]: {
      type: StrataType.Weathered,
      timeRange: { start: Date.now() - 365 * 24 * 60 * 60 * 1000, end: Date.now() - 7 * 24 * 60 * 60 * 1000 },
      infons: [],
      texture: 'rock',
      temperature: calculateStrataTemperature(StrataType.Weathered),
      density: 0,
      keyNodes: [],
    },
    [StrataType.Mineral]: {
      type: StrataType.Mineral,
      timeRange: { start: Date.now() - 10 * 365 * 24 * 60 * 60 * 1000, end: Date.now() - 365 * 24 * 60 * 60 * 1000 },
      infons: [],
      texture: 'crystal',
      temperature: calculateStrataTemperature(StrataType.Mineral),
      density: 0,
      keyNodes: [],
    },
    [StrataType.Fossil]: {
      type: StrataType.Fossil,
      timeRange: { start: 0, end: Date.now() - 10 * 365 * 24 * 60 * 60 * 1000 },
      infons: [],
      texture: 'fossil',
      temperature: calculateStrataTemperature(StrataType.Fossil),
      density: 0,
      keyNodes: [],
    },
  };

  // 分类信息粒子
  for (const infon of allInfons) {
    const strata = timestampToStrata(infon.metadata.createdAt);
    layers[strata].infons.push(infon.id);
  }

  // 计算密度
  for (const layer of Object.values(layers)) {
    layer.density = layer.infons.length / Math.max(1, allInfons.length);
  }

  // 检测地层共振 (隆起)
  let protrusions: string[] = [];
  let contextMatch = 0;
  
  if (currentField && currentEmotion) {
    const resonances = detectStrataResonance(currentField, currentEmotion, allInfons);
    protrusions = resonances.map(r => r.infonId);
    contextMatch = resonances.length > 0 ? resonances[0].similarity : 0;
  }

  const geologyView: GeologyView = {
    currentDepth: 0,
    visibleLayers: Object.values(layers),
    protrusions,
    contextMatch,
  };

  res.json({ success: true, data: geologyView });
});

/**
 * 语境导航
 * POST /api/strata/navigate
 */
router.post('/navigate', (req, res) => {
  const { query, targetEmotion, timeRange } = req.body;
  
  const allInfons = Array.from(infonsStore.values());
  
  // 简化的语义匹配 (实际应使用向量搜索)
  const matches = allInfons
    .filter(infon => {
      // 关键词匹配
      const contentMatch = infon.content.type === 'text' && 
        infon.content.content.toLowerCase().includes(query.toLowerCase());
      
      // 情绪匹配
      let emotionMatch = true;
      if (targetEmotion) {
        emotionMatch = infon.metadata.emotion.primary === targetEmotion.primary;
      }
      
      // 时间匹配
      let timeMatch = true;
      if (timeRange) {
        timeMatch = infon.metadata.createdAt >= timeRange.start &&
                    infon.metadata.createdAt <= timeRange.end;
      }
      
      return contentMatch && emotionMatch && timeMatch;
    })
    .slice(0, 20);

  // 按地层分组
  const navigationPath: StrataType[] = [];
  for (const infon of matches) {
    const strata = timestampToStrata(infon.metadata.createdAt);
    if (!navigationPath.includes(strata)) {
      navigationPath.push(strata);
    }
  }

  res.json({
    success: true,
    data: {
      infons: matches,
      matchScores: matches.map(() => Math.random() * 0.5 + 0.5), // 模拟匹配度
      navigationPath,
    },
  });
});

/**
 * 时间胶囊 - 获取历史内容的原始状态
 * GET /api/strata/capsule/:infonId
 */
router.get('/capsule/:infonId', (req, res) => {
  const infon = infonsStore.get(req.params.infonId);
  
  if (!infon) {
    return res.status(404).json({ success: false, error: '信息粒子不存在' });
  }

  // 构建时间胶囊
  const capsule = {
    infon,
    contextAtCreation: {
      emotion: infon.metadata.emotion,
      ambient: infon.metadata.ambient,
      field: infon.metadata.fieldAtCreation,
    },
    age: Date.now() - infon.metadata.createdAt,
    strata: timestampToStrata(infon.metadata.createdAt),
  };

  res.json({ success: true, data: capsule });
});

export { router as strataRoutes };
