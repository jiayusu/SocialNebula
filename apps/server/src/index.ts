/**
 * 社交星云 - 后端服务入口
 */

import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

import { infonRoutes } from './routes/infon';
import { bubbleRoutes } from './routes/bubble';
import { relationRoutes } from './routes/relation';
import { strataRoutes } from './routes/strata';
import { userRoutes } from './routes/user';
import { setupWebSocketHandlers } from './services/websocket';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/infons', infonRoutes);
app.use('/api/bubbles', bubbleRoutes);
app.use('/api/relations', relationRoutes);
app.use('/api/strata', strataRoutes);
app.use('/api/users', userRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// WebSocket
setupWebSocketHandlers(io);

// 启动服务器
const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`🌌 社交星云服务运行在端口 ${PORT}`);
  console.log(`📡 WebSocket 已启用`);
});

export { io };
