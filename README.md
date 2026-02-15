# 社交星云 (Social Nebula) 🌌

> **次世代社交操作系统 - 星际迷航 LCARS 界面风格**

基于语境场域理论的社交产品，采用《星际迷航》LCARS 计算机界面设计，重新定义数字社交体验。

![LCARS Interface](https://img.shields.io/badge/Interface-LCARS%20TNG-orange)
![Tech Stack](https://img.shields.io/badge/Tech-React%20%2B%20Three.js-blue)
![Status](https://img.shields.io/badge/Status-Active-success)

---

## 🚀 核心概念

### 从"信息管理"到"关系生态"

传统社交应用基于工业时代的文件柜逻辑（列表→时间线），导致：
- ❌ 认知过载 - 线性时间流处理非线性关系
- ❌ 关系僵化 - 二元好友状态无法映射真实社交流动性
- ❌ 记忆湮灭 - 历史内容沉入无底深渊
- ❌ 情绪劳动 - 表演性社交产生心理成本

**社交星云** 培育社会关系生态，而非管理"好友列表"。

---

## 🎮 功能特性

### 1. 主星图 (Tactical Display)
舰桥风格的雷达界面，显示你的社交关系网络：
- 🎯 **战术网格** - 同心圆雷达扫描动画
- 👤 **舰员标记** - 每个联系人是不同颜色的八边形标记
- 🔗 **引力连线** - 关系亲密度决定连线强度
- 📊 **LCARS 数据面板** - 点击显示详细档案

### 2. 传送请求 (Teleport Request)
进入朋友正在进行的对话：
```
扫描全息甲板 → 发送传送请求 → 对方接受 → Avatar物质化
```
- 扫描动画 + 传送序列
- 物质化进度显示（Pattern buffer stability: NOMINAL）
- 进入对方的沉浸式场景

### 3. 首次接触仪式 (First Contact Protocol)
告别简单的"添加好友"，体验外星文明接触：

| 阶段 | 描述 |
|------|------|
| 🔍 **未知文明检测** | 扫描对方社交签名（QR/蓝牙） |
| 🗣️ **通用翻译器** | 自动分析表达习惯、meme文化、情绪频率 |
| 📜 **和平条约** | 选择"联邦条款"（数据共享边界） |
| 🤝 **文化交流** | 系统推荐安全话题（中立星球） |

**翻译示例：**
```
Original: "lol that's fire" → "no cap fr fr"
Translated: "This is excellent" → "I am completely serious"
```

### 4. 冲突解决系统 (Conflict Resolution)
当检测到负面情绪激增时，自动触发：

#### 🛡️ 罗慕伦中立区
- 24小时"亚空间隔离"
- 无法发送消息
- 只能看到对方最后信号的"幽灵影像"

#### ⚔️ 克林贡仲裁
- 共同朋友作为"调解官"
- Judge Torga 全息法官穿戴克林贡服饰主持
- 强制"荣耀解决方案"

#### ⏰ 时间冷战平息
- "时间旅行修正"选项
- 删除冲突消息
- 时间线分支重组

### 5. 沉浸式语境泡 (Immersive Context Bubbles)
点击气泡进入全3D模拟环境：

| 关键词 | 场景 | 特色 |
|--------|------|------|
| 🏖️ 海边/烧烤 | **Hawaiian Beach** | 动态海浪、篝火粒子、热带氛围 |
| 📊 会议/汇报 | **Briefing Room** | 企业号会议室、星图显示屏、LCARS界面 |
| 🍸 酒吧/倾诉 | **Ten Forward** | Guinan AI酒保、星空观景窗、爵士氛围 |

**AI Guinan** - 基于输入提供建议，创造深夜倾诉氛围

### 6. 记忆旅程图 (Memory Journey)
用户旅程图风格的时间轴：
- 📈 **情绪波动曲线** - SVG可视化
- 🗂️ **地层分隔** - 表层/风化层/矿脉层/化石层
- 💫 **共鸣隆起** - 高共鸣内容自动放大高亮
- 🎯 **里程碑标记** - 关键人生节点

### 7. 情绪地形 (Emotional Topography)
3D WebGL地形可视化：
- 🎨 **颜色映射** - 焦虑=蓝、兴奋=橙、共鸣=紫
- ⛰️ **高度映射** - 互动强度决定地形起伏
- 🌊 **潜水模式** - 深度视图查看潜台词分析

---

## 🎨 界面设计

### LCARS (Library Computer Access and Retrieval System)
经典星际迷航计算机界面：

```
┌─────────────────────────────────────────────────────────────┐
│ [橙条]  SN-1701                    [STATUS: ONLINE] [紫条]   │
├─────────────────────────────────────────────────────────────┤
│ ┃  ┃                                                        │
│ ┃  ┃  NEBULA-01    主星图                                    │
│ ┃  ┃  TOPO-02      情绪地形                                  │
│ ┃  ┃  ARCHIVE-03   记忆档案                                  │
│ ┃  ┃  BUBBLE-04    语境泡                                    │
│ ┃  ┃                                                        │
│ ┃  ┃  [TRANSMIT]  [OFFICER]                                  │
│ ┃  ┃                                                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│    [TACTICAL DISPLAY - 雷达网格]                             │
│                                                             │
│         ◆ 舰员标记 (八边形)                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**配色方案：**
- 🟠 橙色 `#FF9900` - 主强调色
- 🟡 金色 `#FFCC00` - 高亮
- 🩷 粉色 `#CC6699` - 次要强调
- 🟣 紫色 `#9999CC` - 信息
- 🔵 蓝色 `#6699CC` - 辅助

---

## 🛠️ 技术栈

### 前端
- **React 18** + TypeScript
- **Three.js** + React Three Fiber - 3D场景渲染
- **Framer Motion** - 动画
- **Tailwind CSS** - 样式
- **Zustand** - 状态管理

### 后端
- **Node.js** + Express
- **Socket.io** - 实时通信
- **MongoDB** - 文档存储
- **Neo4j** - 图数据库（关系网络）

### AI/ML
- OpenAI API - 语义理解
- TensorFlow.js - 本地情绪分析
- 向量嵌入 - 语义相似度

---

## 📦 安装与运行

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

### 环境变量

**后端 (.env)**
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/social-nebula
NEO4J_URI=bolt://localhost:7687
OPENAI_API_KEY=xxx
```

**前端 (.env)**
```
VITE_API_URL=http://localhost:4000
```

---

## 🎯 使用指南

### 1. 初始化
首次启动引导：
- 选择部门（指挥/运营/科学）
- 设置安全许可等级（1-10）
- 完成"引力测试"校准

### 2. 导航操作
| 操作 | 功能 |
|------|------|
| **点击舰员标记** | 查看档案 + 传送请求 |
| **拖拽** | 旋转战术视图 |
| **滚轮** | 缩放 |
| **顶部导航** | 切换功能模块 |

### 3. 消息发送
- 选择情绪坐标（喜悦/共鸣/焦虑等）
- 输入内容
- 释放到星云

### 4. 关键词触发
在语境泡中输入特定关键词自动切换场景：
- "海边"/"沙滩"/"烧烤" → 海滩场景
- "会议"/"汇报" → 会议室
- "酒吧"/"喝酒" → Ten Forward

---

## 🌟 特色创新

### 与传统社交产品对比

| 传统社交 | 社交星云 |
|---------|---------|
| 添加好友 | **首次接触仪式**（外星文明接触） |
| 发送消息 | **传送请求**（物质化到对方场景） |
| 拉黑/删除 | **冲突解决系统**（罗慕伦/克林贡/时间旅行） |
| 群聊列表 | **语境泡宇宙**（3D沉浸式场景） |
| 朋友圈 | **记忆地质层**（时间地层可视化） |
| 表情包 | **情绪地形**（3D地形等高线） |

---

## 📝 项目结构

```
social-nebula/
├── apps/
│   ├── web/                 # React前端
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── NebulaView.tsx        # 主星图
│   │   │   │   ├── bubble/
│   │   │   │   │   ├── ImmersiveBubble.tsx   # 沉浸式场景
│   │   │   │   │   └── BubbleView.tsx        # 气泡列表
│   │   │   │   ├── social/
│   │   │   │   │   ├── TeleportRequest.tsx   # 传送请求
│   │   │   │   │   ├── FirstContact.tsx      # 首次接触
│   │   │   │   │   └── ConflictResolution.tsx # 冲突解决
│   │   │   │   └── ...
│   │   │   └── stores/
│   │   │       └── appStore.ts
│   │   └── package.json
│   └── server/              # Node.js后端
│       ├── src/
│       │   ├── routes/
│       │   └── services/
│       └── package.json
├── packages/
│   ├── core/                # 核心类型与算法
│   │   ├── types.ts
│   │   └── algorithms.ts
│   └── ai/                  # AI/ML服务
└── docker-compose.yml
```

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 开发规范
- TypeScript 严格模式
- 组件使用函数式 + Hooks
- 遵循 LCARS 设计系统
- 提交信息使用约定式提交

---

## 📄 许可证

MIT License

---

## 🙏 致谢

- **星际迷航** - LCARS 界面设计灵感
- **Three.js** - 3D渲染
- **React Three Fiber** - React 3D集成

---

> "社交不是信息管理，而是关系生态的培育。"
> 
> *- 社交星云设计哲学*

**Live Long and Prosper** 🖖
