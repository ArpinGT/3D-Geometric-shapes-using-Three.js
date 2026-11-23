import { Canvas } from "@react-three/fiber";
import { TrackballControls } from "@react-three/drei";
import type { Vector3Tuple } from "three";
import CameraPositionTracker from "./CameraPositionTracker";
import CoordinateAxes from "./CoordinateAxes";
import InfiniteGrid from "./InfiniteGrid";
import OriginMarker from "./OriginMarker";

export default function SolarSystemScene({
    initialCameraPosition,
    onCameraPositionChange,
}: {
    initialCameraPosition: Vector3Tuple;
    onCameraPositionChange: (position: Vector3Tuple) => void;
}) {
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
                makeDefault
                target={[0, 0, 0]}
                rotateSpeed={4}
                zoomSpeed={1}
                panSpeed={0.8}
                staticMoving={false}
                dynamicDampingFactor={0.12}
                minDistance={0.5}
                maxDistance={500}
            />
            <CameraPositionTracker
                onPositionChange={onCameraPositionChange}
            />
        </Canvas>
    );
}
