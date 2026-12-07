import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { JourneyHud, JourneyWelcome } from "./components/TextContent/JourneyIntro";
import CvFolio from "./components/TextContent/CvFolio";
import NuTone from "./assets/nu-logic.mp3";
import roomUrl from "./assets/room/RoomVersion1.glb?url";
import { useStudioPlayback } from "./utils/useStudioPlayback";
import { computeWelcomeFrame } from "./utils/cameraFraming";

const StudioCanvas = lazy(() => import("./components/StudioCanvas"));

const STUDIO_LOAD_TIMEOUT_MS = 20_000;
const COLD_STUDIO_LOAD_TIMEOUT_MS = 40_000;
const AUTOMATIC_STUDIO_QUERY = "(hover: hover) and (pointer: fine)";

function preloadRoomModel() {
	const link = document.createElement("link");
	link.rel = "preload";
	link.as = "fetch";
	link.crossOrigin = "anonymous";
	link.href = roomUrl;
	document.head.append(link);
}

class CanvasErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	componentDidCatch() {
		this.props.onError?.();
	}

	render() {
		if (this.state.hasError) {
			return null;
		}
		return this.props.children;
	}
}

function usePrefersReducedMotion() {
	const [reduced, setReduced] = useState(() =>
		typeof window !== "undefined" && window.matchMedia
			? window.matchMedia("(prefers-reduced-motion: reduce)").matches
			: false
	);

	useEffect(() => {
		if (typeof window === "undefined" || !window.matchMedia) return;
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onChangeMq = (e) => setReduced(e.matches);
		mq.addEventListener("change", onChangeMq);
		return () => mq.removeEventListener("change", onChangeMq);
	}, []);

	return reduced;
}

