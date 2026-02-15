import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scan, 
  Radio, 
  Globe, 
  Shield, 
  Check,
  Sparkles,
  MessageCircle,
  Lock,
  Unlock
} from 'lucide-react';

interface FirstContactProps {
  isOpen: boolean;
  onClose: () => void;
  targetUser?: {
    id: string;
    name: string;
    signature: string;
  };
  onComplete?: () => void;
}

// 首次接触 - 添加好友的仪式感
type ContactStep = 
  | 'scanning' 
  | 'detected' 
  | 'analyzing' 
  | 'translation' 
  | 'treaty' 
  | 'exchange';

export function FirstContact({ 
  isOpen, 
  onClose, 
  targetUser,
  onComplete 
}: FirstContactProps) {
  const [step, setStep] = useState<ContactStep>('scanning');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [selectedTreaty, setSelectedTreaty] = useState<string[]>([]);
  const [safeTopics, setSafeTopics] = useState<string[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setStep('scanning');
      setAnalysisProgress(0);
      setSelectedTreaty([]);
      return;
    }

    // 自动流程
    const flow = async () => {
      // 扫描
      await wait(2000);
      setStep('detected');
      
      // 分析
      await wait(1500);
      setStep('analyzing');
      
      // 分析进度
      for (let i = 0; i <= 100; i += 10) {
        setAnalysisProgress(i);
        await wait(200);
      }
      
      await wait(500);
      setStep('translation');
      
      await wait(2000);
      setStep('treaty');
    };

    flow();
  }, [isOpen]);

  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const handleTreatySign = () => {
    setStep('exchange');
    // 生成安全话题
    setSafeTopics([
      '星际迷航剧集讨论',
      '科幻小说推荐',
      '太空探索新闻',
      'AI技术发展',
      '虚拟现实体验'
    ]);
  };

  const handleComplete = () => {
    onComplete?.();
    onClose();
  };

  if (!isOpen) return null;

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
          className="w-full max-w-2xl"
        >
          {/* LCARS 顶部 */}
          <div className="flex gap-2 mb-2">
            <div className="h-10 flex-1 bg-[#FF9900] rounded-r-full flex items-center px-6">
              <span className="text-black font-bold tracking-widest">FIRST CONTACT PROTOCOL</span>
            </div>
            <div className="h-10 w-20 bg-[#CC3333] rounded-full" />
          </div>

          <div className="bg-[#1a1a2e] rounded-3xl border-2 border-[#FF9900] p-8 min-h-[500px]">
            {/* 步骤指示器 */}
            <div className="flex gap-1 mb-8">
              {['scanning', 'detected', 'analyzing', 'translation', 'treaty', 'exchange'].map((s, i) => {
                const steps: ContactStep[] = ['scanning', 'detected', 'analyzing', 'translation', 'treaty', 'exchange'];
                const currentIndex = steps.indexOf(step);
                return (
                  <div 
                    key={s}
                    className="flex-1 h-2 rounded-full"
                    style={{ 
                      backgroundColor: i <= currentIndex ? '#FF9900' : '#333'
                    }}
                  />
                );
              })}
            </div>

            {step === 'scanning' && (
              <div className="text-center py-16">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-32 h-32 mx-auto mb-8"
                >
                  <Scan className="w-32 h-32 text-[#FF9900]" />
                </motion.div>
                <h2 className="text-3xl font-bold text-[#FF9900] mb-4">SCANNING...</h2>
                <p className="text-[#9999CC]">Searching for nearby life signs...</p>
              </div>
            )}

            {step === 'detected' && (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-32 h-32 mx-auto mb-6 bg-[#CC3333] rounded-full flex items-center justify-center"
                >
                  <Radio className="w-16 h-16 text-white animate-pulse" />
                </motion.div>
                <h2 className="text-3xl font-bold text-[#CC3333] mb-2">UNKNOWN CIVILIZATION DETECTED</h2>
                <p className="text-[#9999CC] text-xl mb-6">{targetUser?.name}</p>
                <div className="bg-black/50 rounded-xl p-4 inline-block">
                  <p className="text-[#FF9900] text-sm">Social Signature: {targetUser?.signature}</p>
                </div>
              </div>
            )}

            {step === 'analyzing' && (
              <div className="py-8">
                <h2 className="text-2xl font-bold text-[#FF9900] mb-6 text-center">UNIVERSAL TRANSLATOR ACTIVATING</h2>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm text-[#9999CC] mb-2">
                      <span>Analyzing communication patterns...</span>
                      <span>{analysisProgress}%</span>
                    </div>
                    <div className="h-3 bg-black rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-[#FF9900]"
                        style={{ width: `${analysisProgress}%` }}
                      />
                    </div>
                  </div>

                  {analysisProgress > 30 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-[#4ECDC4]">
                      <Check className="w-5 h-5" />
                      <span>Meme culture database loaded</span>
                    </motion.div>
                  )}
                  
                  {analysisProgress > 60 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-[#4ECDC4]">
                      <Check className="w-5 h-5" />
                      <span>Emotional frequency mapped</span>
                    </motion.div>
                  )}
                  
                  {analysisProgress > 90 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-[#4ECDC4]">
                      <Check className="w-5 h-5" />
                      <span>Slang translation matrix ready</span>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {step === 'translation' && (
              <div className="py-8">
                <h2 className="text-2xl font-bold text-[#FF9900] mb-6 text-center">TRANSLATION COMPLETE</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/50 rounded-xl p-4">
                    <h3 className="text-[#CC3333] text-sm mb-3">ORIGINAL SIGNAL</h3>
                    <p className="text-gray-500 text-xs space-y-1">
                      <span className="block">"lol that's fire"</span>
                      <span className="block">"no cap fr fr"</span>
                      <span className="block">"it's giving main character"</span>
                    </p>
                  </div>
                  
                  <div className="bg-[#FF9900]/10 rounded-xl p-4 border border-[#FF9900]">
                    <h3 className="text-[#FF9900] text-sm mb-3">TRANSLATED</h3>
                    <p className="text-white text-xs space-y-1">
                      <span className="block">"This is excellent"</span>
                      <span className="block">"I am completely serious"</span>
                      <span className="block">"You have protagonist energy"</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-[#9999CC] text-sm">Compatibility Score: <span className="text-[#4ECDC4] text-2xl font-bold">87%</span></p>
                </div>
              </div>
            )}

            {step === 'treaty' && (
              <div className="py-4">
                <h2 className="text-2xl font-bold text-[#FF9900] mb-4 text-center">FEDERATION TREATY</h2>
                <p className="text-[#9999CC] text-center text-sm mb-6">Select data sharing boundaries</p>

                <div className="space-y-3 mb-6">
                  {[
                    { id: 'location', label: 'Location Data', icon: Globe },
                    { id: 'activity', label: 'Online Status', icon: Radio },
                    { id: 'history', label: 'Message History', icon: MessageCircle },
                    { id: 'emotion', label: 'Emotional Data', icon: Sparkles },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => {
                        if (selectedTreaty.includes(id)) {
                          setSelectedTreaty(prev => prev.filter(i => i !== id));
                        } else {
                          setSelectedTreaty(prev => [...prev, id]);
                        }
                      }}
                      className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                        selectedTreaty.includes(id) 
                          ? 'bg-[#FF9900]/20 border-2 border-[#FF9900]' 
                          : 'bg-black/50 border-2 border-transparent'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-[#9999CC]" />
                      <span className="flex-1 text-left text-white">{label}</span>
                      {selectedTreaty.includes(id) ? (
                        <Unlock className="w-5 h-5 text-[#FF9900]" />
                      ) : (
                        <Lock className="w-5 h-5 text-[#9999CC]" />
                      )}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleTreatySign}
                  disabled={selectedTreaty.length === 0}
                  className="w-full py-4 bg-[#FF9900] text-black rounded-xl font-bold disabled:opacity-50"
                >
                  SIGN UNITED FEDERATION OF PLANETS CHARTER
                </button>
              </div>
            )}

            {step === 'exchange' && (
              <div className="py-4">
                <h2 className="text-2xl font-bold text-[#FF9900] mb-4 text-center">CULTURAL EXCHANGE</h2>
                <p className="text-[#9999CC] text-center text-sm mb-6">Recommended neutral topics for first contact</p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {safeTopics.map((topic, i) => (
                    <motion.div
                      key={topic}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-[#4ECDC4]/10 border border-[#4ECDC4] rounded-xl p-3 text-center"
                    >
                      <span className="text-[#4ECDC4] text-sm">{topic}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-black/50 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-[#4ECDC4]" />
                    <span className="text-[#4ECDC4] font-bold">DIPLOMATIC IMMUNITY ACTIVE</span>
                  </div>
                  <p className="text-[#9999CC] text-xs">
                    If conversation escalates, automatic mediation protocols will engage.
                  </p>
                </div>

                <button
                  onClick={handleComplete}
                  className="w-full py-4 bg-[#4ECDC4] text-black rounded-xl font-bold"
                >
                  INITIATE FIRST CONTACT
                </button>
              </div>
            )}
          </div>

          {/* LCARS 底部 */}
          <div className="flex gap-2 mt-2">
            <div className="h-4 w-24 bg-[#9999CC] rounded-l-full" />
            <div className="h-4 flex-1 bg-[#FFCC00] rounded-full" />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
