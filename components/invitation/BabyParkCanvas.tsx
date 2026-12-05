import React, { useEffect, useRef, useMemo, Suspense, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import { useGLTF, useTexture, Float, Html, Line } from '@react-three/drei';
import { Copy, Check, Plus, Trash2, RotateCcw } from 'lucide-react';
import {
  CameraMode,
  DEFAULT_TRACK_WAYPOINTS,
  ITEM_BOXES,
  ItemBoxData,
  snapPointToGround
} from './invitationData';

const STORAGE_KEY = 'baby_park_waypoints_v1';

function BabyParkGlbTrack({
  trackRef,
  onCentered
}: {
  trackRef: React.RefObject<THREE.Group | null>;
  onCentered: (center: THREE.Vector3, span: number) => void;
}) {
  const { scene } = useGLTF('/models/mario_kart_8_-_gcn_baby_park.glb');

  const leveledScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.rotation.set(0, 0, 0);
    clone.updateMatrixWorld(true);

    let bestBox: THREE.Box3 | null = null;
    let bestArea = Infinity;

    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        const b = new THREE.Box3().setFromObject(mesh);
        const sz = new THREE.Vector3();
        b.getSize(sz);
        const area = sz.x * sz.z;
        if (area > 4 && area < bestArea) {
          bestArea = area;
          bestBox = b;
        }
      }
    });

    const targetBox = bestBox ?? new THREE.Box3().setFromObject(clone);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    targetBox.getCenter(center);
    targetBox.getSize(size);

    clone.position.set(-center.x, -targetBox.min.y, -center.z);
    clone.updateMatrixWorld(true);

    onCentered(new THREE.Vector3(0, 0, 0), Math.max(size.x || 20, size.z || 14));
    return clone;
  }, [scene, onCentered]);

  return (
    <group ref={trackRef as React.Ref<THREE.Group>}>
      <primitive object={leveledScene} />
    </group>
  );
}

class TrackErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ItemBoxNode({
  box,
  curve,
  trackRef,
  isCurrent,
  onTrigger
}: {
  box: ItemBoxData;
  curve: THREE.CatmullRomCurve3;
  trackRef: React.RefObject<THREE.Group | null>;
  isCurrent: boolean;
  onTrigger: (box: ItemBoxData) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const raycasterRef = useRef(new THREE.Raycaster());

  const pos = useMemo(() => {
    const pt = curve.getPointAt(box.trackT % 1);
    const y = snapPointToGround(raycasterRef.current, trackRef.current, pt.x, pt.y, pt.z, 0.25);
    return new THREE.Vector3(pt.x, y, pt.z);
  }, [box.trackT, curve, trackRef]);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 2.2;
    }
  });

  return (
    <group position={[pos.x, pos.y + 0.75, pos.z]}>
      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.25}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onTrigger(box);
          }}
        >
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color={isCurrent ? '#FBBF24' : box.badgeBg}
            emissive={isCurrent ? '#F59E0B' : '#3888E8'}
            emissiveIntensity={isCurrent ? 0.55 : 0.2}
            roughness={0.25}
          />
        </mesh>

        <Html center position={[0, 0.8, 0]} distanceFactor={12}>
          <button
            type="button"
            onClick={() => onTrigger(box)}
            className={`rounded-full border border-white px-2 py-0.5 text-[9px] font-black whitespace-nowrap uppercase shadow ${
              isCurrent ? 'bg-[#0D266B] text-[#FCF0C4]' : 'bg-white/95 text-[#0D266B]'
            }`}
          >
            ? {box.code}
          </button>
        </Html>
      </Float>
    </group>
  );
}

interface DrivingProps {
  curve: THREE.CatmullRomCurve3;
  trackRef: React.RefObject<THREE.Group | null>;
  gasHeld: boolean;
  boostHeld: boolean;
  steerLeft: boolean;
  steerRight: boolean;
  cameraMode: CameraMode;
  arenaSpan: number;
  onHitBox: (box: ItemBoxData) => void;
  onSpeedUpdate: (kmh: number) => void;
}

