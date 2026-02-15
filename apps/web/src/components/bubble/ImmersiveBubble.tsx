import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  Users, 
  MessageCircle,
  Send,
  Mic
} from 'lucide-react';
import { useAppStore } from '../../stores/appStore';

// 场景配置
const sceneConfigs: Record<string, {
  name: string;
  bgColor: string;
  ambientSound: string;
  description: string;
  characters: string[];
}> = {
  beach: {
    name: 'HAWAIIAN BEACH',
    bgColor: '#1a3a52',
    ambientSound: 'ocean waves',
    description: '热带海滩篝火晚会',
    characters: ['avatar-hawaii', 'guinan'],
  },
  meeting: {
    name: 'BRIEFING ROOM',
    bgColor: '#2a2a3e',
    ambientSound: 'computer hum',
    description: '企业号会议室',
    characters: ['officers', 'hologram'],
  },
  tenforward: {
    name: 'TEN FORWARD',
    bgColor: '#1a1a2e',
    ambientSound: 'soft jazz',
    description: '企业号观景酒吧',
    characters: ['guinan', 'patrons'],
  },
};

// 海滩场景
function BeachScene() {
  const waterRef = useRef<THREE.Mesh>(null);
  const fireRef = useRef<THREE.PointLight>(null);
  
  useFrame(({ clock }) => {
    if (waterRef.current) {
      waterRef.current.position.y = Math.sin(clock.elapsedTime) * 0.2 - 2;
    }
    if (fireRef.current) {
      fireRef.current.intensity = 2 + Math.sin(clock.elapsedTime * 10) * 0.5;
    }
  });

  return (
    <>
      {/* 星空 */}
      <Stars radius={100} depth={50} count={1000} factor={4} />
      
      {/* 海洋 */}
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[50, 50, 32, 32]} />
        <meshStandardMaterial 
          color="#1e6091"
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.5}
        />
      </mesh>
      
      {/* 沙滩 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.1, 5]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#c9b896" />
      </mesh>
      
      {/* 篝火 */}
      <group position={[0, -1.5, 2]}>
        <pointLight ref={fireRef} color="#ff6600" intensity={2} distance={10} />
        <mesh>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshBasicMaterial color="#ff4400" />
        </mesh>
        {/* 火星粒子 */}
        {[...Array(10)].map((_, i) => (
          <mesh key={i} position={[
            (Math.random() - 0.5) * 0.5,
            Math.random() * 0.5,
            (Math.random() - 0.5) * 0.5
          ]}>
            <sphereGeometry args={[0.02]} />
            <meshBasicMaterial color="#ff8800" />
          </mesh>
        ))}
      </group>
      
      {/* 棕榈树 */}
      <group position={[-5, -1, 0]}>
        <mesh>
          <cylinderGeometry args={[0.2, 0.3, 4]} />
          <meshStandardMaterial color="#4a3728" />
        </mesh>
        <mesh position={[0, 2.5, 0]}>
          <coneGeometry args={[2, 1, 8]} />
          <meshStandardMaterial color="#228b22" />
        </mesh>
      </group>
      
      {/* Avatar占位 */}
      <mesh position={[2, -1, 2]}>
        <capsuleGeometry args={[0.3, 1.5, 4, 8]} />
        <meshStandardMaterial color="#FF9900" />
      </mesh>
      <Text position={[2, -0.2, 2]} fontSize={0.2} color="white">
        YOU
      </Text>
    </>
  );
}

// 会议室场景
function MeetingRoomScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={0.8} color="#6699CC" />
      
      {/* 地板 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.5} roughness={0.2} />
      </mesh>
      
      {/* 会议桌 */}
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[8, 0.2, 3]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} />
      </mesh>
      
      {/* 椅子 */}
      {[-3, -1, 1, 3].map((x, i) => (
        <group key={i} position={[x, -1.5, 2]}>
          <mesh>
            <boxGeometry args={[0.8, 0.1, 0.8]} />
            <meshStandardMaterial color="#9999CC" />
          </mesh>
          <mesh position={[0, 0.5, -0.3]}>
            <boxGeometry args={[0.8, 1, 0.1]} />
            <meshStandardMaterial color="#9999CC" />
          </mesh>
        </group>
      ))}
      
      {/* 星图显示屏 */}
      <mesh position={[0, 1, -4]}>
        <planeGeometry args={[6, 3]} />
        <meshBasicMaterial color="#000">
          <primitive attach="map" object={new THREE.Texture()} />
        </meshBasicMaterial>
      </mesh>
      
      {/* LCARS装饰 */}
      <mesh position={[-3.5, 1, -3.9]}>
        <boxGeometry args={[0.5, 2, 0.1]} />
        <meshBasicMaterial color="#FF9900" />
      </mesh>
      <mesh position={[3.5, 0.5, -3.9]}>
        <boxGeometry args={[0.5, 1, 0.1]} />
        <meshBasicMaterial color="#FFCC00" />
      </mesh>
    </>
  );
}

