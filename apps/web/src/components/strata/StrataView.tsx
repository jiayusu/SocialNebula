import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, Clock, Sparkles, ArrowLeft } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import StrataLayer from './StrataLayer';
import TimeCapsule from './TimeCapsule';
import StrataNavigation from './StrataNavigation';
import type { StrataType } from '@social-nebula/core';

const mockStrataData = [
  {
    type: 'surface' as StrataType,
    title: '表层',
    period: '最近7天',
    description: '炽热岩浆纹理，高交互',
    items: [
      { id: '1', content: '今天天气真好，心情不错', date: Date.now() - 86400000, emotion: 'joy', heat: 0.9 },
      { id: '2', content: '刚完成了一个项目，兴奋', date: Date.now() - 172800000, emotion: 'excitement', heat: 0.8 },
      { id: '3', content: '有点焦虑，但还好', date: Date.now() - 259200000, emotion: 'anxiety', heat: 0.6 },
    ],
  },
  {
    type: 'weathered' as StrataType,
    title: '风化层',
    period: '1-12个月',
    description: '岩石纹理，自动摘要',
    items: [
      { id: '4', content: '去年冬天的旅行回忆', date: Date.now() - 90 * 86400000, emotion: 'resonance', heat: 0.5 },
      { id: '5', content: '工作压力有点大的那段时间', date: Date.now() - 180 * 86400000, emotion: 'anxiety', heat: 0.4 },
    ],
  },
  {
    type: 'mineral' as StrataType,
    title: '矿脉层',
    period: '1-10年',
    description: '晶体纹理，关键节点高亮',
    items: [
      { id: '6', content: '大学毕业那天', date: Date.now() - 3 * 365 * 86400000, emotion: 'joy', heat: 0.3, isKeyNode: true },
      { id: '7', content: '第一次工作', date: Date.now() - 5 * 365 * 86400000, emotion: 'excitement', heat: 0.2 },
    ],
  },
  {
    type: 'fossil' as StrataType,
    title: '化石层',
    period: '10年以上',
    description: '冰冷化石，珍贵记忆',
    items: [
      { id: '8', content: '童年最珍贵的回忆', date: Date.now() - 15 * 365 * 86400000, emotion: 'resonance', heat: 0.1, isKeyNode: true },
    ],
  },
];

export default function StrataView() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setViewMode } = useAppStore();
  const { scrollYProgress } = useScroll({ container: containerRef });
  const [selectedCapsule, setSelectedCapsule] = useState<string | null>(null);
  const [showNavigation, setShowNavigation] = useState(false);
  const [protrusions, setProtrusions] = useState<string[]>([]);
  
  useEffect(() => {
    const timer = setTimeout(() => setProtrusions(['4', '6']), 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToLayer = (direction: 'up' | 'down') => {
    if (!containerRef.current) return;
    const scrollAmount = window.innerHeight * 0.8;
    containerRef.current.scrollBy({
      top: direction === 'down' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div 
      className="relative rounded-3xl overflow-hidden border border-white/10"
      style={{ height: 'calc(100vh - 120px)' }}
    >
      {/* 背景 */}
      <div className="absolute inset-0" style={{ 
        background: 'linear-gradient(180deg, #0a0a1a 0%, #000000 100%)' 
      }} />

      {/* 返回按钮 */}
      <motion.button
        onClick={() => setViewMode('nebula')}
        className="absolute top-4 left-4 z-20 flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-gray-400 hover:text-white transition-colors"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <ArrowLeft className="w-4 h-4" />
        返回星云
      </motion.button>

      {/* 滚动容器 */}
      <div 
        ref={containerRef}
        className="h-full overflow-y-auto overflow-x-hidden scroll-smooth relative"
        style={{ scrollSnapType: 'y mandatory' }}
      >
        {/* 标题区域 */}
        <div className="h-screen flex flex-col items-center justify-center relative" style={{ scrollSnapAlign: 'start' }}>
          <motion.div className="text-center">
            <h2 className="text-5xl font-light mb-4" style={{ 
              background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #ffe66d 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              记忆地质层
            </h2>
            <p className="text-gray-500 mb-8">向下滚动，探索时间的沉积</p>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-20"
          >
            <ChevronDown className="w-8 h-8 text-gray-600" />
          </motion.div>
        </div>

        {/* 地质层 */}
        {mockStrataData.map((layer, index) => (
          <StrataLayer
            key={layer.type}
            data={layer}
            index={index}
            protrusions={protrusions}
            onItemClick={setSelectedCapsule}
          />
        ))}

        <div className="h-40 flex items-center justify-center" style={{ scrollSnapAlign: 'end' }}>
          <p className="text-gray-600 text-sm">你已到达记忆的深处</p>
        </div>
      </div>

      {/* 滚动控制 */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
        <motion.button
          onClick={() => scrollToLayer('up')}
          className="p-3 rounded-xl transition-colors"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>
        <motion.button
          onClick={() => scrollToLayer('down')}
          className="p-3 rounded-xl transition-colors"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </div>

      {/* 地层共振提示 */}
      <AnimatePresence>
        {protrusions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="absolute top-4 right-4 rounded-xl p-4 max-w-xs z-10"
            style={{ 
              backgroundColor: 'rgba(167, 139, 250, 0.1)',
              border: '1px solid rgba(167, 139, 250, 0.3)'
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="font-medium text-purple-400">地层共振</span>
            </div>
            <p className="text-sm text-gray-400">
              当前语境与历史记忆产生共鸣，{protrusions.length} 条内容已隆起
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 语境导航 */}
      <motion.button
        onClick={() => setShowNavigation(true)}
        className="absolute bottom-4 left-4 px-4 py-2 rounded-xl flex items-center gap-2 text-sm transition-colors z-10"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      >
        <Clock className="w-4 h-4" />
        语境导航
      </motion.button>

      {/* 弹窗 */}
      <AnimatePresence>
        {selectedCapsule && (
          <TimeCapsule itemId={selectedCapsule} onClose={() => setSelectedCapsule(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showNavigation && <StrataNavigation onClose={() => setShowNavigation(false)} />}
      </AnimatePresence>
    </div>
  );
}
