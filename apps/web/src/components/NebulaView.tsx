import { useRef, useMemo, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Radar, 
  Users, 
  Activity, 
  Radio, 
  Zap
} from 'lucide-react';
import { TeleportRequest, FirstContact, ConflictResolution } from './social';
import { useAppStore } from '../stores/appStore';
import { UserProfile, calculateGravity } from '@social-nebula/core';

// LCARS 色彩
const LCARS_COLORS = {
  orange: '#FF9900',
  gold: '#FFCC00',
  pink: '#CC6699',
  purple: '#9999CC',
  blue: '#6699CC',
  tan: '#FFCC99',
  red: '#CC3333',
};

// 用户数据 - 星际迷航风格
interface CrewMember extends UserProfile {
  position: [number, number, number];
  rank: string;
  department: string;
  status: 'online' | 'away' | 'busy';
  color: string;
}

const crewData: CrewMember[] = [
  { 
    id: '1', 
    displayName: 'PICARD', 
    currentField: { intimacy: 0.9, professional: 0.9, interest: 0.8, geographic: 0.7, temporal: 0.8, emotionalResonance: 0.9, depth: 0.9 }, 
    lifeStage: ['COMMAND'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 20 }, 
    position: [0, 0, 0],
    rank: 'CAPTAIN',
    department: 'COMMAND',
    status: 'online',
    color: LCARS_COLORS.gold,
  },
  { 
    id: '2', 
    displayName: 'RIKER', 
    currentField: { intimacy: 0.8, professional: 0.9, interest: 0.7, geographic: 0.6, temporal: 0.7, emotionalResonance: 0.8, depth: 0.7 }, 
    lifeStage: ['COMMAND'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 30 }, 
    position: [4, 2, -2],
    rank: 'COMMANDER',
    department: 'COMMAND',
    status: 'online',
    color: LCARS_COLORS.orange,
  },
  { 
    id: '3', 
    displayName: 'DATA', 
    currentField: { intimacy: 0.6, professional: 0.9, interest: 0.9, geographic: 0.5, temporal: 0.6, emotionalResonance: 0.7, depth: 0.9 }, 
    lifeStage: ['OPERATIONS'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 40 }, 
    position: [-3, 3, 2],
    rank: 'LT COMMANDER',
    department: 'OPERATIONS',
    status: 'online',
    color: LCARS_COLORS.purple,
  },
  { 
    id: '4', 
    displayName: 'TROI', 
    currentField: { intimacy: 0.9, professional: 0.7, interest: 0.8, geographic: 0.6, temporal: 0.8, emotionalResonance: 0.95, depth: 0.8 }, 
    lifeStage: ['COUNSELING'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 25 }, 
    position: [3, -3, 3],
    rank: 'COMMANDER',
    department: 'COUNSELING',
    status: 'online',
    color: LCARS_COLORS.pink,
  },
  { 
    id: '5', 
    displayName: 'WORF', 
    currentField: { intimacy: 0.7, professional: 0.8, interest: 0.6, geographic: 0.8, temporal: 0.7, emotionalResonance: 0.7, depth: 0.6 }, 
    lifeStage: ['SECURITY'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 50 }, 
    position: [-4, -2, -3],
    rank: 'LT COMMANDER',
    department: 'SECURITY',
    status: 'away',
    color: LCARS_COLORS.red,
  },
  { 
    id: '6', 
    displayName: 'LAFORGE', 
    currentField: { intimacy: 0.7, professional: 0.9, interest: 0.9, geographic: 0.5, temporal: 0.6, emotionalResonance: 0.8, depth: 0.8 }, 
    lifeStage: ['ENGINEERING'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 35 }, 
    position: [2, 4, -4],
    rank: 'LT COMMANDER',
    department: 'ENGINEERING',
    status: 'busy',
    color: LCARS_COLORS.tan,
  },
  { 
    id: '7', 
    displayName: 'CRUSHER', 
    currentField: { intimacy: 0.8, professional: 0.9, interest: 0.7, geographic: 0.6, temporal: 0.7, emotionalResonance: 0.9, depth: 0.8 }, 
    lifeStage: ['MEDICAL'], 
    gravityConfig: { darkMatterSensitivity: 1, criticalThreshold: 10 }, 
    privacy: { blackHoles: [], defaultDistance: 30 }, 
    position: [-2, -4, 4],
    rank: 'COMMANDER',
    department: 'MEDICAL',
    status: 'online',
    color: LCARS_COLORS.blue,
  },
];

