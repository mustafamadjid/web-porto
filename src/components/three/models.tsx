import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { type ReactNode, useRef } from "react";
import type { Group } from "three";

import type { ModelKind } from "./world-data";

const c = {
  cream: "#F3EDE3",
  ink: "#4A4B52",
  sage: "#93A88C",
  clay: "#C78D77",
  sky: "#8CA3B8",
  wheat: "#D3B675",
  mauve: "#AC93A5",
  wood: "#B59A80",
};

type Vec3 = [number, number, number];

type ShapeProps = {
  color: string;
  position?: Vec3;
  rotation?: Vec3;
};

const Matte = ({ color }: { color: string }) => (
  <meshStandardMaterial color={color} roughness={0.95} metalness={0} />
);

const Box = ({ size, radius = 0.06, color, ...props }: ShapeProps & { size: Vec3; radius?: number }) => (
  <RoundedBox args={size} radius={radius} smoothness={3} castShadow receiveShadow {...props}>
    <Matte color={color} />
  </RoundedBox>
);

const Cylinder = ({
  args,
  color,
  ...props
}: ShapeProps & { args: [number, number, number, number?] }) => (
  <mesh castShadow receiveShadow {...props}>
    <cylinderGeometry args={[args[0], args[1], args[2], args[3] ?? 24]} />
    <Matte color={color} />
  </mesh>
);

const Ball = ({ r, color, ...props }: ShapeProps & { r: number }) => (
  <mesh castShadow {...props}>
    <sphereGeometry args={[r, 20, 16]} />
    <Matte color={color} />
  </mesh>
);

/** Runs a per-frame animation on a group; stays still when motion is turned off. */
const Animated = ({
  animate,
  update,
  children,
  position,
}: {
  animate: boolean;
  update: (group: Group, time: number) => void;
  children: ReactNode;
  position?: Vec3;
}) => {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (animate && ref.current) update(ref.current, clock.elapsedTime);
  });
  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
};

type ModelProps = { animate: boolean };

const Shop = () => (
  <group>
    <Box size={[1.7, 1.15, 1.2]} color={c.cream} position={[0, 0.58, 0]} />
    <Box size={[1.9, 0.18, 1.4]} color={c.clay} position={[0, 1.24, 0]} />
    {[-0.68, -0.34, 0, 0.34, 0.68].map((x, index) => (
      <Box
        key={x}
        size={[0.34, 0.08, 0.5]}
        radius={0.03}
        color={index % 2 ? c.cream : c.clay}
        position={[x, 0.98, 0.76]}
        rotation={[0.38, 0, 0]}
      />
    ))}
    <Box size={[0.42, 0.66, 0.06]} color={c.wood} position={[-0.45, 0.34, 0.62]} />
    <Box size={[0.66, 0.4, 0.06]} color={c.sky} position={[0.32, 0.52, 0.62]} />
    <Cylinder args={[0.14, 0.14, 0.45]} color={c.ink} position={[0.55, 1.52, -0.25]} />
  </group>
);

const Board = ({ animate }: ModelProps) => (
  <group>
    <Box size={[0.9, 0.1, 0.5]} color={c.ink} position={[0, 0.05, 0]} />
    <Box size={[0.14, 0.7, 0.1]} color={c.ink} position={[0, 0.4, 0]} />
    <Box size={[1.8, 1.15, 0.12]} color={c.cream} position={[0, 1.3, 0]} />
    {[c.sage, c.clay, c.sky, c.wheat].map((color, index) => (
      <Animated
        key={color}
        animate={animate}
        position={[-0.54 + index * 0.36, 0.92, 0.1]}
        update={(group, time) => {
          group.scale.y = 0.8 + Math.sin(time * 1.4 + index * 1.3) * 0.2;
        }}
      >
        <Box size={[0.22, 0.34 + index * 0.13, 0.08]} radius={0.03} color={color} position={[0, (0.34 + index * 0.13) / 2, 0]} />
      </Animated>
    ))}
  </group>
);

