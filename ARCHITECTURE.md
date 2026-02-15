# 社交星云 - 技术架构文档

## 项目概述

社交星云是一款基于语境场域理论的次世代社交操作系统，核心目标是从"连接"到"栖息"——让社交回归自然涌现而非任务管理。

## 核心概念映射

| 产品概念 | 技术实现 | 关键文件 |
|---------|---------|---------|
| 信息粒子 (Infon) | 向量嵌入 + 多模态元数据 | `packages/core/src/types.ts` |
| 场域 (Field) | 高维向量空间 (7+维度) | `packages/core/src/algorithms.ts` |
| 引力 (Gravity) | 余弦相似度计算 | `packages/core/src/algorithms.ts` |
| 地质层 (Strata) | 时间分层 + 情绪标记 | `components/strata/` |
| 语境泡 (Bubble) | 动态图结构 + 语义聚类 | `components/bubble/` |
| 暗物质 (Dark Matter) | 边缘计算 + 差分隐私 | `routes/user.ts` |

## 系统架构

```
social-nebula/
├── apps/
│   ├── web/                    # React + Three.js 前端
│   │   ├── components/
│   │   │   ├── terrain/       # 情绪地形系统 (WebGL)
│   │   │   ├── strata/        # 记忆地质层
│   │   │   └── bubble/        # 语境泡
│   │   ├── stores/            # Zustand 状态管理
│   │   └── hooks/             # WebSocket 等自定义 Hooks
│   │
│   └── server/                # Node.js + Express 后端
│       ├── routes/            # RESTful API
│       └── services/          # WebSocket 服务
│
└── packages/
    ├── core/                  # 核心类型与算法
    │   ├── types.ts          # TypeScript 类型定义
    │   ├── algorithms.ts     # 引力计算、情绪算法
    │   └── constants.ts      # 系统常量
    │
    └── ai/                    # AI/ML 服务
        ├── embeddings.ts     # 向量嵌入
        ├── sentiment.ts      # 情绪分析
        └── semantic.ts       # 语义分析
```

## 功能模块详解

### 1. 情绪地形系统 (Emotional Topography)

**技术栈**: React-Three-Fiber + Three.js + 自定义 Shader

**核心功能**:
- WebGL 3D 地形渲染
- 颜色映射: 焦虑-蓝色, 兴奋-橙色, 共鸣-紫色
- 高度映射: 互动强度决定地形起伏
- 潜水模式: 双指捏合进入深度视图
- 共鸣检测: 相似度 > 0.8 推送提醒

**关键文件**:
- `EmotionalTerrain.tsx` - Three.js 地形渲染
- `TerrainView.tsx` - 视图容器
- `ResonancePanel.tsx` - 潜台词分析

### 2. 关系透镜 (Relational Prism)

**核心功能**:
- 5个默认维度: 职业/亲密/兴趣/地域/时间
- 内容折射算法: 根据关系维度显示不同内容
- 距离滑杆: 0-100 控制可见度
  - 0-30: 密友 (完整内容)
  - 30-70: 熟人 (摘要)
  - 70-100: 弱连接 (仅重大事件)

**关键文件**:
- `routes/relation.ts` - API 路由
- `algorithms.ts` - 引力计算

### 3. 记忆地质层 (Memory Geology)

**技术栈**: Framer Motion + 滚动视差

**核心功能**:
- 地质视图: 垂直切换地层模式
  - 表层 (0-7天): 炽热岩浆纹理
  - 风化层 (1-12月): 岩石纹理
  - 矿脉层 (1-10年): 晶体纹理
  - 化石层 (10年+): 冰冷化石
- 化石复活: 时间胶囊查看原始状态
- 地层共振: 当前语境与历史相似时隆起

**关键文件**:
- `StrataView.tsx` - 主视图
- `StrataLayer.tsx` - 地质层组件
- `TimeCapsule.tsx` - 时间胶囊弹窗

### 4. 语境气泡 (Contextual Bubbles)

**核心功能**:
- 自组织机制: 3+人48小时内提及同一关键词
- 生命周期: 活跃 → 冬眠 → 琥珀 → 复活
- 可视化: 发光球体，热度决定亮度
- 跨界探测: 检测独立 Bubble 间的语义引力

**关键文件**:
- `BubbleView.tsx` - 气泡视图
- `routes/bubble.ts` - API 路由

### 5. 暗物质网络 (Dark Matter Network)

**技术栈**: 边缘计算 + 差分隐私

**核心功能**:
- 本地计算: 停留时间、滚动速度、输入中断
- 隐私保护: 拉普拉斯噪声机制
- 引力井: 累积暗物质生成氛围光晕
- 临界提醒: 连续7天关注触发建议
- 黑洞区域: 特定内容/关系不产生暗物质

**关键文件**:
- `routes/user.ts` - 暗物质 API
- `algorithms.ts` - 隐私计算算法

## 数据流

```
用户操作 → WebSocket → 服务器 → 向量数据库 (Pinecone)
                              → 图数据库 (Neo4j)
                              → 文档数据库 (MongoDB)
                              → 广播给其他用户
```

## 技术选型理由

| 技术 | 用途 | 理由 |
|-----|------|-----|
| React 18 | 前端框架 | 并发特性、生态系统 |
| Three.js | 3D 渲染 | WebGL 情绪地形 |
| Zustand | 状态管理 | 轻量、TypeScript 友好 |
| Node.js | 后端 | 事件驱动、实时通信 |
| Socket.io | WebSocket | 可靠的实时连接 |
| MongoDB | 文档存储 | 灵活的数据模型 |
| Neo4j | 图数据库 | 关系网络建模 |
| Pinecone | 向量数据库 | 语义相似度搜索 |

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# Docker 部署
docker-compose up -d
```

## 环境变量

### 后端 (.env)
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/social-nebula
NEO4J_URI=bolt://localhost:7687
PINECONE_API_KEY=xxx
OPENAI_API_KEY=xxx
```

### 前端 (.env)
```
VITE_API_URL=http://localhost:4000
VITE_WS_URL=ws://localhost:4000
```

## 未来扩展

1. **AR/VR 支持**: Vision Pro 版语境泡可视化
2. **联邦学习**: 暗物质计算的完全去中心化
3. **链上存储**: 关键记忆的区块链存证
4. **跨平台**: React Native 移动端应用

---

*Social Nebula - 培育社会关系生态的操作系统*
