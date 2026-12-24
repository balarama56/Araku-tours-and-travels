import * as T from "three";

// Metres. The local coastline runs north along -Z. All surfaces share one shoreline.
function shore(s: number) {
  return (
    48 * Math.sin(s * 0.009) +
    22 * Math.sin(s * 0.018 + 1) +
    9 * Math.sin(s * 0.031)
  );
}
function road(s: number) {
  return 44 + 7 * Math.sin(s * 0.023);
}
function height(d: number, s: number) {
  const inland = Math.max(0, d - 58);
  const mountains = 1 - Math.exp(-inland * 0.004);
  const folds =
    160 +
    76 * Math.sin(s * 0.007 + d * 0.006) +
    49 * Math.cos(s * 0.012 - d * 0.009) +
    24 * Math.sin(d * 0.026 + s * 0.023) +
    10 * Math.cos(d * 0.061 - s * 0.05) +
    4 * Math.sin(s * 0.13 + d * 0.09);
  return Math.min(6, d * 0.18) + mountains * (folds + inland * 0.092);
}
const shared = `
uniform float time;
varying vec3 world;
const vec3 sun=vec3(.085,.105,-.9908);
float hash(vec2 p){
 vec3 h=fract(p.xyx*.1031);
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float noise(vec2 p){
 vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float n=0.,a=.54;
 for(int i=0;i<5;i++){n+=a*noise(p);p=mat2(1.71,1.12,-1.12,1.71)*p+13.;a*=.49;}
 return n;
}
vec3 air(vec3 c,float dist){
 return mix(c,vec3(.89,.78,.67),1.-exp(-dist*.0008));
}
`;
const sky = `
void main(){
 vec3 d=normalize(world-cameraPosition);
 float s=max(dot(d,sun),0.);
 vec3 col=mix(vec3(1.,.773,.54),vec3(.23,.53,.76),smoothstep(-.035,.49,d.y));
 vec2 cloud=d.xz/max(.05,d.y+.07);
 float n=fbm(cloud*vec2(.7,1.6)+vec2(time*.013,0.));
 col=mix(col,vec3(1.,.86,.73),smoothstep(.45,.76,n)*smoothstep(.04,.24,d.y)*.7);
 col+=vec3(1.,.60,.23)*(.36*pow(s,28.)+.51*pow(s,370.)+1.7*smoothstep(.99978,.99989,s));
 gl_FragColor=vec4(col,1.);
}`;
const sea = `
float surface(vec2 p){
 float t=time;
 return .32*sin(dot(p,vec2(.34,.105))-1.2*t)+.16*sin(dot(p,vec2(.55,-.24))-1.71*t)+.09*sin(dot(p,vec2(.21,.81))+1.8*t);
}`;
const ocean = `
varying float offshore;
void main(){
 vec2 p=world.xz;
 vec3 eye=cameraPosition-world;
 float dist=length(eye);
 eye/=dist;
 float rough=1.-smoothstep(15.,460.,dist);
 float h=surface(p);
 vec2 slope=(vec2(surface(p+vec2(.08,0)),surface(p+vec2(0,.08)))-h)/.08;
 vec2 ripple=vec2(noise(p*2.1+time*.7),noise(p*3.8-time*.9))-.5;
 slope+=ripple*(.04+.25*rough)+.085*(vec2(noise(p*.6+time*.5),noise(p*.8-time*.43))-.5);
 vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
 vec3 r=reflect(-eye,n);
 float spec=max(dot(r,sun),0.);
 float fr=pow(1.-max(0.,dot(n,eye)),4.);
 vec3 color=mix(vec3(.107,.66,.61),vec3(.018,.24,.34),smoothstep(0.,112.,offshore+13.*h));
 color*=.85+.2*h+.15*noise(p*.047);
 color=mix(color,mix(vec3(.99,.76,.51),vec3(.36,.64,.80),smoothstep(.01,.43,r.y)),fr*.88);
 color+=vec3(1.,.72,.37)*(1.8*pow(spec,520.)+.35*pow(spec,32.));
 if(offshore<55.){
 float wash=fbm(p*.32+vec2(time*.36,0.));
 float line=sin(offshore*.57+time*1.95+wash*4.+h);
 float breaker=smoothstep(.52,1.22,line+wash*.46)*(1.-smoothstep(3.,44.,offshore));
 float foam=max(breaker,1.-smoothstep(.4,6.,offshore+wash*3.));
 color=mix(color,vec3(.94,.99,.96),foam*smoothstep(.14,.56,wash));
 }
 gl_FragColor=vec4(air(color,dist),1.);
}`;
const land = `
varying float inland;
varying float lane;
varying vec3 norm;
void main(){
 float dist=distance(cameraPosition,world);
 vec2 p=world.xz;
 float foliage=fbm(p*.13);
 float light=max(dot(normalize(norm),normalize(vec3(.72,.55,-.4))),0.);
 vec3 green=mix(vec3(.027,.105,.07),vec3(.40,.50,.15),foliage*foliage+.27*noise(p*.022));
 vec3 sand=mix(vec3(.62,.46,.30),vec3(.98,.82,.57),smoothstep(0.,10.,inland))*(.9+.14*foliage);
 vec3 col=mix(sand,green,smoothstep(16.,26.,inland+foliage*8.));
 col*=.53+.78*light;
 float x=abs(lane);
 if(x<6.){
 col=mix(vec3(.22,.23,.235),vec3(.52,.47,.40),smoothstep(4.,4.35,x));
 float paint=max(1.-smoothstep(.08,.17,abs(x-3.76)),(1.-smoothstep(.06,.14,x))*step(.53,fract(p.y*.12)));
 col+=paint*vec3(.68,.62,.48);
 }
 gl_FragColor=vec4(air(col,dist),1.);
}`;

