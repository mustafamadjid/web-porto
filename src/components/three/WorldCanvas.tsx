import { Html, useCursor } from "@react-three/drei";
import { Canvas, type ThreeEvent, useFrame } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { type Group, MathUtils, type PerspectiveCamera, Vector3 } from "three";

import type { Org } from "../../data/portfolio-data";
import { StationModel } from "./models";
import { getStationPosition, type Station, stations, type Zone, zones } from "./world-data";

export type WorldView = Org | "all";

type WorldCanvasProps = {
  view: WorldView;
  activeId: string | null;
  onSelect: (id: string) => void;
  onSelectZone: (zone: Org) => void;
  /** Width of the overlay covering the right side, so the focused object stays visible. */
  panelWidth: number;
  animate: boolean;
  running: boolean;
};

const FOV = 30;

// Labels need a mount point that never changes; drei otherwise swaps it after the first
// render and React throws removeChild errors when the labels are torn down.
type LabelLayer = RefObject<HTMLDivElement>;

const CameraRig = ({
  view,
  activeId,
  panelWidth,
  animate,
  yaw,
}: Pick<WorldCanvasProps, "view" | "activeId" | "panelWidth" | "animate"> & { yaw: RefObject<number> }) => {
  const current = useRef({ target: new Vector3(0, 0, 0.4), distance: 60, yaw: 0, pitch: 0.7, offset: 0 });
  const goal = useMemo(() => new Vector3(), []);

  useFrame((state, delta) => {
    const camera = state.camera as PerspectiveCamera;
    const { width, height } = state.size;
    const station = stations.find((item) => item.id === activeId);
    const zone = zones.find((item) => item.id === view);

    // Half-extents that must stay in frame for each kind of view.
    let halfWidth = 15.4;
    let halfHeight = 6.6;
    let pitch = 0.68;
    goal.set(0, 0, 0.6);

    if (station) {
      const [x, z] = getStationPosition(station);
      goal.set(x, 0.85, z);
      halfWidth = 3.2;
      halfHeight = 3.1;
      pitch = 0.52;
    } else if (zone) {
      goal.set(zone.position[0], 0.5, zone.position[1] + 0.3);
      halfWidth = zone.radius * 1.06;
      halfHeight = zone.radius * 0.86;
      pitch = 0.62;
    }

    const covered = station ? panelWidth : 0;
    const aspect = Math.max(width - covered, 1) / height;
    const tangent = Math.tan(MathUtils.degToRad(FOV) / 2);
    const distance = Math.max(halfHeight / tangent, halfWidth / (tangent * aspect * (1 - covered / width || 1)));
    const now = current.current;
    const lambda = animate ? 4 : 60;

    now.target.x = MathUtils.damp(now.target.x, goal.x, lambda, delta);
    now.target.y = MathUtils.damp(now.target.y, goal.y, lambda, delta);
    now.target.z = MathUtils.damp(now.target.z, goal.z, lambda, delta);
    now.distance = MathUtils.damp(now.distance, distance, lambda, delta);
    now.pitch = MathUtils.damp(now.pitch, pitch, lambda, delta);
    now.yaw = MathUtils.damp(now.yaw, yaw.current, animate ? 8 : 60, delta);
    now.offset = MathUtils.damp(now.offset, covered / 2, lambda, delta);

    camera.position.set(
      now.target.x + now.distance * Math.sin(now.yaw) * Math.cos(now.pitch),
      now.target.y + now.distance * Math.sin(now.pitch),
      now.target.z + now.distance * Math.cos(now.yaw) * Math.cos(now.pitch),
    );
    camera.lookAt(now.target);
    camera.setViewOffset(width, height, now.offset, 0, width, height);
  });

  return null;
};

const StationObject = ({
  station,
  active,
  showLabel,
  animate,
  onSelect,
  labels,
}: {
  labels: LabelLayer;
  station: Station;
  active: boolean;
  showLabel: boolean;
  animate: boolean;
  onSelect: (id: string) => void;
}) => {
  const ref = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const [x, z] = getStationPosition(station);

  useCursor(hovered);

  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    const lift = hovered || active ? 0.32 : 0;
    const scale = hovered && !active ? 1.1 : 1;
    const lambda = animate ? 10 : 60;
    group.position.y = MathUtils.damp(group.position.y, lift, lambda, delta);
    group.scale.setScalar(MathUtils.damp(group.scale.x, scale, lambda, delta));
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    // A drag that ends on an object is a rotation, not a click.
    if (event.delta > 6) return;
    onSelect(station.id);
  };

  return (
    <group position={[x, 0, z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.08, 1.2, 48]} />
        <meshBasicMaterial color={active || hovered ? "#2F3035" : "#F6F2EC"} />
      </mesh>
      <group
        ref={ref}
        onClick={handleClick}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <StationModel kind={station.model} animate={animate} />
        {/* Generous invisible hit area so thin parts are still easy to tap. */}
        <mesh position={[0, 0.9, 0]}>
          <boxGeometry args={[2, 1.9, 1.5]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
      {/* Kept mounted and only hidden, so labels do not remount on every view change. */}
      <Html portal={labels} position={[0, 0, 1.45]} center zIndexRange={[20, 0]}>
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onSelect(station.id)}
          className={`whitespace-nowrap rounded-full border border-ink/15 bg-cream px-2 py-0.5 text-[9px] font-bold text-ink shadow-soft sm:px-3 sm:py-1 sm:text-[11px] ${(showLabel || hovered) && !active ? "" : "invisible"}`}
        >
          {station.label}
          {station.projects.length > 1 ? <span className="ml-1.5 text-muted">{station.projects.length}</span> : null}
        </button>
      </Html>
    </group>
  );
};

