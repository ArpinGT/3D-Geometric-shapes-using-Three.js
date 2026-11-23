import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Vector3Tuple } from "three";

const UPDATE_INTERVAL = 0.1;
const POSITION_EPSILON = 0.02;

export default function CameraPositionTracker({
    onPositionChange,
}: {
    onPositionChange: (position: Vector3Tuple) => void;
}) {
    const elapsed = useRef(UPDATE_INTERVAL);
    const lastPosition = useRef<Vector3Tuple>([Infinity, Infinity, Infinity]);

    useFrame(({ camera }, delta) => {
        elapsed.current += delta;
        if (elapsed.current < UPDATE_INTERVAL) {
            return;
        }

        elapsed.current = 0;
        const { x, y, z } = camera.position;
        const previous = lastPosition.current;
        if (
            Math.abs(x - previous[0]) < POSITION_EPSILON &&
            Math.abs(y - previous[1]) < POSITION_EPSILON &&
            Math.abs(z - previous[2]) < POSITION_EPSILON
        ) {
            return;
        }

        lastPosition.current = [x, y, z];
        onPositionChange(lastPosition.current);
    });

    return null;
}
