import { motion } from 'framer-motion';
import { X, Clock, MapPin, Cloud, Heart } from 'lucide-react';

interface TimeCapsuleProps {
  itemId: string;
  onClose: () => void;
}

// 模拟时间胶囊数据
const mockCapsuleData: Record<string, {
  content: string;
  date: string;
  emotion: string;
  context: {
    weather: string;
    location: string;
    bioState: string;
  };
  field: {
    intimacy: number;
    professional: number;
    interest: number;
  };
}> = {
  '6': {
    content: '大学毕业那天',
    date: '2020年6月15日',
    emotion: 'joy',
    context: {
      weather: '晴朗，28°C',
      location: '北京·清华大学',
      bioState: '兴奋，心率92bpm',
    },
    field: {
      intimacy: 0.3,
      professional: 0.9,
      interest: 0.7,
    },
  },
};

export default function TimeCapsule({ itemId, onClose }: TimeCapsuleProps) {
  const data = mockCapsuleData[itemId] || {
    content: '历史内容',
    date: '未知日期',
    emotion: 'neutral',
    context: {
      weather: '未知',
      location: '未知',
      bioState: '无记录',
    },
    field: {
      intimacy: 0.5,
      professional: 0.5,
      interest: 0.5,
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass rounded-2xl p-6 max-w-lg w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 标题 */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-nebula-primary" />
            <span className="text-sm text-gray-400">时间胶囊</span>
          </div>
          <h3 className="text-2xl font-bold">{data.content}</h3>
          <p className="text-gray-400 mt-1">{data.date}</p>
        </div>

        {/* 原始状态 */}
        <div className="space-y-4">
          <h4 className="font-medium text-gray-300">当时的语境</h4>
          
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <Cloud className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-sm text-gray-500">天气</p>
                <p className="text-sm">{data.context.weather}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <MapPin className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-sm text-gray-500">位置</p>
                <p className="text-sm">{data.context.location}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <Heart className="w-5 h-5 text-pink-400" />
              <div>
                <p className="text-sm text-gray-500">生物状态</p>
                <p className="text-sm">{data.context.bioState}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 场域坐标 */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <h4 className="font-medium text-gray-300 mb-3">场域坐标</h4>
          <div className="space-y-2">
            {Object.entries(data.field).map(([key, value]) => (
              <div key={key} className="flex items-center gap-3">
                <span className="text-sm text-gray-500 w-20 capitalize">{key}</span>
                <div className="flex-1 h-2 bg-white/10 rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value * 100}%` }}
                    className="h-full bg-nebula-primary rounded-full"
                  />
                </div>
                <span className="text-sm w-12 text-right">{Math.round(value * 100)}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* 操作 */}
        <div className="mt-6 pt-6 border-t border-white/10 flex gap-3">
          <button className="flex-1 py-2 bg-nebula-primary/20 hover:bg-nebula-primary/30 
                           rounded-lg transition-colors text-sm">
            分享回忆
          </button>
          <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 
                           rounded-lg transition-colors text-sm">
            时光信使
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
