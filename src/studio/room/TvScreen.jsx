import { Suspense, useCallback, useEffect, useMemo, useRef } from "react";
import { useLoader, useThree } from "@react-three/fiber";
import SceneErrorBoundary from "../SceneErrorBoundary";
import * as THREE from "three";

const TV_POSITION = [-4.2977, 1.88592, 0.57117];
const TV_ROTATION = [0, Math.PI / 2, 0];
const TV_SIZE = [1.491, 0.833];

const VIDEO_WEBM_URL = "/media/tv-oladipo.webm";
const VIDEO_MP4_URL = "/media/tv-oladipo.mp4";
const POSTER_URL = "/media/tv-oladipo-poster.jpg";

const TV_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vWorldPos;

void main() {
	vUv = uv;
	vec4 worldPos = modelMatrix * vec4(position, 1.0);
	vWorldPos = worldPos.xyz;
	vNormalW = normalize(mat3(modelMatrix) * normal);
	gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

const TV_FRAGMENT_SHADER = /* glsl */ `
uniform sampler2D uMap;
uniform float uHasTexture;

varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vWorldPos;

void main() {
	vec3 baseColor = vec3(0.012, 0.014, 0.018);

	if (uHasTexture > 0.5) {
		vec3 tex = texture2D(uMap, vUv).rgb;
		// Subtle nocturne calibration so the TV belongs inside the warm dim studio
		tex *= vec3(0.95, 0.94, 0.91);
		// Soft inner-bezel vignette (darkens outer 6% edge so the glass sits recessed)
		vec2 edge = smoothstep(vec2(0.0), vec2(0.045, 0.06), vUv)
			* smoothstep(vec2(0.0), vec2(0.045, 0.06), 1.0 - vUv);
		float vignette = mix(0.84, 1.0, edge.x * edge.y);
		baseColor = tex * vignette;
	}

	// View-angle glass sheen (subtle Fresnel reflection of warm room ambiance)
	vec3 viewDir = normalize(cameraPosition - vWorldPos);
	float ndotv = clamp(dot(normalize(vNormalW), viewDir), 0.0, 1.0);
	float grazing = 1.0 - ndotv;
	float fresnel = grazing * grazing * grazing;
	float diagSheen = smoothstep(0.15, 0.85, vUv.x * 0.65 + vUv.y * 0.35);
	vec3 glassGlare = vec3(0.94, 0.88, 0.80) * (fresnel * 0.055 + diagSheen * 0.012);

	gl_FragColor = vec4(baseColor + glassGlare, 1.0);
	#include <colorspace_fragment>
}
`;

function pickSupportedVideoSource(videoEl) {
	if (videoEl.canPlayType('video/webm; codecs="vp9"') !== "") {
		return VIDEO_WEBM_URL;
	}
	return VIDEO_MP4_URL;
}

function TvPoster({ onTexture }) {
	const image = useLoader(THREE.ImageLoader, POSTER_URL);
	useEffect(() => {
		const texture = new THREE.Texture(image);
		texture.colorSpace = THREE.SRGBColorSpace;
		texture.minFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;
		texture.needsUpdate = true;
		onTexture(texture);
		return () => {
			onTexture(null);
			texture.dispose();
		};
	}, [image, onTexture]);
	return null;
}

export function TvScreen({ active = false, paused = false, reducedMotion = false }) {
	const videoRef = useRef(null);
	const posterTexRef = useRef(null);
	const invalidate = useThree((state) => state.invalidate);

	const material = useMemo(() => {
		return new THREE.ShaderMaterial({
			vertexShader: TV_VERTEX_SHADER,
			fragmentShader: TV_FRAGMENT_SHADER,
			uniforms: {
				uMap: { value: null },
				uHasTexture: { value: 0 },
			},
			toneMapped: false,
			polygonOffset: true,
			polygonOffsetFactor: -2,
			polygonOffsetUnits: -2,
		});
	}, []);

	useEffect(() => {
		return () => {
			material.dispose();
		};
	}, [material]);

	const displayTexture = useCallback((texture) => {
		material.uniforms.uMap.value = texture;
		material.uniforms.uHasTexture.value = texture ? 1 : 0;
		invalidate();
	}, [invalidate, material]);

	const handlePosterTexture = useCallback((texture) => {
		posterTexRef.current = texture;
		if (!material.uniforms.uMap.value?.isVideoTexture) displayTexture(texture);
	}, [displayTexture, material]);

	useEffect(() => {
		if (!active || reducedMotion) {
			displayTexture(posterTexRef.current);
			return;
		}

		const video = document.createElement("video");
		video.crossOrigin = "anonymous";
		video.muted = true;
		video.defaultMuted = true;
		video.loop = true;
		video.playsInline = true;
		video.setAttribute("playsinline", "");
		video.setAttribute("webkit-playsinline", "");
		video.preload = "auto";
		videoRef.current = video;

		const texture = new THREE.VideoTexture(video);
		texture.colorSpace = THREE.SRGBColorSpace;
		texture.minFilter = THREE.LinearFilter;
		texture.magFilter = THREE.LinearFilter;
		texture.generateMipmaps = false;

		let source = pickSupportedVideoSource(video);
		const showVideo = () => displayTexture(texture);
		const handleError = () => {
			displayTexture(posterTexRef.current);
			if (source === VIDEO_WEBM_URL) {
				source = VIDEO_MP4_URL;
				video.src = source;
			}
		};
		video.addEventListener("playing", showVideo);
		video.addEventListener("error", handleError);
		video.src = source;

		return () => {
			video.removeEventListener("playing", showVideo);
			video.removeEventListener("error", handleError);
			videoRef.current = null;
			video.pause();
			video.removeAttribute("src");
			video.load();
			if (material.uniforms.uMap.value === texture) displayTexture(posterTexRef.current);
			texture.dispose();
		};
	}, [active, reducedMotion, displayTexture, material]);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;
		let current = true;
		const syncPlayback = () => {
			if (paused || document.hidden) {
				video.pause();
				return;
			}
			if (!video.paused || video.error) return;
			const source = video.src;
			video.play().catch((error) => {
				if (current && source === video.src && error.name !== "AbortError") {
					displayTexture(posterTexRef.current);
				}
			});
		};
		// A codec fallback starts a new load on the same element.
		video.addEventListener("loadstart", syncPlayback);
		document.addEventListener("visibilitychange", syncPlayback);
		syncPlayback();
		return () => {
			current = false;
			video.removeEventListener("loadstart", syncPlayback);
			document.removeEventListener("visibilitychange", syncPlayback);
		};
	}, [active, paused, reducedMotion, displayTexture]);

	return (
		<mesh
			name="TVScreenVideo"
			position={TV_POSITION}
			rotation={TV_ROTATION}
			material={material}
		>
			<planeGeometry args={TV_SIZE} />
			<SceneErrorBoundary>
				<Suspense fallback={null}>
					<TvPoster onTexture={handlePosterTexture} />
				</Suspense>
			</SceneErrorBoundary>
		</mesh>
	);
}
