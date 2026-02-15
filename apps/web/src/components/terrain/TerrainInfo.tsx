import { motion } from 'framer-motion';
import { TrendingUp, Users, Heart, Zap } from 'lucide-react';

const emotionLegend = [
  { label: '焦虑', color: '#6495ED', description: '蓝色区域' },
  { label: '兴奋', color: '#FFA500', description: '橙色区域' },
  { label: '共鸣', color: '#9370DB', description: '紫色区域' },
];

export default function TerrainInfo() {
  return (
    <div className="glass rounded-xl p-4 space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-1">情绪地形</h3>
        <p className="text-sm text-gray-400">
          双指捏合进入深度视图，探索潜台词
        </p>
      </div>

      {/* 情绪图例 */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-500 uppercase">颜色映射</p>
        {emotionLegend.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm">{item.label}</span>
            <span className="text-xs text-gray-500">{item.description}</span>
          </div>
        ))}
      </div>

      {/* 统计数据 */}
      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-nebula-excitement" />
          <div>
            <p className="text-xs text-gray-500">互动强度</p>
            <p className="text-sm font-medium">87%</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-nebula-primary" />
          <div>
            <p className="text-xs text-gray-500">共鸣人数</p>
            <p className="text-sm font-medium">23人</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-red-400" />
          <div>
            <p className="text-xs text-gray-500">情感强度</p>
            <p className="text-sm font-medium">高</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          <div>
            <p className="text-xs text-gray-500">活跃指数</p>
            <p className="text-sm font-medium">92%</p>
          </div>
        </div>
      </div>

      {/* 共鸣提示 */}
      <motion.div 
        className="bg-nebula-resonance/20 rounded-lg p-3 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-nebula-resonance font-medium">💫 发现共鸣</p>
        <p className="text-gray-400 text-xs mt-1">
          这条内容与你历史情绪地形相似度 87%
        </p>
      </motion.div>
    </div>
  );
}