// 扫描线效果
function ScanLine() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none z-10"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(255, 153, 0, 0.03) 50%, transparent 100%)',
      }}
      animate={{
        top: ['-100%', '100%'],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

// 雷达网格
function TacticalGrid() {
  const gridRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.rotation.z = clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={gridRef}>
      {/* 同心圆 */}
      {[2, 4, 6, 8, 10].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.02, radius, 64]} />
          <meshBasicMaterial color={LCARS_COLORS.orange} transparent opacity={0.2} />
        </mesh>
      ))}
      
      {/* 扫描线 */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0, 10, 64, 0, Math.PI / 6]} />
        <meshBasicMaterial color={LCARS_COLORS.orange} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      
      {/* 十字线 */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={4}
            array={new Float32Array([-10, 0, 0, 10, 0, 0, 0, -10, 0, 0, 10, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={LCARS_COLORS.orange} transparent opacity={0.3} />
      </line>
    </group>
  );
}

// 舰员标记
function CrewMarker({ 
  member, 
  isSelected, 
  onClick,
  currentUser
}: { 
  member: CrewMember;
  isSelected: boolean;
  onClick: () => void;
  currentUser: UserProfile;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const gravity = calculateGravity(currentUser.currentField, member.currentField);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      // 呼吸效果
      const pulse = Math.sin(clock.elapsedTime * 2 + parseInt(member.id)) * 0.1 + 1;
      const scale = isSelected ? 1.5 : 1;
      meshRef.current.scale.setScalar(scale * pulse);
      
      // 旋转
      meshRef.current.rotation.z += 0.02;
    }
  });

  const statusColor = {
    online: member.color,
    away: LCARS_COLORS.tan,
    busy: LCARS_COLORS.red,
  }[member.status];

  return (
    <group position={member.position}>
      {/* 标记主体 */}
      <mesh 
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <octahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial 
          color={statusColor}
          emissive={statusColor}
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* 引力环 */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.8, 0.85, 32]} />
        <meshBasicMaterial color={statusColor} transparent opacity={gravity * 0.5} />
      </mesh>
      
      {/* 选中指示 */}
      {isSelected && (
        <>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.2, 1.25, 64]} />
            <meshBasicMaterial color={LCARS_COLORS.gold} transparent opacity={0.8} />
          </mesh>
          {/* 标签背景 */}
          <mesh position={[0, 1.5, 0]}>
            <planeGeometry args={[3, 0.6]} />
            <meshBasicMaterial color={LCARS_COLORS.orange} />
          </mesh>
        </>
      )}
    </group>
  );
}

