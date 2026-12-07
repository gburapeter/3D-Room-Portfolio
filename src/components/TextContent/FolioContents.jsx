import {
	ArrowUpRightIcon,
	DownloadGlyphIcon,
	EmailSquareIcon,
	GitHubSquareIcon,
	LinkedInSquareIcon,
} from "../Icons";
import "./CvFolio.css";

const EXPERIENCE = [
	{
		dates: "2023–Present",
		company: "GewoonGers, The Netherlands",
		role: "Full-Stack Developer",
		summary:
			"I lead frontend development for the 3D door configurator and webshop. I built 40+ reusable door models and new layouts, and cut average file size and memory use by over 80%. I build accessible product pages, checkout and payment flows from Figma designs and extend the APIs in Go. I tested separate AI agents for planning, coding and review. They shared reusable skills and automated checks.",
	},
	{
		dates: "2022–2023",
		company: "Meras ApS, Denmark",
		role: "Freelance full-stack developer",
		summary:
			"Built database models, role-based access control, dashboards and interactive charts for a Danish media group. Turned the designs into responsive pages and tested the Livewire components and PHP backend with Pest.",
	},
	{
		dates: "2021–2022",
		company: "Riptos ApS, Denmark",
		role: "Full-Stack Developer",
		summary:
			"Developed a REST API, role-based authorization and queues for a mobile ticketing app. Built interfaces from Figma with Laravel, Livewire, Alpine.js, Tailwind CSS and MariaDB.",
	},
	{
		dates: "09/2020–11/2020",
		company: "Deloitte, Hungary",
		role: "Salesforce Developer Intern",
		summary:
			"Trained in Salesforce development using Apex, JavaScript, Lightning and Aura components.",
	},
];

const EDUCATION = [
	{
		dates: "2025",
		institution: "University of Gothenburg, Sweden",
		degree: "MSc in Game Development",
	},
	{
		dates: "2018–2022",
		institution: "Pázmány Péter Catholic University, Hungary",
		degree: "BSc in Computer Science",
	},
];

const PROJECTS = [
	{
		title: "Monero: Privacy Cryptography",
		category: "Tutored Research Project",
		summary:
			"Studied modular arithmetic, RSA and elliptic curve cryptography. Implemented signature algorithms in Python.",
		links: [
			{
				label: "Read paper (PDF)",
				href: "/tutored_research.pdf",
				type: "external",
				ariaLabel: "Read paper (PDF), Monero privacy cryptography (opens in a new tab)",
			},
			{
				label: "GitHub",
				href: "https://github.com/gburapeter/LinkableRingSignatures/blob/master/PythonApplication2/LinkableRingSignature.py",
				type: "external",
				ariaLabel: "GitHub source for Monero privacy cryptography (opens in a new tab)",
			},
		],
	},
	{
		title: "Server-Driven Webshop",
		category: "BSc thesis",
		summary:
			"Built a webshop with React, Laravel, Inertia.js and MariaDB, including product browsing and PayPal checkout.",
		links: [
			{
				label: "Read thesis (PDF)",
				href: "/thesisgbp.pdf",
				type: "external",
				ariaLabel: "Read thesis (PDF), Server-driven webshop (opens in a new tab)",
			},
			{
				label: "GitHub",
				href: "https://github.com/gburapeter/WebshopThesisGBP",
				type: "external",
				ariaLabel: "GitHub repository for Server-driven webshop (opens in a new tab)",
			},
		],
	},
	{
		title: "Progressive Web Applications",
		category: "Guided Individual Study",
		summary:
			"Converted parts of a university website into an installable React PWA with Workbox caching and push notifications.",
		links: [
			{
				label: "Read study (PDF)",
				href: "/pwa.pdf",
				type: "external",
				ariaLabel: "Read study (PDF), Progressive Web Applications (opens in a new tab)",
			},
			{
				label: "GitHub",
				href: "https://github.com/gburapeter/react-pwa",
				type: "external",
				ariaLabel: "GitHub repository for Progressive Web Applications (opens in a new tab)",
			},
		],
	},
	{
		title: "Apple Rework",
		summary:
			"A remake of Apple’s landing page with animated 3D models.",
		links: [
			{
				label: "Live demo",
				href: "https://apple-rework.vercel.app/",
				type: "external",
				ariaLabel: "Open Apple Rework live demo (opens in a new tab)",
			},
		],
	},
	{
		title: "3D studio portfolio",
		links: [
			{
				label: "GitHub",
				href: "https://github.com/gburapeter/3D-Room-Portfolio/tree/framermotion",
				type: "external",
				ariaLabel: "GitHub repository for this 3D studio portfolio (opens in a new tab)",
			},
		],
	},
	{
		title: "Straight Outta Los Santos",
		category: "Research paper, University of Gothenburg",
		summary:
			"Ezeilo Victor and I studied how Grand Theft Auto: San Andreas portrays 1990s Los Angeles through its radio stations, police wanted levels and gang territories.",
		links: [
			{
				label: "Read paper (PDF)",
				href: "/straight-outta-los-santos.pdf",
				ariaLabel: "Read Straight Outta Los Santos (PDF, opens in a new tab)",
			},
		],
	},
];

