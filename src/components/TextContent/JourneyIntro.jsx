import "./JourneyIntro.css";
export default function JourneyIntro({ isLeaving, onStart, onComplete }) {
	const finishRelease = (event) => {
		if (isLeaving && event.target === event.currentTarget && event.propertyName.endsWith("backdrop-filter")) {
			onComplete();
		}
	};

	return (
		<>
			<div
				className={`journeyBlur transition duration-1000 ease-in-out motion-reduce:duration-[1ms] ${isLeaving ? "backdrop-blur-none" : "backdrop-blur-md"}`}
				onTransitionEnd={finishRelease}
			/>
			{!isLeaving && (
				<div className="journeyIntro">
					<div className="journeyIntroHeader">
						<div className="personalName text-[#00547C]">
							<h2>
								Ghiurutan-Bura
								<br />
								Péter
							</h2>

							<div className="pt-2 role text-gray-900">
								Full-stack developer
							</div>
						</div>

						<div className="tutorial text-gray-900">
							<div className="flex flex-col items-center">
								<span className="text-[#00547C] hint font-extrabold">
									Hint:{" "}
								</span>
								<span className="text-left ">press the button</span>
								<div className="flex items-center ">
									<span className="mx-1">and</span>
								</div>
								<span className="text-left">keep scrolling slowly</span>
							</div>
						</div>
					</div>

					<div className="credits">
						<button
							className="journeyStartButton border font-bold rounded-full px-8 py-6 shadow-lg text-xl"
							onClick={onStart}
						>
							Start journey
						</button>

						<div className="socials flex flex-row gap-3 ">
							<a
								target="_blank"
								href="https://github.com/gburapeter"
								aria-label="GitHub profile (opens in a new tab)"
							>
								<img
									className="w-12 h-12 transition duration-200 ease-in-out hover:scale-110"
									src="/static/github-mark.png"
									alt=""
								/>
							</a>
							<a
								target="_blank"
								href="https://www.linkedin.com/in/p%C3%A9ter-ghiurutan-bura-2765a41a2/"
								aria-label="LinkedIn profile (opens in a new tab)"
							>
								<img
									className="w-12 h-12 transition duration-200 ease-in-out hover:scale-110"
									src="/static/linkedin.png"
									alt=""
								/>
							</a>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
