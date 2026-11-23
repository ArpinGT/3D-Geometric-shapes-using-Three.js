import type { Vector3Tuple } from "three";

export default function CameraPositionReadout({
    position,
}: {
    position: Vector3Tuple;
}) {
    return (
        <aside className="absolute right-6 top-6 rounded-lg border border-white/10 bg-slate-950/75 px-4 py-3 font-mono text-xs backdrop-blur">
            <p className="mb-2 font-sans font-medium text-slate-300">
                Camera position
            </p>
            <div className="flex gap-3">
                <span className="text-rose-400">X {position[0].toFixed(2)}</span>
                <span className="text-green-400">Y {position[1].toFixed(2)}</span>
                <span className="text-blue-400">Z {position[2].toFixed(2)}</span>
            </div>
        </aside>
    );
}
