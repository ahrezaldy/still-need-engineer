"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export type LabelRefs = React.RefObject<Record<string, HTMLElement | null>>;

const v = new THREE.Vector3();

/** Imperative DOM write, kept out of the component body so the React compiler leaves it alone. */
function place(el: HTMLElement, obj: THREE.Object3D, camera: THREE.Camera, w: number, h: number) {
  obj.getWorldPosition(v);
  v.project(camera);
  el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -50%)`;
  el.style.visibility = v.z > 1 ? "hidden" : "visible";
}

/**
 * Projects its world position onto a DOM label that lives in an overlay outside the Canvas.
 * Stands in for drei's <Html>, whose separate React root throws on unmount under React 19.
 */
export function Anchor({ id, labels, position = [0, 0, 0] }: { id: string; labels: LabelRefs; position?: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ camera, size }) => {
    const el = labels.current?.[id];
    if (el && ref.current) place(el, ref.current, camera, size.width, size.height);
  });
  return <group ref={ref} position={position} />;
}

/** Ref-callback helper for the overlay side. */
export const bind = (labels: LabelRefs, id: string) => (el: HTMLElement | null) => {
  if (labels.current) labels.current[id] = el;
};
