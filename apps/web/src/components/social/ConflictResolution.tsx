import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Swords, 
  Clock, 
  Ghost,
  Gavel,
  Trash2,
  AlertTriangle,
  User,
  MessageSquare
} from 'lucide-react';

interface ConflictResolutionProps {
  isOpen: boolean;
  onClose: () => void;
  conflictData?: {
    withUser: string;
    negativeEmotionScore: number;
    lastMessages: string[];
  };
}

type ResolutionMode = 'romulan' | 'klingon' | 'temporal' | null;

export function ConflictResolution({ 
  isOpen, 
  onClose,
  conflictData 
}: ConflictResolutionProps) {
  const [selectedMode, setSelectedMode] = useState<ResolutionMode>(null);
  const [countdown, setCountdown] = useState(24 * 60 * 60); // 24 hours in seconds
  const [mediatorJoined, setMediatorJoined] = useState(false);
  const [timeTravelConfirmed, setTimeTravelConfirmed] = useState(false);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const modes = [
    {
      id: 'romulan' as const,
      title: 'ROMULAN NEUTRAL ZONE',
      icon: Shield,
      color: '#CC3333',
      description: '24-hour subspace isolation enforced',
      effect: 'Cannot send messages. Only ghost signals visible.'
    },
    {
      id: 'klingon' as const,
      title: 'KLINGON ARBITRATION',
      icon: Swords,
      color: '#FF6600',
      description: 'Honorable mediator intervention',
      effect: 'Klingon judge hologram mediates dispute'
    },
    {
      id: 'temporal' as const,
      title: 'TEMPORAL COLD WAR',
      icon: Clock,
      color: '#6699CC',
      description: 'Timeline branch reorganization',
      effect: 'Delete conflict messages, reset timeline'
    }
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="w-full max-w-3xl"
        >
          {/* 警告头部 */}
          <div className="flex gap-2 mb-2">
            <div className="h-12 flex-1 bg-[#CC3333] rounded-r-full flex items-center px-6">
              <AlertTriangle className="w-6 h-6 text-white mr-3" />
              <span className="text-white font-bold tracking-widest">CONFLICT DETECTED</span>
            </div>
            <div className="h-12 w-32 bg-[#FF9900] rounded-full flex items-center justify-center">
              <span className="text-black font-bold">NEGATIVE: {conflictData?.negativeEmotionScore}%</span>
            </div>
          </div>

          <div className="bg-[#1a1a2e] rounded-3xl border-2 border-[#CC3333] p-8">
            {!selectedMode ? (
              <>
                <h2 className="text-2xl font-bold text-white mb-2 text-center">
                  SELECT RESOLUTION PROTOCOL
                </h2>
                <p className="text-[#9999CC] text-center mb-8">
                  Semantic analysis indicates escalating negative sentiment
                </p>

                <div className="grid grid-cols-3 gap-4">
                  {modes.map((mode) => {
                    const Icon = mode.icon;
                    return (
                      <motion.button
                        key={mode.id}
                        onClick={() => setSelectedMode(mode.id)}
                        whileHover={{ scale: 1.02 }}
                        className="p-6 rounded-2xl border-2 transition-all text-left"
                        style={{ 
                          borderColor: mode.color,
                          backgroundColor: mode.color + '10'
                        }}
                      >
                        <Icon className="w-10 h-10 mb-4" style={{ color: mode.color }} />
                        <h3 className="font-bold text-white mb-2">{mode.title}</h3>
                        <p className="text-xs text-[#9999CC] mb-3">{mode.description}</p>
                        <p className="text-xs" style={{ color: mode.color }}>{mode.effect}</p>
                      </motion.button>
                    );
                  })}
                </div>

                {/* 最后消息预览 */}
                <div className="mt-8 bg-black/50 rounded-xl p-4">
                  <p className="text-[#9999CC] text-xs mb-2">LAST TRANSMISSIONS (ANALYZED)</p>
                  {conflictData?.lastMessages.map((msg, i) => (
                    <div key={i} className="flex items-start gap-2 py-1">
                      <span className="text-[#CC3333]">▸</span>
                      <span className="text-gray-400 text-sm truncate">{msg}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : selectedMode === 'romulan' ? (
              <div className="text-center py-8">
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#CC333320', border: '4px solid #CC3333' }}
                >
                  <Ghost className="w-16 h-16 text-[#CC3333]" />
                </motion.div>

                <h2 className="text-3xl font-bold text-[#CC3333] mb-4">SUBSPACE ISOLATION ACTIVE</h2>
                
                <div className="text-6xl font-bold text-white mb-4 font-mono">
                  {formatTime(countdown)}
                </div>
                
                <p className="text-[#9999CC] mb-8">
                  You and {conflictData?.withUser} are in 24-hour Romulan Neutral Zone
                </p>

                <div className="bg-black/50 rounded-xl p-6 mb-6">
                  <h3 className="text-[#CC3333] font-bold mb-4">GHOST SIGNALS ONLY</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 opacity-30">
                      <Ghost className="w-5 h-5 text-[#999]" />
                      <span className="text-gray-500">Last seen: 2 minutes ago</span>
                    </div>
                    <div className="flex items-center gap-3 opacity-30">
                      <Ghost className="w-5 h-5 text-[#999]" />
                      <span className="text-gray-500">Typing...</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedMode(null)}
                  className="px-8 py-3 border-2 border-[#999] text-[#999] rounded-full font-bold"
                >
                  UNDERSTOOD
                </button>
              </div>
            ) : selectedMode === 'klingon' ? (
              <div className="py-4">
                <h2 className="text-2xl font-bold text-[#FF6600] mb-6 text-center">
                  KLINGON ARBITRATION COURT
                </h2>

                {!mediatorJoined ? (
                  <div className="text-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-32 h-32 mx-auto mb-6 bg-[#FF6600] rounded-full flex items-center justify-center"
                    >
                      <Gavel className="w-16 h-16 text-black" />
                    </motion.div>

                    <p className="text-white mb-4">Summoning honorable mediator...</p>
                    
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#9999CC] rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-black font-bold">YOU</span>
                        </div>
                      </div>
                      <span className="text-[#FF6600] text-2xl">⚔️</span>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#CC3333] rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-black font-bold">{conflictData?.withUser[0]}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setMediatorJoined(true)}
                      className="px-8 py-3 bg-[#FF6600] text-black rounded-full font-bold"
                    >
                      REQUEST MEDIATOR
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-40 h-40 mx-auto mb-4 bg-[#FF6600] rounded-2xl flex items-center justify-center border-4 border-[#FF9900]">
                      <div className="text-center">
                        <Swords className="w-16 h-16 text-black mx-auto mb-2" />
                        <span className="text-black font-bold text-xs">JUDGE TORGA</span>
                      </div>
                    </div>

                    <div className="bg-black/50 rounded-xl p-4 mb-4 text-left">
                      <p className="text-[#FF6600] font-bold mb-2">JUDGE TORGA:</p>
                      <p className="text-white text-sm">
                        "I find both parties guilty of... emotional weakness! 
                        A true warrior controls their temper. 
                        You will settle this dispute with honor, 
                        or face the consequences!"
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 py-3 bg-[#CC3333] text-white rounded-xl font-bold">
                        ACCEPT RULING
                      </button>
                      <button 
                        onClick={() => setSelectedMode(null)}
                        className="flex-1 py-3 border-2 border-[#999] text-[#999] rounded-xl"
                      >
                        DISHONORABLE
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : selectedMode === 'temporal' ? (
              <div className="text-center py-4">
                <h2 className="text-2xl font-bold text-[#6699CC] mb-6">
                  TEMPORAL AGENCY INTERVENTION
                </h2>

                <div className="relative w-48 h-48 mx-auto mb-6">
                  {/* 时间线动画 */}
                  <motion.div
                    className="absolute inset-0 border-4 border-[#6699CC] rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    style={{ borderStyle: 'dashed' }}
                  />
                  <motion.div
                    className="absolute inset-4 border-4 border-[#FF9900] rounded-full"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="absolute inset-8 bg-[#6699CC]/20 rounded-full flex items-center justify-center">
                    <Clock className="w-16 h-16 text-[#6699CC]" />
                  </div>
                </div>

                <p className="text-white mb-6">
                  Timeline divergence detected at conflict point.
                  <br />
                  <span className="text-[#6699CC]">Temporal agents recommend timeline reorganization.</span>
                </p>

                <div className="bg-black/50 rounded-xl p-4 mb-6">
                  <h3 className="text-[#6699CC] font-bold mb-3 flex items-center gap-2">
                    <Trash2 className="w-5 h-5" />
                    MESSAGES TO BE ERASED
                  </h3>
                  <div className="space-y-2 text-left">
                    {conflictData?.lastMessages.map((msg, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 line-through">
                        <span>#{i + 1}</span>
                        <span className="truncate">{msg}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 mb-6">
                  <input 
                    type="checkbox" 
                    checked={timeTravelConfirmed}
                    onChange={(e) => setTimeTravelConfirmed(e.target.checked)}
                    className="w-5 h-5"
                  />
                  <span className="text-[#999]">
                    I understand this will alter the timeline
                  </span>
                </div>

                <button
                  disabled={!timeTravelConfirmed}
                  onClick={onClose}
                  className="px-8 py-3 bg-[#6699CC] text-black rounded-full font-bold disabled:opacity-50"
                >
                  EXECUTE TEMPORAL RESET
                </button>
              </div>
            ) : null}
          </div>

          {/* 底部 */}
          {selectedMode && (
            <div className="flex gap-2 mt-2">
              <button 
                onClick={() => setSelectedMode(null)}
                className="h-10 px-6 bg-[#999] rounded-l-full text-black font-bold"
              >
                BACK
              </button>
              <div className="h-10 flex-1 bg-[#1a1a2e] rounded-full" />
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
