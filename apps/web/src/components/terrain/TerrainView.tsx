import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, BarChart3, ChevronLeft, Maximize2, Minimize2 } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import EmotionalTerrain from './EmotionalTerrain';

// LCARS 色彩
const LCARS = {
  orange: '#FF9900',
  gold: '#FFCC00',
  pink: '#CC6699',
  purple: '#9999CC',
  blue: '#6699CC',
};

// 模拟数据
const mockInteractions = [
  { emotion: { primary: 'excitement' as const, intensity: 0.8, purity: 0.9, secondary: [] }, strength: 0.9, position: [0.2, 0.3] as [number, number] },
  { emotion: { primary: 'resonance' as const, intensity: 0.7, purity: 0.8, secondary: [] }, strength: 0.7, position: [-0.3, 0.1] as [number, number] },
  { emotion: { primary: 'anxiety' as const, intensity: 0.5, purity: 0.6, secondary: [] }, strength: 0.5, position: [0.1, -0.2] as [number, number] },
  { emotion: { primary: 'joy' as const, intensity: 0.9, purity: 0.95, secondary: [] }, strength: 1.0, position: [-0.1, 0.4] as [number, number] },
];

// LCARS 数据面板
function DataPanel({ isDeepView }: { isDeepView: boolean }) {
  const metrics = [
    { label: 'RESONANCE', value: '87%', color: LCARS.gold },
    { label: 'ACTIVITY', value: '92%', color: LCARS.orange },
    { label: 'DEPTH', value: '64%', color: LCARS.pink },
  ];

  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="absolute top-4 left-4 w-72 flex flex-col gap-2 z-10"
    >
      {/* 标题�?*/}
      <div className="h-10 bg-[#FF9900] rounded-r-full flex items-center px-4">
        <BarChart3 className="w-5 h-5 text-black mr-2" />
        <span className="text-black font-bold text-sm tracking-wider">TOPOGRAPHIC DATA</span>
      </div>
      
      {/* 主面�?*/}
      <div className="bg-[#1a1a2e] rounded-r-3xl border-l-4 border-[#FF9900] p-4">
        <div className="space-y-4">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#9999CC] text-xs">{metric.label}</span>
                <span className="text-xl font-bold" style={{ color: metric.color }}>
                  {metric.value}
                </span>
              </div>
              <div className="h-3 bg-black rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: metric.value }}
                  className="h-full"
                  style={{ backgroundColor: metric.color }}
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* 情绪图例 */}
        <div className="mt-6 pt-4 border-t border-[#FF9900]/30">
          <p className="text-[#9999CC] text-xs mb-3">EMOTION MAPPING</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: LCARS.blue }} />
              <span className="text-white">ANXIETY</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: LCARS.orange }} />
              <span className="text-white">EXCITEMENT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: LCARS.purple }} />
              <span className="text-white">RESONANCE</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: LCARS.gold }} />
              <span className="text-white">JOY</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* 底部装饰 */}
      <div className="flex gap-2">
        <div className="h-6 w-16 bg-[#CC6699] rounded-r-full" />
        <div className="h-6 flex-1 bg-[#9999CC] rounded-full" />
      </div>
    </motion.div>
  );
}

// 深度分析面板
function DeepAnalysisPanel() {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 z-10"
    >
      <div className="flex gap-2">
        <div className="h-8 w-32 bg-[#FF9900] rounded-r-full" />
        <div className="h-8 flex-1 bg-[#1a1a2e] rounded-full flex items-center px-4 border border-[#FF9900]">
          <span className="text-[#FF9900] text-xs font-bold">SUBSPACE ANALYSIS ACTIVE</span>
        </div>
      </div>
      
      <div className="bg-[#1a1a2e] rounded-2xl border-t-4 border-[#FF9900] p-4">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'EMOTIONAL RESONANCE', value: '87%', color: LCARS.purple },
            { label: 'CONTEXT MATCH', value: '72%', color: LCARS.blue },
            { label: 'HISTORICAL LINK', value: '65%', color: LCARS.pink },
            { label: 'SOCIAL NETWORK', value: '54%', color: LCARS.gold },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-[#9999CC] text-xs mb-1">{item.label}</p>
              <p className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</p>
              <div className="h-1 bg-black rounded-full mt-2 overflow-hidden">
                <div 
                  className="h-full rounded-full"
                  style={{ width: item.value, backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function TerrainView() {
  const { setViewMode, isDeepView, setIsDeepView } = useAppStore();

  return (
    <div 
      className="relative w-full h-[calc(100vh-32px)] bg-black rounded-3xl overflow-hidden border-2 border-[#FF9900]"
    >
      {/* 返回按钮 */}
      <motion.button
        onClick={() => setViewMode('nebula')}
        className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold"
        style={{ backgroundColor: '#1a1a2e', color: '#FF9900', border: '2px solid #FF9900' }}
        whileHover={{ scale: 1.02, backgroundColor: '#FF9900', color: '#000' }}
        whileTap={{ scale: 0.98 }}
      >
        <ChevronLeft className="w-4 h-4" />
        RETURN TO TACTICAL
      </motion.button>

      {/* 3D Canvas */}
      <Canvas className="bg-transparent">
        <PerspectiveCamera makeDefault position={[0, 5, 10]} />
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          enableRotate={true}
          minDistance={3}
          maxDistance={20}
        />
        
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} color={LCARS.orange} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color={LCARS.gold} />
        
        <Suspense fallback={null}>
          <mesh rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -1, 0]}>
            <planeGeometry args={[10, 10, 32, 32]} />
            <meshStandardMaterial color="#1a1a2e" wireframe />
          </mesh>
        </Suspense>
      </Canvas>

      {/* 数据面板 */}
      <DataPanel isDeepView={isDeepView} />

      {/* 深度分析 */}
      <AnimatePresence>
        {isDeepView && <DeepAnalysisPanel />}
      </AnimatePresence>

      {/* 切换按钮 */}
      <motion.button
        onClick={() => setIsDeepView(!isDeepView)}
        className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ 
          backgroundColor: isDeepView ? '#FF9900' : '#1a1a2e',
          border: '2px solid #FF9900'
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isDeepView ? (
          <Minimize2 className="w-5 h-5 text-black" />
        ) : (
          <Maximize2 className="w-5 h-5 text-[#FF9900]" />
        )}
      </motion.button>

      {/* 顶部标题 */}
      <div className="absolute top-4 right-20 flex items-center gap-2">
        <div className="h-8 bg-[#1a1a2e] rounded-l-full flex items-center px-4 border border-[#9999CC]">
          <Activity className="w-4 h-4 text-[#9999CC] mr-2" />
          <span className="text-[#9999CC] text-xs font-bold">EMOTION TOPOLOGY</span>
        </div>
        <div className="h-8 w-16 bg-[#9999CC] rounded-r-full" />
      </div>

      {/* 底部装饰 */}
      <div className="absolute bottom-4 left-4 right-4 h-2 flex gap-2 pointer-events-none">
        <div className="w-24 bg-[#FF9900] rounded-full" />
        <div className="flex-1 bg-[#1a1a2e] rounded-full" />
        <div className="w-16 bg-[#CC6699] rounded-full" />
      </div>
    </div>
  );
}
