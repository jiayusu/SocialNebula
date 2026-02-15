/**
 * 关系透镜 API 路由
 */

import { Router } from 'express';
import type { RelationState, RefractedContent, Infon } from '@social-nebula/core';
import { 
  calculateGravity, 
  distanceToAbstractionLevel,
  generateContentSummary 
} from '@social-nebula/core';

const router = Router();

// 内存存储
const relationsStore: Map<string, RelationState> = new Map();
const infonsStore: Map<string, Infon> = new Map(); // 共享引用

/**
 * 获取关系状态
 * GET /api/relations/:targetId
 */
router.get('/:targetId', (req, res) => {
  const userId = req.headers['x-user-id'] as string;
  const relationKey = `${userId}:${req.params.targetId}`;
  
  const relation = relationsStore.get(relationKey) || {
    userId,
    targetId: req.params.targetId,
    distance: 50,
    fieldPosition: {
      intimacy: 0.5,
      professional: 0.5,
      interest: 0.5,
      geographic: 0.5,
      temporal: 0.5,
      emotionalResonance: 0.5,
      depth: 0.5,
    },
    gravityHistory: [],
    tags: [],
  };

  res.json({ success: true, data: relation });
});

/**
 * 更新社交距离
 * POST /api/relations/:targetId/distance
 */
router.post('/:targetId/distance', (req, res) => {
  const userId = req.headers['x-user-id'] as string;
  const relationKey = `${userId}:${req.params.targetId}`;
  const { distance } = req.body;

  let relation = relationsStore.get(relationKey);
  
  if (!relation) {
    relation = {
      userId,
      targetId: req.params.targetId,
      distance,
      fieldPosition: {
        intimacy: 0.5,
        professional: 0.5,
        interest: 0.5,
        geographic: 0.5,
        temporal: 0.5,
        emotionalResonance: 0.5,
        depth: 0.5,
      },
      gravityHistory: [],
      tags: [],
    };
  } else {
    relation.distance = distance;
  }

  relationsStore.set(relationKey, relation);

  res.json({ success: true, data: relation });
});

/**
 * 获取关系列表
 * GET /api/relations
 */
router.get('/', (req, res) => {
  const userId = req.headers['x-user-id'] as string;
  
  const relations = Array.from(relationsStore.values())
    .filter(r => r.userId === userId)
    .sort((a, b) => a.distance - b.distance);

  res.json({ success: true, data: relations });
});

/**
 * 内容折射 - 根据关系透镜查看内容
 * POST /api/relations/:targetId/refract
 */
router.post('/:targetId/refract', (req, res) => {
  const userId = req.headers['x-user-id'] as string;
  const relationKey = `${userId}:${req.params.targetId}`;
  const { infonId, dimension } = req.body;

  const relation = relationsStore.get(relationKey);
  const infon = infonsStore.get(infonId);

  if (!infon) {
    return res.status(404).json({ success: false, error: '信息粒子不存在' });
  }

  const abstractionLevel = relation ? distanceToAbstractionLevel(relation.distance) : 2;
  
  // 根据维度筛选相关历史内容
  const relatedContent = Array.from(infonsStore.values())
    .filter(i => {
      if (i.authorId !== req.params.targetId) return false;
      
      // 根据透镜维度筛选
      switch (dimension) {
        case 'professional':
          return i.metadata.fieldAtCreation.professional > 0.6;
        case 'intimate':
          return i.metadata.fieldAtCreation.intimacy > 0.6;
        case 'interest':
          return i.metadata.fieldAtCreation.interest > 0.6;
        default:
          return true;
      }
    })
    .slice(0, 5);

  // 根据距离抽象内容
  let content = infon.content;
  if (content.type === 'text' && abstractionLevel > 0) {
    content = {
      type: 'text',
      content: generateContentSummary(content.content, abstractionLevel),
    };
  }

  const refracted: RefractedContent = {
    originalInfon: { ...infon, content },
    relatedContent,
    emotionalTint: infon.metadata.emotion,
    visibility: relation ? 1 - relation.distance / 100 : 0.5,
    abstractionLevel,
  };

  res.json({ success: true, data: refracted });
});

/**
 * 添加关系标签
 * POST /api/relations/:targetId/tags
 */
router.post('/:targetId/tags', (req, res) => {
  const userId = req.headers['x-user-id'] as string;
  const relationKey = `${userId}:${req.params.targetId}`;
  const { tag } = req.body;

  let relation = relationsStore.get(relationKey);
  
  if (!relation) {
    return res.status(404).json({ success: false, error: '关系不存在' });
  }

  if (!relation.tags.includes(tag)) {
    relation.tags.push(tag);
  }

  relationsStore.set(relationKey, relation);

  res.json({ success: true, data: relation });
});

export { router as relationRoutes };