// 3D 场景
function TacticalScene({ 
  crew, 
  selectedCrew, 
  setSelectedCrew,
  currentUser
}: {
  crew: CrewMember[];
  selectedCrew: CrewMember | null;
  setSelectedCrew: (member: CrewMember | null) => void;
  currentUser: UserProfile;
}) {
  const { camera } = useThree();
  
  useState(() => {
    camera.position.set(0, 0, 18);
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color={LCARS_COLORS.orange} />
      
      <TacticalGrid />
      
      {crew.map((member) => (
        <CrewMarker 
          key={member.id}
          member={member}
          isSelected={selectedCrew?.id === member.id}
          onClick={() => setSelectedCrew(selectedCrew?.id === member.id ? null : member)}
          currentUser={currentUser}
        />
      ))}
    </>
  );
}

// LCARS 信息面板
function LCARSPanel({ 
  crew, 
  onClose,
  onTeleport
}: { 
  crew: CrewMember;
  onClose: () => void;
  onTeleport: () => void;
}) {
  const gravity = calculateGravity(crewData[0].currentField, crew.currentField);
  
  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="absolute right-4 top-4 bottom-4 w-80 flex flex-col gap-2"
    >
      {/* 顶部条 */}
      <div className="h-8 bg-[#FF9900] rounded-l-full flex items-center px-4">
        <span className="text-black font-bold text-sm tracking-wider">PERSONNEL FILE</span>
      </div>
      
      {/* 主面板 */}
      <div className="flex-1 bg-[#1a1a2e] rounded-l-3xl border-l-4 border-[#FF9900] p-4 flex flex-col gap-4">
        {/* 头部 */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white tracking-wider">{crew.displayName}</h3>
            <p className="text-[#FF9900] text-sm">{crew.rank}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 bg-[#CC3333] rounded-full flex items-center justify-center text-black font-bold hover:bg-[#FF6666]"
          >
            ×
          </button>
        </div>
        
        {/* 部门标签 */}
        <div className="h-10 bg-[#9999CC] rounded-full flex items-center px-4">
          <span className="text-black font-bold text-sm">{crew.department}</span>
        </div>
        
        {/* 状态 */}
        <div className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ 
              backgroundColor: crew.status === 'online' ? '#FF9900' : 
                              crew.status === 'away' ? '#FFCC99' : '#CC3333'
            }}
          />
          <span className="text-[#9999CC] text-xs uppercase">{crew.status}</span>
        </div>
        
        {/* 引力读数 */}
        <div className="bg-black/50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#9999CC] text-xs uppercase">Social Gravity</span>
            <span className="text-[#FFCC00] text-2xl font-bold">{Math.round(gravity * 100)}%</span>
          </div>
          <div className="h-4 bg-black rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${gravity * 100}%` }}
              className="h-full bg-[#FF9900]"
            />
          </div>
        </div>
        
        {/* 场域坐标 */}
        <div className="space-y-2">
          <p className="text-[#9999CC] text-xs uppercase">Field Coordinates</p>
          {[
            { label: 'INTIMACY', value: crew.currentField.intimacy },
            { label: 'RESONANCE', value: crew.currentField.emotionalResonance },
            { label: 'PROFESSIONAL', value: crew.currentField.professional },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-xs text-[#9999CC] w-24">{label}</span>
              <div className="flex-1 h-2 bg-black rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#FF9900]"
                  style={{ width: `${value * 100}%` }}
                />
              </div>
              <span className="text-xs text-white w-8">{Math.round(value * 100)}</span>
            </div>
          ))}
        </div>
        
        {/* 按钮 */}
        <div className="mt-auto space-y-2">
          <button 
            onClick={onTeleport}
            className="w-full h-12 bg-[#4ECDC4] rounded-full text-black font-bold uppercase tracking-wider hover:bg-[#4ECDC4]/80 transition-colors flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Request Transport
          </button>
          <button className="w-full h-12 bg-[#FF9900] rounded-full text-black font-bold uppercase tracking-wider hover:bg-[#FFCC00] transition-colors">
            Open Channel
          </button>
          <button className="w-full h-12 border-2 border-[#9999CC] rounded-full text-[#9999CC] font-bold uppercase tracking-wider hover:border-[#FF9900] hover:text-[#FF9900] transition-colors">
            View Log
          </button>
        </div>
      </div>
      
      {/* 底部装饰 */}
      <div className="flex gap-2">
        <div className="h-6 flex-1 bg-[#CC6699] rounded-l-full" />
        <div className="h-6 w-12 bg-[#FFCC00] rounded-full" />
      </div>
    </motion.div>
  );
}

// 顶部状态栏
function StatusBar() {
  return (
    <div className="absolute top-4 left-4 right-96 h-20 flex gap-2 pointer-events-none">
      <div className="flex-1 flex flex-col gap-1">
        <div className="h-8 bg-[#FF9900] rounded-r-full flex items-center px-4">
          <Radar className="w-4 h-4 text-black mr-2" />
          <span className="text-black font-bold text-sm tracking-wider">TACTICAL DISPLAY</span>
        </div>
        <div className="h-6 bg-[#CC6699] rounded-r-full" />
      </div>
      
      <div className="w-48 flex flex-col gap-1">
        <div className="h-10 bg-[#1a1a2e] rounded-xl flex items-center justify-center gap-2 border border-[#FF9900]">
          <div className="w-2 h-2 bg-[#FF9900] rounded-full animate-pulse" />
          <span className="text-[#FF9900] text-xs font-bold">SYSTEM NORMAL</span>
        </div>
        <div className="h-6 bg-[#9999CC] rounded-full" />
      </div>
    </div>
  );
}