function CvSection({ headingId, title, children }) {
	return (
		<section className="cvSection" aria-labelledby={headingId}>
			<h3 id={headingId} className="cvSectionHeading">{title}</h3>
			{children}
		</section>
	);
}

export default function FolioContents() {
 return (
<div className="cvFolioGrid">
					{/* Intro Header Block */}
					<aside className="cvFolioSidebar">
						<div className="cvFolioSidebarInner">
							<div>
								<h2
									id="cv-folio-heading"
									tabIndex={-1}
									className="cvFolioTitle"
								>
									Full-stack developer
								</h2>
								<p className="cvFolioBio">
									I’ve spent six years building web apps, APIs and 3D configurators.
								</p>

								<div className="cvFolioActions">
									<a
										href="/Peter-Ghiurutan-Bura-CV.pdf"
										download="Peter-Ghiurutan-Bura-CV.pdf"
										className="cvPdfButton dt-sweep-btn"
									>
										<span>Download CV (PDF)</span>
										<DownloadGlyphIcon size={15} />
									</a>
									<a
										href="/Peter-Ghiurutan-Bura-CV.pdf"
										target="_blank"
										rel="noopener noreferrer"
										className="cvSecondaryLink"
									>
										<span>Preview PDF</span>
										<ArrowUpRightIcon size={10} />
									</a>
								</div>
							</div>
						</div>
					</aside>

					{/* Right Main Content Column */}
					<div className="cvFolioMain">
						<CvSection headingId="cv-exp-heading" title="Experience">
							<ul className="cvList">
								{EXPERIENCE.map((item) => (
									<li key={item.company} className="cvItem">
										<div className="cvItemHeader">
											<div>
												<h4 className="cvItemTitle">{item.company}</h4>
												<div className="cvItemRole">{item.role}</div>
											</div>
											<span className="cvItemDate">{item.dates}</span>
										</div>
										<p className="cvItemBody">{item.summary}</p>
									</li>
								))}
							</ul>
						</CvSection>

						<CvSection headingId="cv-edu-heading" title="Education">
							<ul className="cvList">
								{EDUCATION.map((item) => (
									<li key={item.institution} className="cvItem">
										<div className="cvItemHeader">
											<div>
												<h4 className="cvItemTitle">{item.institution}</h4>
												<div className="cvItemRole">{item.degree}</div>
											</div>
											<span className="cvItemDate">{item.dates}</span>
										</div>
									</li>
								))}
							</ul>
						</CvSection>

						<CvSection headingId="cv-stack-heading" title="Tools and interests">
							<dl className="cvStackGrid">
								<div>
									<dt className="cvStackLabel">Frontend &amp; 3D</dt>
									<dd className="cvStackValue">
										React, React Query, Remix, Next.js, Three.js, React Three
										Fiber, Tailwind CSS, Framer Motion, TanStack,
										Vue.js
									</dd>
								</div>
								<div>
									<dt className="cvStackLabel">Backend</dt>
									<dd className="cvStackValue">
										PHP 8, Laravel, Symfony, Python, Django, Go, Java
									</dd>
								</div>
								<div>
									<dt className="cvStackLabel">Outside work</dt>
									<dd className="cvStackValue">Tennis, gaming and hiking</dd>
								</div>
							</dl>
						</CvSection>

						<CvSection headingId="cv-proj-heading" title="Selected projects">
							<ul className="cvList">
								{PROJECTS.map((project) => (
									<li key={project.title} className="cvItem">
										<div className="cvItemHeader">
											<div>
												<h4 className="cvItemTitle">{project.title}</h4>
												{project.category && <div className="cvItemRole">{project.category}</div>}
											</div>
										</div>
										{project.summary && <p className="cvItemBody">{project.summary}</p>}
										<div className="cvProjectLinks">
											{project.links.map((link) => (
												<a
													key={link.href}
													href={link.href}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={link.ariaLabel}
													className="cvProjectLink"
												>
													<span>{link.label}</span>
													<ArrowUpRightIcon size={10} />
												</a>
											))}
										</div>
									</li>
								))}
							</ul>
						</CvSection>

						<footer className="cvContactFooter">
							<div className="cvContactRow">
								<a
									href="mailto:gburapeti@gmail.com"
									className="cvContactEmail dt-sweep-btn"
								>
									<span>gburapeti@gmail.com</span>
								</a>

								<nav className="cvSocialRow" aria-label="Direct links">
									<a
										href="https://github.com/gburapeter"
										target="_blank"
										rel="noopener noreferrer"
										aria-label="GitHub profile (opens in a new tab)"
										className="cvSocialIconLink"
									>
										<GitHubSquareIcon size={20} />
									</a>
									<a
										href="https://www.linkedin.com/in/p%C3%A9ter-ghiurutan-bura-2765a41a2/"
										target="_blank"
										rel="noopener noreferrer"
										aria-label="LinkedIn profile (opens in a new tab)"
										className="cvSocialIconLink"
									>
										<LinkedInSquareIcon size={20} />
									</a>
									<a
										href="mailto:gburapeti@gmail.com"
										aria-label="Email gburapeti@gmail.com"
										className="cvSocialIconLink"
									>
										<EmailSquareIcon size={20} />
									</a>
								</nav>
							</div>
						</footer>
					</div>
				</div>
 );
}