const Robot = ({ animate }: ModelProps) => (
  <group>
    <Cylinder args={[0.5, 0.6, 0.14]} color={c.ink} position={[0, 0.07, 0]} />
    <Animated
      animate={animate}
      update={(group, time) => {
        group.position.y = Math.sin(time * 1.6) * 0.08;
        group.rotation.y = Math.sin(time * 0.7) * 0.35;
      }}
    >
      <Box size={[0.8, 0.6, 0.6]} radius={0.2} color={c.mauve} position={[0, 0.6, 0]} />
      <Box size={[1.05, 0.8, 0.8]} radius={0.28} color={c.cream} position={[0, 1.42, 0]} />
      <Box size={[0.72, 0.42, 0.06]} color={c.ink} position={[0, 1.42, 0.4]} />
      <Ball r={0.07} color={c.wheat} position={[-0.17, 1.44, 0.46]} />
      <Ball r={0.07} color={c.wheat} position={[0.17, 1.44, 0.46]} />
      <Cylinder args={[0.025, 0.025, 0.26, 8]} color={c.ink} position={[0, 1.95, 0]} />
      <Ball r={0.1} color={c.clay} position={[0, 2.12, 0]} />
    </Animated>
  </group>
);

const Printer = ({ animate }: ModelProps) => (
  <group>
    <Box size={[1.5, 0.45, 1.1]} color={c.wood} position={[0, 0.23, 0]} />
    <Box size={[0.95, 0.6, 0.8]} radius={0.14} color={c.ink} position={[0, 0.75, -0.05]} />
    <Box size={[0.6, 0.06, 0.1]} color={c.cream} position={[0, 0.98, 0.34]} />
    <Animated
      animate={animate}
      update={(group, time) => {
        group.position.z = ((time * 0.35) % 1) * 0.22;
      }}
    >
      <Box size={[0.5, 0.03, 0.55]} radius={0.01} color={c.cream} position={[0, 0.7, 0.5]} rotation={[0.25, 0, 0]} />
    </Animated>
    {/* Location pin for the GPS attendance tool. */}
    <Animated
      animate={animate}
      position={[0.62, 1.2, -0.2]}
      update={(group, time) => {
        group.position.y = 1.2 + Math.abs(Math.sin(time * 1.8)) * 0.18;
      }}
    >
      <Ball r={0.2} color={c.clay} position={[0, 0.3, 0]} />
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.13, 0.32, 16]} />
        <Matte color={c.clay} />
      </mesh>
    </Animated>
  </group>
);

const Server = ({ animate }: ModelProps) => (
  <group>
    {[0, 1, 2].map((level) => (
      <group key={level} position={[0, 0.25 + level * 0.46, 0]}>
        <Box size={[1.25, 0.4, 0.85]} color={level === 1 ? c.sky : c.ink} />
        <Box size={[0.5, 0.06, 0.03]} radius={0.01} color={c.cream} position={[-0.22, 0, 0.44]} />
        <Animated
          animate={animate}
          position={[0.4, 0, 0.44]}
          update={(group, time) => {
            group.scale.setScalar(Math.sin(time * 3 + level * 2) > 0 ? 1 : 0.55);
          }}
        >
          <Ball r={0.06} color={c.wheat} />
        </Animated>
      </group>
    ))}
  </group>
);

