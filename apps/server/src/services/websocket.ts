/**
 * WebSocket 服务
 * 
 * 实时事件处理
 */

import type { Server, Socket } from 'socket.io';
import type { NebulaEvent } from '@social-nebula/core';
import { WS_EVENTS } from '@social-nebula/core';

interface UserSocket extends Socket {
  userId?: string;
}

export function setupWebSocketHandlers(io: Server) {
  io.on('connection', (socket: UserSocket) => {
    console.log(`用户连接: ${socket.id}`);

    // 用户认证
    socket.on('auth', (userId: string) => {
      socket.userId = userId;
      socket.join(`user:${userId}`);
      console.log(`用户 ${userId} 已认证`);
    });

    // 订阅场域更新
    socket.on('subscribe:field', (fieldIds: string[]) => {
      fieldIds.forEach(id => socket.join(`field:${id}`));
    });

    // 订阅Bubble
    socket.on('subscribe:bubble', (bubbleId: string) => {
      socket.join(`bubble:${bubbleId}`);
    });

    // 断开连接
    socket.on('disconnect', () => {
      console.log(`用户断开: ${socket.id}`);
    });
  });
}

/**
 * 广播事件给所有订阅者
 */
export function broadcastEvent(
  io: Server,
  event: NebulaEvent
) {
  switch (event.type) {
    case 'infon_created':
      io.to(`field:${event.infon.metadata.fieldAtCreation}`)
        .emit(WS_EVENTS.INFON_CREATED, event.infon);
      break;

    case 'infon_interacted':
      io.to(`user:${event.userId}`)
        .to(`user:${event.infonId}`)
        .emit(WS_EVENTS.INFON_INTERACTED, event);
      break;

    case 'bubble_formed':
      io.emit(WS_EVENTS.BUBBLE_FORMED, event.bubble);
      break;

    case 'bubble_state_changed':
      io.to(`bubble:${event.bubbleId}`)
        .emit(WS_EVENTS.BUBBLE_STATE_CHANGED, event);
      break;

    case 'gravity_changed':
      io.to(`user:${event.userId}`)
        .to(`user:${event.targetId}`)
        .emit(WS_EVENTS.GRAVITY_CHANGED, event);
      break;

    case 'resonance_detected':
      io.to(`user:${event.infonId}`)
        .emit(WS_EVENTS.RESONANCE_DETECTED, event);
      break;

    case 'dark_matter_critical':
      io.to(`user:${event.subjectId}`)
        .emit(WS_EVENTS.DARK_MATTER_CRITICAL, event);
      break;

    case 'strata_protrusion':
      io.emit(WS_EVENTS.STRATA_PROTRUSION, event);
      break;
  }
}
