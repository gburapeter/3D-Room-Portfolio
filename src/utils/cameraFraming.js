// Measured normalized bounding box of the 3D room at evaluated Theatre.js Time 0
// Camera position [4.89, 7.80, 9.55], rotation [-0.70, 0.46, 0.36], vertical FOV 75deg, 1440x900 (aspect 1.6)
export const POSTER_ASPECT = 1440 / 900;
const ROOM_NORM_WIDTH_AT_REF = 0.37569444;
const ROOM_NORM_HEIGHT = 0.46777778;
const ROOM_NORM_CX_OFFSET_AT_REF = 0.00659722;
const ROOM_NORM_CY = 0.43500000;

export const STUDIO_CHAPTERS = [
	{ id: "studio", index: "01", label: "Studio" },
	{ id: "vinyl", index: "02", label: "Vinyl" },
	{ id: "desk", index: "03", label: "Desk" },
	{ id: "chess", index: "04", label: "Chess" },
];

/**
 * Computes exact Three.js PerspectiveCamera.setViewOffset() parameters AND matching
 * HTML poster CSS geometry so the 3D diorama fits strictly inside the actual measured
 * corridor between header and footer without overlapping title copy or primary CTA.
 */
export function computeWelcomeFrame({
	width,
	height,
	headerBottom = 112,
	footerTop = height - 108,
}) {
	const safeW = Math.max(width, 320);
	const safeH = Math.max(height, 300);

	const padY = Math.max(12, Math.min(32, safeH * 0.03));
	const padX = Math.max(16, Math.min(48, safeW * 0.04));

	const safeTop = headerBottom + padY;
	const safeBottom = footerTop - padY;
	const availH = Math.max(0, safeBottom - safeTop);
	const availW = Math.max(160, safeW - padX * 2);

	const targetCx = safeW * 0.5;
	const targetCy = availH > 0 ? safeTop + availH * 0.5 : safeH * 0.5;

	const unoffsetRoomH = ROOM_NORM_HEIGHT * safeH;
	const unoffsetRoomW = ROOM_NORM_WIDTH_AT_REF * POSTER_ASPECT * safeH;
	const unoffsetRoomCx =
		safeW * 0.5 + ROOM_NORM_CX_OFFSET_AT_REF * POSTER_ASPECT * safeH;
	const unoffsetRoomCy = ROOM_NORM_CY * safeH;

	const maxScaleY = availH > 40 ? (availH * 0.88) / unoffsetRoomH : 0.25;
	const maxScaleX = (availW * 0.86) / unoffsetRoomW;
	const scaleCap = safeW >= 900 ? 1.045 : 0.88;
	const scale = Math.max(0.22, Math.min(scaleCap, maxScaleY, maxScaleX));

	const offsetX = unoffsetRoomCx * scale - targetCx;
	const offsetY = unoffsetRoomCy * scale - targetCy;

	const posterHeight = safeH * scale;
	const posterWidth = POSTER_ASPECT * posterHeight;
	const posterLeft =
		(safeW * 0.5 - 0.5 * POSTER_ASPECT * safeH) * scale - offsetX;
	const posterTop = -offsetY;

	const hideRoom = availH < 96;

	return {
		width: safeW,
		height: safeH,
		scale,
		hideRoom,
		fullWidth: safeW * scale,
		fullHeight: safeH * scale,
		offsetX,
		offsetY,
		posterStyle: {
			width: `${posterWidth}px`,
			height: `${posterHeight}px`,
			left: `${posterLeft}px`,
			top: `${posterTop}px`,
		},
	};
}

export function applyCameraFraming(camera, frame, progress) {
	if (!camera || !frame) return;
	if (progress >= 0.999) {
		if (camera.view && camera.view.enabled) {
			camera.clearViewOffset();
		}
		return;
	}
	const eased = 1 - Math.pow(1 - Math.max(0, Math.min(1, progress)), 3);
	const s = frame.scale + (1 - frame.scale) * eased;
	const offX = frame.offsetX * (1 - eased);
	const offY = frame.offsetY * (1 - eased);
	camera.setViewOffset(
		frame.width * s,
		frame.height * s,
		offX,
		offY,
		frame.width,
		frame.height
	);
}

export function getActiveStopIndex(offset) {
	if (offset >= 0.54) return 3;
	if (offset >= 0.32) return 2;
	if (offset >= 0.05) return 1;
	return 0;
}
