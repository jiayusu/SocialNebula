import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Sparkles } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

const journeyData = [
  { id: '1', date: '2小时前', title: '深夜思绪', content: '突然想到很多关于未来的可能性...', emotion: 'anxiety', heat: 0.7, layer: 'surface', color: '#FF9900' },
  { id: '2', date: '昨天', title: '朋友聚会', content: '和老朋友们一起吃饭...', emotion: 'joy', heat: 0.9, layer: 'surface', color: '#FFCC00' },
  { id: '3', date: '3天前', title: '工作突破', content: '终于解决了困扰一周的技术难题！', emotion: 'excitement', heat: 0.95, layer: 'surface', color: '#FF9900' },
  { id: '4', date: '3个月前', title: '搬家', content: '离开了生活三年的城市...', emotion: 'resonance', heat: 0.8, layer: 'weathered', color: '#CC6699' },
  { id: '5', date: '3年前', title: '毕业', content: '大学毕业，和室友们的最后一晚...', emotion: 'resonance', heat: 0.9, layer: 'mineral', color: '#9999CC' },
];

const layerConfig = {
  surface: { label: '表层', period: '0-7天', color: '#FF9900' },
  weathered: { label: '风化层', period: '1-12月', color: '#FFCC00' },
  mineral: { label: '矿脉层', period: '1-10年', color: '#CC6699' },
  fossil: { label: '化石层', period: '10年+', color: '#9999CC' },
};

export default function SimpleStrataView() {
  const { setViewMode } = useAppStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div style={{ minHeight: '100vh', background: '#000', padding: '20px' }}>
      {/* 返回按钮 */}
      <button 
        onClick={() => setViewMode('nebula')}
        style={{ 
          padding: '10px 20px', 
          background: '#FF9900', 
          color: '#000',
          border: 'none',
          borderRadius: '20px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        <ArrowLeft style={{ width: 16, height: 16, display: 'inline', marginRight: 8 }} />
        RETURN TO TACTICAL
      </button>

      <h1 style={{ color: '#FF9900', fontSize: '2rem', margin: '20px 0' }}>MEMORY ARCHIVE</h1>

      {/* 旅程列表 */}
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {journeyData.map((item, index) => {
          const config = layerConfig[item.layer as keyof typeof layerConfig];
          const isSelected = selectedId === item.id;
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedId(isSelected ? null : item.id)}
              style={{
                background: isSelected ? config.color + '20' : '#1a1a2e',
                border: '2px solid ' + config.color,
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '16px',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <span style={{ 
                  background: config.color, 
                  color: '#000', 
                  padding: '4px 12px', 
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold'
                }}>
                  {config.label}
                </span>
                <span style={{ color: '#999', fontSize: '0.8rem' }}>{item.date}</span>
              </div>
              
              <h3 style={{ color: '#fff', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ color: '#ccc', fontSize: '0.9rem' }}>{item.content}</p>
              
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles style={{ width: 16, height: 16, color: config.color }} />
                <span style={{ color: config.color }}>{Math.round(item.heat * 100)}% RESONANCE</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
