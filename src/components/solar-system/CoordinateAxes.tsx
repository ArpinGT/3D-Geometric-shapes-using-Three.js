import { useMemo } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";

const AXIS_LENGTH = 8;
const AXIS_LABEL_DISTANCE = AXIS_LENGTH + 0.6;
const AXES = [
    { direction: new THREE.Vector3(1, 0, 0), color: "#fb7185", label: "X" },
    { direction: new THREE.Vector3(0, 1, 0), color: "#4ade80", label: "Y" },
    { direction: new THREE.Vector3(0, 0, 1), color: "#60a5fa", label: "Z" },
];

function Axis({
    direction,
    color,
    label,
}: (typeof AXES)[number]) {
    const arrow = useMemo(
        () =>
            new THREE.ArrowHelper(
                direction,
                new THREE.Vector3(0, 0, 0),
                AXIS_LENGTH,
                color,
                0.65,
                0.32,
            ),
        [color, direction],
    );

    return (
        <>
            <primitive object={arrow} />
            <Html
                position={[
                    direction.x * AXIS_LABEL_DISTANCE,
                    direction.y * AXIS_LABEL_DISTANCE,
                    direction.z * AXIS_LABEL_DISTANCE,
                ]}
                center
                distanceFactor={12}
            >
                <span
                    className="select-none text-sm font-bold"
                    style={{ color }}
                >
                    {label}
                </span>
            </Html>
        </>
    );
}

export default function CoordinateAxes() {
    return (
        <>
            {AXES.map((axis) => (
                <Axis key={axis.label} {...axis} />
            ))}
        </>
    );
}
