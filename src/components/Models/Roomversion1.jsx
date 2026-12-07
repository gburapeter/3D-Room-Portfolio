import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createLacquerEdge, groupPaintedSlab } from "./coffeeTableFinish";
import { useGLTF } from "@react-three/drei";
import { editable as e, useCurrentSheet } from "@theatre/r3f";
import roomUrl from "../../assets/room/RoomVersion1.glb?url";
import { VINYL_SPIN_START } from "../../utils/journeyTiming";
import { useRoomMaterials } from "./useRoomMaterials";
import { TvScreen } from "./TvScreen";

const DRACO_PATH = "/draco/";

const RECORD_CLOSE_UP_END = 14.867;
const RECORD_RADIANS_PER_SECOND = THREE.MathUtils.degToRad(360 * (33 + 1 / 3) / 60);

function StaticGlbMesh({ node, material, name }) {
	if (!node || !node.geometry) return null;
	return (
		<mesh
			name={name || node.name}
			geometry={node.geometry}
			material={material}
			position={node.position}
			rotation={node.rotation}
			scale={node.scale}
		/>
	);
}

export function RoomVersion1({
	onReady,
	reducedMotion,
	tvActive = false,
	tvPaused = false,
	...props
}) {
	const sheet = useCurrentSheet();
	const turntableRecord = useRef(null);
	const { nodes } = useGLTF(roomUrl, DRACO_PATH);
	const materials = useRoomMaterials();
	const propsNode = nodes.Room_Props_Baked;
	const groupedProps = useMemo(() => groupPaintedSlab(propsNode.geometry, propsNode.userData.coffeeTableFaceRanges), [propsNode]);
	const lacquerEdge = useMemo(createLacquerEdge, []);
	useEffect(() => () => {
		groupedProps.dispose();
		lacquerEdge.dispose();
	}, [groupedProps, lacquerEdge]);

	useEffect(() => {
		onReady?.();
	}, [onReady]);

	useFrame((_, delta) => {
		const record = turntableRecord.current;
		if (!record) return;
		const time = sheet.sequence.position;
		if (reducedMotion || time < VINYL_SPIN_START) {
			record.rotation.y = 0;
			return;
		}
		if (time <= RECORD_CLOSE_UP_END) {
			record.rotation.y -= RECORD_RADIANS_PER_SECOND * Math.min(delta, 0.06);
		}
	});

	return (
		<group {...props} dispose={null}>
			<e.group name="Scene" theatreKey="Scene">
				<StaticGlbMesh node={nodes.Room_Arch_Baked} material={materials.atlasArch} />
				<mesh name="Room_Props_Baked" geometry={groupedProps}
					material={[materials.atlasProps, materials.satinLacquer]} />
				<mesh name="Coffee table lacquer edge" geometry={lacquerEdge}
					position={[-1.96, 1.118, 0.94]} material={materials.rimLacquer} />
				<StaticGlbMesh node={nodes.Modern_Sofa} material={materials.sofaLinen} />
				<StaticGlbMesh node={nodes.Gaming_Chair} material={materials.upholstery} />
				<StaticGlbMesh node={nodes.Room_Exterior_Shell} material={materials.shellExterior} />
				<TvScreen active={tvActive} paused={tvPaused} reducedMotion={reducedMotion} />

				{/* 3) Xbox Controllers on Coffee Table */}
				<group
					name="XBOX2KAR"
					position={nodes.XBOX2KAR.position}
					rotation={nodes.XBOX2KAR.rotation}
				>
					<StaticGlbMesh node={nodes.Cube006} material={materials.controller} />
				</group>
				<group
					name="XBOX1KAR"
					position={nodes.XBOX1KAR.position}
					rotation={nodes.XBOX1KAR.rotation}
				>
					<StaticGlbMesh node={nodes.Cube001} material={materials.controller} />
				</group>

				{/* 4) Animated Vinyl Turntable Hierarchy (Theatre.js: VinylPlate, VinylCylinder, VinylGraffiti) */}
				<group
					name="Vinyl_Player_41*33*12"
					position={nodes["Vinyl_Player_41*33*12"].position}
					rotation={nodes["Vinyl_Player_41*33*12"].rotation}
				>
					<group
						name="cover_rotate"
						position={nodes.cover_rotate.position}
						rotation={nodes.cover_rotate.rotation}
					>
						<StaticGlbMesh
							node={nodes.dust_cover}
							material={materials.acrylicCover}
						/>
						<StaticGlbMesh
							node={nodes.fastening_2}
							material={materials.atlasProps}
						/>
					</group>
					<mesh
						name="body"
						geometry={nodes.body.geometry}
						material={materials.atlasProps}
						position={nodes.body.position}
						rotation={nodes.body.rotation}
					>
						<StaticGlbMesh
							node={nodes.engine}
							material={materials.atlasProps}
						/>
						<StaticGlbMesh
							node={nodes.thorn}
							material={materials.atlasProps}
						/>
						<StaticGlbMesh
							node={nodes.tuning_handle_1}
							material={materials.atlasProps}
						/>
						<StaticGlbMesh
							node={nodes.tuning_handle_2}
							material={materials.atlasProps}
						/>
					</mesh>
					<StaticGlbMesh node={nodes.legs} material={materials.atlasProps} />
					<StaticGlbMesh
						node={nodes.pickup001}
						material={materials.tonearmMetal}
					/>
					<e.mesh
						theatreKey="VinylCylinder"
						name="pickup003"
						geometry={nodes.pickup003.geometry}
						material={materials.tonearmMetal}
						position={nodes.pickup003.position}
						rotation={nodes.pickup003.rotation}
					/>
					<StaticGlbMesh
						node={nodes.piece}
						material={materials.tonearmMetal}
					/>
					<e.group
						theatreKey="VinylPlate"
						name="vinyl_plate"
						position={nodes.vinyl_plate.position}
						rotation={nodes.vinyl_plate.rotation}
					>
						<mesh
							ref={turntableRecord}
							name="Spinning vinyl record"
							geometry={nodes.vinyl_plate.geometry}
							material={materials.vinylRecord}
						/>
					</e.group>
				</group>

				{/* 5) Desk Interactive Displays & Peripherals (Curved MSI Screen, MacBook, Apple Keyboard, Mouse) */}
				<mesh
					name="MonitorScreen"
					geometry={nodes.MonitorScreen.geometry}
					material={materials.computerScreen}
					position={nodes.MonitorScreen.position}
					rotation={nodes.MonitorScreen.rotation}
					scale={nodes.MonitorScreen.scale}
				/>
				<StaticGlbMesh
					node={nodes.macBook_BottomPart}
					material={materials.macAluminum}
				/>
				<StaticGlbMesh
					node={nodes.macBook_TopPart}
					material={materials.macAluminum}
				/>
				<StaticGlbMesh
					node={nodes.MACBOOKSCREEN}
					material={materials.macbookScreen}
				/>
				<StaticGlbMesh
					node={nodes.KEYBOARDMAC}
					material={materials.macbookKeyboard}
				/>
				<StaticGlbMesh node={nodes.BODY} material={materials.keyboardBody} />
				<StaticGlbMesh
					node={nodes.KEYS}
					material={materials.computerKeyboard}
				/>
				<StaticGlbMesh node={nodes.Base} material={materials.mouseBase} />
				<StaticGlbMesh node={nodes.Top} material={materials.mouseShell} />
				<StaticGlbMesh node={nodes.Wheel} material={materials.mouseWheel} />

				{/* 6) Ruy Lopez Animated Chess Set (30 pieces + crisp 8x8 wooden board overlay) */}
				<mesh
					name="ChessboardTop"
					position={[0.949, 1.261, 1.054]}
					rotation={[-Math.PI / 2, 0, 0]}
					material={materials.chessboard}
				>
					<planeGeometry args={[0.586, 0.586]} />
				</mesh>
				<StaticGlbMesh node={nodes.king000} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.king001} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.queeen} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.queeen001} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.bishop} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.bishop001} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Rook} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Rook003} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Knight002} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Knight003} material={materials.blackPiece} />
				<e.mesh
					theatreKey="whiteKnight"
					name="RUYLOPEZKNIGHTWHITE"
					geometry={nodes.RUYLOPEZKNIGHTWHITE.geometry}
					material={materials.whitePiece}
					position={[6.327, 0.554, 1.043]}
					rotation={[Math.PI, 0, Math.PI]}
				/>
				<e.mesh
					theatreKey="blackKnight"
					name="RUYLOPEZKNIGHT"
					geometry={nodes.RUYLOPEZKNIGHT.geometry}
					material={materials.blackPiece}
					position={[-4.65, -0.886, -2.87]}
				/>
				<StaticGlbMesh node={nodes.Pawn000} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Pawn003} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Pawn005} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Pawn007} material={materials.blackPiece} />
				<e.mesh
					theatreKey="blackPawn"
					name="RUYLOPEZPAWNBLACK"
					geometry={nodes.RUYLOPEZPAWNBLACK.geometry}
					material={materials.blackPiece}
					position={[4.955, 0.378, 1.098]}
					rotation={[Math.PI, 0, Math.PI]}
				/>
				<StaticGlbMesh node={nodes.Pawn011} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Pawn013} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Pawn015} material={materials.blackPiece} />
				<StaticGlbMesh node={nodes.Pawn001} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Pawn006} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Pawn008} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Pawn014} material={materials.whitePiece} />
				<e.mesh
					theatreKey="whitePawn1"
					name="RUYLOPEZPAWNWHITE"
					geometry={nodes.RUYLOPEZPAWNWHITE.geometry}
					material={materials.whitePiece}
					position={[4.955, 0.378, 1.098]}
					rotation={[Math.PI, 0, Math.PI]}
				/>
				<StaticGlbMesh node={nodes.Pawn019} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Pawn020} material={materials.whitePiece} />
				<StaticGlbMesh node={nodes.Pawn023} material={materials.whitePiece} />
			</e.group>
		</group>
	);
}

useGLTF.preload(roomUrl, DRACO_PATH);
