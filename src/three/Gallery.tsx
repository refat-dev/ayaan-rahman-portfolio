/**
 * WebGL curved-plane gallery (pattern from jordigarreta.com)
 * -------------------------------------------------------------
 * Project "cards" are planes bent along a cylinder (vertex shader)
 * and arranged in a ring. Scrolling / dragging rotates the ring;
 * the front card faces the camera, others curve away. Textures are
 * generated on a canvas from each project's palette, so no images
 * are needed. Hovering pushes a card forward; clicking opens it.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { projects, type Project } from "../data/projects";
import { photoUrl, projectPhotos } from "../data/images";

const RADIUS = 4.2;

/**
 * Draws a project poster onto a canvas: the cover photo (once loaded) under a
 * palette-tinted gradient, or generative shapes as an instant placeholder.
 */
function drawPoster(c: HTMLCanvasElement, p: Project, i: number, photo?: HTMLImageElement) {
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 1024, 640);
  grd.addColorStop(0, p.palette[0]); grd.addColorStop(1, p.palette[1]);
  g.globalAlpha = 1; g.fillStyle = grd; g.fillRect(0, 0, 1024, 640);
  if (photo) {
    // "object-fit: cover" crop of the photo into the 1024×640 poster
    const s = Math.max(1024 / photo.width, 640 / photo.height);
    const w = photo.width * s, h = photo.height * s;
    g.drawImage(photo, (1024 - w) / 2, (640 - h) / 2, w, h);
    const shade = g.createLinearGradient(0, 0, 0, 640);
    shade.addColorStop(0, "rgba(0,0,0,.35)"); shade.addColorStop(0.45, "rgba(0,0,0,0)"); shade.addColorStop(1, "rgba(0,0,0,.7)");
    g.fillStyle = shade; g.fillRect(0, 0, 1024, 640);
  } else drawShapes(g, p, i);
  g.globalAlpha = 1; g.fillStyle = photo ? "#ffffff" : p.palette[2];
  g.font = "700 96px 'Inter Tight', sans-serif"; g.fillText(p.title, 56, 560);
  g.font = "500 28px 'JetBrains Mono', monospace"; g.fillText(`${p.type.toUpperCase()} — ${p.year}`, 60, 90);
}

/** Generative placeholder shapes, seeded by index. */
function drawShapes(g: CanvasRenderingContext2D, p: Project, i: number) {
  for (let k = 0; k < 14; k++) {
    const r = ((k * 97 + i * 53) % 260) + 30;
    g.globalAlpha = 0.12 + (k % 4) * 0.05;
    g.fillStyle = k % 3 ? p.palette[2] : p.palette[1];
    g.beginPath(); g.arc(((k * 173 + i * 89) % 1100) - 40, ((k * 131 + i * 37) % 700) - 30, r, 0, Math.PI * 2); g.fill();
  }
}

/** Canvas texture for a card: placeholder now, cover photo as soon as it loads. */
function makeTexture(p: Project, i: number) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 640;
  drawPoster(c, p, i);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const img = new Image();
  img.crossOrigin = "anonymous"; // Unsplash sends CORS headers, so the canvas stays untainted
  img.onload = () => { drawPoster(c, p, i, img); t.needsUpdate = true; };
  img.src = photoUrl(projectPhotos[p.slug], 1024, 640);
  return t;
}

const vert = /* glsl */ `
  uniform float uBend; uniform float uHover; varying vec2 vUv;
  void main() {
    vUv = uv; vec3 p = position;
    p.z += -pow(p.x, 2.0) * uBend;           // bend into a cylinder section
    p.z += uHover * 0.35;                    // lift toward camera on hover
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const frag = /* glsl */ `
  uniform sampler2D uTex; uniform float uHover; uniform float uDim; varying vec2 vUv;
  void main() {
    vec2 uv = (vUv - .5) * (1. - uHover * .06) + .5;   // subtle zoom on hover
    vec4 c = texture2D(uTex, uv);
    gl_FragColor = vec4(c.rgb * mix(.45, 1., uDim), 1.);
  }`;

function Card({ p, i, total, onOpen, onHover }: { p: Project; i: number; total: number; onOpen: (p: Project) => void; onHover: (p: Project | null) => void }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const mesh = useRef<THREE.Mesh>(null!);
  const [hover, setHover] = useState(false);
  const tex = useMemo(() => makeTexture(p, i), [p, i]);
  const angle = (i / total) * Math.PI * 2;
  const uniforms = useMemo(() => ({ uTex: { value: tex }, uBend: { value: 0.06 }, uHover: { value: 0 }, uDim: { value: 1 } }), [tex]);
  const world = new THREE.Vector3();
  useFrame(() => {
    const u = mat.current.uniforms;
    u.uHover.value += ((hover ? 1 : 0) - u.uHover.value) * 0.1;
    // Cards facing away from the camera are dimmed
    mesh.current.getWorldPosition(world);
    u.uDim.value += (THREE.MathUtils.clamp((world.z + RADIUS) / (2 * RADIUS), 0, 1) - u.uDim.value) * 0.2;
  });
  return (
    <mesh ref={mesh} position={[Math.sin(angle) * RADIUS, (i % 2 ? 0.35 : -0.35), Math.cos(angle) * RADIUS]} rotation={[0, angle, 0]}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); onHover(p); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHover(false); onHover(null); document.body.style.cursor = ""; }}
      onClick={() => onOpen(p)}>
      <planeGeometry args={[3.2, 2, 32, 8]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Ring({ onOpen, onHover, onActive }: { onOpen: (p: Project) => void; onHover: (p: Project | null) => void; onActive: (i: number) => void }) {
  const group = useRef<THREE.Group>(null!);
  const target = useRef(0), current = useRef(0), last = useRef(-1);
  const { gl, pointer } = useThree();
  useMemo(() => {
    // Wheel + drag rotate the ring
    const el = gl.domElement;
    const wheel = (e: WheelEvent) => { target.current += e.deltaY * 0.0016; };
    let down = false, x0 = 0;
    const pd = (e: PointerEvent) => { down = true; x0 = e.clientX; };
    const pm = (e: PointerEvent) => { if (down) { target.current += (e.clientX - x0) * 0.006; x0 = e.clientX; } };
    const pu = () => (down = false);
    el.addEventListener("wheel", wheel, { passive: true }); el.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu);
  }, [gl]);
  useFrame((_, dt) => {
    target.current += dt * 0.04;                       // idle drift
    current.current += (target.current - current.current) * 0.06;
    group.current.rotation.y = -current.current;
    group.current.rotation.x = pointer.y * 0.06;       // parallax tilt with mouse
    const n = projects.length;
    const idx = ((Math.round((current.current / (Math.PI * 2)) * n) % n) + n) % n;
    if (idx !== last.current) { last.current = idx; onActive(idx); }
  });
  return <group ref={group}>{projects.map((p, i) => <Card key={p.slug} p={p} i={i} total={projects.length} onOpen={onOpen} onHover={onHover} />)}</group>;
}

export default function Gallery(props: { onOpen: (p: Project) => void; onHover: (p: Project | null) => void; onActive: (i: number) => void }) {
  return (
    <Canvas camera={{ position: [0, 0, 9.5], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: "high-performance" }} aria-label="3D project gallery — drag or scroll to rotate">
      <Ring {...props} />
    </Canvas>
  );
}
