import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Share2, Bookmark } from 'lucide-react';

const resonancePoints = [
  { 
    type: 'emotion', 
    label: '情绪共振', 
    value: 0.87,
    description: '焦虑与兴奋交织的复杂情绪' 
  },
  { 
    type: 'context', 
    label: '语境匹配', 
    value: 0.72,
    description: '处于相似的人生阶段' 
  },
  { 
    type: 'history', 
    label: '历史关联', 
    value: 0.65,
    description: '与3个月前的某条动态相似' 
  },
  { 
    type: 'social', 
    label: '社交网络', 
    value: 0.54,
    description: '有5位共同关注的联系人共鸣' 
  },
];

export default function ResonancePanel() {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-nebula-resonance" />
        <h3 className="font-semibold">潜台词分析</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {resonancePoints.map((point, index) => (
          <motion.div
            key={point.type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 rounded-lg p-3"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">{point.label}</span>
              <span className="text-sm font-bold text-nebula-resonance">
                {Math.round(point.value * 100)}%
              </span>
            </div>
            
            {/* 进度条 */}
            <div className="h-1 bg-white/10 rounded-full mb-2">
              <motion.div
                className="h-full bg-gradient-to-r from-nebula-primary to-nebula-resonance rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${point.value * 100}%` }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
              />
            </div>
            
            <p className="text-xs text-gray-500">{point.description}</p>
          </motion.div>
        ))}
      </div>

      {/* 操作建议 */}
      <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 flex items-center justify-center gap-2 py-2 bg-nebula-primary/20 
                     hover:bg-nebula-primary/30 rounded-lg transition-colors text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          回应共鸣
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 
                     hover:bg-white/10 rounded-lg transition-colors text-sm"
        >
          <Share2 className="w-4 h-4" />
          分享
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 
                     hover:bg-white/10 rounded-lg transition-colors text-sm"
        >
          <Bookmark className="w-4 h-4" />
          收藏
        </motion.button>
      </div>
    </div>
  );
}
