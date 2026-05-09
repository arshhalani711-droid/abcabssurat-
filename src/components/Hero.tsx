/* src/components/Hero.tsx */
import React, { useRef, Suspense, useEffect } from 'react';
import { motion, useScroll, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Stars, 
  Sparkles, 
  Environment, 
  ContactShadows,
  MeshReflectorMaterial,
  useTexture,
  Float,
  useGLTF,
  Center,
  Preload
} from '@react-three/drei';
import { Bloom, EffectComposer, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { ChevronRight, MousePointer2 } from 'lucide-react';
import * as THREE from 'three';
import gsap from 'gsap';
import MagneticButton from './MagneticButton';

class GLTFErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: any) {
    console.error("GLTF Loading Error caught by boundary:", error);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const HERO_MODEL_URL = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/ferrari.glb';
useGLTF.preload(HERO_MODEL_URL);

function GltfModel({ hovered }: { hovered: boolean }) {
  const { scene } = useGLTF(HERO_MODEL_URL) as any;

  useEffect(() => {
    if (scene) {
      scene.traverse((child: any) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            const name = (child.name || '').toLowerCase();
            const matName = (child.material.name || '').toLowerCase();
            
            // Apply luxury gold finish to the body
            if (
              name.includes('body') || 
              name.includes('paint') || 
              name.includes('car_body') ||
              matName.includes('body') || 
              matName.includes('paint') ||
              matName.includes('car_body')
            ) {
              child.material.color.set('#D4AF37');
              child.material.metalness = 1.0;
              child.material.roughness = 0.1;
            }
          }
        }
      });
    }
  }, [scene]);

  return (
    <Center top>
      <primitive object={scene} scale={1.2} rotation={[0, Math.PI / 2, 0]} />
    </Center>
  );
}

function FallbackCar() {
  return (
    <group position={[0, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={[4.5, 1.2, 2.1]} />
        <meshStandardMaterial color="#0a0a0a" metalness={1} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[2.5, 0.6, 1.8]} />
        <meshStandardMaterial color="#0a0a0a" metalness={1} roughness={0.05} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.6, 0.05, 2.2]} />
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2} />
      </mesh>
      {[[-1.5, -0.6, 1], [1.5, -0.6, 1], [-1.5, -0.6, -1], [1.5, -0.6, -1]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.45, 0.45, 0.4, 32]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}
    </group>
  );
}