function DrivableKartController({
  curve,
  trackRef,
  gasHeld,
  boostHeld,
  steerLeft,
  steerRight,
  cameraMode,
  arenaSpan,
  onHitBox,
  onSpeedUpdate
}: DrivingProps) {
  const kartRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<(THREE.Mesh | null)[]>([]);
  const tRef = useRef<number>(0);
  const lateralRef = useRef<number>(0);
  const speedRef = useRef<number>(0);
  const groundedYRef = useRef<number>(0.4);
  const lastBoxIdRef = useRef<string>('start');
  const leviTex = useTexture('/assets/hero.png');
  const keysRef = useRef<Record<string, boolean>>({});
  const downRaycaster = useRef(new THREE.Raycaster());

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = keysRef.current;

    const accelerate = gasHeld || boostHeld || k['w'] || k['arrowup'];
    const boosting = boostHeld || k['shift'] || k[' '];
    const left = steerLeft || k['a'] || k['arrowleft'];
    const right = steerRight || k['d'] || k['arrowright'];

    const maxSpeed = boosting ? 0.24 : accelerate ? 0.14 : 0;
    const accelRate = boosting ? 0.55 : accelerate ? 0.32 : 0.45;

    if (speedRef.current < maxSpeed) {
      speedRef.current = Math.min(maxSpeed, speedRef.current + accelRate * dt);
    } else if (speedRef.current > maxSpeed) {
      speedRef.current = Math.max(maxSpeed, speedRef.current - accelRate * dt);
    }

    tRef.current = (tRef.current + speedRef.current * dt) % 1;

    const steerDir = (left ? -1 : 0) + (right ? 1 : 0);
    lateralRef.current = THREE.MathUtils.clamp(
      lateralRef.current + steerDir * 2.4 * dt,
      -1.2,
      1.2
    );

    const centerPt = curve.getPointAt(tRef.current);
    const tangent = curve.getTangentAt(tRef.current).normalize();
    const rightVec = new THREE.Vector3()
      .crossVectors(tangent, new THREE.Vector3(0, 1, 0))
      .normalize();

    const pos = centerPt.clone().addScaledVector(rightVec, lateralRef.current);
    const lookTarget = curve
      .getPointAt((tRef.current + 0.025) % 1)
      .addScaledVector(rightVec, lateralRef.current);
    const forward = lookTarget.clone().sub(pos).normalize();

    const snappedY = snapPointToGround(
      downRaycaster.current,
      trackRef.current,
      pos.x,
      groundedYRef.current,
      pos.z,
      0.06
    );
    if (Math.abs(snappedY - groundedYRef.current) > 0.03) {
      groundedYRef.current = THREE.MathUtils.lerp(groundedYRef.current, snappedY, 12 * dt);
    }
    pos.y = groundedYRef.current;

    if (kartRef.current) {
      kartRef.current.position.copy(pos);
      kartRef.current.lookAt(pos.clone().add(forward));
      kartRef.current.rotateZ(-steerDir * 0.15);
    }

    wheelRefs.current.forEach((w) => {
      if (w) w.rotation.x += speedRef.current * dt * 95;
    });

    for (const box of ITEM_BOXES) {
      const boxPt = curve.getPointAt(box.trackT % 1);
      const dist = Math.hypot(pos.x - boxPt.x, pos.z - boxPt.z);
      if (dist < 1.6 && lastBoxIdRef.current !== box.id) {
        lastBoxIdRef.current = box.id;
        onHitBox(box);
        break;
      }
    }

    onSpeedUpdate(Math.round(speedRef.current * 620));

    if (cameraMode === 'arena') {
      camera.position.lerp(new THREE.Vector3(0, arenaSpan * 1.15, arenaSpan * 1.25), 5 * dt);
      camera.lookAt(0, groundedYRef.current, 0);
    } else if (cameraMode === 'hood') {
      const hoodPos = pos.clone().addScaledVector(forward, 0.5).add(new THREE.Vector3(0, 1.35, 0));
      camera.position.lerp(hoodPos, 8 * dt);
      camera.lookAt(pos.clone().addScaledVector(forward, 7).add(new THREE.Vector3(0, 0.6, 0)));
    } else {
      const desiredCam = pos
        .clone()
        .addScaledVector(forward, -4.5)
        .add(new THREE.Vector3(0, 2.8, 0));
      camera.position.lerp(desiredCam, 6 * dt);
      camera.lookAt(pos.clone().addScaledVector(forward, 3.8).add(new THREE.Vector3(0, 0.65, 0)));
    }
  });

  const wheelCoords: [number, number, number][] = [
    [-0.58, 0.22, 0.65],
    [0.58, 0.22, 0.65],
    [-0.62, 0.26, -0.65],
    [0.62, 0.26, -0.65]
  ];

  return (
    <group ref={kartRef} scale={0.62}>
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[1.55, 0.44, 2.7]} />
        <meshStandardMaterial color="#CBE4F9" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.76, 0.55]}>
        <boxGeometry args={[0.9, 0.14, 1.3]} />
        <meshStandardMaterial color="#FADAD1" />
      </mesh>
      <mesh position={[0, 1.08, -1.25]}>
        <boxGeometry args={[1.65, 0.14, 0.42]} />
        <meshStandardMaterial color="#FCF0C4" />
      </mesh>

      {wheelCoords.map((c, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
          position={c}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.42, 0.42, 0.36, 18]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      ))}

      <sprite position={[0, 1.62, -0.05]} scale={[2.25, 2.5, 1]}>
        <spriteMaterial map={leviTex} transparent alphaTest={0.1} />
      </sprite>
    </group>
  );
}

