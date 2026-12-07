import { lazy, Suspense } from "react";
import SceneErrorBoundary from "./SceneErrorBoundary";

const StudioCanvas = lazy(() => import("./StudioCanvas"));

export default function StudioStage({ introPhase, mountRoom, roomReady, webglFailed, welcomeFrame, onError, ...canvasProps }) {
	const cameraPhase = introPhase === "revealing" ? "ready" : introPhase;
	const hideWelcomeCanvas = cameraPhase === "ready" && welcomeFrame.hideRoom;
	const showPoster = (!roomReady || webglFailed) && !hideWelcomeCanvas;

	return (
		<div className="studioStageWrap">
			{showPoster && (
				<div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
					<img src="/static/poster-time0.webp" alt="" decoding="async"
						style={{ position: "absolute", maxWidth: "none", ...welcomeFrame.posterStyle }} />
				</div>
			)}
			{mountRoom && !webglFailed && (
				<SceneErrorBoundary onError={onError}>
					<Suspense fallback={null}>
						<StudioCanvas {...canvasProps} introPhase={cameraPhase} roomReady={roomReady}
							hideWelcomeCanvas={hideWelcomeCanvas} welcomeFrame={welcomeFrame} />
					</Suspense>
				</SceneErrorBoundary>
			)}
		</div>
	);
}
