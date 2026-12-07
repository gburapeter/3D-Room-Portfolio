import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function groupPaintedSlab(original, faceRanges) {
	const indices = original.index.array;
	const grouped = new indices.constructor(indices.length);
	let start = 0, write = 0;
	const slab = [];
	for (const [first, end] of faceRanges) {
		grouped.set(indices.subarray(start, first * 3), write);
		write += first * 3 - start;
		slab.push(...indices.subarray(first * 3, end * 3));
		start = end * 3;
	}
	grouped.set(indices.subarray(start), write);
	const boundary = grouped.length - slab.length;
	grouped.set(slab, boundary);
	const geometry = new THREE.BufferGeometry();
	for (const [name, attr] of Object.entries(original.attributes)) geometry.setAttribute(name, attr);
	geometry.setIndex(new THREE.BufferAttribute(grouped, 1));
	geometry.addGroup(0, boundary, 0);
	geometry.addGroup(boundary, slab.length, 1);
	return geometry;
}

export function createLacquerEdge() {
	const rounded = new RoundedBoxGeometry(0.96, 0.05, 1.22, 3, 0.008);
	const normal = rounded.getAttribute("normal");
	const kept = [];
	// The six flat patches already exist in the baked model. Only bridge the
	// eight-millimetre steps so their normals turn continuously into the light.
	const a = new THREE.Vector3();
	const b = new THREE.Vector3();
	const c = new THREE.Vector3();
	for (let i = 0; i < normal.count; i += 3) {
		a.fromBufferAttribute(normal, i);
		b.fromBufferAttribute(normal, i + 1);
		c.fromBufferAttribute(normal, i + 2);
		if (a.distanceToSquared(b) + a.distanceToSquared(c) > 0.00001) kept.push(i, i + 1, i + 2);
	}
	rounded.clearGroups();
	rounded.setIndex(kept);
	return rounded;
}
