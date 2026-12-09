import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Plane, Raycaster, Vector2, Vector3 } from "three";

type TrackballLike = {
    target: Vector3;
    minDistance: number;
    maxDistance: number;
    update: () => void;
};

/**
 * Zooms toward the point under the mouse pointer instead of the screen center.
 *
 * It intercepts the wheel event, finds the world point the cursor is aiming at,
 * then moves the camera along the ray toward (or away from) that point. The
 * controls' target is shifted by the same amount so rotation/pan stay
 * consistent after zooming.
 *
 * The attached TrackballControls should have `noZoom` enabled so its built-in
 * (center-based) zoom does not fight with this handler.
 */
export default function ZoomToCursor({
    controls,
    zoomSpeed = 0.9,
}: {
    controls: React.RefObject<TrackballLike | null>;
    zoomSpeed?: number;
}) {
    const { camera, gl } = useThree();

    useEffect(() => {
        const element = gl.domElement;
        const raycaster = new Raycaster();
        const pointer = new Vector2();
        // Reusable scratch objects to avoid per-event allocation.
        const rayDir = new Vector3();
        const toTarget = new Vector3();
        const hitPoint = new Vector3();
        const camToHit = new Vector3();
        const plane = new Plane();

        const handleWheel = (event: WheelEvent) => {
            const ctrl = controls.current;
            if (!ctrl) return;

            event.preventDefault();

            const rect = element.getBoundingClientRect();
            pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

            raycaster.setFromCamera(pointer, camera);
            rayDir.copy(raycaster.ray.direction).normalize();

            // Aim at a plane through the current target, facing the camera, so
            // there is always a well-defined point under the cursor to zoom to.
            toTarget.copy(ctrl.target).sub(camera.position);
            const planeNormal = rayDir.clone().negate();
            plane.setFromNormalAndCoplanarPoint(planeNormal, ctrl.target);

            if (!raycaster.ray.intersectPlane(plane, hitPoint)) {
                // Fallback: project the target distance along the ray.
                hitPoint
                    .copy(camera.position)
                    .addScaledVector(rayDir, toTarget.length());
            }

            // Normalize wheel delta across browsers/devices.
            const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1;
            const normalized = (event.deltaY * unit) / 100;
            // Positive deltaY => zoom out; negative => zoom in.
            let factor = Math.exp(normalized * zoomSpeed * 0.3);

            // Clamp the factor so the resulting camera->target distance stays
            // within the controls' min/max limits.
            const targetDist = camera.position.distanceTo(ctrl.target);
            const nextTargetDist = Math.min(
                Math.max(targetDist * factor, ctrl.minDistance),
                ctrl.maxDistance,
            );
            if (targetDist !== 0) {
                factor = nextTargetDist / targetDist;
            }

            // Move the camera so its distance to the cursor hit point scales by
            // the same factor, which pulls the view toward the pointer.
            camToHit.copy(camera.position).sub(hitPoint);
            const newCamPos = new Vector3()
                .copy(hitPoint)
                .addScaledVector(camToHit, factor);
            const delta = new Vector3().copy(newCamPos).sub(camera.position);

            camera.position.add(delta);
            // Shift the orbit target by the same amount so the pivot follows the
            // cursor-focused zoom rather than snapping back to center.
            ctrl.target.add(delta);
            ctrl.update();
        };

        element.addEventListener("wheel", handleWheel, { passive: false });
        return () => element.removeEventListener("wheel", handleWheel);
    }, [camera, gl, controls, zoomSpeed]);

    return null;
}
