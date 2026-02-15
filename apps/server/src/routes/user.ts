/**
 * 用户 API 路由
 */

import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import type { UserProfile, UserState, GravityWell, DarkMatter } from '@social-nebula/core';
import { 
  calculateDarkMatterAccumulation, 
  isCriticalGravity,
  CRITICAL_GRAVITY_THRESHOLD,
  DEFAULT_FIELD_STATE 
} from '@social-nebula/core';

const router = Router();

// 内存存储
const usersStore: Map<string, UserProfile> = new Map();
const userStatesStore: Map<string, UserState> = new Map();
const darkMatterStore: Map<string, DarkMatter[]> = new Map();

/**
 * 用户注册/初始化
 * POST /api/users/init
 */
router.post('/init', (req, res) => {
  const { displayName, lifeStage } = req.body;

  const user: UserProfile = {
    id: uuidv4(),
    displayName,
    currentField: DEFAULT_FIELD_STATE,
    lifeStage: lifeStage ? [lifeStage] : [],
    gravityConfig: {
      darkMatterSensitivity: 1.0,
      criticalThreshold: CRITICAL_GRAVITY_THRESHOLD,
    },
    privacy: {
      blackHoles: [],
      defaultDistance: 50,
    },
  };

  usersStore.set(user.id, user);
  darkMatterStore.set(user.id, []);

  res.status(201).json({ success: true, data: user });
});

/**
 * 获取用户档案
 * GET /api/users/:id
 */
router.get('/:id', (req, res) => {
  const user = usersStore.get(req.params.id);
  
  if (!user) {
    return res.status(404).json({ success: false, error: '用户不存在' });
  }

  res.json({ success: true, data: user });
});

/**
 * 更新场域坐标
 * POST /api/users/:id/field
 */
router.post('/:id/field', (req, res) => {
  const { coordinates } = req.body;
  const user = usersStore.get(req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, error: '用户不存在' });
  }

  user.currentField = { ...user.currentField, ...coordinates };
  usersStore.set(user.id, user);

  res.json({ success: true, data: user });
});

/**
 * 提交暗物质数据 (从客户端本地计算)
 * POST /api/users/:id/dark-matter
 */
router.post('/:id/dark-matter', (req, res) => {
  const { observations, subjectId } = req.body;
  const userId = req.params.id;

  // 计算累积
  const accumulation = calculateDarkMatterAccumulation(observations);
  
  // 存储 (带噪声)
  const darkMatterEntry: DarkMatter = {
    id: uuidv4(),
    observerId: userId,
    subjectId,
    type: observations[0]?.type || 'dwell',
    intensity: observations[0]?.intensity || 0.5,
    timestamp: Date.now(),
    accumulation,
    noise: Math.random() * 0.1,
  };

  const userDarkMatter = darkMatterStore.get(userId) || [];
  userDarkMatter.push(darkMatterEntry);
  darkMatterStore.set(userId, userDarkMatter);

  // 检查是否超过阈值
  const totalGravity = userDarkMatter
    .filter(dm => dm.subjectId === subjectId)
    .reduce((sum, dm) => sum + dm.accumulation, 0);

  const isCritical = isCriticalGravity(totalGravity, CRITICAL_GRAVITY_THRESHOLD);

  res.json({
    success: true,
    data: {
      accumulation,
      isCritical,
      totalGravity,
    },
  });
});

/**
 * 获取引力井状态
 * GET /api/users/:id/gravity-well
 */
router.get('/:id/gravity-well', (req, res) => {
  const userId = req.params.id;
  const userDarkMatter = darkMatterStore.get(userId) || [];

  // 按被观测者分组
  const subjectMap = new Map<string, { contribution: number; type: string }[]>();
  
  for (const dm of userDarkMatter) {
    if (!subjectMap.has(dm.subjectId)) {
      subjectMap.set(dm.subjectId, []);
    }
    subjectMap.get(dm.subjectId)!.push({
      contribution: dm.accumulation,
      type: dm.type,
    });
  }

  const gravityWells: GravityWell[] = Array.from(subjectMap.entries()).map(([subjectId, sources]) => {
    const totalGravity = sources.reduce((sum, s) => sum + s.contribution, 0);
    
    return {
      userId: subjectId,
      totalGravity,
      sources: sources.slice(-10), // 只保留最近10条
      lastUpdate: Date.now(),
      isCritical: isCriticalGravity(totalGravity, CRITICAL_GRAVITY_THRESHOLD),
    };
  }).sort((a, b) => b.totalGravity - a.totalGravity);

  res.json({ success: true, data: gravityWells });
});

/**
 * 更新用户状态
 * POST /api/users/:id/state
 */
router.post('/:id/state', (req, res) => {
  const { isOnline, currentEmotion, activeBubbles } = req.body;
  const userId = req.params.id;

  const state: UserState = {
    userId,
    isOnline: isOnline ?? true,
    currentEmotion,
    currentField: usersStore.get(userId)?.currentField || DEFAULT_FIELD_STATE,
    activeBubbles: activeBubbles || [],
    lastActive: Date.now(),
  };

  userStatesStore.set(userId, state);

  res.json({ success: true, data: state });
});

/**
 * 创建黑洞区域 (隐私设置)
 * POST /api/users/:id/black-hole
 */
router.post('/:id/black-hole', (req, res) => {
  const { protectedContent, protectedRelations, noDarkMatter } = req.body;
  const user = usersStore.get(req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, error: '用户不存在' });
  }

  const blackHole = {
    id: uuidv4(),
    userId: req.params.id,
    protectedContent: protectedContent || [],
    protectedRelations: protectedRelations || [],
    noDarkMatter: noDarkMatter ?? true,
  };

  user.privacy.blackHoles.push(blackHole);
  usersStore.set(user.id, user);

  res.json({ success: true, data: blackHole });
});

export { router as userRoutes };