export function createVizag(clock: { value: number }, mobile = false) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(59, 1, 0.25, 5200);
  const vertex = "varying vec3 world;";
  const project = "gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}";
  function surface(geo: T.BufferGeometry, vert: string, frag: string) {
    const mesh = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms: { time: clock },
        side: T.DoubleSide,
        vertexShader: vertex + vert + project,
        fragmentShader: shared + frag,
      }),
    );
    scene.add(mesh);
    return mesh;
  }
  const dome = surface(
    new T.SphereGeometry(4100, 36, 20),
    "void main(){world=position+cameraPosition;",
    sky,
  );
  dome.frustumCulled = false;
  // Concentrate vertices near the surf and road. Far offshore only the normal field needs detail.
  for (const water of [false, true]) {
    const full = water ? 165 : 224;
    const cols = mobile ? Math.ceil(full * 0.65) : full,
      rows = mobile ? 306 : 510;
    const g = new T.PlaneGeometry(1, 1, cols, rows);
    const pos = g.attributes.position,
      offset = new Float32Array(pos.count),
      lane = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const u = ((i % (cols + 1)) * full) / cols,
        v = (Math.floor(i / (cols + 1)) * 510) / rows;
      const s = -350 + v * 3 + Math.max(0, v - 398) ** 2 * 0.15;
      const d = water
        ? -(u * 1.25 + Math.max(0, u - 130) ** 2 * 2.2) + 6
        : u < 100
          ? road(s) + (u - 76) * 0.68
          : road(s) + 16.32 + (u - 100) * 1.4 + (u - 100) ** 2 * 0.11;
      pos.setXYZ(i, shore(s) - d, water ? 0 : height(d, s), -s);
      offset[i] = water ? -d : d;
      lane[i] = d - road(s);
    }
    g.setAttribute("offset", new T.BufferAttribute(offset, 1));
    if (water)
      surface(
        g,
        "uniform float time;attribute float offset;varying float offshore;" +
          sea +
          "void main(){world=position;offshore=offset;world.y=surface(world.xz)*smoothstep(-3.,14.,offset);",
        sea + ocean,
      );
    else {
      g.computeVertexNormals();
      g.setAttribute("roadX", new T.BufferAttribute(lane, 1));
      surface(
        g,
        "attribute float offset,roadX;varying float inland,lane;varying vec3 norm;void main(){world=position;inland=offset;lane=roadX;norm=normal;",
        land,
      );
    }
  }
  const sunlight = new T.DirectionalLight(0xffdc9a, 2.1);
  sunlight.position.set(7, 6, -4);
  scene.add(sunlight, new T.HemisphereLight(0xf7f4de, 0x453827, 1.2));
  scene.fog = new T.FogExp2(0xe4c6ab, 0.00135);
  let seed = 243;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const trees = new T.InstancedMesh(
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
      fragmentShader:
        shared +
        `
        varying vec3 tint,crown;
        void main(){
          vec2 uv=world.xz+world.y*vec2(.32,.67);
          float leaf=fbm(uv*1.36);
          vec3 n=normalize(crown);
          if(dot(n,normalize(cameraPosition-world))<.38-leaf*.47)discard;
          float light=max(0.,dot(n,normalize(vec3(.7,.62,-.5)))+leaf*.9-.41);
          vec3 green=sqrt(tint)*(.46+.85*light)*(.48+leaf);
          green+=vec3(.25,.18,.035)*light*light*leaf;
          gl_FragColor=vec4(air(green,distance(world,cameraPosition)),1.);
        }`,
    }),
    mobile ? 9200 : 16500,
  );
  const obj = new T.Object3D(),
    color = new T.Color();
  for (let i = 0; i < trees.count; i++) {
    const s = rand() * 1370 - 230,
      d = 22 + rand() ** 2 * 485;
    if (Math.abs(d - road(s)) < 9) {
      i--;
      continue;
    }
    const size = (1.6 + rand() * 3.2) * (d > 80 ? 1.85 : 1);
    obj.position.set(shore(s) - d, height(d, s) + size * 0.3, -s);
    obj.scale.set(size, size * (0.75 + 0.64 * rand()), size);
    obj.rotation.y = rand() * 6.28;
    obj.updateMatrix();
    trees.setMatrixAt(i, obj.matrix);
    trees.setColorAt(
      i,
      color.setHSL(
        0.2 + 0.12 * rand(),
        0.42 + 0.26 * rand(),
        0.095 + 0.105 * rand(),
      ),
    );
  }
  scene.add(trees);
  const posts = new T.InstancedMesh(
    new T.BoxGeometry(0.24, 1.25, 0.24),
    new T.MeshStandardMaterial({ color: 0xf5e8c9 }),
    175,
  );
  for (let i = 0; i < posts.count; i++) {
    const s = i * 8 - 250;
    posts.setMatrixAt(
      i,
      new T.Matrix4().makeTranslation(shore(s) - road(s) + 4.7, 6.54, -s),
    );
  }
  scene.add(posts);
  const cars = Array.from({ length: 10 }, (_, i) => {
    const car = new T.Group();
    const body = new T.Mesh(
      new T.BoxGeometry(1.85, 1.05, 4.5),
      new T.MeshStandardMaterial({
        color: [0xfff5dc, 0xac3020, 0xdfe5ed, 0x253b43][i % 4],
      }),
    );
    const cab = new T.Mesh(
      new T.BoxGeometry(1.7, 0.64, 2.55),
      new T.MeshStandardMaterial({ color: 0x263e48 }),
    );
    cab.position.y = 0.74;
    car.add(body, cab);
    scene.add(car);
    return car;
  });
  const path = new T.CatmullRomCurve3(
    [
      [117, 2.7, 48],
      [110, 4, -49],
      [93, 24, -129],
      [84, 73, -195],
      [112, 155, -246],
      [169, 265, -289],
    ].map((v) => new T.Vector3(...v)),
  );
  const look = new T.CatmullRomCurve3(
    [
      [50, 6, -172],
      [40, 5, -253],
      [14, 6, -341],
      [-18, 12, -397],
      [-66, 30, -442],
      [-142, 49, -490],
    ].map((v) => new T.Vector3(...v)),
  );
  const target = new T.Vector3();
  return {
    draw(renderer: T.WebGLRenderer, aspect: number, flight: number) {
      cars.forEach((car, i) => {
        const sign = i % 2 ? 1 : -1;
        const s =
          ((((i * 103 + clock.value * sign * 11) % 1030) + 1030) % 1030) - 180;
        const x = (z: number) => shore(z) - road(z) - sign * 2;
        car.position.set(x(s), 6.72, -s);
        car.rotation.y = -Math.atan((x(s + 1) - x(s - 1)) * 0.5);
      });
      camera.aspect = aspect;
      camera.fov = aspect < 1 ? 74 : 59;
      camera.updateProjectionMatrix();
      path.getPoint(flight, camera.position);
      camera.lookAt(look.getPoint(flight, target));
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