const Pipeline = ({ animate }: ModelProps) => (
  <group>
    <Box size={[2, 0.16, 0.8]} color={c.ink} position={[0, 0.08, 0]} />
    {[c.sky, c.cream, c.sage].map((color, index) => (
      <Animated
        key={color}
        animate={animate}
        position={[0, 0.42 + index * 0.34, 0]}
        update={(group, time) => {
          group.rotation.y = time * (index % 2 ? -0.5 : 0.5);
        }}
      >
        <Cylinder args={[0.55 - index * 0.04, 0.55 - index * 0.04, 0.26, 8]} color={color} />
      </Animated>
    ))}
    {[-0.82, 0.82].map((x, index) => (
      <Animated
        key={x}
        animate={animate}
        position={[x, 0.34, 0]}
        update={(group, time) => {
          group.position.y = 0.34 + Math.sin(time * 2 + index * Math.PI) * 0.07;
        }}
      >
        <Box size={[0.28, 0.28, 0.28]} color={index ? c.wheat : c.clay} />
      </Animated>
    ))}
  </group>
);

const Chart = () => (
  <group>
    <Box size={[1.7, 0.14, 0.8]} color={c.wood} position={[0, 0.07, 0]} />
    {[
      { x: -0.6, h: 0.55, y: 0.6, color: c.clay },
      { x: -0.2, h: 0.75, y: 0.85, color: c.sage },
      { x: 0.2, h: 0.45, y: 0.95, color: c.clay },
      { x: 0.6, h: 0.9, y: 1.2, color: c.sage },
    ].map((candle) => (
      <group key={candle.x} position={[candle.x, candle.y, 0]}>
        <Cylinder args={[0.025, 0.025, candle.h + 0.4, 8]} color={c.ink} />
        <Box size={[0.24, candle.h, 0.24]} radius={0.04} color={candle.color} />
      </group>
    ))}
  </group>
);

const Books = () => (
  <group>
    <Box size={[1.4, 0.26, 1]} color={c.clay} position={[0, 0.13, 0]} />
    <Box size={[1.25, 0.24, 0.92]} color={c.sky} position={[0.05, 0.39, 0]} rotation={[0, 0.18, 0]} />
    <Box size={[1.12, 0.22, 0.84]} color={c.sage} position={[-0.03, 0.62, 0]} rotation={[0, -0.12, 0]} />
    <Cylinder args={[0.3, 0.34, 0.24]} color={c.ink} position={[0, 0.86, 0]} />
    <Box size={[0.95, 0.08, 0.95]} radius={0.02} color={c.ink} position={[0, 1.02, 0]} rotation={[0, 0.6, 0]} />
    <Cylinder args={[0.02, 0.02, 0.4, 8]} color={c.wheat} position={[0.45, 0.85, 0.2]} />
    <Ball r={0.08} color={c.wheat} position={[0.45, 0.65, 0.2]} />
  </group>
);

const Exam = () => (
  <group>
    <group position={[0, 0.9, 0]} rotation={[-0.14, 0, 0]}>
      <Box size={[1.2, 1.6, 0.1]} color={c.wood} />
      <Box size={[1, 1.36, 0.04]} radius={0.02} color={c.cream} position={[0, -0.04, 0.07]} />
      <Box size={[0.46, 0.16, 0.14]} color={c.ink} position={[0, 0.76, 0.05]} />
      {[0.34, 0.04, -0.26].map((y, index) => (
        <group key={y}>
          <Box size={[0.14, 0.14, 0.04]} radius={0.02} color={index < 2 ? c.sage : c.sky} position={[-0.3, y, 0.11]} />
          <Box size={[0.46, 0.07, 0.03]} radius={0.01} color={c.ink} position={[0.12, y, 0.11]} />
        </group>
      ))}
    </group>
    <group position={[0.85, 0.75, 0.2]} rotation={[0, 0, -0.3]}>
      <Cylinder args={[0.08, 0.08, 1.1, 6]} color={c.wheat} />
      <mesh position={[0, -0.66, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.08, 0.22, 6]} />
        <Matte color={c.ink} />
      </mesh>
      <Cylinder args={[0.085, 0.085, 0.14, 6]} color={c.clay} position={[0, 0.6, 0]} />
    </group>
  </group>
);

