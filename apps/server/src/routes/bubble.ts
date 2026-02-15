/**
 * 语境泡 API 路由
 */

import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import type { Bubble, BubbleState } from '@social-nebula/core';
import { 
  calculateBubbleHeat, 
  detectBubbleConnections,
  BUBBLE_LIFECYCLE 
} from '@social-nebula/core';

const router = Router();

// 内存存储
const bubblesStore: Map<string, Bubble> = new Map();

/**
 * 获取所有活跃Bubble
 * GET /api/bubbles
 */
router.get('/', (req, res) => {
  const bubbles = Array.from(bubblesStore.values())
    .filter(b => b.state === BubbleState.Active || b.state === BubbleState.Resurrected)
    .map(b => ({
      ...b,
      heat: calculateBubbleHeat(b),
    }))
    .sort((a, b) => b.heat - a.heat);

  res.json({ success: true, data: bubbles });
});

/**
 * 获取特定Bubble
 * GET /api/bubbles/:id
 */
router.get('/:id', (req, res) => {
  const bubble = bubblesStore.get(req.params.id);
  
  if (!bubble) {
    return res.status(404).json({ success: false, error: 'Bubble不存在' });
  }

  res.json({ 
    success: true, 
    data: {
      ...bubble,
      heat: calculateBubbleHeat(bubble),
    }
  });
});

/**
 * 创建Bubble
 * POST /api/bubbles
 */
router.post('/', (req, res) => {
  const { keywords, semanticCenter, participants } = req.body;

  const bubble: Bubble = {
    id: uuidv4(),
    keywords,
    semanticCenter,
    participants,
    infons: [],
    state: BubbleState.Active,
    heat: 1.0,
    createdAt: Date.now(),
    lastActive: Date.now(),
    lifecycle: {
      dormancyThreshold: BUBBLE_LIFECYCLE.ACTIVE_THRESHOLD,
      amberTime: Date.now() + BUBBLE_LIFECYCLE.AMBER_TIME,
    },
    connections: [],
  };

  bubblesStore.set(bubble.id, bubble);

  res.status(201).json({ success: true, data: bubble });
});

/**
 * 向Bubble添加内容
 * POST /api/bubbles/:id/infons
 */
router.post('/:id/infons', (req, res) => {
  const { infonId } = req.body;
  const bubble = bubblesStore.get(req.params.id);

  if (!bubble) {
    return res.status(404).json({ success: false, error: 'Bubble不存在' });
  }

  if (!bubble.infons.includes(infonId)) {
    bubble.infons.push(infonId);
    bubble.lastActive = Date.now();
  }

  bubblesStore.set(bubble.id, bubble);

  res.json({ success: true, data: bubble });
});

/**
 * 检测潜在连接
 * GET /api/bubbles/:id/connections
 */
router.get('/:id/connections', (req, res) => {
  const bubble = bubblesStore.get(req.params.id);
  
  if (!bubble) {
    return res.status(404).json({ success: false, error: 'Bubble不存在' });
  }

  const allBubbles = Array.from(bubblesStore.values()).filter(b => b.id !== bubble.id);
  
  const connections = allBubbles
    .map(b => {
      const gravity = detectBubbleConnections(bubble, b);
      return gravity ? { bubbleId: b.id, gravity, type: 'sibling' as const } : null;
    })
    .filter(Boolean);

  res.json({ success: true, data: connections });
});

/**
 * 更新Bubble状态
 * PATCH /api/bubbles/:id/state
 */
router.patch('/:id/state', (req, res) => {
  const { state } = req.body;
  const bubble = bubblesStore.get(req.params.id);

  if (!bubble) {
    return res.status(404).json({ success: false, error: 'Bubble不存在' });
  }

  bubble.state = state;
  bubblesStore.set(bubble.id, bubble);

  res.json({ success: true, data: bubble });
});

export { router as bubbleRoutes };
