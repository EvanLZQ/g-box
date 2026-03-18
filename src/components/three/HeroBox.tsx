import { Canvas } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";

function Box() {
  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.45}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 1.2, 4.2]} />
        <meshStandardMaterial metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <boxGeometry args={[2.42, 0.08, 4.22]} />
        <meshStandardMaterial metalness={0.6} roughness={0.25} />
      </mesh>
    </Float>
  );
}

export function HeroBox3D() {
  return (
    <div className="relative h-[320px] sm:h-[420px] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent shadow-soft">
      <Canvas
        dpr={[1, 1.5]}
        shadows={false}
        camera={{ position: [5, 2.2, 6.2], fov: 35 }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[6, 6, 3]} intensity={1.0} />
        <Box />
        <Environment preset="city" />
      </Canvas>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/30 via-transparent to-ink-950/30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(255,255,255,0.18),transparent_55%)]" />
    </div>
  );
}
