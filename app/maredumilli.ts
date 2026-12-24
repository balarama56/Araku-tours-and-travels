import * as T from "three";
const road = (s: number) => 4 * Math.sin(s / 11);
const smooth = T.MathUtils.smoothstep;
function ground(x: number, s: number) {
  const d = Math.abs(x - road(s));
  return (
    smooth(d, 2.8, 16) *
      (1.6 +
        0.9 * Math.sin(x * 0.62 + s * 0.16) +
        0.52 * Math.sin(s * 0.68) +
        0.26 * Math.cos(x * 1.8 + s)) *
      (1 - smooth(s, 32, 40) * (x > road(s) ? 1 : 0)) -
    0.12 * smooth(d, 2.6, 3.6)
  );
}
const noise = `
uniform float t;
varying vec3 wp;varying vec2 v;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
`;
export function createMaredumilli(clock: { value: number }, mobile = false) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(62, 1, 0.08, 180);
  scene.background = new T.Color(0xffefc6);
  scene.fog = new T.FogExp2(0xcdd7a6, 0.031);
  const sun = new T.DirectionalLight(0xffe5a2, 2.35);
  sun.position.set(7, 11, 2);
  scene.add(sun, new T.HemisphereLight(0xe9ffea, 0x737258, 1.25));
  let seed = 27;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function shader(fragment: string, transparent = false) {
    return new T.ShaderMaterial({
      uniforms: { t: clock },
      vertexShader:
        "varying vec3 wp;varying vec2 v;void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",
      fragmentShader: noise + fragment,
      side: T.DoubleSide,
      transparent,
      depthWrite: !transparent,
    });
  }
  const terrain = new T.PlaneGeometry(1, 1, 150, 340);
  const pos = terrain.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const s = Math.floor(i / 151) * 0.4 - 12,
      x = ((i % 151) - 75) * 0.45;
    pos.setXYZ(i, x, ground(x, s), -s);
  }
  scene.add(
    new T.Mesh(
      terrain,
      shader(`
 void main(){
 vec2 p=wp.xz;
 float d=abs(p.x+4.*sin(p.y/11.));
 float grit=noise(p*120.),edge=d+.14*noise(p*5.)+.07*grit;
 vec3 asphalt=vec3(.235,.241,.218)*(.62+.46*grit+.32*noise(p*.64));
 asphalt*=1.-.14*exp(-pow(abs(d-1.23)*3.,2.));
 float paint=(1.-smoothstep(.035,.067,abs(d-2.39)))*.65;
 paint+=step(.54,fract(p.y*.135))*(1.-smoothstep(.028,.058,d))*.56;
 asphalt+=paint*vec3(.82,.79,.58)*(.6+.4*grit);
 vec3 soil=mix(vec3(.41,.26,.125),vec3(.115,.20,.061),smoothstep(2.94,3.72,edge+noise(p*.64)*.6));
 vec3 c=mix(asphalt,soil*(.46+grit),smoothstep(2.69,2.83,edge));
 p+=vec2(.11*sin(t*.63+p.y),.05*t);
 c*=vec3(.59,.69,.68)+vec3(1.63,1.43,.87)*smoothstep(.42,.74,noise(p*.4)*.56+noise(p*1.6)*.27+noise(p*5.)*.17);
 float dist=distance(cameraPosition,wp);
 gl_FragColor=vec4(mix(c,vec3(.8,.84,.65),1.-exp(-dist*dist*.00096)),1.);
 }`),
    ),
  );
  // One generated branch texture for the wind-driven canopy and roadside plants.
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 256;
  const ctx = sheet.getContext("2d")!;
  for (let b = 0; b < 10; b++) {
    ctx.save();
    ctx.translate(128, 245);
    ctx.rotate((b / 10 - 0.5) * 2.55);
    ctx.strokeStyle = "#483f21";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const len = 125 + rand() * 100;
    ctx.lineTo(0, -len);
    ctx.stroke();
    for (let j = 1; j < 12; j++)
      for (const sign of [-1, 1]) {
        ctx.save();
        ctx.translate(0, (-j * len) / 12);
        ctx.scale(sign, 1);
        ctx.rotate(-0.44 + rand() * 0.5);
        ctx.fillStyle =
          "hsl(" +
          (75 + rand() * 42) +
          ", " +
          (43 + rand() * 30) +
          "%, " +
          (24 + rand() * 37) +
          "%)";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(11, -12, 24, -5);
        ctx.quadraticCurveTo(16, 6, 0, 0);
        ctx.fill();
        ctx.restore();
      }
    ctx.restore();
  }
  const texture = new T.CanvasTexture(sheet);
  texture.colorSpace = T.SRGBColorSpace;
  const leaves = new T.MeshLambertMaterial({
    map: texture,
    alphaTest: 0.37,
    side: T.DoubleSide,
  });
  leaves.onBeforeCompile = (sh) => {
    sh.uniforms.t = clock;
    sh.vertexShader =
      "uniform float t;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 float phase=instanceMatrix[3].z*.76+instanceMatrix[3].x;
 transformed.x+=uv.y*.061*sin(t*1.57+phase+uv.x);
 transformed.z+=uv.y*.048*cos(t*2.15+phase);`,
      );
  };
  const bark = new T.MeshLambertMaterial({ color: 0xb69c73 });
  bark.onBeforeCompile = (sh) => {
    sh.fragmentShader =
      "varying vec2 vBark;\n" +
      sh.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 float grain=fract(sin(dot(floor(vBark*vec2(97.,15.)),vec2(3.13,81.)))*6432.);
 diffuseColor.rgb*=.52+.48*grain;`,
      );
    sh.vertexShader =
      "varying vec2 vBark;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvBark=uv;",
      );
  };
  const trunks = new T.InstancedMesh(
    new T.CylinderGeometry(0.52, 1, 1, 8),
    bark,
    2600,
  );
  const foliage = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1, 2, 2),
    leaves,
    13500,
  );
  const rock = new T.InstancedMesh(
    new T.DodecahedronGeometry(1, 0),
    new T.MeshStandardMaterial({ flatShading: true }),
    1200,
  );
  const obj = new T.Object3D(),
    color = new T.Color();
  for (const m of [trunks, foliage, rock]) m.count = 0;
  function add(
    m: T.InstancedMesh,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rx: number,
    ry: number,
    rz: number,
    c: number,
  ) {
    obj.position.set(x, y, z);
    obj.rotation.set(rx, ry, rz, "YXZ");
    obj.scale.set(w, h, d);
    obj.updateMatrix();
    m.setMatrixAt(m.count, obj.matrix);
    m.setColorAt(m.count++, color.setHex(c));
  }
  const greens = [0x99b457, 0x64834c, 0xffe79a, 0x8bb67b, 0x557138];
  function leaf(x: number, y: number, z: number, r: number, tilt: number) {
    add(
      foliage,
      x,
      y,
      z,
      r,
      r,
      1,
      tilt,
      rand() * Math.PI,
      rand() - 0.5,
      greens[Math.floor(rand() * greens.length)],
    );
  }
  for (let i = 0; i < (mobile ? 435 : 590); i++) {
    const s = rand() * 113 - 7,
      x = road(s) + (i % 2 ? 1 : -1) * (3.95 + rand() * 24);
    if (x > road(s) && s > 34 && s < 72 && x < 19) continue;
    const h = 10 + rand() * 16,
      y = ground(x, s),
      r = 0.16 + rand() * 0.54;
    const tilt = (rand() - 0.5) * 0.18;
    add(trunks, x, y + h * 0.47, -s, r, h, r, 0, 0, tilt, 0x866745);
    for (let k = 0; k < 3; k++) {
      const a = rand() * 6.28,
        level = y + h * (0.39 + 0.15 * k);
      const bx = x - tilt * (level - y - h * 0.47);
      add(
        trunks,
        bx + Math.cos(a) * 1.25,
        level,
        -s - Math.sin(a) * 1.25,
        r * 0.38,
        4,
        r * 0.38,
        0,
        a,
        -0.83,
        0x876a4e,
      );
      for (let j = 0; j < 4; j++)
        leaf(
          bx + Math.cos(a) * 2.7 + rand() * 3 - 1.5,
          level + 1.38 + rand(),
          -s - Math.sin(a) * 2.7 + rand() * 3 - 1.5,
          3.5 + rand() * 3,
          -0.55 - rand(),
        );
    }
  }
  for (let i = 0; i < (mobile ? 620 : 1050); i++) {
    const s = rand() * 105,
      x = road(s) + (i % 2 ? 1 : -1) * (3.2 + rand() ** 2 * 11),
      y = ground(x, s);
    if (s > 43 && s < 72 && x > road(s) + 3.9) continue;
    const r = 0.3 + rand() ** 2 * 1.62;
    add(
      rock,
      x,
      y,
      -s,
      r * 0.58,
      r * 0.36,
      r * 0.48,
      rand(),
      rand(),
      rand(),
      0x39432a,
    );
    for (let j = 0; j < 5; j++) leaf(x, y + r * 0.37, -s, r, rand() * 0.7);
  }
  scene.add(trunks, foliage, rock);
  const falls = new T.Group();
  falls.position.set(10, 0, -63);
  falls.rotation.y = -0.55;
  scene.add(falls);
  rock.material.onBeforeCompile = (sh) => {
    sh.vertexShader =
      "varying vec3 stone;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nstone=(instanceMatrix*vec4(position,1.)).xyz;",
      );
    sh.fragmentShader =
      noise
        .replace("uniform float t;", "")
        .replace("varying vec3 wp;varying vec2 v;", "varying vec3 stone;") +
      sh.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
    vec2 q=stone.xy+stone.z*vec2(.55,.81);
    float grain=noise(q*4.)*.5+noise(q*17.)*.3+noise(q*59.)*.2;
    diffuseColor.rgb*=.24+grain*1.45;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.104,.023),smoothstep(.53,.81,grain*.6+noise(q)*.4));
    `,
      );
  };
  const cliff = new T.InstancedMesh(rock.geometry, rock.material, 400);
  cliff.count = 0;
  falls.add(cliff);
  for (let j = 0; j < 6; j++)
    for (let i = -4; i <= 7; i++) {
      const edge = Math.abs(i) > 2;
      const z = edge ? rand() * 3 - 2 : -2.7 - j * 0.22;
      add(
        cliff,
        i * 1.65,
        j * 1.95,
        z,
        1.6,
        1.7,
        1.45,
        rand() * 0.32,
        rand(),
        rand() * 0.28,
        [0x3b4130, 0x54523e, 0x595445, 0x454c34][Math.floor(rand() * 4)],
      );
      if (edge || j === 5) {
        const tree = falls.localToWorld(
          new T.Vector3(i * 1.65, j * 1.95 + 1, z + 1),
        );
        for (let k = 0; k < 5; k++)
          leaf(tree.x + rand(), tree.y + rand(), tree.z, 2.2, -0.34);
      }
    }
  const pool = new T.Mesh(
    new T.CircleGeometry(1, 64),
    shader(`
 void main(){
 vec2 p=v*vec2(12.,10.);
 float r=distance(p,vec2(6.,6.));
 float wave=noise(p*vec2(4.,13.)+t*.9);
 vec3 c=mix(vec3(.03,.24,.22),vec3(.56,.81,.68),wave*wave);
 c+=.13*sin(r*17.-t*4.+wave*3.);
 gl_FragColor=vec4(mix(c,vec3(.91,.98,.91),(1.-smoothstep(1.,3.5,r))*wave),1.);
 }`),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.scale.set(6.8, 5.6, 1);
  pool.position.set(0, 0.05, 2);
  falls.add(pool);
  for (let i = 0; i < 115; i++) {
    const a = rand() * 6.283,
      r = 0.35 + rand() * 0.82;
    add(
      cliff,
      Math.sin(a) * 6.69,
      0.11,
      2 + Math.cos(a) * 5.5,
      r,
      r * 0.65,
      r,
      rand(),
      rand(),
      rand(),
      0x525343,
    );
  }
  const cascade = shader(
    `
 void main(){
 float f=1.-v.y;
 float x=v.x+.015*sin(f*26.+t*2.)+.018*noise(wp.xy*2.-t);
 float streams=noise(vec2(x*39.,f*5.-t*2.7))*.55+noise(vec2(x*143.,f*13.-t*7.))*.45;
 float volume=noise(vec2(wp.x*3.2+f*.21,1.));
 float a=smoothstep(.0,.16,min(x,1.-x))*(.38+.54*streams)*smoothstep(.06,.44,volume+f*.15);
 vec3 c=mix(vec3(.31,.54,.56),vec3(1.,1.,.98),smoothstep(.18,.95,streams)+.24*f);
 gl_FragColor=vec4(c,a);
 }`,
    true,
  );
  for (let k = 0; k < 5; k++) {
    const g = new T.PlaneGeometry(1, 1, 16, 38),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const f = 1 - g.attributes.uv.getY(i);
      p.setXYZ(
        i,
        (k - 2) * 1.24 + p.getX(i) * (1.44 + f * 0.57),
        (11.15 + 0.6 * Math.sin(k * 3.7)) * (1 - f * f),
        -3 + 5.2 * f + 0.68 * Math.sin(k * 4) + p.getX(i) * 0.24,
      );
    }
    falls.add(new T.Mesh(g, cascade));
  }
  const spray = new T.Points(
    new T.BufferGeometry(),
    new T.ShaderMaterial({
      uniforms: { t: clock },
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float t;void main(){float a=fract(position.y+t*.71);vec4 p=modelViewMatrix*vec4(position.x, .12+4.*a*(1.-a)*position.z,2.+a*1.9,1.);gl_Position=projectionMatrix*p;gl_PointSize=74./-p.z;}`,
      fragmentShader: `void main(){gl_FragColor=vec4(.91,1.,.98,.43*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  spray.geometry.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      Array.from({ length: 850 }, () => [
        (rand() - 0.5) * 6,
        rand(),
        rand() ** 2 * 1.48,
      ]).flat(),
      3,
    ),
  );
  falls.add(spray);
  const shafts = shader(
    `
 void main(){
 float a=smoothstep(0.,.35,v.y)*(1.-smoothstep(.65,1.,v.y));
 float x=abs(v.x-.5);
 float rays=.25+.75*noise(vec2(v.x*17.+.13*t,wp.z));
 gl_FragColor=vec4(1.,.83,.39,a*rays*exp(-x*x*19.)*.23);
 }`,
    true,
  );
  shafts.blending = T.AdditiveBlending;
  const beam = new T.PlaneGeometry(1, 1);
  for (let i = 0; i < 29; i++) {
    const m = new T.Mesh(beam, shafts);
    m.position.set(road(i * 3) + rand() * 14 - 5, 7, -i * 3);
    m.scale.set(1 + rand() * 5, 24, 1);
    m.rotation.z = -0.52;
    scene.add(m);
  }
  return {
    draw(renderer: T.WebGLRenderer, aspect: number, progress: number) {
      const s = 55 * progress;
      const turn = smooth(progress, 0.62, 1);
      camera.position.set(
        road(s),
        1.78 + 0.47 * Math.cos(progress * 6) + turn * 1.13,
        -s,
      );
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 78 : 63 - 6 * turn;
      camera.updateProjectionMatrix();
      camera.lookAt(
        T.MathUtils.lerp(road(s + 11) - 1.7, aspect < 1 ? 7.5 : 4.8, turn),
        2.65 + turn * 1.6,
        -s - 11,
      );
      renderer.render(scene, camera);
    },
    dispose() {
      texture.dispose();
      scene.traverse((m) => {
        if (m instanceof T.Mesh || m instanceof T.Points) {
          m.geometry.dispose();
          m.material.dispose();
        }
        if (m instanceof T.InstancedMesh) m.dispose();
      });
    },
  };
}