export interface BabyParkCanvasProps
  extends Omit<DrivingProps, 'curve' | 'trackRef' | 'arenaSpan'> {
  activeBoxId: string;
  editPath: boolean;
  onOpenBox: (box: ItemBoxData) => void;
}

export function BabyParkCanvas({
  activeBoxId,
  editPath,
  onOpenBox,
  ...drivingProps
}: BabyParkCanvasProps) {
  const trackRef = useRef<THREE.Group | null>(null);
  const [arenaSpan, setArenaSpan] = useState(22);
  const [copiedCode, setCopiedCode] = useState(false);

  const [waypoints, setWaypoints] = useState<[number, number, number][]>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length >= 3) return parsed;
        } catch {
          // ignore malformed storage
        }
      }
    }
    return DEFAULT_TRACK_WAYPOINTS;
  });

  const [selectedWp, setSelectedWp] = useState<number>(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(waypoints));
    }
  }, [waypoints]);

  const curve = useMemo(() => {
    const pts = waypoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.45);
  }, [waypoints]);

  const pathPoints = useMemo(() => curve.getPoints(100), [curve]);

  const handleTrackClick = (e: ThreeEvent<MouseEvent>) => {
    if (!editPath) return;
    e.stopPropagation();
    const { x, y, z } = e.point;
    const nextPoint: [number, number, number] = [
      Number(x.toFixed(2)),
      Number((y + 0.08).toFixed(2)),
      Number(z.toFixed(2))
    ];
    setWaypoints((prev) => prev.map((wp, idx) => (idx === selectedWp ? nextPoint : wp)));
    setSelectedWp((prev) => (prev + 1) % waypoints.length);
  };

  const addWaypointAfterSelected = () => {
    setWaypoints((prev) => {
      const curr = prev[selectedWp] ?? [0, 0.5, 0];
      const next = prev[(selectedWp + 1) % prev.length] ?? curr;
      const mid: [number, number, number] = [
        Number(((curr[0] + next[0]) / 2).toFixed(2)),
        Number(((curr[1] + next[1]) / 2).toFixed(2)),
        Number(((curr[2] + next[2]) / 2).toFixed(2))
      ];
      const copy = [...prev];
      copy.splice(selectedWp + 1, 0, mid);
      return copy;
    });
    setSelectedWp((prev) => prev + 1);
  };

  const removeSelectedWaypoint = () => {
    if (waypoints.length <= 4) return;
    setWaypoints((prev) => prev.filter((_, idx) => idx !== selectedWp));
    setSelectedWp((prev) => Math.max(0, prev - 1));
  };

  const resetWaypoints = () => {
    setWaypoints(DEFAULT_TRACK_WAYPOINTS);
    setSelectedWp(0);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  };

  const copyWaypointsCode = () => {
    const snippet = `export const DEFAULT_TRACK_WAYPOINTS: [number, number, number][] = ${JSON.stringify(
      waypoints,
      null,
      2
    )};`;
    navigator.clipboard?.writeText(snippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const activeCoords = waypoints[selectedWp] ?? [0, 0, 0];

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 z-0">
        <Canvas
          dpr={[1, 1.5]}
          shadows
          camera={{ position: [0, 18, 22], fov: 50 }}
          gl={{ antialias: true }}
        >
          <color attach="background" args={['#CBE4F9']} />
          <ambientLight intensity={1.4} color="#FFFDF8" />
          <directionalLight position={[15, 25, 15]} intensity={1.6} color="#FFFBEB" castShadow />
          <hemisphereLight args={['#E0F2FE', '#D3EED8', 0.9]} />

          <TrackErrorBoundary fallback={<mesh />}>
            <Suspense fallback={null}>
              <group onClick={handleTrackClick}>
                <BabyParkGlbTrack
                  trackRef={trackRef}
                  onCentered={(_, span) => setArenaSpan(span)}
                />
              </group>
            </Suspense>
          </TrackErrorBoundary>

          <Line
            points={pathPoints}
            color="#0D266B"
            lineWidth={2.5}
            dashed
            dashSize={0.6}
            gapSize={0.35}
          />

          {editPath &&
            waypoints.map(([x, y, z], idx) => (
              <mesh
                key={idx}
                position={[x, y + 0.25, z]}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedWp(idx);
                }}
              >
                <sphereGeometry args={[0.35, 14, 14]} />
                <meshStandardMaterial color={idx === selectedWp ? '#F59E0B' : '#2563EB'} />
              </mesh>
            ))}

          {ITEM_BOXES.map((box) => (
            <ItemBoxNode
              key={box.id}
              box={box}
              curve={curve}
              trackRef={trackRef}
              isCurrent={activeBoxId === box.id}
              onTrigger={onOpenBox}
            />
          ))}

          <DrivableKartController
            {...drivingProps}
            curve={curve}
            trackRef={trackRef}
            arenaSpan={arenaSpan}
          />
        </Canvas>
      </div>

      {/* Waypoint Setter Toolbar when Edit Path is active */}
      {editPath && (
        <div className="pointer-events-auto fixed inset-x-3 bottom-20 z-30 mx-auto max-w-xl rounded-2xl border-2 border-white bg-[#091D54]/92 p-2.5 text-white shadow-2xl backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between gap-2 text-[11px]">
            <span className="font-extrabold text-[#FCF0C4]">
              WP #{selectedWp + 1}/{waypoints.length}: [{activeCoords.join(', ')}]
            </span>
            <span className="text-white/75">Tap track to move WP #{selectedWp + 1}</span>
          </div>

          <div className="no-scrollbar mb-2 flex gap-1.5 overflow-x-auto">
            {waypoints.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedWp(idx)}
                className={`h-7 w-7 flex-shrink-0 rounded-full text-xs font-black ${
                  selectedWp === idx
                    ? 'bg-[#F59E0B] text-[#091D54]'
                    : 'bg-white/15 text-white'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={addWaypointAfterSelected}
                className="inline-flex items-center gap-1 rounded-full bg-[#D3EED8] px-2.5 py-1 text-[11px] font-black text-[#14532D]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Insert</span>
              </button>
              <button
                type="button"
                onClick={removeSelectedWaypoint}
                disabled={waypoints.length <= 4}
                className="inline-flex items-center gap-1 rounded-full bg-[#FADAD1] px-2.5 py-1 text-[11px] font-black text-[#8E3524] disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </button>
              <button
                type="button"
                onClick={resetWaypoints}
                className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              type="button"
              onClick={copyWaypointsCode}
              className="inline-flex items-center gap-1 rounded-full bg-[#FCF0C4] px-3 py-1 text-[11px] font-black text-[#0D266B]"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2E8540]" />
                  <span>Copied Array!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Array</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

useGLTF.preload('/models/mario_kart_8_-_gcn_baby_park.glb');