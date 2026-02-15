import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Radio, 
  User, 
  Check, 
  X, 
  Zap,
  Sparkles,
  Scan
} from 'lucide-react';

interface TeleportRequestProps {
  isOpen: boolean;
  onClose: () => void;
  targetUser?: {
    id: string;
    name: string;
    avatar: string;
    currentScene: string;
  };
  onRequestSend?: () => void;
}

// 传送请求流程
export function TeleportRequest({ 
  isOpen, 
  onClose, 
  targetUser,
  onRequestSend 
}: TeleportRequestProps) {
  const [step, setStep] = useState<'scanning' | 'requesting' | 'accepted' | 'materializing'>('scanning');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setStep('scanning');
      setProgress(0);
      return;
    }

    // 模拟扫描过程
    const timer = setTimeout(() => {
      setStep('requesting');
    }, 2000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // 模拟对方接受
  const handleSendRequest = () => {
    setStep('requesting');
    onRequestSend?.();
    
    // 模拟对方接受（3秒后）
    setTimeout(() => {
      setStep('accepted');
      // 开始物质化
      setTimeout(() => {
        setStep('materializing');
        // 物质化动画
        let p = 0;
        const interval = setInterval(() => {
          p += 2;
          setProgress(p);
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              onClose();
            }, 500);
          }
        }, 50);
      }, 1500);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="w-full max-w-lg"
        >
          {/* LCARS 顶部装饰 */}
          <div className="flex gap-2 mb-2">
            <div className="h-8 flex-1 bg-[#FF9900] rounded-r-full" />
            <div className="h-8 w-24 bg-[#FFCC00] rounded-full" />
          </div>

          <div className="bg-[#1a1a2e] rounded-3xl border-2 border-[#FF9900] p-8">
            {step === 'scanning' && (
              <div className="text-center py-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-24 h-24 mx-auto mb-6"
                >
                  <Scan className="w-24 h-24 text-[#FF9900]" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#FF9900] mb-2">SCANNING HOLODECK</h3>
                <p className="text-[#9999CC]">Detecting active simulation...</p>
                <div className="mt-6 h-2 bg-black rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2 }}
                    className="h-full bg-[#FF9900]"
                  />
                </div>
              </div>
            )}

            {step === 'requesting' && (
              <div className="text-center py-8">
                <div className="flex items-center justify-center gap-8 mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[#FF9900] rounded-full flex items-center justify-center mx-auto mb-2">
                      <User className="w-8 h-8 text-black" />
                    </div>
                    <p className="text-white text-sm">YOU</p>
                  </div>
                  
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Radio className="w-12 h-12 text-[#FF9900]" />
                  </motion.div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[#9999CC] rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-black font-bold">{targetUser?.name[0]}</span>
                    </div>
                    <p className="text-white text-sm">{targetUser?.name}</p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#FF9900] mb-2">AWAITING CLEARANCE</h3>
                <p className="text-[#9999CC] mb-6">Request sent to {targetUser?.name}'s holodeck</p>

                <div className="flex gap-4 justify-center">
                  <button 
                    onClick={onClose}
                    className="px-6 py-3 border-2 border-[#CC3333] text-[#CC3333] rounded-full font-bold"
                  >
                    CANCEL
                  </button>
                  <button 
                    onClick={handleSendRequest}
                    className="px-6 py-3 bg-[#FF9900] text-black rounded-full font-bold"
                  >
                    SEND REQUEST
                  </button>
                </div>
              </div>
            )}

            {step === 'accepted' && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 mx-auto mb-6 bg-[#4ECDC4] rounded-full flex items-center justify-center"
                >
                  <Check className="w-12 h-12 text-black" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#4ECDC4] mb-2">REQUEST ACCEPTED</h3>
                <p className="text-[#9999CC]">{targetUser?.name} has granted access</p>
                <p className="text-[#FF9900] text-sm mt-4">Initiating materialization sequence...</p>
              </div>
            )}

            {step === 'materializing' && (
              <div className="text-center py-12">
                <h3 className="text-2xl font-bold text-[#FF9900] mb-6">MATERIALIZING</h3>
                
                {/* 物质化动画 */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <motion.div
                    className="absolute inset-0 border-4 border-[#FF9900] rounded-full"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [1, 0.5, 1]
                    }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                  <div className="absolute inset-4 bg-[#FF9900] rounded-full flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-black" />
                  </div>
                </div>

                <div className="h-4 bg-black rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-[#FF9900] transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-[#9999CC] text-2xl font-bold">{progress}%</p>
                <p className="text-[#9999CC] text-xs mt-2">Pattern buffer stability: NOMINAL</p>
              </div>
            )}
          </div>

          {/* LCARS 底部装饰 */}
          <div className="flex gap-2 mt-2">
            <div className="h-4 w-32 bg-[#CC6699] rounded-l-full" />
            <div className="h-4 flex-1 bg-[#9999CC] rounded-full" />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
