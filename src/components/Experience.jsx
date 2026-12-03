import { useScroll } from "@react-three/drei";
import { Suspense, useEffect } from "react";
import { useCurrentSheet } from "@theatre/r3f";
import { useFrame } from "@react-three/fiber";
import { val } from "@theatre/core";
import { Overlay } from "./TextContent/Overlay";

import { RoomVersion1 } from "./Models/Roomversion1";

export default function Experience({ introComplete }) {
	const sheet = useCurrentSheet();
	const scroll = useScroll();

	useFrame(() => {
		const sequenceLength = val(sheet.sequence.pointer.length);
		sheet.sequence.position = scroll.offset * sequenceLength;
	});

	useEffect(() => {
		const element = scroll.el;
		element.tabIndex = 0;
		element.setAttribute("role", "region");
		element.setAttribute("aria-label", "Portfolio journey");
		if (!introComplete) return;

		const frame = requestAnimationFrame(() => {
			if (document.activeElement === document.body) {
				element.focus({ preventScroll: true });
			}
		});
		return () => cancelAnimationFrame(frame);
	}, [scroll.el, introComplete]);
	return (
		<>
			<ambientLight intensity={0.9} />
			<directionalLight />
			<Suspense fallback={null}>
				<RoomVersion1 />
			</Suspense>
			<Overlay />
		</>
	);
}