export default function App() {
	const reducedMotion = usePrefersReducedMotion();
	const [previewBookmark, setPreviewBookmark] = useState(() =>
		new URLSearchParams(window.location.search).get("preview") === "bookmark"
	);
	const [introPhase, setIntroPhase] = useState("ready");
	const [fallbackReading, setFallbackReading] = useState(false);
	const { bindAudio, stop, isAudioPlaying, setIsAudioPlaying, vinylReached, handleNativeJourneyPosition, handleToggleAudio, paperPhase, handlePaperProgress } = useStudioPlayback();
	const reading = paperPhase === "reading";
	const [roomReady, setRoomReady] = useState(false);
	const [webglFailed, setWebglFailed] = useState(false);
	const [activeStop, setActiveStop] = useState(0);
	const [hasScrolled, setHasScrolled] = useState(false);
	const [canvasEl, setCanvasEl] = useState(null);
	const [mountRoom, setMountRoom] = useState(false);
	const [enterRequested, setEnterRequested] = useState(false);
	const [welcomeFrame, setWelcomeFrame] = useState(() =>
		computeWelcomeFrame({
			width: typeof window !== "undefined" ? window.innerWidth : 1440,
			height: typeof window !== "undefined" ? window.innerHeight : 900,
		})
	);

	const modelPreloadStartedRef = useRef(false);
	const roomReadyRef = useRef(false);
	const journeyRef = useRef({ offset: 0, bookmark: 0, seek: false, renderPaper: null, invalidate: null });
	const fallbackCtaRef = useRef(null);

	const handleWarmStudio = useCallback(() => {
		if (modelPreloadStartedRef.current) return;
		modelPreloadStartedRef.current = true;
		preloadRoomModel();
	}, []);

	useEffect(() => {
		if (!enterRequested || mountRoom) return;
		// Give the loading label one painted frame before evaluating the 3D bundle.
		let frame = requestAnimationFrame(() => {
			frame = requestAnimationFrame(() => setMountRoom(true));
		});
		return () => cancelAnimationFrame(frame);
	}, [enterRequested, mountRoom]);

	// The HTML CV remains usable if a first frame cannot be rendered.
	const handleWebglFailure = useCallback(() => {
		stop();
		setEnterRequested(false);
		setWebglFailed(true);
		if (previewBookmark) setFallbackReading(true);
		setPreviewBookmark(false);
		setIntroPhase("ready");
		requestAnimationFrame(() => fallbackCtaRef.current?.focus({ preventScroll: true }));
	}, [stop, previewBookmark]);

	useEffect(() => {
		if (!canvasEl) return;
		const onContextLost = (event) => {
			event.preventDefault();
			handleWebglFailure();
		};
		canvasEl.addEventListener("webglcontextlost", onContextLost, false);
		return () => {
			canvasEl.removeEventListener("webglcontextlost", onContextLost, false);
		};
	}, [canvasEl, handleWebglFailure]);

	const handleMeasureChrome = useCallback((metrics) => {
		setWelcomeFrame(computeWelcomeFrame(metrics));
	}, []);

	const handleFirstFrame = useCallback(() => {
		roomReadyRef.current = true;
		setRoomReady(true);
		setEnterRequested(false);
		setIntroPhase("entering");
	}, []);

	const handleStart = useCallback(() => {
		if (roomReadyRef.current) {
			setIntroPhase("entering");
			return;
		}
		handleWarmStudio();
		setEnterRequested(true);
	}, [handleWarmStudio]);

	useEffect(() => {
		if (!enterRequested) return;
		const timeout = window.matchMedia(AUTOMATIC_STUDIO_QUERY).matches
			? STUDIO_LOAD_TIMEOUT_MS
			: COLD_STUDIO_LOAD_TIMEOUT_MS;
		const timer = window.setTimeout(handleWebglFailure, timeout);
		return () => window.clearTimeout(timer);
	}, [enterRequested, handleWebglFailure]);

	useEffect(() => {
		if (previewBookmark) handleStart();
	}, [previewBookmark, handleStart]);

	const handleEnterSettled = useCallback(() => {
		setIntroPhase("exploring");
	}, []);

	const handleReturnWelcome = useCallback((nextPhase = "ready") => {
		stop();
		setHasScrolled(false);
		setFallbackReading(false);
		setPreviewBookmark(false);
		journeyRef.current.offset = 0;
		journeyRef.current.bookmark = 0;
		setActiveStop(0);
		setIntroPhase(nextPhase);
		requestAnimationFrame(() => {
			fallbackCtaRef.current?.focus({ preventScroll: true });
		});
	}, [stop]);


	const returning = introPhase === "returning";
	const revealing = introPhase === "revealing";

	function exitStudio(event) {
		if (event.detail === 0 || reducedMotion) return handleReturnWelcome();
		setIntroPhase("returning");
	}

	function finishExitPhase(event) {
		if (event.target !== event.currentTarget) return;
		if (returning && event.animationName === "studioDipOut") handleReturnWelcome("revealing");
		if (revealing && event.animationName === "studioDipIn") setIntroPhase("ready");
	}

	const handleHasScrolled = useCallback(() => {
		setHasScrolled(true);
	}, []);

	const hideWelcomeCanvas = (introPhase === "ready" || revealing) && welcomeFrame.hideRoom;
	const showPoster = (!roomReady || webglFailed) && !hideWelcomeCanvas;
	const exploring = introPhase === "exploring";
	const enteringJourney = enterRequested || introPhase === "entering";

	return (
		<main className="relative h-full w-full overflow-hidden bg-[var(--nocturne-ground)]"
			data-phase={introPhase} onAnimationEnd={finishExitPhase}>
			<audio
				ref={bindAudio}
				src={NuTone}
				preload="none"
				onPlaying={() => setIsAudioPlaying(true)}
				onPause={() => setIsAudioPlaying(false)}
				onEnded={() => setIsAudioPlaying(false)}
				onError={() => setIsAudioPlaying(false)}
			/>
			<div className="studioStageWrap">
				{/* The poster and the first camera frame share the same framing. */}
				{showPoster && (
					<div
						className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
						aria-hidden="true"
					>
						<img
							src="/static/poster-time0.webp"
							alt=""
							decoding="async"
							style={{
								position: "absolute",
								maxWidth: "none",
								...welcomeFrame.posterStyle,
							}}
						/>
					</div>
				)}

				{mountRoom && !webglFailed && (
					<CanvasErrorBoundary onError={handleWebglFailure}>
						<Suspense fallback={null}>
							<StudioCanvas
								introPhase={revealing ? "ready" : introPhase}
								journeyRef={journeyRef}
								reading={reading}
								welcomeFrame={welcomeFrame}
								reducedMotion={reducedMotion}
								roomReady={roomReady}
								hideWelcomeCanvas={hideWelcomeCanvas}
								onCanvas={setCanvasEl}
								onFirstFrame={handleFirstFrame}
								onEnterSettled={handleEnterSettled}
								onStopChange={setActiveStop}
								onNativeJourneyPosition={handleNativeJourneyPosition}
							/>
						</Suspense>
					</CanvasErrorBoundary>
				)}
			</div>

			<span className="sr-only" role="status">{enterRequested ? "Loading the 3D studio" : ""}</span>
			{(exploring || returning) ? (
				<JourneyHud
					activeStop={activeStop}
					hasScrolled={hasScrolled}
					vinylReached={vinylReached}
					audioOn={isAudioPlaying}
					isObscured={paperPhase !== "studio" || returning}
					onToggleAudio={handleToggleAudio}
					onReturnWelcome={exitStudio}
				/>
			) : !fallbackReading && (
				<JourneyWelcome
					isEntering={introPhase === "entering"}
					studioLoading={enterRequested}
					webglFailed={webglFailed}
					onStart={handleStart}
					onWarmStudio={handleWarmStudio}
					onOpenCv={() => setFallbackReading(true)}
					onMeasureChrome={handleMeasureChrome}
					fallbackCtaRef={fallbackCtaRef}
				/>
			)}

			{(enteringJourney || exploring || fallbackReading) && (
				<CvFolio entering={enteringJourney} previewBookmark={previewBookmark} journeyRef={journeyRef} fallback={fallbackReading}
					onHasScrolled={handleHasScrolled} onPaperProgress={handlePaperProgress} onExit={handleReturnWelcome} />
			)}
		</main>
	);
}
