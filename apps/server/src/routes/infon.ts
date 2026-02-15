/**
 * 信息粒子 API 路由
 */

import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import type { Infon, CreateInfonRequest } from '@social-nebula/core';
import { calculateInfonGravity, timestampToStrata } from '@social-nebula/core';

const router = Router();

// 内存存储 (实际应使用数据库)
const infonsStore: Map<string, Infon> = new Map();

/**
 * 创建信息粒子
 * POST /api/infons
 */
router.post('/', (req, res) => {
  const body: CreateInfonRequest = req.body;
  
  const infon: Infon = {
    id: uuidv4(),
    authorId: req.headers['x-user-id'] as string || 'anonymous',
    content: body.content,
    metadata: {
      createdAt: Date.now(),
      emotion: body.emotion,
      fieldAtCreation: body.visibility,
      embedding: [], // 应由AI服务生成
    },
    gravity: 0.5,
    gravityWell: body.gravityWell,
    visibility: body.visibility,
  };

  infonsStore.set(infon.id, infon);

  res.status(201).json({
    success: true,
    data: infon,
  });
});

/**
 * 获取信息粒子
 * GET /api/infons/:id
 */
router.get('/:id', (req, res) => {
  const infon = infonsStore.get(req.params.id);
  
  if (!infon) {
    return res.status(404).json({ success: false, error: '信息粒子不存在' });
  }

  res.json({ success: true, data: infon });
});

/**
 * 获取场域中的信息粒子
 * GET /api/infons/field/:fieldId
 */
router.get('/field/:fieldId', (req, res) => {
  const { coordinates } = req.query;
  const observerField = coordinates ? JSON.parse(coordinates as string) : null;
  const observerEmotion = req.query.emotion ? JSON.parse(req.query.emotion as string) : null;

  let infons = Array.from(infonsStore.values());

  // 按引力排序
  if (observerField && observerEmotion) {
    infons = infons.map(infon => ({
      ...infon,
      gravity: calculateInfonGravity(infon, observerField, observerEmotion),
    })).sort((a, b) => b.gravity - a.gravity);
  }

  res.json({ success: true, data: infons });
});

/**
 * 互动信息粒子
 * POST /api/infons/:id/interact
 */
router.post('/:id/interact', (req, res) => {
  const { type } = req.body; // 'view', 'react', 'comment', 'share'
  const infon = infonsStore.get(req.params.id);
  
  if (!infon) {
    return res.status(404).json({ success: false, error: '信息粒子不存在' });
  }

  // 更新引力
  const interactionWeights: Record<string, number> = {
    view: 0.01,
    react: 0.05,
    comment: 0.1,
    share: 0.15,
  };

  infon.gravity = Math.min(1, infon.gravity + (interactionWeights[type] || 0));
  infonsStore.set(infon.id, infon);

  res.json({ success: true, data: infon });
});

export { router as infonRoutes };
