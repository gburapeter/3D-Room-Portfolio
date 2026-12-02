import { Scroll } from "@react-three/drei";

export const Overlay = ({ hasStarted }) => {
	return (
		<Scroll html inert={hasStarted ? undefined : ""}>
			<div className="">
				<section className=" ">
					<div className="bg-gradient-to-b from-[#00547C] to-gray-800 left z-10 ">
						<main className="rounded-tr-full first-section section mb-auto">
							<div className="pt-[45vh] pl-5 pr-5 divide-y divide-slate-200/60">
								<div className="space-y-2 pb-8 pt-6 md:space-y-5">
									<h1 className="text-3xl font-extrabold leading-9 tracking-tight text-[#FFF7D6] sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
										Education & Work
									</h1>
									<p className="prose max-w-none text-[#FFF7D6]">A multifaceted full-stack developer with 6 years of experience building web applications, APIs and interactive 3D configurators. I thrive in creative environments and take particular care with interface design and motion.</p>
<p><a className="text-[#00BAFF] hover:text-slate-200 font-bold" href="/Peter-Ghiurutan-Bura-CV.pdf" target="_blank" rel="noreferrer">Read my CV (PDF) →</a></p>
								</div>
								<ul className="divide-y divide-slate-200/60">
									<li className="py-12">
									<article>
									<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
									<dl>
									<dt className="sr-only">Dates</dt>
									<dd className="text-base font-medium italic leading-6 text-[#FFF7D6]">2023 - Present</dd>
									</dl>
									<div className="space-y-5 xl:col-span-3">
									<div className="space-y-6">
									<div>
									<h2 className="text-2xl font-bold leading-8 tracking-tight"><span className="text-[#FFF7D6]">GewoonGers, The Netherlands</span></h2>
									<div className="flex flex-wrap"><span className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold">Full-stack Developer</span></div>
									</div>
									<div className="prose max-w-none text-[#FFF7D6]">Lead frontend development for the 3D door configurator and webshop, including accessible product pages, checkout and payment flows from Figma designs. Extend APIs in Go middleware. Reduced average file size and memory usage by over 80%; build new layouts and 40+ reusable door models. Piloted multi-agent workflows with reusable skills, automated checks and separate planning, implementation and code-review roles.</div>
									</div>
									</div>
									</div>
									</article>
									</li>
									<li className="py-12">
									<article>
									<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
									<dl>
									<dt className="sr-only">Dates</dt>
									<dd className="text-base font-medium italic leading-6 text-[#FFF7D6]">2022 - 2023</dd>
									</dl>
									<div className="space-y-5 xl:col-span-3">
									<div className="space-y-6">
									<div>
									<h2 className="text-2xl font-bold leading-8 tracking-tight"><span className="text-[#FFF7D6]">Meras ApS, Denmark</span></h2>
									<div className="flex flex-wrap"><span className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold">Full-stack Developer - Freelance</span></div>
									</div>
									<div className="prose max-w-none text-[#FFF7D6]">Built database models, role-based access control, dashboards and interactive charts for a Danish media group. Implemented responsive interfaces from UI/UX designs and wrote Pest tests for Livewire components and the PHP backend.</div>
									</div>
									</div>
									</div>
									</article>
									</li>
									<li className="py-12">
									<article>
									<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
									<dl>
									<dt className="sr-only">Dates</dt>
									<dd className="text-base font-medium italic leading-6 text-[#FFF7D6]">2021 - 2022</dd>
									</dl>
									<div className="space-y-5 xl:col-span-3">
									<div className="space-y-6">
									<div>
									<h2 className="text-2xl font-bold leading-8 tracking-tight"><span className="text-[#FFF7D6]">Riptos ApS, Denmark</span></h2>
									<div className="flex flex-wrap"><span className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold">Full-stack Developer</span></div>
									</div>
									<div className="prose max-w-none text-[#FFF7D6]">Developed a REST API, role-based authorization and queues for a mobile ticketing app. Built interfaces from Figma with Laravel, Livewire, Alpine.js, Tailwind CSS and MariaDB.</div>
									</div>
									</div>
									</div>
									</article>
									</li>
									<li className="py-12">
									<article>
									<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
									<dl>
									<dt className="sr-only">Dates</dt>
									<dd className="text-base font-medium italic leading-6 text-[#FFF7D6]">09/2020 - 11/2020</dd>
									</dl>
									<div className="space-y-5 xl:col-span-3">
									<div className="space-y-6">
									<div>
									<h2 className="text-2xl font-bold leading-8 tracking-tight"><span className="text-[#FFF7D6]">Deloitte, Hungary</span></h2>
									<div className="flex flex-wrap"><span className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold">Salesforce Developer Intern</span></div>
									</div>
									<div className="prose max-w-none text-[#FFF7D6]">
									Salesforce development training in Apex, JavaScript, Lightning and Aura components.
									<br />
									</div>
									</div>
									</div>
									</div>
									</article>
									</li>
									<li className="py-12">
									<article>
									<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
									<dl>
									<dt className="sr-only">Dates</dt>
									<dd className="text-base font-medium italic leading-6 text-[#FFF7D6]">2025</dd>
									</dl>
									<div className="space-y-5 xl:col-span-3">
									<div className="space-y-6">
									<div>
									<h2 className="text-2xl font-bold leading-8 tracking-tight"><span className="text-[#FFF7D6]">University of Gothenburg, Sweden</span></h2>
									<div className="flex flex-wrap"><span className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold">MSc in Game Development</span></div>
									</div>
									</div>
									</div>
									</div>
									</article>
									</li>
									<li className="py-12">
									<article>
									<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
									<dl>
									<dt className="sr-only">Dates</dt>
									<dd className="text-base font-medium italic leading-6 text-[#FFF7D6]">2018 - 2022</dd>
									</dl>
									<div className="space-y-5 xl:col-span-3">
									<div className="space-y-6">
									<div>
									<h2 className="text-2xl font-bold leading-8 tracking-tight"><span className="text-[#FFF7D6]">Pázmány Péter Catholic University, Hungary</span></h2>
									<div className="flex flex-wrap"><span className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold">BSc in Computer Science</span></div>
									</div>
									</div>
									</div>
									</div>
									</article>
									</li>
								</ul>
							</div>
							<div className="pt-28 pl-5 pr-5 divide-y divide-slate-200/60">
								<div className="space-y-2 pb-8 pt-6 md:space-y-5">
									<h1 className="text-3xl font-extrabold leading-9 tracking-tight text-[#FFF7D6] sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
										Interests & Projects
									</h1>
<p className="prose max-w-none text-[#FFF7D6]">Tennis, gaming and hiking.</p>
<p className="prose max-w-none text-[#FFF7D6]"><span className="text-[#00BAFF] font-bold">Frontend: </span>React, React Query, Remix, Next.js, Three.js, React Three Fiber, Blender, Tailwind CSS, Framer Motion, TanStack, Vue.js.</p>
<p className="prose max-w-none text-[#FFF7D6]"><span className="text-[#00BAFF] font-bold">Backend: </span>PHP 8, Laravel, Symfony, Python, Django, Go, Java.</p>
								</div>
								<ul className="divide-y divide-slate-200/60">
									<li className="py-12">
										<article>
											<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
												<div className="space-y-5 xl:col-span-3">
													<div className="space-y-6">
														<div>
															<h2 className="text-2xl font-bold leading-8 tracking-tight">
																<a
																	className="text-[#FFF7D6]"
																	href="/blog/release-of-tailwind-nextjs-starter-blog-v2.0"
																>
																	Monero: privacy cryptography
																</a>
															</h2>
															<div className="flex flex-wrap">
																<a
																	className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold"
																	href="/tags/next-js"
																>
																	Tutored Research Project
																</a>
															</div>
														</div>
														<div className="prose max-w-none text-[#FFF7D6]">Research into modular arithmetic, RSA and elliptic curve cryptography, with signature implementations in Python.</div>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="Read more about Monero: privacy cryptography (PDF, opens in a new tab)"
															href="./tutored_research.pdf"
														>
															Read more →
														</a>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="GitHub for Monero: privacy cryptography (opens in a new tab)"
															href="https://github.com/gburapeter/LinkableRingSignatures/blob/master/PythonApplication2/LinkableRingSignature.py"
														>
															Github →
														</a>
													</div>
												</div>
											</div>
										</article>
									</li>
									<li className="py-12">
										<article>
											<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
												<div className="space-y-5 xl:col-span-3">
													<div className="space-y-6">
														<div>
															<h2 className="text-2xl font-bold leading-8 tracking-tight">
																<a
																	className="text-[#FFF7D6]"
																	href="/blog/new-features-in-v1"
																>
																	Server-driven webshop
																</a>
															</h2>
															<div className="flex flex-wrap">
																<a
																	className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold"
																	href="/tags/next-js"
																>
																	Thesis work
																</a>
															</div>
														</div>
														<div className="prose max-w-none text-[#FFF7D6]">Built a webshop with React, Laravel, Inertia.js and MariaDB, including product browsing and PayPal checkout.</div>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="Read more about Server-driven webshop (PDF, opens in a new tab)"
															href="./thesisgbp.pdf"
														>
															Read more →
														</a>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="GitHub for Server-driven webshop (opens in a new tab)"
															href="https://github.com/gburapeter/WebshopThesisGBP"
														>
															Github →
														</a>
													</div>
												</div>
											</div>
										</article>
									</li>
									<li className="py-12">
										<article>
											<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
												<div className="space-y-5 xl:col-span-3">
													<div className="space-y-6">
														<div>
															<h2 className="text-2xl font-bold leading-8 tracking-tight">
																<a
																	className="text-[#FFF7D6]"
																	href="/blog/release-of-tailwind-nextjs-starter-blog-v2.0"
																>
																	Progressive Web Applications
																</a>
															</h2>
															<div className="flex flex-wrap">
																<a
																	className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold"
																	href="/tags/next-js"
																>
																	Guided Individual Study
																</a>
															</div>
														</div>
														<div className="prose max-w-none text-[#FFF7D6]">Converted parts of a university website into an installable React PWA with Workbox caching and push notifications.</div>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="Read more about Progressive Web Applications (PDF, opens in a new tab)"
															href="./pwa.pdf"
														>
															Read more →
														</a>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="GitHub for Progressive Web Applications (opens in a new tab)"
															href="https://github.com/gburapeter/react-pwa"
														>
															Github →
														</a>
													</div>
												</div>
											</div>
										</article>
									</li>
									<li className="py-12">
										<article>
											<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
												<div className="space-y-5 xl:col-span-3">
													<div className="space-y-6">
														<div>
															<h2 className="text-2xl font-bold leading-8 tracking-tight">
																<a
																	className="text-[#FFF7D6]"
																	href="/blog/release-of-tailwind-nextjs-starter-blog-v2.0"
																>
																	Apple Rework
																</a>
															</h2>
															<div className="flex flex-wrap">
																<a
																	className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold"
																	href="/tags/next-js"
																>
																	React Remix
																</a>
															</div>
														</div>
														<div className="prose max-w-none text-[#FFF7D6]">Reworked Apple’s landing page with Remix, Blender models, React Three Fiber and Framer Motion.</div>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="Demo of Apple Rework (opens in a new tab)"
															href="https://apple-rework.vercel.app/"
														>
															Demo →
														</a>
													</div>
												</div>
											</div>
										</article>
									</li>
									<li className="py-12">
										<article>
											<div className="space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0">
												<div className="space-y-5 xl:col-span-3">
													<div className="space-y-6">
														<div>
															<h2 className="text-2xl font-bold leading-8 tracking-tight">
																<a
																	className="text-[#FFF7D6]"
																	href="/blog/introducing-tailwind-nextjs-starter-blog"
																>
																	Three.js - React Three Fiber
																</a>
															</h2>
															<div className="flex flex-wrap">
																<a
																	className="mr-3 text-sm italic uppercase text-[#00BAFF] font-bold"
																	href="/tags/next-js"
																>
																	3D web development
																</a>
															</div>
														</div>
														<div className="prose max-w-none text-[#FFF7D6]">3D web experiments with Three.js, React Three Fiber, GSAP and Theatre.js. Blender modelling, UV unwrapping and texture baking.</div>
													</div>
													<div className="text-base font-medium italic leading-6">
														<a
															target="_blank"
															className="text-[#00BAFF] hover:text-slate-200 font-bold"
															aria-label="GitHub for Three.js - React Three Fiber (opens in a new tab)"
															href="https://github.com/gburapeter/room-portfolio-gbp-v2"
														>
															Github →
														</a>
													</div>
												</div>
											</div>
										</article>
									</li>
								</ul>
							</div>
						</main>
					</div>
				</section>
			</div>
		</Scroll>
	);
};
