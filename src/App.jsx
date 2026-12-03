import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { SheetProvider, PerspectiveCamera } from "@theatre/r3f";
import { getProject, onChange } from "@theatre/core";
import Experience from "./components/Experience";
import JourneyIntro from "./components/TextContent/JourneyIntro";
import { Loader, ScrollControls } from "@react-three/drei";
import demoProjectState from "./finalstate.json";
import useSound from "use-sound";
import NuTone from "../src/assets/nu-logic.mp3";

const demoSheet = getProject("Demo Project", { state: demoProjectState }).sheet(
	"Demo Sheet"
);

export default function App() {
	const [play, { stop, sound }] = useSound(NuTone, {
		interrupt: true,
		volume: 0.3,
	});

	const hasPlayed = useRef(false);

	useEffect(() => {
		if (!sound) return;

		const unsubscribe = onChange(demoSheet.sequence.pointer.position, (position) => {
			if (position > 8.09 && !hasPlayed.current) {
				hasPlayed.current = true;
				play();
			}
		});

		return () => {
			unsubscribe();
			stop();
		};
	}, [play, stop, sound]);

	const [introPhase, setIntroPhase] = useState("ready");
	const hasStarted = introPhase !== "ready";
	const introComplete = introPhase === "complete";
	return (
		<>
			<Loader />

			<Canvas shadows inert={hasStarted ? undefined : ""}>
				<ScrollControls
					enabled={hasStarted}
					pages={hasStarted ? 22 : 0}
					damping={1}
					maxSpeed={0.1}
				>
					<SheetProvider sheet={demoSheet}>
						<PerspectiveCamera
							theatreKey="Camera"
							makeDefault
							position={[4.8, 7.8, 9.55]}
							rotation={[-0.7, 0.46, 0.36]}
							fov={75}
						/>

						<Experience introComplete={introComplete} />
					</SheetProvider>
				</ScrollControls>
			</Canvas>
			{!introComplete && (
				<JourneyIntro
					isLeaving={hasStarted}
					onStart={() => setIntroPhase("leaving")}
					onComplete={() => setIntroPhase("complete")}
				/>
			)}
		</>
	);
}
