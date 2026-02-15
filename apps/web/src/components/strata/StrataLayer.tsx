import { motion } from 'framer-motion';
import { Flame, Mountain, Gem, Bone } from 'lucide-react';
import type { StrataType } from '@social-nebula/core';
import { STRATA_VISUALS } from '@social-nebula/core';

interface StrataLayerProps {
  data: {
    type: StrataType;
    title: string;
    period: string;
    description: string;
    items: {
      id: string;
      content: string;
      date: number;
      emotion: string;
      heat: number;
      isKeyNode?: boolean;
    }[];
  };
  index: number;
  protrusions: string[];
  onItemClick: (id: string) => void;
}

const strataIcons = {
  surface: Flame,
  weathered: Mountain,
  mineral: Gem,
  fossil: Bone,
};

const strataGradients = {
  surface: 'from-orange-900/40 via-red-900/30 to-transparent',
  weathered: 'from-stone-800/40 via-stone-700/30 to-transparent',
  mineral: 'from-cyan-900/40 via-teal-900/30 to-transparent',
  fossil: 'from-slate-800/40 via-slate-700/30 to-transparent',
};

export default function StrataLayer({ data, index, protrusions, onItemClick }: StrataLayerProps) {
  const Icon = strataIcons[data.type];
  const visual = STRATA_VISUALS[data.type.toUpperCase() as keyof typeof STRATA_VISUALS];

  return (
    <div 
      className={`min-h-screen relative py-20 px-8`}
      style={{ 
        scrollSnapAlign: 'start',
        background: `linear-gradient(to bottom, ${visual.color.join(',')}20, transparent)`
      }}
    >
      {/* 层标题 */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `rgba(${visual.color.join(',')}, 0.2)` }}
          >
            <Icon className="w-8 h-8" style={{ color: `rgb(${visual.color.join(',')})` }} />
          </div>
          <div>
            <h3 className="text-3xl font-bold">{data.title}</h3>
            <p className="text-gray-400">{data.period}</p>
          </div>
        </div>
        <p className="text-gray-500 max-w-md">{data.description}</p>
      </motion.div>

      {/* 内容网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.items.map((item, itemIndex) => {
          const isProtrusion = protrusions.includes(item.id);
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: isProtrusion ? -20 : 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: itemIndex * 0.1 }}
              onClick={() => onItemClick(item.id)}
              className={`
                relative glass rounded-xl p-6 cursor-pointer
                transition-all duration-500
                ${isProtrusion ? 'ring-2 ring-nebula-resonance shadow-lg shadow-nebula-resonance/20' : ''}
                hover:bg-white/10
              `}
            >
              {/* 隆起效果 */}
              {isProtrusion && (
                <motion.div
                  className="absolute -top-2 -right-2 w-6 h-6 bg-nebula-resonance rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}

              {/* 关键节点标记 */}
              {item.isKeyNode && (
                <div className="absolute top-4 right-4">
                  <Gem className="w-5 h-5 text-nebula-excitement" />
                </div>
              )}

              {/* 内容 */}
              <p className="text-sm mb-4 line-clamp-3">{item.content}</p>
              
              {/* 元信息 */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{new Date(item.date).toLocaleDateString('zh-CN')}</span>
                <div className="flex items-center gap-2">
                  <span className={`capitalize emotion-${item.emotion}`}>
                    {item.emotion}
                  </span>
                  <div 
                    className="w-8 h-1 rounded-full bg-white/20"
                    title={`热度: ${Math.round(item.heat * 100)}%`}
                  >
                    <div 
                      className="h-full rounded-full bg-nebula-primary"
                      style={{ width: `${item.heat * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 温度/活跃度指示 */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl"
                style={{ 
                  backgroundColor: `rgba(${visual.color.join(',')}, ${item.heat * 0.5})`
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* 层边界纹理 */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ 
          background: `linear-gradient(to right, transparent, rgb(${visual.color.join(',')}), transparent)`
        }}
      />
    </div>
  );
}
