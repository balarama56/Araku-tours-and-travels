import { createMaredumilli } from "./maredumilli";
import * as T from "three";
import { createLambasingi } from "./lambasingi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { frame } from "./frame";
import { createAraku } from "./araku";
import { createVizag } from "./vizag";

export function mount(root: HTMLElement) {
  const canvas = root.querySelector("canvas")!;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
  if (!gl) return;
  const mobile = matchMedia(
    "(pointer: coarse), (max-width: 740px), (max-height: 539px)",
  ).matches;
  // Reusing a canvas after a breakpoint change preserves the last texture's unpack flags.
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(45, 1, 0.1, 90);
  camera.position.z = 12;
  const clock = { value: 0 },
    state = { p: 0, flight: 0, ride: 0, rise: 0, drive: 0 },
    pointer = new T.Vector2();
  const loader = new T.TextureLoader();
  let closed = false;
  // Project the landscape onto a relief mesh along rays from the initial eye.
  const hero = (() => {
    const geo = new T.PlaneGeometry(1, 1, mobile ? 72 : 144, mobile ? 45 : 90);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        d = 0.5 - y;
      const ridge = Math.max(0, 0.3 - x - d * 0.35);
      const z = Math.min(4, Math.max(0, d - 0.28 + ridge * 0.5) ** 2 * 6);
      pos.setXYZ(i, x * (1 - z / 12), y * (1 - z / 12), z);
    }
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        pic: { value: null as T.Texture | null },
        time: clock,
        fade: { value: 0 },
      },
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `uniform sampler2D pic;uniform float time,fade;varying vec2 v;
 void main(){
 vec2 uv=v;float t=time;
 float water=smoothstep(.44,.53,v.x)*smoothstep(.0,.07,.61-v.y)*smoothstep(.0,.08,v.y-.11)*smoothstep(.0,.07,v.x-.43-3.*pow(abs(v.y-.34),2.));
 
 uv.y+=water*(sin(v.y*215.+t*1.7+sin(v.x*43.))*.0013+sin(v.x*66.+v.y*380.-t*2.)*.0008);
 uv.x+=water*.002*sin(v.x*100.+t+v.y*80.);
 uv.x+=smoothstep(.84,.99,v.y)*sin(t*.18)*.006;
 vec3 c=texture2D(pic,uv).rgb;
 gl_FragColor=vec4(c,fade);
 }`,
    });
    const mesh = new T.Mesh(geo, mat);

    scene.add(mesh);
    return mesh;
  })();
  const birds = Array.from({ length: 8 }, (_, i) => {
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [
          -0.16, 0, 0, -0.055, 0.04, 0, 0, -0.018, 0, 0.055, 0.04, 0, 0.16, 0,
          0,
        ],
        3,
      ),
    );
    const m = new T.Line(geo, new T.LineBasicMaterial({ color: 0x312b23 }));
    scene.add(m);
    m.scale.setScalar(0.4 + i * 0.05);
    return m;
  });
  let quality = 1,
    captured = -1;
  const blend = frame(renderer);
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const ratio =
      Math.min(
        devicePixelRatio,
        mobile ? 1.25 : 1.45,
        Math.sqrt((mobile ? 430000 : 1920000) / (w * h)),
      ) * quality;
    renderer.setDrawingBufferSize(w, h, ratio);
    captured = -1;
    const aspect = 1672 / 941,
      scale = 10.42 * Math.max(1, camera.aspect / aspect);
    hero.scale.set(scale * aspect, scale, 1);
    if (mobile) {
      const offset = camera.aspect < 1 ? 0.28 : 0.19;
      camera.setViewOffset(
        w,
        h,
        offset * Math.max(0, (scale * aspect * h) / 9.94 - w),
        0,
        w,
        h,
      );
    }
  }
  const poster = root.querySelector("img")!;
  function setHero(texture: T.Texture) {
    if (closed) {
      texture.dispose();
      return;
    }
    hero.material.uniforms.pic.value = texture;
  }
  if (poster.complete && poster.naturalWidth) {
    const texture = new T.Texture(poster);
    texture.needsUpdate = true;
    setHero(texture);
  } else loader.load(poster.currentSrc || poster.src, setHero);
  function move(e: PointerEvent) {
    if (e.pointerType === "touch") return;
    pointer.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight);
  }
  let lastWidth = canvas.clientWidth, lastHeight = canvas.clientHeight;
  const bounds = new ResizeObserver(() => {
    // The first observer delivery usually repeats the initial resize below.
    if (lastWidth === canvas.clientWidth && lastHeight === canvas.clientHeight) return;
    lastWidth = canvas.clientWidth;
    lastHeight = canvas.clientHeight;
    resize();
    if (mobile && !closed) {
      timeline.scrollTrigger?.refresh();
      timeline.scrollTrigger?.update();
      timeline.progress(timeline.scrollTrigger?.progress ?? 0);
    }
  });
  bounds.observe(canvas);
  window.addEventListener("pointermove", move);
  resize();
  gsap.registerPlugin(ScrollTrigger);
  if (mobile) ScrollTrigger.config({ ignoreMobileResize: true });
  root.classList.add("flight");
  const factories = [
    createVizag,
    createAraku,
    createLambasingi,
    createMaredumilli,
  ];
  type Chapter = ReturnType<typeof createVizag>;
  const chapters: (Chapter | undefined)[] = [];
  function draw(i: number) {
    const part = (chapters[i] ??= factories[i](clock, mobile));
    const progress = [state.flight, state.ride, state.rise, state.drive][i];
    part.draw(renderer, camera.aspect, progress);
  }
  const timeline = gsap
    .timeline({
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: mobile ? 0.18 : 0.12,
      },
    })
    .to(state, { p: 1, ease: "none", duration: 1 })
    .to(state, { flight: 1, ease: "sine.inOut", duration: 2 })
    .to(state, { p: 2, ease: "none", duration: 1 })
    .to(state, { ride: 1, ease: "none", duration: 4 })
    .to(state, { p: 3, ease: "none", duration: 1 })
    .to(state, { rise: 1, ease: "sine.inOut", duration: 2 })
    .to(state, { p: 4, ease: "none", duration: 1 })
    .to(state, { drive: 1, ease: "sine.inOut", duration: 3 });
  let previous = 0,
    slow = 0,
    fast = 0;
  let lastFrame = -1;
  let lastScroll = -1;
  const render = (ms: number) => {
    const dt = ms - previous;
    // Keep scroll responsive, but avoid redrawing the idle mobile poster at 60 Hz.
    const idleHero = mobile && state.p === 0 && lastScroll === window.scrollY;
    if (dt < (idleHero ? 32 : 14)) return;
    lastScroll = window.scrollY;
    previous = ms;
    const p = state.p;
    const frame = 1 - T.MathUtils.smoothstep(p, 0, 0.68);
    if (frame !== lastFrame) {
      root.style.setProperty("--frame", String(frame));
      root.classList.toggle("expanded", frame === 0);
      lastFrame = frame;
    }
    // Hysteresis prevents rapid resolution changes near the frame budget.
    if (!idleHero && dt > 32) {
      slow++;
      fast = 0;
    } else if (dt < 20) {
      fast++;
      slow = Math.max(0, slow - 1);
    }
    if ((slow >= 10 && quality > 0.61) || (fast >= 160 && quality < 1)) {
      quality = T.MathUtils.clamp(quality + (slow >= 10 ? -0.2 : 0.1), 0.6, 1);
      slow = fast = 0;
      resize();
    }
    const t = (clock.value = ms * 0.001);
    const u = hero.material.uniforms;
    u.fade.value = 1 - T.MathUtils.smoothstep(p, 0.25, 0.92);
    hero.visible = !!u.pic.value && u.fade.value > 0;
    root.classList.toggle("ready", p > 0.25 || !!u.pic.value);

    camera.position.x +=
      (pointer.x * 0.35 + Math.sin(p * 3) * 0.24 - camera.position.x) * 0.09;
    camera.position.y +=
      (pointer.y * 0.21 - 0.16 * Math.sin(p * 2) - camera.position.y) * 0.09;
    camera.position.z =
      12 - Math.min(1, p) * 0.65 - 0.48 * Math.sin(p * Math.PI) ** 2;
    camera.rotation.y = -camera.position.x * 0.055;
    birds.forEach((m, i) => {
      m.visible = p < 0.45;
      m.position.set(
        2 + Math.sin(i * 32) * 1.8 + Math.sin(t * 0.12) * 2,
        2.25 + Math.sin(i * 4) * 0.43 + 0.13 * Math.sin(t + i),
        1 + i * 0.33,
      );
      const a = m.geometry.attributes.position;
      const y = 0.075 * Math.sin(t * 4 + i);
      a.setY(0, y);
      a.setY(4, y);
      a.needsUpdate = true;
    });
    if (p > 0.25) {
      const lower = Math.floor(p) - 1,
        phase = p - Math.floor(p);
      if (lower >= 0 && lower < 3 && phase > 0.2 && phase < 0.8) {
        // Freeze the outgoing view once. The incoming scene stays animated.
        if (captured !== lower) {
          draw(lower);
          blend.capture();
          captured = lower;
        }
        draw(lower + 1);
        blend.show(1 - T.MathUtils.smoothstep(phase, 0.2, 0.8));
      } else {
        captured = -1;
        draw(Math.max(0, lower + (phase >= 0.8 ? 1 : 0)));
      }
    }
    if (p < 0.92) {
      renderer.autoClear = p <= 0.25;
      renderer.render(scene, camera);
      renderer.autoClear = true;
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    previous = 0;
    if (!closed)
      renderer.setAnimationLoop(entry.isIntersecting ? render : null);
  });
  observer.observe(root);
  return () => {
    closed = true;
    root.classList.remove("flight", "ready", "expanded");
    root.style.removeProperty("--frame");
    chapters.forEach((c) => c?.dispose());
    blend.dispose();
    observer.disconnect();
    timeline.scrollTrigger?.kill();
    timeline.kill();
    renderer.setAnimationLoop(null);
    bounds.disconnect();
    window.removeEventListener("pointermove", move);
    hero.material.uniforms.pic.value?.dispose();
    scene.traverse((m) => {
      if (m instanceof T.Mesh || m instanceof T.Line) {
        m.geometry.dispose();
        m.material.dispose();
      }
    });
    renderer.dispose();
  };
}