function InteractiveCar({ scrollProgress }: { scrollProgress: any }) {
  const groupRef = useRef<THREE.Group>(null);
  const [carHovered, setCarHovered] = React.useState(false);
  const timer = useRef(new THREE.Timer());

  useFrame((state) => {
    if (groupRef.current) {
      timer.current.update();
      const elapsed = timer.current.getElapsed();
      groupRef.current.position.y = Math.sin(elapsed * 0.5) * 0.05;
      const scrollRotation = scrollProgress.get() * Math.PI * 0.5;
      groupRef.current.rotation.y += (scrollRotation - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group>
      <group 
        ref={groupRef}
        onPointerOver={() => setCarHovered(true)}
        onPointerOut={() => setCarHovered(false)}
      >
        <GLTFErrorBoundary fallback={<FallbackCar />}>
          <Suspense fallback={
            <mesh rotation={[0, 0, 0]}>
              <torusGeometry args={[1, 0.05, 16, 100]} />
              <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={5} />
            </mesh>
          }>
            <GltfModel hovered={carHovered} />
          </Suspense>
        </GLTFErrorBoundary>

        <rectAreaLight
          width={4.5}
          height={2.2}
          intensity={carHovered ? 30 : 15}
          color="#D4AF37"
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, -0.7, 0]}
        />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <group position={[0, -0.8, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[2.8, 2.85, 80]} />
              <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={10} transparent opacity={carHovered ? 0.6 : 0.4} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
              <ringGeometry args={[3.2, 3.22, 80]} />
              <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={5} transparent opacity={carHovered ? 0.4 : 0.2} />
            </mesh>
          </group>
        </Float>
      </group>
    </group>
  );
}

function ShowroomEnvironment() {
  const sweepLight = useRef<THREE.SpotLight>(null);
  const timer = useRef(new THREE.Timer());

  useFrame((state) => {
    if (sweepLight.current) {
      timer.current.update();
      sweepLight.current.position.x = Math.sin(timer.current.getElapsed()) * 10;
    }
  });

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 5, 30]} />
      
      <spotLight 
        ref={sweepLight}
        position={[0, 10, 5]} 
        angle={0.1} 
        penumbra={1} 
        intensity={5} 
        color="#D4AF37" 
        castShadow 
      />
      
      <spotLight position={[-10, 10, -10]} angle={0.5} penumbra={1} intensity={2} color="#fff" />
      <Environment preset="night" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={2048}
          mixBlur={1}
          mixStrength={80}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.5}
        />
      </mesh>

      <gridHelper args={[60, 60, "#D4AF37", "#0a0a0a"]} position={[0, -0.99, 0]} />
      <ContactShadows resolution={1024} scale={20} blur={2.5} opacity={0.5} far={2} color="#D4AF37" />
    </>
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  const controlsRef = useRef<any>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Mouse tracking for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
  const brightness = useSpring(useTransform(mouseX, [-0.5, 0.5], [0.8, 1.2]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  useEffect(() => {
    if (cameraRef.current) {
      // Cinematic Intro
      gsap.from(cameraRef.current.position, {
        z: 15,
        y: 5,
        x: -5,
        duration: 3,
        ease: "power3.out"
      });
    }
  }, []);

  const handleDoubleClick = () => {
    if (controlsRef.current && cameraRef.current) {
      gsap.to(cameraRef.current.position, {
        z: cameraRef.current.position.z === 8 ? 5 : 8,
        duration: 1,
        ease: "power2.inOut"
      });
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen flex items-center overflow-hidden bg-matte-black"
      onMouseMove={handleMouseMove}
      onDoubleClick={handleDoubleClick}
    >
      <div className="absolute inset-0 z-0">
        <Canvas shadows={{ type: THREE.PCFShadowMap }} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}>
            <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 1, 10]} fov={40} />
            <ShowroomEnvironment />
            <InteractiveCar scrollProgress={scrollYProgress} />
            
            <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
            <Sparkles count={300} scale={12} size={1} speed={0.3} opacity={0.3} color="#D4AF37" />
            
            <EffectComposer>
              <Bloom intensity={0.8} luminanceThreshold={0.9} />
              <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} />
              <Vignette eskil={false} offset={0.1} darkness={1.2} />
            </EffectComposer>
            
            <OrbitControls 
              ref={controlsRef}
              enableZoom={false} 
              enablePan={false} 
              autoRotate 
              autoRotateSpeed={0.3}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 2.1}
              enableDamping
              dampingFactor={0.05}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
        className="absolute bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <div className="flex items-center gap-3 text-gold/30 text-[9px] uppercase tracking-[0.4em]">
          <MousePointer2 size={10} className="animate-pulse" />
          Interactive 360° Vision
        </div>
        <div className="text-white/20 text-[8px] uppercase tracking-widest">Double click to focus</div>
      </motion.div>

      <div className="container mx-auto px-6 pt-32 relative z-10 grid md:grid-cols-2 gap-12 items-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px bg-gold/50"></div>
            <span className="text-gold text-[10px] font-bold tracking-[0.5em] uppercase">Premium Automotive Experience</span>
          </motion.div>
          
          <div className="mb-10 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="inline-block px-4 py-1 border border-gold/30 rounded-full mb-6 bg-gold/5"
            >
              <span className="text-[9px] text-gold tracking-[0.4em] uppercase font-bold">Signature Series</span>
            </motion.div>
            
            <motion.h1 
              style={{ rotateX, rotateY, perspective: 1000 }}
              className="flex flex-col tracking-tighter"
            >
              <motion.span 
                initial={{ opacity: 0, x: -20, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ delay: 1, duration: 1.2 }}
                className="text-6xl md:text-8xl font-display font-thin text-white/30 mb-2 relative"
              >
                AB
                <motion.span 
                  style={{ opacity: brightness }}
                  className="absolute inset-0 text-gold/20 blur-xl pointer-events-none"
                >
                  AB
                </motion.span>
              </motion.span>
              
              <div className="relative group">
                <motion.span 
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.2, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-8xl md:text-[11rem] font-display font-black leading-[0.7] text-gold-gradient relative z-10 block"
                  style={{ 
                    textShadow: "0 10px 30px rgba(0,0,0,0.5), 0 0 40px rgba(212, 175, 55, 0.2)",
                  }}
                >
                  CAB
                </motion.span>
                
                {/* 3D Duplicate effect for depth */}
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.15 }}
                  transition={{ delay: 1.5, duration: 2 }}
                  className="absolute -left-1 -top-1 text-8xl md:text-[11rem] font-display font-black leading-[0.7] text-white/10 z-0 pointer-events-none"
                >
                  CAB
                </motion.span>
                
                {/* Shimmer overlay */}
                <motion.div
                  animate={{
                    translateX: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent z-20 pointer-events-none mix-blend-overlay"
                />
              </div>

              <motion.span 
                initial={{ opacity: 0, letterSpacing: "0em" }}
                animate={{ opacity: 1, letterSpacing: "1.2em" }}
                transition={{ delay: 1.8, duration: 2 }}
                className="text-[10px] md:text-xs uppercase text-gold/60 mt-10 font-bold ml-2 whitespace-nowrap overflow-hidden"
              >
                Elite Mobility Surat
              </motion.span>
            </motion.h1>
          </div>
          
          <div className="relative mb-12 max-w-md">
            <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gold/30 rounded-full"></div>
            <p className="text-xl text-white/60 font-light leading-relaxed pl-4 backdrop-blur-sm">
              Discover the pinnacle of luxury mobility in Surat. Cinematic travels, powered by future-proof technology.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <MagneticButton>
              <a href="#book" className="group bg-gold text-matte-black px-12 py-6 rounded-full font-black flex items-center gap-4 text-sm tracking-[0.2em] gold-glow hover:bg-white transition-all duration-500 overflow-hidden relative">
                <span className="relative z-10 uppercase">Book Experience</span>
                <ChevronRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 origin-bottom"></div>
              </a>
            </MagneticButton>
            
            <button className="px-8 py-6 rounded-full border border-white/10 text-xs font-bold tracking-widest uppercase hover:bg-white/5 transition-all">
              Explore Fleet
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Overlays */}
      <div className="absolute top-0 right-0 p-12 hidden md:block">
        <div className="flex flex-col items-end gap-1 opacity-20">
          <span className="text-[8px] tracking-[1em] text-white uppercase font-bold">Showroom v2.4</span>
          <div className="w-16 h-px bg-white/20"></div>
        </div>
      </div>
      
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-matte-black/60 opacity-50"></div>
    </section>
  );
}