const Building = () => (
  <group>
    <Box size={[1.8, 0.16, 1.2]} color={c.ink} position={[0, 0.08, 0]} />
    <Box size={[1.5, 0.95, 0.9]} color={c.cream} position={[0, 0.63, 0]} />
    {[-0.54, -0.18, 0.18, 0.54].map((x) => (
      <Cylinder key={x} args={[0.07, 0.07, 0.95, 12]} color={c.sky} position={[x, 0.63, 0.52]} />
    ))}
    <mesh position={[0, 1.36, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.2, 1, 0.8]} castShadow>
      <coneGeometry args={[1.05, 0.5, 4]} />
      <Matte color={c.clay} />
    </mesh>
    <Cylinder args={[0.02, 0.02, 0.5, 8]} color={c.ink} position={[0, 1.8, 0]} />
    <Box size={[0.34, 0.2, 0.03]} radius={0.01} color={c.wheat} position={[0.18, 1.94, 0]} />
  </group>
);

const Tree = ({ animate }: ModelProps) => (
  <group>
    <Cylinder args={[0.14, 0.2, 0.8, 10]} color={c.wood} position={[0, 0.4, 0]} />
    <Animated
      animate={animate}
      update={(group, time) => {
        group.rotation.z = Math.sin(time * 0.9) * 0.04;
      }}
    >
      <Ball r={0.62} color={c.sage} position={[0, 1.2, 0]} />
      <Ball r={0.42} color={c.sage} position={[-0.45, 0.95, 0.15]} />
      <Ball r={0.4} color={c.sage} position={[0.45, 1, -0.1]} />
    </Animated>
    <Cylinder args={[0.22, 0.18, 0.42, 14]} color={c.sky} position={[0.82, 0.21, 0.35]} />
    <Cylinder args={[0.25, 0.25, 0.06, 14]} color={c.ink} position={[0.82, 0.45, 0.35]} />
  </group>
);

const Cat = ({ animate }: ModelProps) => (
  <group>
    {/* Platformer blocks for the game, with a shopping bag for the storefront. */}
    <Box size={[1, 0.3, 0.8]} color={c.sage} position={[-0.2, 0.15, 0]} />
    <Animated
      animate={animate}
      position={[-0.2, 0.3, 0]}
      update={(group, time) => {
        group.position.y = 0.3 + Math.abs(Math.sin(time * 2.2)) * 0.2;
      }}
    >
      <Box size={[0.6, 0.5, 0.5]} radius={0.2} color={c.clay} position={[0, 0.27, 0]} />
      <Box size={[0.62, 0.52, 0.5]} radius={0.2} color={c.clay} position={[0, 0.74, 0.05]} />
      {[-0.19, 0.19].map((x) => (
        <mesh key={x} position={[x, 1.08, 0.05]} castShadow>
          <coneGeometry args={[0.12, 0.24, 4]} />
          <Matte color={c.clay} />
        </mesh>
      ))}
      <Ball r={0.05} color={c.ink} position={[-0.13, 0.78, 0.32]} />
      <Ball r={0.05} color={c.ink} position={[0.13, 0.78, 0.32]} />
    </Animated>
    <Box size={[0.46, 0.52, 0.3]} color={c.wheat} position={[0.62, 0.26, 0.15]} />
    <mesh position={[0.62, 0.55, 0.15]} castShadow>
      <torusGeometry args={[0.13, 0.025, 8, 20, Math.PI]} />
      <Matte color={c.ink} />
    </mesh>
  </group>
);

const registry: Record<ModelKind, (props: ModelProps) => ReactNode> = {
  shop: Shop,
  board: Board,
  robot: Robot,
  printer: Printer,
  server: Server,
  pipeline: Pipeline,
  chart: Chart,
  books: Books,
  exam: Exam,
  building: Building,
  tree: Tree,
  cat: Cat,
};

export const StationModel = ({ kind, animate }: { kind: ModelKind; animate: boolean }) => {
  const Model = registry[kind];
  return <Model animate={animate} />;
};