// Ten Forward酒吧场景
function TenForwardScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 0]} intensity={0.6} color="#FFCC99" />
      
      {/* 巨大观景窗 - 星空 */}
      <mesh position={[0, 0, -10]}>
        <planeGeometry args={[20, 15]} />
        <meshBasicMaterial color="#000011" />
      </mesh>
      <Stars radius={50} depth={30} count={500} />
      
      {/* 吧台 */}
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[10, 0.2, 2]} />
        <meshStandardMaterial color="#4a3728" metalness={0.3} />
      </mesh>
      
      {/* Guinan的位置 */}
      <group position={[0, -0.5, -1]}>
        <mesh>
          <capsuleGeometry args={[0.4, 1.8, 4, 8]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
        <Text position={[0, 1.2, 0]} fontSize={0.2} color="#FFCC00">
          GUINAN
        </Text>
      </group>
      
      {/* 高脚凳 */}
      {[-2, -1, 1, 2].map((x, i) => (
        <group key={i} position={[x * 1.5, -1.5, 1]}>
          <mesh>
            <cylinderGeometry args={[0.3, 0.3, 1]} />
            <meshStandardMaterial color="#666" />
          </mesh>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.1]} />
            <meshStandardMaterial color="#999" />
          </mesh>
        </group>
      ))}
      
      {/* 装饰灯光 */}
      {[...Array(5)].map((_, i) => (
        <pointLight
          key={i}
          position={[(i - 2) * 3, 3, 2]}
          intensity={0.5}
          color="#CC6699"
          distance={5}
        />
      ))}
    </>
  );
}

// 主3D场景
function Scene({ sceneType }: { sceneType: string }) {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(0, 2, 8);
  }, [camera]);

  return (
    <>
      {sceneType === 'beach' && <BeachScene />}
      {sceneType === 'meeting' && <MeetingRoomScene />}
      {sceneType === 'tenforward' && <TenForwardScene />}
      <OrbitControls 
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

// 聊天消息
interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: number;
  isAI?: boolean;
}

