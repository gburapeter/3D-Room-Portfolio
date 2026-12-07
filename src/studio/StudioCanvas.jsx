import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { SheetProvider, PerspectiveCamera } from "@theatre/r3f";
import { getProject } from "@theatre/core";
import StudioScene from "./StudioScene";
import studioTimeline from "./studio-timeline.json";

const demoSheet = getProject("Demo Project", { state: studioTimeline }).sheet("Demo Sheet");

export default function StudioCanvas({
	introPhase,
	journeyRef,
	reading,
	welcomeFrame,
	reducedMotion,
	roomReady,
	hideWelcomeCanvas,
	onCanvas,
	onFirstFrame,
	onEnterSettled,
	onStopChange,
	onNativeJourneyPosition,
}) {
	return (
		<Canvas
			dpr={[1, 2]}
			frameloop={(introPhase === "ready" && roomReady) || reading || (introPhase === "exploring" && reducedMotion) ? "demand" : "always"}
			gl={{
				antialias: true,
				alpha: true,
				powerPreference: "high-performance",
				toneMapping: THREE.ACESFilmicToneMapping,
				outputColorSpace: THREE.SRGBColorSpace,
			}}
			onCreated={({ gl }) => {
				onCanvas(gl.domElement);
			}}
			style={{
				position: "relative",
				zIndex: 2,
				opacity: roomReady && !hideWelcomeCanvas ? 1 : 0,
			}}
			aria-hidden="true"
		>
			<SheetProvider sheet={demoSheet}>
				<PerspectiveCamera
					theatreKey="Camera"
					makeDefault
					position={[4.89, 7.8, 9.55]}
					rotation={[-0.7, 0.46, 0.36]}
					fov={75}
				/>
				<StudioScene
					introPhase={introPhase}
					journeyRef={journeyRef}
					reading={reading}
					welcomeFrame={welcomeFrame}
					reducedMotion={reducedMotion}
					onFirstFrame={onFirstFrame}
					onEnterSettled={onEnterSettled}
					onStopChange={onStopChange}
					onNativeJourneyPosition={onNativeJourneyPosition}
				/>
			</SheetProvider>
		</Canvas>
	);
}
