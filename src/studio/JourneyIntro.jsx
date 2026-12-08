import { useEffect, useRef, useState } from "react";
import {
	EmailSquareIcon,
	GitHubSquareIcon,
	LinkedInSquareIcon,
} from "../components/Icons";
import { STUDIO_CHAPTERS } from "./cameraFraming";
import "./JourneyIntro.css";

let hasPlayedWelcomeIntro = false;

const SOCIAL_LINKS = [
	{
		name: "GitHub",
		href: "https://github.com/gburapeter",
		ariaLabel: "GitHub profile (opens in a new tab)",
		external: true,
		Icon: GitHubSquareIcon,
	},
	{
		name: "LinkedIn",
		href: "https://www.linkedin.com/in/p%C3%A9ter-ghiurutan-bura-2765a41a2/",
		ariaLabel: "LinkedIn profile (opens in a new tab)",
		external: true,
		Icon: LinkedInSquareIcon,
	},
	{
		name: "Email",
		href: "mailto:gburapeti@gmail.com",
		ariaLabel: "Send email to gburapeti@gmail.com",
		external: false,
		Icon: EmailSquareIcon,
	},
];

function SocialLink({ href, ariaLabel, external, Icon }) {
	return (
		<a
			href={href}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
			aria-label={ariaLabel}
			className="nocturneSocialLink"
		>
			<Icon size={20} />
		</a>
	);
}

function ChapterStatus({ label, className, currentChapter, onSelectChapter }) {
	const showsProgress = currentChapter !== undefined;

	return (
		<ol className={className} aria-label={label}>
			{STUDIO_CHAPTERS.map((stop, index) => {
				const isCurrent = currentChapter === index;
				const itemClass = isCurrent ? "nocturneChapterItem is-active" : "nocturneChapterItem";
				const inner = (
					<>
						{showsProgress && <span className="nocturneChapterNum">{stop.index}</span>}
						<span className="nocturneChapterLabel">{stop.label}</span>
					</>
				);

				if (onSelectChapter) {
					return (
						<li key={stop.id} className={itemClass}>
							<button
								type="button"
								className="nocturneChapterBtn"
								aria-current={isCurrent ? "step" : undefined}
								onClick={() => onSelectChapter(stop)}
							>
								{inner}
							</button>
						</li>
					);
				}

				return (
					<li key={stop.id} className={itemClass} aria-current={isCurrent ? "step" : undefined}>
						{inner}
					</li>
				);
			})}
		</ol>
	);
}

