import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { TrackballControls } from "@react-three/drei";
import type { Vector3Tuple } from "three";
import type { TrackballControls as TrackballControlsImpl } from "three-stdlib";
import CameraPositionTracker from "./CameraPositionTracker";
import CoordinateAxes from "./CoordinateAxes";
import InfiniteGrid from "./InfiniteGrid";
import OriginMarker from "./OriginMarker";
import ZoomToCursor from "./ZoomToCursor";

export default function SolarSystemScene({
    initialCameraPosition,
    onCameraPositionChange,
}: {
    initialCameraPosition: Vector3Tuple;
    onCameraPositionChange: (position: Vector3Tuple) => void;
}) {
    const controlsRef = useRef<TrackballControlsImpl | null>(null);

    return (
        <Canvas
            camera={{
                position: initialCameraPosition,
                fov: 48,
                near: 0.1,
                far: 1000,
            }}
            gl={{ antialias: true }}
        >
            <color attach="background" args={["#050914"]} />
            <InfiniteGrid />
            <CoordinateAxes />
            <OriginMarker />
            <TrackballControls
                ref={controlsRef}
                makeDefault
                rotateSpeed={3}
                zoomSpeed={0.1}
                panSpeed={0.5}
                staticMoving={false}
                dynamicDampingFactor={0.12}
                minDistance={0.5}
                maxDistance={2000}
                noZoom
            />
            <ZoomToCursor controls={controlsRef} />
            <CameraPositionTracker
                onPositionChange={onCameraPositionChange}
            />
        </Canvas>
    );
}