// 底部信息栏
function BottomBar() {
  return (
    <div className="absolute bottom-4 left-4 right-96 h-16 flex items-end gap-2">
      <div className="flex-1 flex flex-col gap-1">
        <div className="h-8 bg-[#9999CC] rounded-tr-3xl rounded-br-3xl flex items-center px-4">
          <Users className="w-4 h-4 text-black mr-2" />
          <span className="text-black text-xs font-bold">7 CREW DETECTED</span>
        </div>
        <div className="h-4 bg-[#FFCC00] rounded-r-full" />
      </div>
      
      <div className="w-32">
        <div className="h-12 bg-[#1a1a2e] rounded-t-xl border-t-2 border-l-2 border-r-2 border-[#FF9900] flex items-center justify-center">
          <span className="text-[#9999CC] text-xs">STARDATE 47634.44</span>
        </div>
      </div>
    </div>
  );
}

// 主视图
export default function NebulaView() {
  const { currentUser } = useAppStore();
  const [selectedCrew, setSelectedCrew] = useState<CrewMember | null>(null);
  const [showTeleport, setShowTeleport] = useState(false);
  const [showFirstContact, setShowFirstContact] = useState(false);
  const [showConflict, setShowConflict] = useState(false);

  if (!currentUser) return null;

  return (
    <div className="relative w-full h-[calc(100vh-32px)] bg-black rounded-3xl overflow-hidden border-2 border-[#FF9900]">
      {/* 扫描线 */}
      <ScanLine />
      
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 18], fov: 50 }}
        style={{ background: 'radial-gradient(circle at center, #0a0a14 0%, #000000 100%)' }}
      >
        <TacticalScene 
          crew={crewData}
          selectedCrew={selectedCrew}
          setSelectedCrew={setSelectedCrew}
          currentUser={currentUser}
        />
      </Canvas>

      {/* UI 层 */}
      <StatusBar />
      <BottomBar />

      {/* 舰员详情面板 */}
      <AnimatePresence>
        {selectedCrew && (
          <LCARSPanel 
            crew={selectedCrew}
            onClose={() => setSelectedCrew(null)}
            onTeleport={() => setShowTeleport(true)}
          />
        )}
      </AnimatePresence>

      {/* 传送请求 */}
      <TeleportRequest
        isOpen={showTeleport}
        onClose={() => setShowTeleport(false)}
        targetUser={selectedCrew ? {
          id: selectedCrew.id,
          name: selectedCrew.displayName,
          avatar: '',
          currentScene: 'TEN_FORWARD'
        } : undefined}
      />

      {/* 首次接触 */}
      <FirstContact
        isOpen={showFirstContact}
        onClose={() => setShowFirstContact(false)}
        targetUser={{
          id: 'new',
          name: 'UNKNOWN',
          signature: 'QR-SCAN-84X2'
        }}
      />

      {/* 冲突解决 */}
      <ConflictResolution
        isOpen={showConflict}
        onClose={() => setShowConflict(false)}
        conflictData={{
          withUser: selectedCrew?.displayName || 'UNKNOWN',
          negativeEmotionScore: 78,
          lastMessages: [
            'That is completely wrong!',
            'You never listen to me',
            'This is unacceptable'
          ]
        }}
      />
      
      {/* 左侧装饰 */}
      <div className="absolute left-0 top-24 bottom-24 w-2 flex flex-col gap-1">
        <div className="flex-1 bg-[#FF9900]" />
        <div className="h-8 bg-black" />
        <div className="flex-1 bg-[#FF9900]" />
      </div>

      {/* 测试按钮 - 用于演示新功能 */}
      <div className="absolute top-20 right-4 flex flex-col gap-2">
        <button 
          onClick={() => setShowFirstContact(true)}
          className="px-4 py-2 bg-[#9999CC] rounded-full text-black font-bold text-xs"
        >
          TEST: FIRST CONTACT
        </button>
        <button 
          onClick={() => setShowConflict(true)}
          className="px-4 py-2 bg-[#CC3333] rounded-full text-white font-bold text-xs"
        >
          TEST: CONFLICT
        </button>
      </div>
    </div>
  );
}
