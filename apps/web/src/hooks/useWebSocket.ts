/**
 * WebSocket Hook
 */

import { useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAppStore } from '../stores/appStore';
import { WS_EVENTS } from '@social-nebula/core';

interface UseWebSocketReturn {
  connect: (userId: string) => void;
  disconnect: () => void;
  subscribeToField: (fieldId: string) => void;
  subscribeToBubble: (bubbleId: string) => void;
  socket: Socket | null;
}

export function useWebSocket(): UseWebSocketReturn {
  const socketRef = useRef<Socket | null>(null);
  const { addInfon, addBubble } = useAppStore();

  const connect = useCallback((userId: string) => {
    if (socketRef.current) return;

    const socket = io('http://localhost:4000');
    socketRef.current = socket;

    // 认证
    socket.emit('auth', userId);

    // 监听事件
    socket.on(WS_EVENTS.INFON_CREATED, (infon) => {
      addInfon(infon);
    });

    socket.on(WS_EVENTS.BUBBLE_FORMED, (bubble) => {
      addBubble(bubble);
    });

    socket.on(WS_EVENTS.RESONANCE_DETECTED, (data) => {
      console.log('共鸣检测:', data);
    });

    socket.on(WS_EVENTS.DARK_MATTER_CRITICAL, (data) => {
      console.log('暗物质临界:', data);
    });

    socket.on('connect', () => {
      console.log('WebSocket 已连接');
    });

    socket.on('disconnect', () => {
      console.log('WebSocket 已断开');
    });
  }, [addInfon, addBubble]);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  }, []);

  const subscribeToField = useCallback((fieldId: string) => {
    socketRef.current?.emit('subscribe:field', [fieldId]);
  }, []);

  const subscribeToBubble = useCallback((bubbleId: string) => {
    socketRef.current?.emit('subscribe:bubble', bubbleId);
  }, []);

  return {
    connect,
    disconnect,
    subscribeToField,
    subscribeToBubble,
    socket: socketRef.current,
  };
}
