import { useCallback, useLayoutEffect, useRef } from "react";
import FolioContents from "./FolioContents";
import { INPUT_PAGES, PAPER_START, PAPER_TRAVEL, scrollForPaperTop } from "../studio/journeyTiming";
import "./CvFolio.css";

const clamp = value => Math.min(1, Math.max(0, value));

export default function CvFolio({ entering, previewBookmark, journeyRef, fallback, onHasScrolled, onPaperProgress, onExit }) {
	const region = useRef(null);
	const paper = useRef(null);
	const hasScrolled = useRef(false);
	const spacer = useRef(null);
	const contents = useRef(null);
	const closeFrame = useRef(0);
	const returnDepth = useRef(0);
	const keyboardModality = useRef(false);
	const metrics = useRef({ height: 0, paperHeight: 0, minTop: 0, top: Infinity });

	const readScroll = useCallback(() => {
		if (fallback) return;
		const journey = journeyRef.current;
		journey.offset = clamp(region.current.scrollTop / (INPUT_PAGES * metrics.current.height));
		journey.invalidate?.();
	}, [fallback, journeyRef]);

	function handleScroll() {
		if (!hasScrolled.current && region.current.scrollTop > 0) {
			hasScrolled.current = true;
			onHasScrolled();
		}
		readScroll();
	}

	const seek = useCallback(top => {
		region.current.scrollTop = top;
		journeyRef.current.seek = true;
		readScroll();
	}, [journeyRef, readScroll]);

	useLayoutEffect(() => {
		const el = region.current;
		const onKeyModality = (event) => {
			if (event.key === "Tab") keyboardModality.current = true;
		};
		const onPointerModality = () => {
			keyboardModality.current = false;
			el.removeAttribute("data-focus-ring");
		};
		window.addEventListener("keydown", onKeyModality, true);
		window.addEventListener("pointerdown", onPointerModality, true);
		el.removeAttribute("data-focus-ring");
		el.focus({ preventScroll: true });
		if (fallback) {
			return () => {
				window.removeEventListener("keydown", onKeyModality, true);
				window.removeEventListener("pointerdown", onPointerModality, true);
			};
		}
		const journey = journeyRef.current;
		function measure() {
			const height = el.clientHeight;
			const paperHeight = paper.current.offsetHeight;
			const minTop = Math.min(0, height - paperHeight);
			metrics.current = { height, paperHeight, minTop, top: Infinity };
			// Stop scroll once the bottom of the CV aligns with the viewport bottom,
			// extending past INPUT_PAGES only when very tall content needs extra travel.
			const extra = Math.max(0, paperHeight - (PAPER_TRAVEL + 1 - PAPER_START) * height);
			const maxScroll = extra > 0 ? INPUT_PAGES * height + extra : scrollForPaperTop(minTop, height);
			spacer.current.style.height = Math.ceil(maxScroll) + "px";
			readScroll();
		}
		journey.seekToChapter = (chapter) => {
			cancelAnimationFrame(closeFrame.current);
			if (returnDepth.current) {
				returnDepth.current = 0;
				contents.current.style.removeProperty("transform");
			}
			const { height } = metrics.current;
			if (!height) return;
			const targetTop = chapter.isCv
				? scrollForPaperTop(0, height)
				: chapter.offset * INPUT_PAGES * height;
			if (!hasScrolled.current && targetTop > 0) {
				hasScrolled.current = true;
				onHasScrolled();
			}
			el.scrollTop = targetTop;
			readScroll();
			keyboardModality.current = false;
			el.removeAttribute("data-focus-ring");
			el.focus({ preventScroll: true });
		};
		journey.renderPaper = offset => {
			const { height, paperHeight, minTop } = metrics.current;
			const extra = Math.max(0, el.scrollTop - INPUT_PAGES * height);
			const top = Math.max(minTop, (PAPER_START - PAPER_TRAVEL * offset) * height - extra);
			if (metrics.current.top === top) return;
			metrics.current.top = top;
			paper.current.style.transform = `translate3d(0, ${top}px, 0)`;
			if (returnDepth.current && (top >= height - 0.5 || top < -0.5)) {
				const depth = returnDepth.current;
				returnDepth.current = 0;
				contents.current.style.removeProperty("transform");
				if (top < 0) seek(scrollForPaperTop(top - depth, height));
			}
			const visible = clamp((Math.min(height, top + paperHeight) - Math.max(0, top)) / height);
			if (visible !== journey.bookmark) {
				journey.bookmark = visible;
				onPaperProgress(visible);
			}
		};
		measure();
		if (previewBookmark) seek(scrollForPaperTop(0, el.clientHeight));
		journey.renderPaper(previewBookmark ? journey.offset : 0);
		const resize = new ResizeObserver(measure);
		resize.observe(el);
		resize.observe(paper.current);
		return () => {
			window.removeEventListener("keydown", onKeyModality, true);
			window.removeEventListener("pointerdown", onPointerModality, true);
			resize.disconnect();
			cancelAnimationFrame(closeFrame.current);
			journey.renderPaper = null;
			journey.seekToChapter = null;
		};
	}, [fallback, journeyRef, onHasScrolled, onPaperProgress, previewBookmark, readScroll, seek]);

	function interruptClose() {
		cancelAnimationFrame(closeFrame.current);
	}

	function returnToRoom(animate) {
		interruptClose();
		if (fallback) return onExit();
		const { top, height } = metrics.current;
		const end = Math.floor(scrollForPaperTop(height, height));
		if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			if (top < 0) {
				returnDepth.current = -top;
				contents.current.style.transform = `translateY(${top}px)`;
			}
			const start = scrollForPaperTop(Math.max(0, top), height);
			const started = performance.now();
			const slide = (now) => {
				const t = clamp((now - started) / 300);
				seek(end + (start - end) * (1 - t) ** 3);
				if (t < 1) closeFrame.current = requestAnimationFrame(slide);
			};
			closeFrame.current = requestAnimationFrame(slide);
		} else {
			seek(end);
		}
		region.current.focus({ preventScroll: true });
	}

	function onKeyDown(event) {
		interruptClose();
		if (event.key === "Escape" && (fallback || metrics.current.top < region.current.clientHeight)) {
			event.preventDefault();
			returnToRoom(false);
		}
	}

	function onPaperFocus(event) {
		if (fallback) return;
		interruptClose();
		// Undo the close offset before measuring the focused link.
		if (returnDepth.current) {
			returnDepth.current = 0;
			contents.current.style.removeProperty("transform");
		}
		const rect = event.target.getBoundingClientRect();
		const { height, top } = metrics.current;
		if (rect.top >= 0 && rect.bottom <= height) return;
		const desiredTop = top + height * 0.4 - rect.top;
		const withinTour = Math.min(INPUT_PAGES * height, scrollForPaperTop(desiredTop, height));
		const beyondTour = Math.max(0, (PAPER_START - PAPER_TRAVEL) * height - desiredTop);
		seek(withinTour + beyondTour);
	}

	const backButton = <button type="button" className="cvFolioClose dt-sweep-btn" onClick={event => returnToRoom(event.detail > 0)}>
		{fallback ? "Back" : "Back to studio"}
	</button>;

	const article = <article ref={paper} id="folio" className={fallback ? "cvFolioSheet is-fallback" : "cvFolioSheet"}
		aria-labelledby="cv-folio-heading" onFocusCapture={onPaperFocus}>
		<div ref={contents}>
			<FolioContents />
			<div className="cvFolioBottomBar">{backButton}</div>
		</div>
	</article>;

	function onRegionFocus(event) {
		if (event.target === region.current && keyboardModality.current) {
			region.current.setAttribute("data-focus-ring", "true");
		}
	}

	function onRegionBlur(event) {
		if (event.target === region.current) {
			region.current.removeAttribute("data-focus-ring");
		}
	}

	return <div ref={region} className="journeyScroll" tabIndex={0} role="region" aria-busy={entering || undefined}
		aria-label={fallback ? "CV and projects" : "Interactive 3D studio journey"}
		onFocus={onRegionFocus} onBlur={onRegionBlur}
		onScroll={handleScroll} onKeyDown={onKeyDown} onWheel={interruptClose}
		onPointerDown={interruptClose} onTouchStart={interruptClose}>
		{fallback ? article : <>
			<div className="journeyPaperViewport">{article}</div>
			<div ref={spacer} className="journeyDistance" aria-hidden="true" />
		</>}
	</div>;
}
