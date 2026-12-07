import { useState, useRef, useCallback } from "react";
import { VINYL_SPIN_START } from "./journeyTiming";

export function useStudioPlayback() {
	const [isAudioPlaying, setIsAudioPlaying] = useState(false);
	const [vinylReached, setVinylReached] = useState(false);
	const userMuted = useRef(false);
	const audioRef = useRef(null);
	const resumeVinyl = useRef(false);
	const hasPlayedRef = useRef(false);
	const [paperPhase, setPaperPhase] = useState("studio");
	const paperPhaseRef = useRef("studio");

	const bindAudio = useCallback((audio) => {
		audioRef.current = audio;
		if (audio) audio.volume = 0.3;
	}, []);

	const stop = useCallback(() => {
		paperPhaseRef.current = "studio";
		setPaperPhase("studio");
		const audio = audioRef.current;
		hasPlayedRef.current = false;
		setVinylReached(false);
		if (!audio) return;
		audio.pause();
		audio.currentTime = 0;
		audio.volume = 0.3;
		resumeVinyl.current = false;
		setIsAudioPlaying(false);
	}, []);

	const play = useCallback(() => {
		const audio = audioRef.current;
		if (audio) void audio.play().catch(() => {
			if (audio.paused) setIsAudioPlaying(false);
		});
	}, []);

	const handleNativeJourneyPosition = useCallback((position) => {
		if (position < VINYL_SPIN_START) return;
		if (!vinylReached) setVinylReached(true);
		if (position < 20 && !hasPlayedRef.current && !userMuted.current) {
			hasPlayedRef.current = true;
			play();
		}
	}, [vinylReached, play]);

	const handleToggleAudio = useCallback(() => {
		if (audioRef.current && !audioRef.current.paused) {
			audioRef.current.pause();
			resumeVinyl.current = false;
			userMuted.current = true;
		} else {
			userMuted.current = false;
			hasPlayedRef.current = true;
			play();
		}
	}, [play]);

	const handlePaperProgress = useCallback((progress) => {
		const previous = paperPhaseRef.current;
		const audio = audioRef.current;
		const fade = Math.max(0, Math.min(1, (progress - 0.12) / 0.80));
		if (audio) audio.volume = 0.3 * (1 - fade);
		let phase = previous;
		if (progress >= 0.92) phase = "reading";
		else if (progress <= 0.07) phase = "studio";
		else if (previous === "reading" ? progress <= 0.85 : progress >= 0.12) phase = "peek";
		if (phase === previous) return;
		paperPhaseRef.current = phase;
		setPaperPhase(phase);
		if (phase === "reading" && audio) {
			resumeVinyl.current = !audio.paused && !audio.ended;
			audio.pause();
		} else if (previous === "reading" && resumeVinyl.current) {
			resumeVinyl.current = false;
			if (!document.hidden) play();
		}
	}, [play]);

	return { bindAudio, stop, isAudioPlaying, setIsAudioPlaying, vinylReached, handleNativeJourneyPosition, handleToggleAudio, paperPhase, handlePaperProgress };
}