// 沉浸式气泡组件
export default function ImmersiveBubble({ 
  bubbleId, 
  onExit 
}: { 
  bubbleId: string;
  onExit: () => void;
}) {
  const { currentUser } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'SYSTEM', content: 'Welcome to the immersive simulation.', timestamp: Date.now() },
    { id: '2', sender: 'GUINAN', content: 'Care for a drink? The stars look beautiful tonight.', timestamp: Date.now(), isAI: true },
  ]);
  const [inputText, setInputText] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [sceneType, setSceneType] = useState('tenforward');

  const config = sceneConfigs[sceneType];

  // 自动检测关键词切换场景
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.isAI) return;
    
    const content = lastMessage.content.toLowerCase();
    if (content.includes('海边') || content.includes('沙滩') || content.includes('烧烤')) {
      setSceneType('beach');
      setTimeout(() => {
        addSystemMessage('Scene transitioned to: Hawaiian Beach');
      }, 500);
    } else if (content.includes('会议') || content.includes('汇报') || content.includes('工作')) {
      setSceneType('meeting');
      setTimeout(() => {
        addSystemMessage('Scene transitioned to: Briefing Room');
      }, 500);
    } else if (content.includes('酒吧') || content.includes('喝酒') || content.includes('聊天')) {
      setSceneType('tenforward');
      setTimeout(() => {
        addSystemMessage('Scene transitioned to: Ten Forward');
      }, 500);
    }
  }, [messages]);

  const addSystemMessage = (content: string) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: 'SYSTEM',
      content,
      timestamp: Date.now(),
    }]);
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: currentUser?.displayName || 'GUEST',
      content: inputText,
      timestamp: Date.now(),
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    
    // AI回应
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'GUINAN',
        content: generateAIResponse(inputText),
        timestamp: Date.now(),
        isAI: true,
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const generateAIResponse = (input: string): string => {
    const responses = [
      "That's fascinating. Tell me more about how you feel.",
      "Sometimes the best solutions come when we stop looking for them.",
      "In all my years, I've learned that patience is a virtue.",
      "The universe has a way of guiding us to where we need to be.",
      "Care to elaborate? I'm listening.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex">
      {/* 3D场景区域 */}
      <div className="flex-1 relative">
        <Canvas
          camera={{ position: [0, 2, 8], fov: 60 }}
          style={{ background: config.bgColor }}
        >
          <Scene sceneType={sceneType} />
        </Canvas>
        
        {/* 场景信息覆盖层 */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-4">
            <button 
              onClick={onExit}
              className="pointer-events-auto px-4 py-2 bg-[#FF9900] rounded-full text-black font-bold flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> EXIT SIM
            </button>
            <div className="bg-black/50 backdrop-blur px-4 py-2 rounded-full border border-[#FF9900]">
              <span className="text-[#FF9900] font-bold">{config.name}</span>
              <span className="text-[#999] text-sm ml-2">{config.description}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="pointer-events-auto p-2 bg-[#1a1a2e] rounded-full border border-[#9999CC]"
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-[#9999CC]" /> : <Volume2 className="w-5 h-5 text-[#FF9900]" />}
            </button>
            <div className="bg-black/50 backdrop-blur px-3 py-2 rounded-full">
              <span className="text-[#9999CC] text-xs">{config.ambientSound.toUpperCase()}</span>
            </div>
          </div>
        </div>
        
        {/* 参与者列表 */}
        <div className="absolute top-20 left-4 bg-black/50 backdrop-blur rounded-2xl p-3 border border-[#9999CC]/30">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-[#9999CC]" />
            <span className="text-[#9999CC] text-xs">PRESENT</span>
          </div>
          {config.characters.map((char, i) => (
            <div key={i} className="flex items-center gap-2 py-1">
              <div className="w-2 h-2 bg-[#FF9900] rounded-full" />
              <span className="text-white text-sm uppercase">{char}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* 聊天侧边栏 */}
      <div className="w-80 bg-[#1a1a2e] border-l-2 border-[#FF9900] flex flex-col">
        {/* 头部 */}
        <div className="h-16 bg-[#FF9900] flex items-center px-4">
          <MessageCircle className="w-6 h-6 text-black mr-2" />
          <span className="text-black font-bold">COMMUNICATIONS</span>
        </div>
        
        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`p-3 rounded-xl ${
                msg.isAI 
                  ? 'bg-[#CC6699]/20 border border-[#CC6699]' 
                  : msg.sender === 'SYSTEM'
                    ? 'bg-[#9999CC]/20 border border-[#9999CC]'
                    : 'bg-[#FF9900]/20 border border-[#FF9900]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-bold ${
                  msg.isAI ? 'text-[#CC6699]' : msg.sender === 'SYSTEM' ? 'text-[#9999CC]' : 'text-[#FF9900]'
                }`}>
                  {msg.sender}
                </span>
                <span className="text-[#999] text-xs">
                  {new Date(msg.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-white text-sm">{msg.content}</p>
            </div>
          ))}
        </div>
        
        {/* 输入区域 */}
        <div className="p-4 bg-black">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#999] text-xs">KEYWORDS TRIGGER SCENE CHANGES:</span>
          </div>
          <div className="flex gap-1 mb-3 flex-wrap">
            {['海边', '会议', '酒吧', '沙滩', '汇报'].map((keyword) => (
              <span key={keyword} className="px-2 py-0.5 bg-[#1a1a2e] rounded text-[#FF9900] text-xs border border-[#FF9900]/30">
                {keyword}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type message..."
              className="flex-1 bg-black border-2 border-[#FF9900] rounded-xl px-3 py-2 text-white text-sm"
            />
            <button 
              onClick={() => {}}
              className="p-2 bg-[#9999CC] rounded-xl"
            >
              <Mic className="w-5 h-5 text-black" />
            </button>
            <button 
              onClick={handleSend}
              className="p-2 bg-[#FF9900] rounded-xl"
            >
              <Send className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
