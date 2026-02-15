import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Zap, Shield, Radio } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { v4 as uuidv4 } from 'uuid';
import type { UserProfile } from '@social-nebula/core';
import { DEFAULT_FIELD_STATE } from '@social-nebula/core';

const divisions = [
  { id: 'COMMAND', label: '指挥部门', color: '#FFCC00', icon: Shield },
  { id: 'OPERATIONS', label: '运营部门', color: '#9999CC', icon: Radio },
  { id: 'SCIENCES', label: '科学部门', color: '#CC6699', icon: Zap },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [selectedDivision, setSelectedDivision] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [clearance, setClearance] = useState(5);
  
  const { setCurrentUser } = useAppStore();

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      const user: UserProfile = {
        id: uuidv4(),
        displayName: name || 'GUEST-' + Math.floor(Math.random() * 10000),
        currentField: DEFAULT_FIELD_STATE,
        lifeStage: selectedDivision ? [selectedDivision] : [],
        gravityConfig: {
          darkMatterSensitivity: clearance / 10,
          criticalThreshold: 10,
        },
        privacy: {
          blackHoles: [],
          defaultDistance: 50,
        },
      };
      setCurrentUser(user);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8">
      {/* LCARS 边框装饰 */}
      <div className="fixed left-0 top-0 bottom-0 w-4 flex flex-col">
        <div className="h-32 bg-[#FF9900]" />
        <div className="flex-1 bg-[#FF9900] my-1" />
        <div className="h-32 bg-[#FF9900]" />
      </div>
      
      <div className="fixed right-0 top-0 bottom-0 w-4 flex flex-col">
        <div className="h-48 bg-[#9999CC]" />
        <div className="flex-1 bg-[#9999CC] my-1" />
        <div className="h-48 bg-[#9999CC]" />
      </div>

      {/* 主内容 */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-2xl"
      >
        {/* 顶部标题栏 */}
        <div className="flex gap-2 mb-2">
          <div className="h-12 flex-1 bg-[#FF9900] rounded-r-full flex items-center px-6">
            <h1 className="text-black font-bold text-2xl tracking-[0.3em]">SOCIAL NEBULA</h1>
          </div>
          <div className="h-12 w-24 bg-[#FFCC00] rounded-full" />
        </div>
        
        {/* 副标题 */}
        <div className="flex gap-2 mb-6">
          <div className="h-6 w-32 bg-[#CC6699] rounded-r-full" />
          <div className="h-6 flex-1 bg-[#1a1a2e] rounded-full flex items-center px-4">
            <span className="text-[#9999CC] text-xs tracking-widest">LCARS INTERFACE v4.2</span>
          </div>
        </div>

        {/* 步骤指示器 */}
        <div className="flex gap-2 mb-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`flex-1 h-4 rounded-full transition-colors ${
                i <= step ? 'bg-[#FF9900]' : 'bg-[#1a1a2e]'
              }`}
            />
          ))}
        </div>

        {/* 内容区域 */}
        <div className="bg-[#1a1a2e] rounded-3xl border-l-4 border-[#FF9900] p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-[#FF9900] text-xl font-bold mb-2 tracking-wider">OFFICER REGISTRATION</h2>
                <p className="text-[#9999CC] text-sm mb-8">ENTER PERSONNEL DATA</p>

                <div className="space-y-6">
                  <div>
                    <label className="block text-[#9999CC] text-xs uppercase mb-2">Designation</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value.toUpperCase())}
                      placeholder="ENTER NAME"
                      className="w-full bg-black border-2 border-[#FF9900] rounded-2xl px-6 py-4 text-white uppercase tracking-wider focus:border-[#FFCC00] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#9999CC] text-xs uppercase mb-2">Department</label>
                    <div className="grid grid-cols-3 gap-3">
                      {divisions.map((div) => {
                        const Icon = div.icon;
                        const isSelected = selectedDivision === div.id;
                        
                        return (
                          <motion.button
                            key={div.id}
                            onClick={() => setSelectedDivision(div.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                              isSelected 
                                ? 'border-[#FF9900] bg-[#FF9900]/10' 
                                : 'border-[#9999CC]/30 hover:border-[#9999CC]'
                            }`}
                          >
                            <Icon className="w-6 h-6" style={{ color: div.color }} />
                            <span className="text-xs font-bold" style={{ color: isSelected ? div.color : '#9999CC' }}>
                              {div.id}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-[#FF9900] text-xl font-bold mb-2 tracking-wider">CLEARANCE LEVEL</h2>
                <p className="text-[#9999CC] text-sm mb-8">SET SECURITY CLEARANCE</p>

                <div className="bg-black rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#9999CC] text-xs uppercase">Level</span>
                    <span className="text-[#FFCC00] text-4xl font-bold">{clearance}</span>
                  </div>
                  
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={clearance}
                    onChange={(e) => setClearance(parseInt(e.target.value))}
                    className="w-full h-4 bg-[#1a1a2e] rounded-full appearance-none cursor-pointer mb-4"
                    style={{
                      background: `linear-gradient(to right, #FF9900 0%, #FF9900 ${clearance * 10}%, #1a1a2e ${clearance * 10}%, #1a1a2e 100%)`
                    }}
                  />
                  
                  <div className="flex justify-between text-xs text-[#9999CC]">
                    <span>RESTRICTED</span>
                    <span>CAPTAIN</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#FF9900]/10 rounded-2xl border border-[#FF9900]/30">
                  <p className="text-[#FF9900] text-sm">
                    <span className="font-bold">NOTICE:</span> Higher clearance enables enhanced social gravity detection and priority channel access.
                  </p>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center py-8"
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-[#FF9900] flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  >
                    <Radio className="w-16 h-16 text-[#FF9900]" />
                  </motion.div>
                </div>
                
                <h2 className="text-[#FF9900] text-2xl font-bold mb-4 tracking-wider">SYSTEM READY</h2>
                
                <div className="bg-black rounded-2xl p-6 text-left mb-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-[#9999CC]">OFFICER:</span>
                      <p className="text-white font-bold">{name || 'GUEST'}</p>
                    </div>
                    <div>
                      <span className="text-[#9999CC]">DIVISION:</span>
                      <p className="text-white font-bold">{selectedDivision || 'UNASSIGNED'}</p>
                    </div>
                    <div>
                      <span className="text-[#9999CC]">CLEARANCE:</span>
                      <p className="text-[#FFCC00] font-bold">LEVEL {clearance}</p>
                    </div>
                    <div>
                      <span className="text-[#9999CC]">STATUS:</span>
                      <p className="text-[#FF9900] font-bold">ACTIVE</p>
                    </div>
                  </div>
                </div>

                <p className="text-[#9999CC] text-sm">
                  Welcome to Social Nebula. Your connection to the social network has been established.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 导航按钮 */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold uppercase tracking-wider transition-all ${
              step === 0 
                ? 'opacity-30 cursor-not-allowed' 
                : 'bg-[#1a1a2e] text-white hover:bg-[#2a2a3e]'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <div className="flex gap-2">
            <div className="h-3 w-12 bg-[#CC6699] rounded-full" />
            <div className="h-3 w-6 bg-[#FFCC00] rounded-full" />
          </div>

          <motion.button
            onClick={handleNext}
            disabled={step === 0 && (!name || !selectedDivision)}
            whileHover={{ scale: step === 0 && (!name || !selectedDivision) ? 1 : 1.02 }}
            whileTap={{ scale: step === 0 && (!name || !selectedDivision) ? 1 : 0.98 }}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all ${
              step === 0 && (!name || !selectedDivision)
                ? 'bg-[#1a1a2e] text-gray-500 cursor-not-allowed'
                : 'bg-[#FF9900] text-black hover:bg-[#FFCC00]'
            }`}
          >
            {step === 2 ? 'ENGAGE' : 'Proceed'}
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      {/* 底部装饰 */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        <div className="h-2 w-24 bg-[#FF9900] rounded-full" />
        <div className="h-2 w-12 bg-[#9999CC] rounded-full" />
        <div className="h-2 w-24 bg-[#FFCC00] rounded-full" />
      </div>
    </div>
  );
}