export function JourneyWelcome({
	isEntering,
	studioLoading,
	webglFailed,
	onStart,
	onWarmStudio,
	onOpenCv,
	onMeasureChrome,
	studioButton,
	readCvButton,
}) {
	const headerRef = useRef(null);
	const footerRef = useRef(null);
	const [shouldPlayIntro] = useState(() => !hasPlayedWelcomeIntro);

	useEffect(() => {
		hasPlayedWelcomeIntro = true;
	}, []);

	const welcomeClass = [
		"nocturneWelcome",
		shouldPlayIntro ? "nocturneWelcome--intro" : "",
		isEntering ? "nocturneWelcome--leaving" : "",
	]
		.filter(Boolean)
		.join(" ");

	useEffect(() => {
		if (isEntering) return;
		const measure = () => {
			const headerRect = headerRef.current?.getBoundingClientRect();
			const footerRect = footerRef.current?.getBoundingClientRect();
			onMeasureChrome({
				width: window.innerWidth,
				height: window.innerHeight,
				headerBottom: headerRect ? headerRect.bottom : 112,
				footerTop: footerRect ? footerRect.top : window.innerHeight - 108,
			});
		};
		measure();
		const observer = new ResizeObserver(measure);
		if (headerRef.current) observer.observe(headerRef.current);
		if (footerRef.current) observer.observe(footerRef.current);
		window.addEventListener("resize", measure);
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, [isEntering, onMeasureChrome]);

	return (
		<div
			className={welcomeClass}
			inert={isEntering || studioLoading ? "" : undefined}
		>
			<header ref={headerRef} className="nocturneHeader">
				<div className="nocturneIdentity">
					<h1 className="nocturneName">Peter Ghiurutan-Bura</h1>
					<p className="nocturneRole">
						Full-stack engineer, 3D web &amp; AI systems
					</p>
				</div>
			</header>

			<footer ref={footerRef} className="nocturneFooter">
				{!webglFailed ? (
					<ChapterStatus className="nocturneChapters" label="Studio journey stops" />
				) : (
					<div className="nocturneChapters" aria-hidden="true" />
				)}

				<div className="nocturneCtaWrap">
					{webglFailed ? (
						<div className="nocturneFallback">
							<p className="nocturneFallbackNote">
								3D studio unavailable on this device. Open the CV and projects
								below.
							</p>
							<button
								ref={readCvButton}
								type="button"
								className="nocturnePrimaryCta dt-sweep-btn"
								onClick={onOpenCv}
							>
								<span>Read CV &amp; projects</span>
							</button>
						</div>
					) : (
						<div className="nocturneCtaGroup">
							<button
								ref={studioButton}
								type="button"
								className="nocturnePrimaryCta dt-sweep-btn"
								aria-busy={studioLoading || undefined}
								onPointerEnter={onWarmStudio}
								onFocus={onWarmStudio}
								onClick={onStart}
							>
								<span className="relative">
									<span className={studioLoading ? "invisible" : undefined}>Enter the studio</span>
									{studioLoading && <span className="absolute inset-0 whitespace-nowrap">Loading studio…</span>}
								</span>
							</button>
							<button
								ref={readCvButton}
								type="button"
								className="nocturneSecondaryCta dt-sweep-btn"
								onClick={onOpenCv}
							>
								<span>Read CV</span>
							</button>
						</div>
					)}
				</div>

				<nav className="nocturneSocials" aria-label="Social links">
					{SOCIAL_LINKS.map((item) => (
						<SocialLink key={item.name} {...item} />
					))}
				</nav>
			</footer>
		</div>
	);
}

export function JourneyHud({
	activeStop,
	hasScrolled,
	vinylReached,
	audioOn,
	isObscured,
	onToggleAudio,
	onReturnWelcome,
	onSelectChapter,
}) {
	const scrollCueClass = hasScrolled ? "nocturneScrollCue is-hidden" : "nocturneScrollCue";
	const hudClass = isObscured ? "nocturneHud is-obscured" : "nocturneHud";

	return (
		<div inert={isObscured ? "" : undefined} className={hudClass} role="group" aria-label="Studio controls">
			<h1 className="sr-only">Peter Ghiurutan-Bura — Interactive 3D Studio</h1>
			<div className="nocturneHudTop">
				<button
					type="button"
					className="nocturneHudButton dt-sweep-btn"
					onClick={onReturnWelcome}
				>
					<span>Exit studio</span>
				</button>

				{vinylReached && (
					<button
						type="button"
						className="nocturneHudButton nocturneAudioBtn dt-sweep-btn"
						onClick={onToggleAudio}
					>
						<span className={audioOn ? "nocturneEq is-playing" : "nocturneEq"} aria-hidden="true">
							<span className="nocturneEqBar" />
							<span className="nocturneEqBar" />
							<span className="nocturneEqBar" />
						</span>
						<span className="nocturneSwapSlot">
							<span className={audioOn ? "nocturneSwapItem is-exit-up" : "nocturneSwapItem is-current"} aria-hidden={audioOn}>
								Play audio
							</span>
							<span className={audioOn ? "nocturneSwapItem is-current" : "nocturneSwapItem is-exit-down"} aria-hidden={!audioOn}>
								Mute audio
							</span>
						</span>
					</button>
				)}
			</div>

			<div
				className={scrollCueClass}
				aria-hidden="true"
			>
				<span className="nocturneScrollLabel">Scroll to explore</span>
				<span className="nocturneScrollTrack">
					<span className="nocturneScrollRunner" />
				</span>
			</div>

			<ChapterStatus
				className="nocturneHudRail"
				label="Current studio section"
				currentChapter={activeStop}
				onSelectChapter={onSelectChapter}
			/>
		</div>
	);
}
