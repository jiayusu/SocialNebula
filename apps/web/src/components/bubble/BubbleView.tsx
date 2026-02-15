import { useState } from 'react';
import { motion } from 'framer-motion';
import { Circle, Users, Sparkles, ArrowLeft, Zap } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import ImmersiveBubble from './ImmersiveBubble';

const mockBubbles = [
  {
    id: '1',
    keyword: '海边烧烤',
    heat: 0.92,
    participants: 5,
    itemCount: 12,
    state: 'active',
    lastActive: '刚刚',
    color: '#FF6B9D',
    preview: ['周末去海边吧', '烧烤派对！', '带上夏威夷衬衫'],
    sceneType: 'beach',
  },
  {
    id: '2',
    keyword: '工作汇报',
    heat: 0.76,
    participants: 8,
    itemCount: 24,
    state: 'active',
    lastActive: '10分钟前',
    color: '#4ECDC4',
    preview: ['Q3业绩分析', 'PPT已经准备好', '会议室见'],
    sceneType: 'meeting',
  },
  {
    id: '3',
    keyword: '深夜倾诉',
    heat: 0.88,
    participants: 3,
    itemCount: 18,
    state: 'active',
    lastActive: '1小时前',
    color: '#C7CEEA',
    preview: ['最近压力好大', '想聊聊心事', 'Guinan在吗'],
    sceneType: 'tenforward',
  },
  {
    id: '4',
    keyword: '人工智能',
    heat: 0.45,
    participants: 12,
    itemCount: 48,
    state: 'dormant',
    lastActive: '2天前',
    color: '#FFE66D',
    preview: ['ChatGPT的新功能', 'AI绘画进展', '未来展望'],
    sceneType: 'tenforward',
  },
];

const sceneLabels: Record<string, { name: string; icon: string }> = {
  beach: { name: 'HAWAIIAN BEACH', icon: '🏖️' },
  meeting: { name: 'BRIEFING ROOM', icon: '📊' },
  tenforward: { name: 'TEN FORWARD', icon: '🍸' },
};

export default function BubbleView() {
  const { setViewMode } = useAppStore();
  const [selectedBubble, setSelectedBubble] = useState<string | null>(null);
  const [immersiveBubble, setImmersiveBubble] = useState<string | null>(null);

  const getStateLabel = (state: string) => {
    const labels: Record<string, { text: string; color: string }> = {
      active: { text: 'ACTIVE', color: '#4ECDC4' },
      dormant: { text: 'STANDBY', color: '#FFE66D' },
      amber: { text: 'ARCHIVED', color: '#C7CEEA' },
    };
    return labels[state] || { text: state, color: '#888' };
  };

  // 进入沉浸式场景
  if (immersiveBubble) {
    return (
      <ImmersiveBubble 
        bubbleId={immersiveBubble}
        onExit={() => setImmersiveBubble(null)}
      />
    );
  }

  return (
    <div 
      className="p-6"
      style={{ minHeight: 'calc(100vh - 100px)' }}
    >
      {/* 返回按钮 */}
      <motion.button
        onClick={() => setViewMode('nebula')}
        className="mb-6 px-4 py-2 bg-[#FF9900] rounded-full text-black font-bold flex items-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <ArrowLeft className="w-4 h-4" />
        RETURN TO TACTICAL
      </motion.button>

      {/* 标题 */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-[#FF9900] mb-2">CONTEXT BUBBLES</h2>
        <p className="text-[#9999CC]">Select a bubble to enter immersive simulation</p>
      </div>

      {/* 气泡网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockBubbles.map((bubble, index) => {
          const state = getStateLabel(bubble.state);
          const isSelected = selectedBubble === bubble.id;
          const sceneInfo = sceneLabels[bubble.sceneType];

          return (
            <motion.div
              key={bubble.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedBubble(isSelected ? null : bubble.id)}
              className={`
                relative p-6 rounded-2xl cursor-pointer transition-all
                ${isSelected ? 'ring-2 ring-offset-2' : ''}
              `}
              style={{
                background: isSelected ? bubble.color + '20' : '#1a1a2e',
                border: '2px solid ' + bubble.color,
                boxShadow: isSelected ? `0 0 30px ${bubble.color}40` : undefined,
              }}
            >
              {/* 场景标签 */}
              <div 
                className="absolute -top-3 -right-3 px-3 py-1 rounded-full text-xs font-bold"
                style={{ backgroundColor: bubble.color, color: '#000' }}
              >
                {sceneInfo.icon} {sceneInfo.name}
              </div>

              {/* 头部 */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: bubble.color + '20' }}
                  >
                    <Circle className="w-6 h-6" style={{ color: bubble.color }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">{bubble.keyword}</h3>
                    <span 
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: state.color + '20', color: state.color }}
                    >
                      {state.text}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold" style={{ color: bubble.color }}>
                    {Math.round(bubble.heat * 100)}°
                  </div>
                  <p className="text-xs text-gray-500">HEAT</p>
                </div>
              </div>

              {/* 预览内容 */}
              <div className="space-y-1 mb-4">
                {bubble.preview.map((text, i) => (
                  <p key={i} className="text-sm text-gray-400 truncate">
                    "{text}"
                  </p>
                ))}
              </div>

              {/* 统计 */}
              <div className="flex items-center gap-4 text-sm text-gray-500 pt-4 border-t border-white/5">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{bubble.participants} CREW</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  <span>{bubble.itemCount} MSGS</span>
                </div>
                <div className="ml-auto text-xs">{bubble.lastActive}</div>
              </div>

              {/* 进入模拟按钮 */}
              {isSelected && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setImmersiveBubble(bubble.id);
                  }}
                  className="mt-4 w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                  style={{ 
                    backgroundColor: bubble.color,
                    color: '#000'
                  }}
                  whileHover={{ scale: 1.02, boxShadow: `0 0 20px ${bubble.color}` }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Zap className="w-5 h-5" />
                  ENTER SIMULATION
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* 提示 */}
      <div className="mt-8 p-4 bg-[#1a1a2e] rounded-2xl border border-[#9999CC]/30">
        <p className="text-[#9999CC] text-sm">
          <span className="text-[#FF9900] font-bold">TIP:</span> Each bubble contains an immersive 3D environment. 
          Keywords in your messages will trigger automatic scene transitions. 
          Try mentioning "海边" for the beach, "会议" for the briefing room, or just chat in Ten Forward.
        </p>
      </div>
    </div>
  );
}
