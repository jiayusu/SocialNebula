import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles } from 'lucide-react';
import { useAppStore } from '../stores/appStore';

const emotionPresets = [
  { value: 'joy', label: '喜悦', icon: '✨', color: '#FFE66D' },
  { value: 'resonance', label: '共鸣', icon: '💫', color: '#FF6B9D' },
  { value: 'excitement', label: '兴奋', icon: '⚡', color: '#4ECDC4' },
  { value: 'anxiety', label: '思绪', icon: '🌊', color: '#C7CEEA' },
  { value: 'neutral', label: '随想', icon: '🌙', color: '#A8E6CF' },
];

export default function CreateInfonModal() {
  const { selectedInfon, setSelectedInfon, currentEmotion, setCurrentEmotion } = useAppStore();
  const [content, setContent] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState('joy');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isOpen = selectedInfon !== null;
  const selectedPreset = emotionPresets.find(e => e.value === selectedEmotion);

  const handleClose = () => {
    setSelectedInfon(null);
    setContent('');
  };

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    // @ts-ignore
    setCurrentEmotion({ primary: selectedEmotion, intensity: 0.8, purity: 0.8 });
    setIsSubmitting(false);
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-xl rounded-3xl p-6 border-2 border-[#FF9900]"
            style={{ background: '#1a1a2e' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#FF9900]">TRANSMIT MESSAGE</h3>
              <button onClick={handleClose} className="w-8 h-8 bg-[#CC3333] rounded-full text-black font-bold">×</button>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-6">
              {emotionPresets.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => setSelectedEmotion(preset.value)}
                  className={`p-3 rounded-2xl flex flex-col items-center gap-2 transition-all ${
                    selectedEmotion === preset.value ? 'ring-2' : 'opacity-60'
                  }`}
                  style={{ 
                    backgroundColor: preset.color + '20',
                    borderColor: preset.color,
                    color: preset.color
                  }}
                >
                  <span className="text-2xl">{preset.icon}</span>
                  <span className="text-xs font-bold">{preset.label}</span>
                </button>
              ))}
            </div>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter message..."
              className="w-full h-32 bg-black rounded-2xl p-4 mb-6 resize-none"
              style={{ border: '2px solid ' + selectedPreset?.color }}
            />

            <button
              onClick={handleSubmit}
              disabled={!content.trim() || isSubmitting}
              className="w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
              style={{
                backgroundColor: content.trim() && !isSubmitting ? selectedPreset?.color : '#333',
                color: '#000'
              }}
            >
              {isSubmitting ? 'TRANSMITTING...' : <><Send className="w-5 h-5" /> TRANSMIT</>}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
