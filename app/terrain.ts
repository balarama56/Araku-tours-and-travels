import { frame } from "./frame";
import * as T from "three";
import { gsap } from "gsap";

// Terrarium zoom 8, tiles x=185–187, y=114–115. North is negative Z.
const locations = [
  [17.6936, 83.2921],
  [18.3234, 82.8806],
  [17.818892, 82.493069],
  [17.59738, 81.71497],
];
export function mountMap(host: HTMLDivElement, img: HTMLImageElement) {
  const canvas = host.querySelector("canvas")!;
  if (!canvas.getContext("webgl2", { antialias: true })) return;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const stage = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 1600);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const scratch = document.createElement("canvas");
  scratch.width = 768;
  scratch.height = 512;
  const ctx = scratch.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  const pixels = ctx.getImageData(0, 0, 768, 512).data;
  function value(x: number, z: number) {
    return pixels[4 * (Math.round(x) + 768 * Math.round(z))];
  }
  function elevation(x: number, z: number) {
    return Math.max(0, value(x, z) - 1) * 0.136;
  }
  const stride = host.clientWidth < 520 ? 2 : 1,
    cols = 768 / stride;
  const mesh = new T.PlaneGeometry(1, 1, cols - 1, 512 / stride - 1);
  const pos = mesh.attributes.position,
    colors = new Float32Array(pos.count * 3);
  const palette = [
    "#2787a1",
    "#accdad",
    "#92b16f",
    "#467c53",
    "#235b44",
    "#709052",
    "#bdaf75",
    "#ecd5a1",
  ].map((h) => new T.Color(h));
  const tint = new T.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = (i % cols) * stride,
      z = Math.floor(i / cols) * stride,
      h = value(x, z);
    pos.setXYZ(i, x, elevation(x, z), z);
    if (h === 0)
      tint
        .copy(palette[0])
        .lerp(palette[1], 0.14 + 0.055 * Math.sin(x * 0.07 + z * 0.06));
    else {
      const t = Math.min(6.99, 1 + Math.sqrt((h - 1) / 255) * 6);
      tint.copy(palette[Math.floor(t)]).lerp(palette[Math.ceil(t)], t % 1);
    }
    tint.toArray(colors, i * 3);
  }

  mesh.setAttribute("color", new T.BufferAttribute(colors, 3));
  mesh.computeVertexNormals();
  const ground = new T.Mesh(
    mesh,
    new T.MeshLambertMaterial({ vertexColors: true }),
  );
  stage.add(ground);
  const light = new T.DirectionalLight(0xffefce, 2.42);
  light.position.set(-4, 4, -3);
  stage.add(light, new T.HemisphereLight(0xfff9e6, 0x7aaaa4, 1.64));
  const pins = locations.map(([lat, lon]) => {
    const x = (((lon + 180) / 360) * 256 - 185) * 256,
      z =
        ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) * 128 -
          114) *
        256;
    return new T.Vector3(x, elevation(x, z) + 3, z);
  });
  const labels = Array.from(host.querySelectorAll<HTMLButtonElement>(".pin"));
  const clock = { value: 0 };
  const line = new T.ShaderMaterial({
    uniforms: { t: clock },
    depthTest: false,
    depthWrite: false,
    vertexShader:
      "varying float u;void main(){u=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying float u; uniform float t; void main(){
 float f=fract(11.*u-t*.52);
 vec3 c=mix(vec3(1.,.72,.25),vec3(1.,.99,.86),smoothstep(.38,.47,f));
 gl_FragColor=vec4(c,1.);}`,
  });
  const routeScene = new T.Scene(),
    cached = frame(renderer);
  const routes: T.TubeGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const points = Array.from({ length: 65 }, (_, j) => {
      const f = j / 64,
        v = pins[i].clone().lerp(pins[i + 1], f);
      v.x += Math.sin(Math.PI * f) * [17, 11, -5][i];
      v.z += Math.sin(Math.PI * f) * [0, 6, -18][i];
      v.y =
        T.MathUtils.lerp(pins[i].y, pins[i + 1].y, f) +
        Math.sin(Math.PI * f) * 21;
      return v;
    });
    const geo = new T.TubeGeometry(
      new T.CatmullRomCurve3(points),
      70,
      1.12,
      6,
      false,
    );
    routes.push(geo);
    const route = new T.Mesh(geo, line);
    route.renderOrder = 5;
    routeScene.add(route);
  }
  const state = { x: 427, z: 258, h: 7, zoom: 1, angle: 0.54 };
  const projected = new T.Vector3();
  let width = 0,
    height = 0,
    active = true,
    dirty = true,
    last = 0;
  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    renderer.setDrawingBufferSize(
      width,
      height,
      Math.min(1.5, devicePixelRatio),
    );
    dirty = true;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    dirty = true;
  });
  observer.observe(host);
  function focus(i: number) {
    const p = pins[i];
    gsap.to(state, {
      x: p?.x ?? 427,
      z: p?.z ?? 258,
      h: p?.y ?? 7,
      zoom: p ? 1.88 : 1,
      angle: p ? 0.78 : 0.54,
      duration: reduce.matches ? 0 : 1.05,
      ease: "power2.inOut",
      overwrite: true,
      onUpdate: () => {
        dirty = true;
      },
    });
  }
  renderer.setAnimationLoop((ms) => {
    if (
      !active ||
      !height ||
      !width ||
      (!dirty && (reduce.matches || ms - last < 33))
    )
      return;
    last = ms;
    clock.value = reduce.matches ? 0 : ms / 1000;
    if (dirty) {
      dirty = false;
      const w =
        Math.max(width < 460 ? 444 : 380, (238 * width) / height) / state.zoom;
      cam.right = w / 2;
      cam.left = -w / 2;
      cam.top = (w * height) / width / 2;
      cam.bottom = -cam.top;
      cam.position.set(
        state.x,
        state.h + 700 * Math.cos(state.angle),
        state.z + 700 * Math.sin(state.angle),
      );
      cam.lookAt(state.x, state.h, state.z);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      const halfWidths = labels.map((btn) => btn.offsetWidth / 2);
      labels.forEach((btn, i) => {
        projected.copy(pins[i]).project(cam);
        const x = ((projected.x + 1) * width) / 2,
          y = ((1 - projected.y) * height) / 2;
        btn.style.left = x + "px";
        btn.style.top = y + "px";
        btn.style.visibility =
          x < halfWidths[i] ||
          x > width - halfWidths[i] ||
          y < 53 ||
          y > height - 15
            ? "hidden"
            : "visible";
      });
      renderer.render(stage, cam);
      cached.capture();
    } else {
      cached.show();
    }
    renderer.autoClear = false;
    renderer.render(routeScene, cam);
    renderer.autoClear = true;
  });
  return {
    focus,
    dispose() {
      gsap.killTweensOf(state);
      ro.disconnect();
      observer.disconnect();
      renderer.setAnimationLoop(null);
      cached.dispose();
      mesh.dispose();
      ground.material.dispose();
      routes.forEach((g) => g.dispose());
      line.dispose();
      renderer.dispose();
    },
  };
}
