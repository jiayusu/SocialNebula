import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Search } from 'lucide-react';

interface StrataNavigationProps {
  onClose: () => void;
}

export default function StrataNavigation({ onClose }: StrataNavigationProps) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!query) return;
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-xl rounded-3xl p-6 border-2 border-[#FF9900]"
        style={{ background: '#1a1a2e' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-[#FF9900]">NAVIGATE ARCHIVE</h3>
          <button onClick={onClose} className="w-8 h-8 bg-[#CC3333] rounded-full text-black font-bold">×</button>
        </div>

        <div className="relative mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search memory archive..."
            className="w-full bg-black rounded-2xl px-4 py-3 pr-12 border-2 border-[#FF9900]"
          />
          <button 
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#FF9900] rounded-xl"
          >
            <Search className="w-5 h-5 text-black" />
          </button>
        </div>

        {isSearching && (
          <div className="text-center py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-8 h-8 mx-auto mb-4 border-2 border-[#FF9900] border-t-transparent rounded-full"
            />
            <p className="text-[#9999CC]">SCANNING ARCHIVE...</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
