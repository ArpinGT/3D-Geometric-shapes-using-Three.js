import { useState } from "react";
import type { Vector3Tuple } from "three";
import CameraPositionReadout from "@/components/solar-system/CameraPositionReadout";
import SolarSystemScene from "@/components/solar-system/SolarSystemScene";

const INITIAL_CAMERA_POSITION: Vector3Tuple = [12, 12, 16];

function SolarSystem() {
    const [cameraPosition, setCameraPosition] = useState<Vector3Tuple>(
        INITIAL_CAMERA_POSITION,
    );

    return (
        <main className="relative h-screen w-full overflow-hidden bg-[#050914] text-white">
            <SolarSystemScene
                initialCameraPosition={INITIAL_CAMERA_POSITION}
                onCameraPositionChange={setCameraPosition}
            />

            <header className="pointer-events-none absolute left-6 top-6">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Solar System
                </h1>
                <p className="mt-1 text-sm text-slate-400">
                    Infinite 3D coordinate workspace
                </p>
            </header>

            <CameraPositionReadout position={cameraPosition} />

            <div className="pointer-events-none absolute bottom-6 left-6 rounded-lg border border-white/10 bg-slate-950/75 px-4 py-3 text-xs text-slate-300 backdrop-blur">
                <p className="font-medium text-slate-200">Camera controls</p>
                <p className="mt-1 text-slate-400">
                    Drag to rotate freely · Right-drag to pan · Scroll to zoom
                </p>
            </div>
        </main>
    );
}

export default SolarSystem;
