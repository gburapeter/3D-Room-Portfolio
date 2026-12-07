import { useCallback, useLayoutEffect, useRef } from "react";
import FolioContents from "./FolioContents";
import { INPUT_PAGES, PAPER_START, PAPER_TRAVEL, scrollForPaperTop } from "../../utils/journeyTiming";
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
	const metrics = useRef({ height: 0, paperHeight: 0, top: Infinity });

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
		el.focus({ preventScroll: true });
		if (fallback) return;
		const journey = journeyRef.current;
		function measure() {
			const height = el.clientHeight;
			const paperHeight = paper.current.offsetHeight;
			metrics.current = { height, paperHeight, top: Infinity };
			// Very tall CV content remains reachable past the last authored frame.
			const extra = Math.max(0, paperHeight - (PAPER_TRAVEL + 1 - PAPER_START) * height);
			spacer.current.style.height = (INPUT_PAGES * height + extra) + "px";
			readScroll();
		}
		journey.renderPaper = offset => {
			const { height, paperHeight } = metrics.current;
			const extra = Math.max(0, el.scrollTop - INPUT_PAGES * height);
			const top = (PAPER_START - PAPER_TRAVEL * offset) * height - extra;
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
		if (previewBookmark) seek(scrollForPaperTop(el.clientHeight * 0.6, el.clientHeight));
		journey.renderPaper(previewBookmark ? journey.offset : 0);
		const resize = new ResizeObserver(measure);
		resize.observe(el);
		resize.observe(paper.current);
		return () => {
			resize.disconnect();
			cancelAnimationFrame(closeFrame.current);
			journey.renderPaper = null;
		};
	}, [fallback, journeyRef, onPaperProgress, previewBookmark, readScroll, seek]);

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
		// Pointer dismissal holds the reading offset on the inner content. Restore
		// its natural position before calculating where keyboard focus should land.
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

	return <div ref={region} className="journeyScroll" tabIndex={0} role="region" aria-busy={entering || undefined}
		aria-label={fallback ? "CV and projects" : "Interactive 3D studio journey"}
		onScroll={handleScroll} onKeyDown={onKeyDown} onWheel={interruptClose}
		onPointerDown={interruptClose} onTouchStart={interruptClose}>
		{fallback ? article : <>
			<div className="journeyPaperViewport">{article}</div>
			<div ref={spacer} className="journeyDistance" aria-hidden="true" />
		</>}
	</div>;
}
