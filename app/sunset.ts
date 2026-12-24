import * as T from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const road = (s: number) => 4 * Math.sin(s * 0.053) + 10 * Math.sin(s * 0.022);
const grade = (s: number) => -s * 0.045 + 1.4 * Math.sin(s * 0.047);
function ridge(x: number, s: number) {
  const d = x - road(s);
  const n =
    Math.sin(x * 0.093 + s * 0.082) +
    0.36 * Math.sin(x * 0.28 - s * 0.165) +
    0.09 * Math.cos(x * 0.68 + s * 0.73);
  return (
    grade(s) +
    T.MathUtils.smoothstep(Math.abs(d), 4.2, 22) *
      (d < 0 ? 8 + 4 * n + 0.22 * Math.abs(d) : -15 + 3 * n - 0.25 * d)
  );
}
const light = `
uniform float time;
varying vec3 wp;
float hash(vec2 p){vec3 h=fract(p.xyx*.1031);h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float clouds(vec2 p){return .52*noise(p)+.27*noise(p*2.08)+.14*noise(p*4.19)+.07*noise(p*8.63);}
vec3 sun=normalize(vec3(.042,.102,-1.));
`;
export function mountSunset(canvas: HTMLCanvasElement) {
  if (!canvas.getContext("webgl2", { antialias: true })) return;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.15, 2500);
  const state = { progress: 0 },
    clock = { value: 0 };
  const surface = (geometry: T.BufferGeometry, fragment: string) => {
    const mesh = new T.Mesh(
      geometry,
      new T.ShaderMaterial({
        uniforms: { time: clock },
        side: T.DoubleSide,
        vertexShader:
          "varying vec3 wp;void main(){wp=position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",
        fragmentShader: light + fragment,
      }),
    );
    scene.add(mesh);
  };
  surface(
    new T.SphereGeometry(1900, 48, 32),
    `
 void main(){
 vec3 ray=normalize(wp-cameraPosition);
 float gap=length(ray-sun);
 vec3 c=mix(vec3(1.,.56,.24),vec3(.205,.335,.505),smoothstep(.01,.47,ray.y));
 vec2 uv=ray.xz/max(.055,ray.y+.06);
 float puff=clouds(uv*vec2(1.6,3.6)+vec2(time*.016,0.));
 c=mix(c,mix(vec3(1.,.64,.33),vec3(.52,.365,.36),smoothstep(.5,.85,puff)),smoothstep(.44,.63,puff)*smoothstep(.02,.31,ray.y));
 c+=vec3(.62,.39,.09)*exp(-gap*6.)+vec3(.73,.44,.14)*exp(-gap*18.);
 c=mix(c,vec3(1.,1.,.88),1.-smoothstep(.034,.036,gap));
 // Receding silhouettes fade into the sunlit valley.
 for(int i=0;i<7;i++){
 float f=float(i);
 float valley=abs(ray.x-.04+sin(f*1.6)*.082);
 float y=.028-f*.046+valley*(.36+f*.05)+(.051+.021*f)*(clouds(vec2(ray.x*8.+f*6.,f*12.))-.5)*2.;
 vec3 hill=mix(vec3(.69,.375,.235),vec3(.042,.097,.121),f/6.);
 hill+=vec3(.55,.31,.085)*exp(-gap*3.)*(1.-f*.10);
 hill+=vec3(.15,.113,.056)*smoothstep(.01,.15,y-ray.y);
 c=mix(c,hill,1.-smoothstep(y-.002,y,ray.y));
 }
 gl_FragColor=vec4(c,1.);
 }`,
  );
  const land = new T.PlaneGeometry(1, 1, 170, 430);
  const pos = land.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = (i % 171) - 85,
      s = Math.floor(i / 171) * 0.7 - 12;
    const x =
      road(s) +
      u * 0.14 +
      Math.sign(u) * Math.max(0, Math.abs(u) - 40) ** 2 * 0.036;
    pos.setXYZ(i, x, ridge(x, s), -s);
  }
  surface(
    land,
    `
 void main(){
 float s=-wp.z;
 float d=abs(wp.x-4.*sin(s*.053)-10.*sin(s*.022));
 vec2 p=wp.xz;
 float grain=noise(p*130.);
 float flecks=clouds(p*1.2);
 vec3 eye=wp-cameraPosition;
 float dist=length(eye);
 float shine=exp(-abs(normalize(eye).x-sun.x)*8.);
 vec3 c=vec3(.18,.164,.16)*(.62+.48*grain+.37*flecks);
 c+=vec3(.85,.44,.14)*shine*(.18+.42*grain+.24*flecks)*smoothstep(0.,24.,dist);
 float edge=1.-smoothstep(.038,.074,abs(d-3.38));
 float dash=(1.-smoothstep(.047,.08,d))*step(.5,fract(s*.12));
 c=mix(c,vec3(1.,.86,.61),edge*(.58+.25*grain));
 c=mix(c,vec3(1.,.66,.17),dash*.95);
 vec3 bank=mix(vec3(.036,.064,.036),vec3(.44,.31,.083),flecks*flecks+.15*grain);
 c=mix(c,bank,smoothstep(3.66,3.86,d+.12*grain));
 c=mix(c,vec3(.93,.52,.23),1.-exp(-dist*.005));
 gl_FragColor=vec4(c,1.);
 }`,
  );
  let seed = 217;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const temp = new T.Object3D(),
    color = new T.Color();
  const needles = document.createElement("canvas");
  needles.width = 384;
  needles.height = 768;
  const ctx = needles.getContext("2d")!;
  ctx.strokeStyle = "#fff";
  for (let i = 0; i < 175; i++) {
    const y = 10 + i * 3.87,
      dir = i % 2 ? 1 : -1,
      w = (0.4 + 0.6 * random()) * Math.pow(y / 690, 0.8) * 176;
    ctx.beginPath();
    ctx.moveTo(192, y);
    for (let j = 1; j <= 36; j++) {
      const u = j / 36,
        x = 192 + dir * w * u,
        z = y + w * (0.7 * u - 0.45 * u * u);
      ctx.lineTo(x, z);
      ctx.lineTo(
        x + dir * random() * 16,
        z - (2 + random() * 27) * (1.2 - u * 0.7),
      );
      ctx.moveTo(x, z);
      ctx.lineTo(x - dir * random() * 7, z + random() * 17);
      ctx.moveTo(x, z);
    }
    ctx.lineWidth = 2 + random() * 4;
    ctx.stroke();
  }
  ctx.fillStyle = "#ddd";
  ctx.fillRect(189, 0, 6, 768);
  const pine = new T.CanvasTexture(needles);
  function batch(
    geo: T.BufferGeometry,
    n: number,
    map: T.Texture | null = null,
  ) {
    const mesh = new T.InstancedMesh(
      geo,
      new T.MeshLambertMaterial({
        side: T.DoubleSide,
        map,
        alphaTest: map ? 0.32 : 0,
      }),
      n,
    );
    mesh.count = 0;
    scene.add(mesh);
    return (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      shade: number,
      angle = 0,
      lean = 0,
    ) => {
      temp.position.set(x, y, z);
      temp.rotation.set(lean, angle, 0, "YXZ");
      temp.scale.set(w, h, d);
      temp.updateMatrix();
      mesh.setMatrixAt(mesh.count, temp.matrix);
      mesh.setColorAt(mesh.count++, color.setHex(shade));
    };
  }
  const box = batch(new T.BoxGeometry(), 700),
    tree = batch(new T.PlaneGeometry(), 1000, pine);
  const blade = new T.BufferGeometry();
  blade.setAttribute(
    "position",
    new T.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.35, 1, 0], 3),
  );
  const grass = batch(blade, 14000);
  for (let i = 0; i < 14000; i++) {
    const s = random() * 139,
      x = road(s) + (i % 2 ? 1 : -1) * (3.97 + random() ** 2 * 8);
    grass(
      x,
      ridge(x, s) - 0.03,
      -s,
      0.014 + random() * 0.07,
      0.08 + random() * 0.44,
      0.12,
      [0xa27c27, 0xc39240, 0x6d661b][i % 3],
      random() * 3,
    );
  }
  for (let i = 0; i < 500; i++) {
    const s = random() * 265 - 8,
      x = road(s) - (7 + random() ** 2 * 31),
      h = 3 + random() * 13,
      y = ridge(x, s);
    box(x, y + h * 0.29, -s, 0.26, h * 0.65, 0.26, 0x392619);
    const angle = random() * Math.PI;
    for (let j = 0; j < 2; j++)
      tree(
        x,
        y + h * 0.58,
        -s,
        h * 0.52,
        h * 0.94,
        1,
        [0x303a23, 0x283524, 0x37452a][i % 3],
        angle + (j * Math.PI) / 2,
      );
  }
  for (let s = 0; s < 235; s += 2) {
    const x = road(s) + 4,
      y = grade(s);
    box(x, y + 0.34, -s, 0.11, 0.85, 0.12, 0x645946);
    box(x, y + 0.78, -s, 0.15, 0.09, 0.15, 0xffc75d);
    const dx = road(s + 2) - road(s);
    box(
      x + dx / 2,
      (y + grade(s + 2)) / 2 + 0.62,
      -s - 1,
      0.095,
      0.19,
      Math.hypot(2, dx) + 0.03,
      0xb99e7b,
      -Math.atan(dx / 2),
      Math.atan((grade(s + 2) - y) / 2),
    );
  }
  const sunset = new T.DirectionalLight(0xffb554, 3.2);
  sunset.position.set(3, 1, -7);
  scene.add(sunset, new T.HemisphereLight(0xffecc9, 0x563522, 1.04));
  scene.fog = new T.FogExp2(0xec9760, 0.012);
  gsap.registerPlugin(ScrollTrigger);
  const move = gsap.to(state, {
    progress: 1,
    ease: "none",
    scrollTrigger: {
      trigger: canvas.parentElement!,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.85,
    },
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false,
    previous = -100;
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(1.4, devicePixelRatio, 1600 / w));
    renderer.setSize(w, h, false);
    camera.setViewOffset(w, h, w * (w < 730 ? -0.15 : -0.213), 0, w, h);
    previous = -100;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  view.observe(canvas);
  renderer.setAnimationLoop((ms) => {
    if (!visible || ms - previous < 32 || (reduced.matches && previous >= 0))
      return;
    previous = ms;
    const s = 6 + (reduced.matches ? 0.5 : state.progress) * 27;
    clock.value = ms * 0.001;
    camera.position.set(road(s), grade(s) + 2.25, -s);
    camera.lookAt(road(s) * 0.75, grade(s) - 1.3, -s - 34);
    renderer.render(scene, camera);
  });
  return () => {
    view.disconnect();
    observer.disconnect();
    move.scrollTrigger?.kill();
    move.kill();
    renderer.setAnimationLoop(null);
    scene.traverse((m) => {
      if (m instanceof T.Mesh) {
        m.geometry.dispose();
        m.material.dispose();
      }
      if (m instanceof T.InstancedMesh) m.dispose();
    });
    pine.dispose();
    renderer.dispose();
  };
}
