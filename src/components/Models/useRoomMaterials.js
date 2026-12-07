import { useEffect, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";
import architectureAtlasUrl from "../../assets/room/atlas-arch-4k.webp";
import sofaLinenUrl from "../../assets/room/sofa-linen.webp";
import propAtlasUrl from "../../assets/room/atlas-props-4k.webp";

const TEXTURE_URLS = [
	architectureAtlasUrl,
	propAtlasUrl,
	sofaLinenUrl,
	"/static/macbookscreen.webp",
	"/static/macbookkeyboard.webp",
	"/static/computerscreen.webp",
	"/static/computerkeyboard.webp",
	"/static/record-face.webp",
	"/static/record-roughness.webp",
	"/static/controller-surface.webp",
	"/static/controller-roughness.webp",
	"/static/white.webp",
	"/static/black.jpg",
];

function createChessboardTexture() {
	const size = 512;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	// Subtle warm walnut frame border
	ctx.fillStyle = "#3f2a1a";
	ctx.fillRect(0, 0, size, size);
	const pad = 12;
	const boardPx = size - pad * 2;
	const sq = boardPx / 8;
	for (let r = 0; r < 8; r++) {
		for (let c = 0; c < 8; c++) {
			const isDark = (r + c) % 2 === 1;
			ctx.fillStyle = isDark ? "#5c3f28" : "#efe6d3";
			ctx.fillRect(pad + c * sq, pad + r * sq, sq, sq);
		}
	}
	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	return tex;
}

export function useRoomMaterials() {
	const loaded = useLoader(THREE.TextureLoader, TEXTURE_URLS);
	const textures = useMemo(() => loaded.map(texture => texture.clone()), [loaded]);
	const [
		atlasArchTex,
		atlasPropsTex,
		sofaLinenTex,
		macbookScreenTex,
		macbookKeyboardTex,
		computerScreenTex,
		computerKeyboardTex,
		recordTex,
		recordRoughnessTex,
		controllerTex,
		controllerRoughnessTex,
		whitePieceTex,
		blackPieceTex,
	] = textures;

	const materials = useMemo(() => {
		[
			atlasArchTex,
			atlasPropsTex,
			sofaLinenTex,
			macbookScreenTex,
			macbookKeyboardTex,
			computerScreenTex,
			computerKeyboardTex,
			recordTex,
			controllerTex,
			whitePieceTex,
			blackPieceTex,
		].forEach((tex) => {
			tex.flipY = false;
			tex.colorSpace = THREE.SRGBColorSpace;
			tex.anisotropy = 8;
			tex.needsUpdate = true;
		});

		[recordRoughnessTex, controllerRoughnessTex].forEach((tex) => {
			tex.flipY = false;
			tex.anisotropy = 8;
			tex.needsUpdate = true;
		});

		sofaLinenTex.wrapS = sofaLinenTex.wrapT = THREE.RepeatWrapping;
		const chessboardTex = createChessboardTexture();

		return {
			shellExterior: new THREE.MeshBasicMaterial({
				color: "#23232d",
				toneMapped: false,
			}),
			atlasArch: new THREE.MeshBasicMaterial({
				map: atlasArchTex,
				toneMapped: false,
			}),
			atlasProps: new THREE.MeshBasicMaterial({
				map: atlasPropsTex,
				toneMapped: false,
			}),
			rimLacquer: new THREE.MeshPhongMaterial({
				color: 0x686258,
				emissive: 0xcac4bb,
				specular: 0x928e87,
				shininess: 34,
				toneMapped: false,
			}),
			satinLacquer: new THREE.MeshPhongMaterial({
				color: 0x000000,
				emissive: 0xffffff,
				emissiveMap: atlasPropsTex,
				specular: 0xacaaa4,
				shininess: 14,
				toneMapped: false,
			}),
			sofaLinen: new THREE.MeshStandardMaterial({
				map: sofaLinenTex,
				vertexColors: true,
				roughness: 0.94,
			}),
			upholstery: new THREE.MeshStandardMaterial({
				vertexColors: true,
				roughness: 0.84,
			}),
			chessboard: new THREE.MeshBasicMaterial({
				map: chessboardTex,
				toneMapped: false,
				polygonOffset: true,
				polygonOffsetFactor: -2,
			}),
			macbookScreen: new THREE.MeshBasicMaterial({
				map: macbookScreenTex,
				toneMapped: false,
			}),
			macbookKeyboard: new THREE.MeshBasicMaterial({
				map: macbookKeyboardTex,
				toneMapped: false,
			}),
			computerScreen: new THREE.MeshBasicMaterial({
				map: computerScreenTex,
				toneMapped: false,
				side: THREE.DoubleSide,
				polygonOffset: true,
				polygonOffsetFactor: -2,
			}),
			computerKeyboard: new THREE.MeshBasicMaterial({
				map: computerKeyboardTex,
				toneMapped: false,
			}),
			macAluminum: new THREE.MeshStandardMaterial({
				color: "#cfd4dc",
				roughness: 0.34,
				metalness: 0.58,
			}),
			keyboardBody: new THREE.MeshStandardMaterial({
				color: "#e8eaee",
				roughness: 0.42,
				metalness: 0.18,
			}),
			acrylicCover: new THREE.MeshStandardMaterial({
				color: "#e6ecf7",
				roughness: 0.14,
				metalness: 0.05,
				transparent: true,
				opacity: 0.24,
				depthWrite: false,
			}),
			vinylRecord: new THREE.MeshStandardMaterial({
				map: recordTex,
				roughnessMap: recordRoughnessTex,
				metalness: 0.04,
			}),
			tonearmMetal: new THREE.MeshStandardMaterial({
				color: "#d4d8e0",
				roughness: 0.32,
				metalness: 0.55,
			}),
			controller: new THREE.MeshStandardMaterial({
				map: controllerTex,
				roughnessMap: controllerRoughnessTex,
				metalness: 0.03,
			}),
			mouseShell: new THREE.MeshStandardMaterial({
				color: "#b8b8ba",
				roughness: 0.52,
				metalness: 0.07,
			}),
			mouseBase: new THREE.MeshStandardMaterial({
				color: "#78797b",
				roughness: 0.48,
			}),
			mouseWheel: new THREE.MeshStandardMaterial({
				color: "#22252e",
				roughness: 0.44,
				metalness: 0.14,
			}),
			whitePiece: new THREE.MeshStandardMaterial({
				map: whitePieceTex,
				roughness: 0.36,
				metalness: 0.06,
			}),
			blackPiece: new THREE.MeshStandardMaterial({
				map: blackPieceTex,
				roughness: 0.34,
				metalness: 0.1,
			}),
		};
	}, [
		atlasArchTex,
		atlasPropsTex,
		sofaLinenTex,
		macbookScreenTex,
		macbookKeyboardTex,
		computerScreenTex,
		computerKeyboardTex,
		recordTex,
		recordRoughnessTex,
		controllerTex,
		controllerRoughnessTex,
		whitePieceTex,
		blackPieceTex,
	]);

	useEffect(() => {
		return () => {
			materials.chessboard.map.dispose();
			textures.forEach(texture => texture.dispose());
			Object.values(materials).forEach((mat) => mat.dispose());
		};
	}, [materials, textures]);

	return materials;
}

useLoader.preload(THREE.TextureLoader, TEXTURE_URLS);
