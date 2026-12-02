import { Html, useScroll } from "@react-three/drei";
import { Suspense, useState } from "react";
import { useCurrentSheet } from "@theatre/r3f";
import { useFrame, useThree } from "@react-three/fiber";
import { val } from "@theatre/core";
import { Overlay } from "./TextContent/Overlay";
import JourneyIntro from "./TextContent/JourneyIntro";

import { RoomVersion1 } from "./Models/Roomversion1";

const getViewportCenter = (_object, _camera, size) => [size.width / 2, size.height / 2];

export default function Experience({ setPages, setEnabled }) {
	const sheet = useCurrentSheet();
	const scroll = useScroll();
	const canvasContainer = useThree((state) => state.gl.domElement.parentElement);
	const [introState, setIntroState] = useState("ready");
	const hasStarted = introState !== "ready";

	useFrame(() => {
		const sequenceLength = val(sheet.sequence.pointer.length);
		sheet.sequence.position = scroll.offset * sequenceLength;
	});

	const startJourney = () => {
		setEnabled(true);
		setPages(22);
		setIntroState("leaving");
		scroll.el.tabIndex = 0;
		scroll.el.setAttribute("role", "region");
		scroll.el.setAttribute("aria-label", "Portfolio journey");
	};

	const finishIntro = (event) => {
		if (hasStarted && event.target === event.currentTarget && event.propertyName.endsWith("backdrop-filter")) {
			setIntroState("complete");
			if (document.activeElement === document.body) {
				scroll.el.focus({ preventScroll: true });
			}
		}
	};
	return (
		<>
			{introState !== "complete" && (
				<Html fullscreen portal={{ current: canvasContainer }} calculatePosition={getViewportCenter} zIndexRange={[1, 1]} style={{ pointerEvents: "none" }}>
					<div
						className={`blurableScreen transition duration-1000 ease-in-out motion-reduce:duration-[1ms] ${hasStarted ? "backdrop-blur-none" : "backdrop-blur-md"}`}
						onTransitionEnd={finishIntro}
					/>
				</Html>
			)}
			{!hasStarted && (
				<Html fullscreen wrapperClass="journeyIntroLayer" zIndexRange={[2, 2]}>
					<JourneyIntro onStart={startJourney} />
				</Html>
			)}

			<ambientLight intensity={0.9} />
			<directionalLight />
			<Suspense fallback={null}>
				<RoomVersion1 />
			</Suspense>
			<Overlay hasStarted={hasStarted} />
		</>
	);
}
