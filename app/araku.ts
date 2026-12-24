import * as T from "three";

// Track chainage in metres. Sample at constant arc length so the coaches stay coupled.
const bores = [
  [68, 122],
  [273, 326],
];
const bend = (x: number) => 23 * Math.sin(x / 82);
const track = new T.CatmullRomCurve3(
  Array.from({ length: 101 }, (_, i) => {
    const x = i * 10 - 300;
    return new T.Vector3(x, 0, bend(x));
  }),
);
track.arcLengthDivisions = 1800;
const length = track.getLength();
const point = (s: number) => track.getPointAt((s + 305) / length);
const yaw = (s: number) => {
  const v = track.getTangentAt((s + 305) / length);
  return -Math.atan2(v.z, v.x);
};
const smooth = T.MathUtils.smoothstep;
const cuts = bores.map(([a, b]) => [point(a).x, point(b).x]);
function ground(x: number, z: number) {
  const d = Math.abs(z - bend(x));
  const n =
    Math.sin(0.018 * x + 0.013 * z) +
    0.56 * Math.sin(0.029 * z - 0.023 * x) +
    0.22 * Math.sin(0.077 * x + 0.049 * z) +
    0.09 * Math.cos(0.18 * z - 0.1 * x);
  const hills = smooth(d, 26, 280);
  let h = -46 + 10 * n + hills * (94 + 46 * n) + Math.max(0, d - 320) * 0.28;
  for (const [a, b] of cuts) {
    const edge = Math.min(x - a, b - x);
    const ridge =
      -50 +
      smooth(edge, -20, 20) * (108 + 18 * n * smooth(edge, 0, 14)) -
      d * 0.38;
    h = Math.max(h, ridge);
  }
  return h;
}
export function createAraku(clock: { value: number }, mobile = false) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.12, 2100);
  scene.background = new T.Color(0xffebc6);
  scene.fog = new T.FogExp2(0xe1e6cf, 0.0033);
  const sun = new T.DirectionalLight(0xffe0a8, 2.35);
  sun.position.set(-4, 7, 3);
  scene.add(sun, new T.HemisphereLight(0xfff9e0, 0x6a785c, 1.56));
  const cols = mobile ? 230 : 350,
    rows = mobile ? 160 : 240;
  const mountain = new T.PlaneGeometry(1, 1, cols, rows);
  const pos = mountain.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = ((i % (cols + 1)) * 350) / cols - 175,
      v = (Math.floor(i / (cols + 1)) * 240) / rows - 120;
    const x =
      190 + u * 2.7 + Math.sign(u) * Math.max(0, Math.abs(u) - 135) ** 2 * 0.5;
    const z = v * 2 + Math.sign(v) * Math.max(0, Math.abs(v) - 65) ** 2 * 0.33;
    pos.setXYZ(i, x, ground(x, z), z);
  }
  mountain.computeVertexNormals();
  const terrain = new T.MeshLambertMaterial({
    color: 0x638338,
    side: T.DoubleSide,
  });
  terrain.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 wp;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n wp=position;",
      );
    shader.fragmentShader =
      "varying vec3 wp;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
 float dist=abs(wp.z-23.*sin(wp.x/82.));
 if(dist<4.75 && wp.y>-.6 && wp.y<4.+sqrt(max(0.,22.56-dist*dist)))discard;
 float grain=fract(sin(dot(floor((wp.xz+wp.y*vec2(.4,.81))*5.),vec2(34.7,73.2)))*4375.);
 diffuseColor.rgb*=.72+.23*sin(wp.x*.27+wp.z*.3)+.28*grain;
 if(abs(normalize(cross(dFdx(wp),dFdy(wp))).y)<.52)diffuseColor.rgb=vec3(.117,.108,.084)*(.53+.68*grain+.21*sin(wp.y*3.+wp.z*.7+sin(wp.x)));
 `,
      );
  };
  scene.add(new T.Mesh(mountain, terrain));
  let seed = 71;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const woods = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.ShaderMaterial({
      vertexShader: `
        varying vec3 tint,world,crown;
        void main(){
          world=(instanceMatrix*vec4(position,1.)).xyz;
          crown=normalize(mat3(instanceMatrix)*normal);
          tint=instanceColor;
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
        }`,
      fragmentShader: `
        varying vec3 tint,world,crown;
        float hash(vec2 p){
          vec3 h=fract(p.xyx*.1031);
          h+=dot(h,h.yzx+33.33);
          return fract((h.x+h.y)*h.z);
        }
        float noise(vec2 p){
          vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
        }
        void main(){
          vec2 uv=world.xz+world.y*vec2(.42,.87)+crown.xy*1.8;
          float leaf=.54*noise(uv*1.6)+.3*noise(uv*4.)+.16*noise(uv*11.);
          vec3 n=normalize(crown);
          if(dot(n,normalize(cameraPosition-world))<.44-leaf*.58)discard;
          float light=max(0.,dot(n,normalize(vec3(-.4,.75,.3)))+leaf-.5);
          vec3 green=sqrt(tint)*(.38+.97*light)*(.32+leaf);
          green+=vec3(.2,.13,.025)*light*light*leaf;
          float haze=distance(cameraPosition,world)*.0033;
          gl_FragColor=vec4(mix(vec3(.88,.9,.81),green,exp(-haze*haze)),1.);
        }`,
    }),
    mobile ? 12500 : 23500,
  );
  const temp = new T.Object3D(),
    color = new T.Color();
  for (let i = 0; i < woods.count; i++) {
    const x = random() * 910 - 230,
      z = random() * 570 - 410,
      h = ground(x, z);
    const r = 1.5 + random() * 3.8 + Math.abs(z) * 0.012;
    if (Math.abs(z - bend(x)) < 7 + r && h > -7 && h < 14) {
      i--;
      continue;
    }
    temp.position.set(x, h + r * 0.29, z);
    temp.scale.set(r, r * (0.87 + 0.55 * random()), r);
    temp.rotation.y = random() * 6;
    temp.updateMatrix();
    woods.setMatrixAt(i, temp.matrix);
    woods.setColorAt(
      i,
      color.setHSL(
        0.18 + 0.13 * random(),
        0.42 + 0.32 * random(),
        0.085 + 0.148 * random(),
      ),
    );
  }
  scene.add(woods);
  // Batch steel, sleepers, railings and masonry into a single draw per assembly.
  const cube = new T.BoxGeometry();
  function assembly(parent: T.Object3D) {
    const parts: { matrix: T.Matrix4; color: T.Color }[] = [];
    return {
      add(
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        c: number,
        angle = 0,
        tilt = 0,
      ) {
        temp.position.set(x, y, z);
        temp.rotation.set(0, angle, tilt, "YXZ");
        temp.scale.set(w, h, d);
        temp.updateMatrix();
        parts.push({ matrix: temp.matrix.clone(), color: new T.Color(c) });
      },
      finish() {
        const mesh = new T.InstancedMesh(
          cube,
          new T.MeshStandardMaterial({ roughness: 0.74 }),
          parts.length,
        );
        parts.forEach((p, i) => {
          mesh.setMatrixAt(i, p.matrix);
          mesh.setColorAt(i, p.color);
        });
        parent.add(mesh);
        return mesh;
      },
    };
  }
  const bridge = assembly(scene);
  for (let s = -220; s < 600; s += 1) {
    const pos = point(s),
      angle = yaw(s);
    const put = (
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: number,
      tilt = 0,
    ) =>
      bridge.add(
        pos.x + z * Math.sin(angle),
        y,
        pos.z + z * Math.cos(angle),
        w,
        h,
        d,
        c,
        angle,
        tilt,
      );
    const inside = bores.some(([a, b]) => s >= a && s <= b);
    put(-0.6, 0, 1.04, 0.72, 5.3, inside ? 0x252324 : 0x827867);
    put(-0.16, 0, 0.27, 0.17, 2.8, 0x49372a);
    for (const sign of [-1, 1]) {
      put(0, sign * 0.84, 1.04, 0.18, 0.14, 0xa5a499);
      if (inside) continue;
      put(-1.74, sign * 1.87, 1.04, 1.7, 0.35, 0x37433f);
      put(-2.58, sign * 1.87, 1.04, 0.18, 0.62, 0x252d2e);
      put(0.81, sign * 2.51, 1.03, 0.085, 0.09, 0xaaa18a);
      if (s % 2 === 0) put(0.25, sign * 2.51, 0.09, 1.1, 0.09, 0x56574b);
      if (s % 4 === 0)
        put(
          -1.78,
          sign * 2.11,
          4.35,
          0.16,
          0.14,
          0x746e55,
          s % 8 === 0 ? 0.36 : -0.36,
        );
    }
    if (s % 20 === 0 && !inside) {
      put(-39, 0, 4.1, 73, 5.1, 0x988e76);
      put(-3.36, 0, 5.7, 1.52, 6.2, 0x746c5d);
      put(-6, 0, 4.6, 4, 5.6, 0x857965);
    }
  }
  bridge.finish();
  // Open, rounded stone portals with a continuous curved lining and inset lamps.
  function arch(r: number) {
    const shape = new T.Shape();
    shape.moveTo(-r, -1);
    shape.lineTo(-r, 4);
    shape.absarc(0, 4, r, Math.PI, 0, true);
    shape.lineTo(r, -1);
    return shape;
  }
  for (const [a, b] of bores) {
    for (let s = a; s < b; s += 2) {
      const end = s === a || s + 2 >= b;
      const shell = arch(end ? 6.9 : 5.35);
      shell.holes.push(arch(4.65));
      const mesh = new T.Mesh(
        new T.ExtrudeGeometry(shell, {
          depth: 2.14,
          bevelEnabled: false,
          curveSegments: 12,
        }),
        new T.MeshLambertMaterial({
          color: end ? 0x897d64 : 0x211f1e,
          side: T.DoubleSide,
        }),
      );
      mesh.position.copy(point(s));
      mesh.rotation.y = yaw(s + 1) + Math.PI / 2;
      scene.add(mesh);
      if ((s - a) % 8 === 0) {
        const lamp = new T.Mesh(
          new T.BoxGeometry(1.6, 0.14, 0.42),
          new T.MeshBasicMaterial({ color: 0xffc76a }),
        );
        lamp.position.copy(point(s));
        lamp.position.y = 8.4;
        scene.add(lamp);
      }
    }
  }
  const coaches = Array.from({ length: 8 }, (_, i) => {
    const group = new T.Group();
    scene.add(group);
    const parts = assembly(group),
      box = parts.add;
    const body = i ? 0xb33123 : 0xe7b940;
    box(0, 0.94, 0, 15.9, 0.55, 2.86, 0x232831);
    box(0, 2.46, 0, 15.64, 2.65, 3.11, body);
    box(0, 3.86, 0, 15.85, 0.26, 3.17, 0xb8b9b3);
    box(0, 4.03, 0, 15.48, 0.15, 2.64, 0xd3d2c6);
    box(0, 2.62, 0, 15.7, 0.91, 3.14, i ? 0xeee4c6 : 0x304351);
    box(0, 1.55, 0, 15.73, 0.15, 3.15, 0xf3e5aa);
    box(-8.12, 2.42, 0, 0.59, 2.38, 2.26, 0x252522);
    for (const sign of [-1, 1]) {
      box(sign * 5.42, 0.58, 0, 3.45, 0.78, 2.5, 0x15191b);
      for (const dx of [-1, 1])
        for (const side of [-1, 1]) {
          const wheel = new T.Mesh(
            new T.CylinderGeometry(0.46, 0.46, 0.22, 14),
            new T.MeshStandardMaterial({ color: 0x343537 }),
          );
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(sign * 5.42 + dx, 0.54, side * 0.89);
          group.add(wheel);
        }
      if (i) box(sign * 6.82, 2.41, 0, 1.02, 2.28, 3.17, 0x932416);
      for (let j = -5; j <= 5; j++) {
        box(
          j * 1.15,
          2.65,
          sign * 1.594,
          0.91,
          0.69,
          0.06,
          i ? 0x122c39 : 0x283133,
        );
        box(
          j * 1.15,
          2.88,
          sign * 1.63,
          0.79,
          0.11,
          0.025,
          i ? 0x568393 : 0x54605d,
        );
      }
    }
    if (!i) {
      box(7.89, 2.95, 0, 0.16, 0.9, 2.78, 0x172c34);
      box(7.99, 2.95, 0, 0.1, 0.94, 0.14, body);
      box(7.91, 1.3, 0, 0.28, 0.42, 3.1, 0x941b16);
      for (const side of [-1, 1])
        box(8.05, 2.06, side * 1.04, 0.12, 0.35, 0.45, 0xfff5cb);
      for (let j = -3; j < 4; j++)
        box(j * 1.38, 4.25, 0, 1.13, 0.32, 2.07, 0x455051);
    } else
      for (const x of [-5, 0, 5]) box(x, 4.2, 0, 1.4, 0.21, 1.72, 0x929b9c);
    const mesh = parts.finish();
    return { group, mesh };
  });
  const mist = new T.Mesh(
    new T.PlaneGeometry(1650, 950),
    new T.ShaderMaterial({
      uniforms: { t: clock },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `uniform float t;varying vec2 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,97.7)))*4361.1);}
 float noise(vec2 p){vec2 i=floor(p),f=smoothstep(0.,1.,fract(p));return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){vec2 p=v*vec2(19.,23.)+vec2(t*.075,0.);float n=.55*noise(p)+.3*noise(p*2.7)+.15*noise(p*6.);gl_FragColor=vec4(.94,.95,.85,smoothstep(.27,.9,n)*.29);}`,
    }),
  );
  mist.rotation.x = -Math.PI / 2;
  mist.position.set(220, -13, 0);
  for (let i = 0; i < 5; i++) {
    const veil = mist.clone();
    veil.position.set(220 + i * 8, -29 + i * 5, i * 3);
    scene.add(veil);
  }
  const target = new T.Vector3();
  return {
    draw(renderer: T.WebGLRenderer, aspect: number, progress: number) {
      const s = 425 * progress;
      coaches.forEach(({ group, mesh }, i) => {
        const at = s - i * 16.4;
        group.position.copy(point(at));
        group.rotation.y = yaw(at);
        const darkness = bores.reduce(
          (k, [a, b]) =>
            k + smooth(at, a - 5, a + 7) * (1 - smooth(at, b - 7, b + 5)),
          0,
        );
        mesh.material.color.setScalar(1 - 0.92 * darkness);
      });
      const eye = s - 32;
      const roof = bores.reduce(
        (k, [a, b]) =>
          k + smooth(eye, a - 73, a - 17) * (1 - smooth(eye, b + 16, b + 76)),
        0,
      );
      const wide = 1 - roof;
      const distance = wide * (48 + 19 * Math.sin(progress * 11));
      camera.position.copy(point(eye));
      camera.position.z += distance;
      camera.position.y = 5.85 + wide * (15 + 11 * Math.cos(progress * 10));
      target.copy(point(s - 10 * wide));
      target.y = 4.3 + 3 * wide;
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 68 + roof * 6 : 51 + roof * 17;
      camera.setViewOffset(
        1440,
        1440 / aspect,
        aspect < 1 ? 0 : -205 * wide - 100 * roof,
        aspect < 1 ? 170 / aspect : 0,
        1440,
        1440 / aspect,
      );
      camera.lookAt(target);
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          m.material.dispose();
        }
        if (m instanceof T.InstancedMesh) m.dispose();
      });
    },
  };
}
