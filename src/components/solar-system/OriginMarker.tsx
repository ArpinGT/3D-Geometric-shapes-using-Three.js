import { Html } from "@react-three/drei";

export default function OriginMarker() {
    return (
        <group>
            <mesh>
                <sphereGeometry args={[0.12, 20, 20]} />
                <meshBasicMaterial color="#f8fafc" />
            </mesh>
            <Html position={[0.25, 0.25, 0]} distanceFactor={14}>
                <span className="whitespace-nowrap rounded border border-white/10 bg-slate-950/80 px-2 py-1 font-mono text-[10px] text-slate-200">
                    0, 0, 0
                </span>
            </Html>
        </group>
    );
}
