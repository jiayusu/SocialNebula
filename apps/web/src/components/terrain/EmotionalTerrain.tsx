/**
 * 情绪地形 3D 渲染组件
 * 
 * 使用 Three.js 渲染情绪等高线图
 */

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { EmotionComplex } from '@social-nebula/core';
import { emotionToColor, emotionToElevation, generateTerrainVertices, detectResonanceZones } from '@social-nebula/core';

interface EmotionalTerrainProps {
  interactions: { emotion: EmotionComplex; strength: number; position: [number, number] }[];
  isDeepView?: boolean;
  resolution?: number;
}

export default function EmotionalTerrain({ 
  interactions, 
  isDeepView = false,
  resolution = 64 
}: EmotionalTerrainProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // 生成地形几何体
  const { geometry, colors } = useMemo(() => {
    const vertices = generateTerrainVertices(interactions, resolution);
    const geo = new THREE.PlaneGeometry(10, 10, resolution, resolution);
    
    const positions = geo.attributes.position.array as Float32Array;
    const vertexColors = new Float32Array(positions.length);
    
    // 应用高度和颜色
    for (let i = 0; i <= resolution; i++) {
      for (let j = 0; j <= resolution; j++) {
        const index = (i * (resolution + 1) + j) * 3;
        const height = vertices[i]?.[j] || 0;
        
        // 设置高度
        positions[index + 2] = height * 0.3; // Z轴为高度
        
        // 计算颜色
        const x = (i / resolution) * 2 - 1;
        const y = (j / resolution) * 2 - 1;
        
        // 找到最近的互动点
        let nearestEmotion = interactions[0]?.emotion;
        let minDist = Infinity;
        
        for (const interaction of interactions) {
          const [px, py] = interaction.position;
          const dist = Math.sqrt((x - px) ** 2 + (y - py) ** 2);
          if (dist < minDist) {
            minDist = dist;
            nearestEmotion = interaction.emotion;
          }
        }
        
        const color = emotionToColor(nearestEmotion);
        vertexColors[index] = color[0] / 255;
        vertexColors[index + 1] = color[1] / 255;
        vertexColors[index + 2] = color[2] / 255;
      }
    }
    
    geo.setAttribute('color', new THREE.BufferAttribute(vertexColors, 3));
    geo.computeVertexNormals();
    
    return { geometry: geo, colors: vertexColors };
  }, [interactions, resolution]);

  // 检测共鸣区域
  const resonanceZones = useMemo(() => {
    const vertices = generateTerrainVertices(interactions, resolution);
    return detectResonanceZones(vertices, 0.8);
  }, [interactions, resolution]);

  // 动画
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime;
    }
    
    if (meshRef.current && isDeepView) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  // 自定义着色器
  const vertexShader = `
    varying vec2 vUv;
    varying vec3 vColor;
    varying float vElevation;
    uniform float time;
    
    void main() {
      vUv = uv;
      vColor = color;
      vElevation = position.z;
      
      vec3 pos = position;
      
      // 深度视图时的波动效果
      pos.z += sin(pos.x * 2.0 + time) * 0.02;
      pos.z += cos(pos.y * 2.0 + time * 0.8) * 0.02;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    varying vec3 vColor;
    varying float vElevation;
    uniform float time;
    uniform bool isDeepView;
    
    void main() {
      // 基础颜色
      vec3 color = vColor;
      
      // 根据高度增强颜色
      float heightFactor = smoothstep(0.0, 2.0, vElevation);
      color = mix(color, vec3(1.0), heightFactor * 0.3);
      
      // 等高线效果
      float contour = step(0.98, fract(vElevation * 2.0));
      color = mix(color, vec3(0.9), contour * 0.3);
      
      // 深度视图下的发光效果
      if (isDeepView) {
        float glow = sin(time * 2.0) * 0.1 + 0.9;
        color *= glow;
        
        // 边缘发光
        float edge = 1.0 - smoothstep(0.3, 0.5, length(vUv - 0.5));
        color += vec3(0.2, 0.1, 0.3) * edge;
      }
      
      gl_FragColor = vec4(color, 0.9);
    }
  `;

  const uniforms = useMemo(() => ({
    time: { value: 0 },
    isDeepView: { value: isDeepView },
  }), [isDeepView]);

  return (
    <group>
      {/* 主地形 */}
      <mesh 
        ref={meshRef}
        geometry={geometry}
        rotation={[-Math.PI / 2.5, 0, 0]}
        position={[0, -1, 0]}
      >
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          vertexColors
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 共鸣区域标记 */}
      {resonanceZones.map((zone, index) => (
        <mesh
          key={index}
          position={[
            (zone.center[0] - 0.5) * 10,
            0.5,
            (zone.center[1] - 0.5) * 10
          ]}
        >
          <sphereGeometry args={[zone.radius * 2, 16, 16]} />
          <meshBasicMaterial 
            color="#9370DB" 
            transparent 
            opacity={0.3 * zone.strength}
          />
        </mesh>
      ))}

      {/* 网格辅助线 */}
      <gridHelper 
        args={[10, 20, '#333', '#222']} 
        position={[0, -1.5, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
}
