import * as THREE from "three";
import { outline } from "./geo";

export function renderMap(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-12.5, 12.5, 10, -10, 0.1, 100);
  camera.position.z = 30;
  const poly = new THREE.Shape(
    outline.map(([x, y]) => new THREE.Vector2(x, y)),
  );
  const shape = new THREE.ExtrudeGeometry(poly, {
    depth: 0.7,
    bevelEnabled: false,
  });
  const top = new THREE.MeshStandardMaterial({
    color: 0x765b78,
    roughness: 0.68,
    metalness: 0.35,
  });
  const side = new THREE.MeshStandardMaterial({
    color: 0x493b59,
    metalness: 0.3,
  });
  const country = new THREE.Mesh(shape, [top, side]);
  const line = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(poly.getPoints()),
    new THREE.LineBasicMaterial({
      color: 0xd6b57b,
      transparent: true,
      opacity: 0.9,
    }),
  );
  line.position.z = 0.72;
  country.add(line);
  const sun = new THREE.DirectionalLight(0xe8c9ef, 2.5);
  sun.position.set(-5, 6, 8);
  const light = new THREE.PointLight(0xe8b4a8, 65);
  light.position.set(4, 1, 6);
  scene.add(country, sun, light, new THREE.AmbientLight(0xb9b4e5, 1.1));
  const paint = () => renderer.render(scene, camera);
  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    paint();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const box = canvas.parentElement!;
  const move = (e?: PointerEvent) => {
    const rect = box.getBoundingClientRect();
    const x = e ? (e.clientX - rect.left) / rect.width - 0.5 : 0;
    const y = e ? (e.clientY - rect.top) / rect.height - 0.5 : 0;
    country.rotation.set(-0.16 + y * 0.19, x * 0.28, 0);
    light.position.set(4 + 12 * x, 2 - 12 * y, 6);
    paint();
  };
  const reset = () => move();
  resize();
  reset();
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", reset);
  }
  canvas.classList.add("ready");
  return () => {
    box.removeEventListener("pointermove", move);
    box.removeEventListener("pointerleave", reset);
    canvas.classList.remove("ready");
    observer.disconnect();
    shape.dispose();
    top.dispose();
    side.dispose();
    line.geometry.dispose();
    line.material.dispose();
    renderer.dispose();
  };
}
