import { Grid } from "@react-three/drei";
import * as THREE from "three";

export default function InfiniteGrid() {
    return (
        <Grid
            position={[0, -0.02, 0]}
            infiniteGrid
            followCamera
            side={THREE.DoubleSide}
            cellSize={1}
            cellThickness={0.6}
            cellColor="#26334a"
            sectionSize={5}
            sectionThickness={1.2}
            sectionColor="#435574"
            fadeDistance={2000}
            fadeStrength={1}
        />
    );
}