const Island = ({
  zone,
  showName,
  onSelectZone,
  labels,
}: {
  labels: LabelLayer;
  zone: Zone;
  showName: boolean;
  onSelectZone: (zone: Org) => void;
}) => (
  <group position={[zone.position[0], 0, zone.position[1]]}>
    <mesh position={[0, -0.25, 0]} receiveShadow>
      <cylinderGeometry args={[zone.radius, zone.radius, 0.5, 64]} />
      <meshStandardMaterial color={zone.color} roughness={1} />
    </mesh>
    <mesh position={[0, -0.95, 0]}>
      <cylinderGeometry args={[zone.radius * 0.94, zone.radius * 0.55, 0.9, 64]} />
      <meshStandardMaterial color="#9C8B7A" roughness={1} />
    </mesh>
    <Html portal={labels} position={[0, 0, zone.radius + 0.9]} center zIndexRange={[20, 0]}>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => onSelectZone(zone.id)}
        className={`whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[10px] font-bold text-cream shadow-soft sm:px-4 sm:py-1.5 sm:text-xs ${showName ? "" : "invisible"}`}
      >
        {zone.label}
      </button>
    </Html>
  </group>
);

/** Stepping stones that visually connect the islands. */
const Path = ({ from, to }: { from: Zone; to: Zone }) => {
  const dx = to.position[0] - from.position[0];
  const dz = to.position[1] - from.position[1];
  const length = Math.hypot(dx, dz);
  const start = from.radius + 0.35;
  const end = length - to.radius - 0.35;
  const count = Math.max(Math.floor((end - start) / 0.55), 1);

  return (
    <>
      {Array.from({ length: count + 1 }, (_, index) => {
        const t = (start + ((end - start) * index) / count) / length;
        return (
          <mesh key={index} position={[from.position[0] + dx * t, -0.2, from.position[1] + dz * t]} receiveShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
            <meshStandardMaterial color="#C9BBA6" roughness={1} />
          </mesh>
        );
      })}
    </>
  );
};

const Scene = ({ view, activeId, onSelect, onSelectZone, animate, labels }: WorldCanvasProps & { labels: LabelLayer }) => (
  <>
    <ambientLight intensity={1.5} />
    <hemisphereLight args={["#FFF8EC", "#B4A696", 0.7]} />
    <directionalLight
      position={[8, 14, 9]}
      intensity={1.4}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-left={-15}
      shadow-camera-right={15}
      shadow-camera-top={12}
      shadow-camera-bottom={-12}
      shadow-bias={-0.0005}
      shadow-normalBias={0.03}
    />
    {zones.map((zone) => (
      <Island key={zone.id} labels={labels} zone={zone} showName={view === "all" && !activeId} onSelectZone={onSelectZone} />
    ))}
    <Path from={zones[0]} to={zones[1]} />
    <Path from={zones[1]} to={zones[2]} />
    {stations.map((station) => (
      <StationObject
        key={station.id}
        labels={labels}
        station={station}
        active={station.id === activeId}
        showLabel={view === station.zone && !activeId}
        animate={animate}
        onSelect={onSelect}
      />
    ))}
  </>
);

const WorldCanvas = (props: WorldCanvasProps) => {
  const yaw = useRef(0);
  const labels = useRef<HTMLDivElement>(null!);
  const drag = useRef<{ x: number; yaw: number } | null>(null);

  // Changing destination recentres the camera.
  useEffect(() => {
    yaw.current = 0;
  }, [props.view, props.activeId]);

  return (
    <div
      ref={labels}
      className="relative h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerDown={(event) => {
        drag.current = { x: event.clientX, yaw: yaw.current };
      }}
      onPointerMove={(event) => {
        if (!drag.current || event.buttons === 0) return;
        const next = drag.current.yaw - (event.clientX - drag.current.x) * 0.006;
        yaw.current = MathUtils.clamp(next, -0.9, 0.9);
      }}
      onPointerUp={() => {
        drag.current = null;
      }}
      onPointerLeave={() => {
        drag.current = null;
      }}
    >
      <Canvas
        aria-hidden="true"
        shadows="percentage"
        dpr={[1, 1.75]}
        frameloop={props.running ? "always" : "never"}
        camera={{ fov: FOV, near: 0.5, far: 400, position: [0, 40, 50] }}
        gl={{ antialias: true, alpha: true }}
      >
        <CameraRig
          view={props.view}
          activeId={props.activeId}
          panelWidth={props.panelWidth}
          animate={props.animate}
          yaw={yaw}
        />
        <Scene {...props} labels={labels} />
      </Canvas>
    </div>
  );
};

export default WorldCanvas;
