import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Hexagon, 
  Activity, 
  Database, 
  Circle, 
  User,
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useAppStore } from '../stores/appStore';

const navItems = [
  { id: 'nebula', label: 'NEBULA-01', icon: Hexagon, description: '主星图' },
  { id: 'terrain', label: 'TOPO-02', icon: Activity, description: '情绪地形' },
  { id: 'strata', label: 'ARCHIVE-03', icon: Database, description: '记忆档案' },
  { id: 'bubbles', label: 'BUBBLE-04', icon: Circle, description: '语境泡' },
];

export default function Navigation() {
  const { viewMode, setViewMode, currentUser, setSelectedInfon, setCurrentUser } = useAppStore();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-64 z-50 flex flex-col">
      {/* 顶部装饰条 */}
      <div className="h-24 bg-black relative">
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#FF9900] rounded-bl-3xl flex items-center justify-end px-4">
          <span className="text-black font-bold text-lg tracking-widest">SN-1701</span>
        </div>
        <div className="absolute top-4 left-4">
          <div className="w-16 h-2 bg-[#FF9900] rounded-full mb-2" />
          <div className="w-10 h-2 bg-[#FFCC00] rounded-full" />
        </div>
      </div>

      {/* 主菜单区域 */}
      <div className="flex-1 bg-black relative overflow-hidden">
        {/* LCARS 侧边条 */}
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-[#FF9900]" />
        <div className="absolute left-6 top-0 bottom-0 w-2 bg-[#CC6699]" />
        
        {/* 导航按钮 */}
        <div className="ml-12 py-8 space-y-2">
          <div className="mb-6 px-4">
            <span className="text-[#999999] text-xs tracking-widest">SYSTEM NAVIGATION</span>
          </div>
          
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = viewMode === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => setViewMode(item.id as any)}
                className={`w-full relative flex items-center gap-3 px-4 py-4 transition-all ${
                  isActive ? 'bg-[#1a1a2e]' : 'hover:bg-[#0f0f1a]'
                }`}
                style={{
                  borderLeft: isActive ? '4px solid #FF9900' : '4px solid transparent',
                }}
                whileHover={{ x: 4 }}
              >
                {/* 按钮背景条 */}
                <div 
                  className={`absolute right-0 top-2 bottom-2 rounded-l-2xl transition-all duration-300`}
                  style={{
                    backgroundColor: isActive ? '#FF9900' : '#9999CC',
                    width: isActive ? '80%' : '60%',
                    opacity: isActive ? 1 : 0.3,
                  }}
                />
                
                {/* 内容 */}
                <div className="relative z-10 flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-black' : 'text-[#FF9900]'}`} />
                  <div className={`text-left ${isActive ? 'text-black' : 'text-white'}`}>
                    <p className="font-bold text-sm tracking-wider">{item.label}</p>
                    <p className="text-xs opacity-70">{item.description}</p>
                  </div>
                </div>
                
                {isActive && (
                  <ChevronRight className="absolute right-4 w-5 h-5 text-black" />
                )}
              </motion.button>
            );
          })}
        </div>

      </div>

      {/* 底部用户区域 */}
      <div className="bg-black pb-4">
        <div className="h-8 bg-[#FF9900] rounded-tl-3xl" />
        
        <div className="px-4 py-4 space-y-2">
          <motion.button
            onClick={() => setSelectedInfon({} as any)}
            className="w-full bg-[#FF9900] text-black font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02, backgroundColor: '#FFCC00' }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-lg">+</span>
            TRANSMIT
          </motion.button>
          
          <div className="relative">
            <motion.button
              onClick={() => setShowProfile(!showProfile)}
              className="w-full bg-[#1a1a2e] border-2 border-[#9999CC] text-white py-3 px-4 rounded-2xl flex items-center gap-3"
              whileHover={{ borderColor: '#FF9900' }}
            >
              <div className="w-8 h-8 bg-[#FF9900] rounded-full flex items-center justify-center text-black font-bold">
                {currentUser?.displayName?.[0]}
              </div>
              <div className="flex-1 text-left">
                <p className="text-xs text-[#999999]">OFFICER</p>
                <p className="font-bold text-sm">{currentUser?.displayName}</p>
              </div>
            </motion.button>

            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full mb-2 left-0 right-0 bg-[#1a1a2e] border-2 border-[#FF9900] rounded-2xl p-4"
              >
                <div className="space-y-2">
                  {/* SYSTEM STATUS */}
                  <div className="px-3 py-3 rounded-xl bg-black/50 mb-3">
                    <div className="text-[#999999] text-xs mb-2">SYSTEM STATUS</div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-[#FF9900] rounded-full animate-pulse" />
                      <span className="text-[#FF9900] text-sm font-bold">ONLINE</span>
                    </div>
                    <div className="mt-2 text-[#9999CC] text-xs">
                      {new Date().toLocaleTimeString('en-US', { hour12: false })}
                    </div>
                  </div>
                  
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#FF9900]/20 transition-colors text-left text-sm text-white">
                    <Settings className="w-4 h-4 text-[#9999CC]" />
                    SETTINGS
                  </button>
                  <button 
                    onClick={() => setCurrentUser(null)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#CC3333]/20 transition-colors text-left text-sm text-white"
                  >
                    <LogOut className="w-4 h-4 text-[#CC3333]" />
                    LOGOUT
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
