import { Suspense, useCallback, useLayoutEffect, useRef } from "react";
import { useCurrentSheet } from "@theatre/r3f";
import { useFrame, useThree } from "@react-three/fiber";
import { val } from "@theatre/core";
import { easing } from "maath";
import { RoomVersion1 } from "./Models/Roomversion1";
import { applyCameraFraming, getActiveStopIndex } from "../utils/cameraFraming";

const ENTER_DURATION_SEC = 0.62;
export default function Experience({ introPhase, journeyRef, reading, welcomeFrame,
	reducedMotion, onFirstFrame, onEnterSettled, onStopChange, onNativeJourneyPosition }) {
	const sheet = useCurrentSheet();
	const camera = useThree(state => state.camera);
	const invalidate = useThree(state => state.invalidate);
	const roomLoaded = useRef(false);
	const firstFrameSent = useRef(false);
	const elapsed = useRef(0);
	const lastStop = useRef(0);
	const motion = useRef({ offset: 0 });

	useLayoutEffect(() => {
		const journey = journeyRef.current;
		journey.invalidate = invalidate;
		invalidate();
		return () => { journey.invalidate = null; };
	}, [journeyRef, invalidate]);

	useLayoutEffect(() => {
		if (introPhase === "ready") {
			elapsed.current = 0;
			lastStop.current = 0;
			motion.current = { offset: 0 };
			sheet.sequence.position = 0;
			applyCameraFraming(camera, welcomeFrame, 0);
			invalidate();
		}
	}, [introPhase, camera, welcomeFrame, sheet, invalidate]);

	const handleRoomReady = useCallback(() => { roomLoaded.current = true; }, []);

	useFrame((_, delta) => {
		if (introPhase === "entering" && elapsed.current < ENTER_DURATION_SEC) {
			elapsed.current = reducedMotion ? ENTER_DURATION_SEC :
				Math.min(ENTER_DURATION_SEC, elapsed.current + Math.min(delta, 0.05));
			applyCameraFraming(camera, welcomeFrame, elapsed.current / ENTER_DURATION_SEC);
			if (elapsed.current === ENTER_DURATION_SEC) onEnterSettled();
		}
		if (introPhase === "exploring" || (introPhase === "entering" && !journeyRef.current.seek)) {
			const journey = journeyRef.current;
			const { offset } = journey;
			const length = val(sheet.sequence.pointer.length);
			let moving = false;
			if (reducedMotion || journey.seek) {
				motion.current = { offset };
				journey.seek = false;
			} else {
				moving = easing.damp(motion.current, "offset", offset, 1, delta, 0.1, undefined, 0.00001);
			}
			const time = motion.current.offset * length;
			if (sheet.sequence.position !== time) {
				sheet.sequence.position = time;
				onNativeJourneyPosition(time);
				if (reducedMotion) invalidate();
			}
			journey.renderPaper?.(sheet.sequence.position / length);
			if (moving && reading) invalidate();

			const stop = getActiveStopIndex(time / length);
			if (stop !== lastStop.current) {
				lastStop.current = stop;
				onStopChange(stop);
			}
		}
		if (roomLoaded.current && !firstFrameSent.current) {
			firstFrameSent.current = true;
			onFirstFrame();
		}
	});

	return <>
		<ambientLight intensity={0.95} color="#fff3e4" />
		<directionalLight position={[4, 7, 5]} intensity={1.05} color="#fff1df" />
		<Suspense fallback={null}><RoomVersion1 onReady={handleRoomReady} reducedMotion={reducedMotion}
			tvActive={introPhase !== "ready"} tvPaused={reading || introPhase === "returning"} /></Suspense>
	</>;
}
