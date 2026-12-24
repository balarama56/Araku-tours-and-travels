import * as T from "three";

// A continuous valley floor with folded ridges on both sides of the flight path.
function elevation(x: number, z: number) {
  const bank = Math.abs(x - 92 * Math.sin(z * 0.005) - 45 + z * 0.19);
  const ridge = T.MathUtils.smoothstep(bank, 65, 495);
  let h =
    55 +
    ridge *
      (197 +
        93 * Math.sin(x * 0.006 + z * 0.004) +
        55 * Math.cos(z * 0.012 - x * 0.005));
  h +=
    T.MathUtils.smoothstep(-z, 550, 1600) *
    (210 + 142 * Math.sin(x * 0.004 + z * 0.003));
  for (let f = 0.012; f < 0.7; f *= 2.06)
    h +=
      (0.38 / f) *
      Math.sin(f * x + 1.2) *
      Math.cos(f * z + Math.sin(f * x * 0.7));
  return h;
}

const noiseCode = `
uniform highp sampler3D field;
uniform float t, rise;
uniform vec3 sun;
float noise3(vec3 p){return texture(field,p/64.).r;}
float detail(vec3 p){
 return noise3(p)*.54+noise3(p*2.11)*.27+noise3(p*4.37)*.13+noise3(p*8.8)*.06;
}`;
const land = `
varying vec3 wp,wn;
void main(){
 vec3 n=normalize(wn);
 vec3 eye=wp-cameraPosition;
 float d=length(eye);
 float leaf=detail(wp*.24);
 float light=max(0.,dot(n,sun)+.6*(leaf-.5));
 vec3 pine=mix(vec3(.018,.067,.080),vec3(.19,.32,.17),leaf*detail(wp*.022)*1.6);
 vec3 c=pine*(.54+light*1.7)+vec3(.62,.32,.08)*light*light;
 float facing=pow(max(0.,dot(normalize(eye),sun)),6.);
 vec3 haze=mix(vec3(.49,.57,.66),vec3(1.,.68,.37),facing);
 c=mix(c,haze,1.-exp(-d*.00067));
 gl_FragColor=vec4(c,1.);
}`;
// March only the portion of each view ray inside the cloud bank and in front of the terrain.
const atmosphere = `
varying vec2 v;
uniform sampler2D base,depth;
uniform mat4 inverseProjection,viewWorld;
uniform vec3 origin;
vec3 dawn(vec3 ray){
 float a=length(ray-sun);
 float high=smoothstep(.0,.54,ray.y);
 vec3 c=mix(vec3(1.,.64,.38),vec3(.30,.50,.71),high);
 vec3 q=ray/max(.06,ray.y+.04);
 float cirrus=detail(vec3(q.x*2.+t*.025,q.z*5.,4.));
 c=mix(c,vec3(1.,.83,.66),smoothstep(.44,.74,cirrus)*.78*smoothstep(.015,.14,ray.y));
 c+=vec3(.48,.39,.14)*exp(-a*5.)+vec3(.5,.51,.29)*exp(-a*19.);
 return mix(c,vec3(1.55,1.42,1.19),1.-smoothstep(.023,.026,a));
}
void main(){
 vec2 clip=v*2.-1.;
 vec4 eye=inverseProjection*vec4(clip,texture2D(depth,v).r*2.-1.,1.);
 vec3 delta=mat3(viewWorld)*(eye.xyz/eye.w);
 float limit=length(delta);
 vec3 ray=delta/limit;
 vec3 background=limit>5400.?dawn(ray):texture2D(base,v).rgb;
 float mu=max(0.,dot(ray,sun));
 float dy=abs(ray.y)<.0001?.0001:ray.y;
 float lo=(70.-origin.y)/dy,hi=(222.-origin.y)/dy;
 float start=max(0.,min(lo,hi));
 float endD=min(min(1850.,limit),max(lo,hi));
 vec3 fog=vec3(0.);
 float trans=1.;
 if(endD>start){
 float stepD=(endD-start)/float(STEPS);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 for(int i=0;i<STEPS;i++){
 vec3 p=origin+ray*(start+(float(i)+jitter)*stepD);
 vec3 q=p*vec3(.010,.016,.010)+vec3(t*.067,t*.01,t*.019);
 float f=detail(q);
 float shape=1.-abs(p.y-141.)/76.;
 float density=smoothstep(.56,.93,f+.5*shape)*smoothstep(0.,.22,shape);
 density*=.035+.965*smoothstep(106.,171.,p.y);
 float lum=clamp((p.y-100.)*.009+.74*(f-noise3(q+sun*.58)),0.,1.);
 vec3 diff=mix(vec3(.43,.50,.58),vec3(1.,.93,.82),lum);
 diff+=vec3(.29,.14,.025)*pow(mu,6.)*(.35+lum);
 float absorb=1.-exp(-density*stepD*.021);
 fog+=trans*absorb*diff;
 trans*=1.-absorb;
 if(trans<.012)break;
 }}
 vec3 color=fog+trans*background;
 color+=vec3(.25,.13,.035)*pow(mu,38.)*(.34+.66*rise);
 gl_FragColor=vec4(color,1.);
}`;

export function createLambasingi(clock: { value: number }, mobile = false) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 1, 6000);
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
  });
  const values = new Uint8Array(64 ** 3);
  let seed = 574;
  for (let i = 0; i < values.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    values[i] = seed >>> 24;
  }
  const field = new T.Data3DTexture(values, 64, 64, 64);
  field.format = T.RedFormat;
  field.wrapS = field.wrapT = field.wrapR = T.RepeatWrapping;
  field.magFilter = field.minFilter = T.LinearFilter;
  field.needsUpdate = true;
  const uniforms = {
    field: { value: field },
    t: clock,
    rise: { value: 0 },
    sun: { value: new T.Vector3() },
    inverseProjection: { value: camera.projectionMatrixInverse },
    viewWorld: { value: camera.matrixWorld },
    origin: { value: camera.position },
    base: { value: target.texture },
    depth: { value: target.depthTexture },
  };
  const cols = mobile ? 260 : 470,
    rows = mobile ? 210 : 370;
  const grid = new T.PlaneGeometry(1, 1, cols, rows);
  const p = grid.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = ((i % (cols + 1)) * 470) / cols - 235,
      j = (Math.floor(i / (cols + 1)) * 370) / rows;
    const x =
      u * 3.5 + Math.sign(u) * Math.max(0, Math.abs(u) - 132) ** 2 * 0.23;
    const z = 430 - j * 3.8 - Math.max(0, j - 193) ** 2 * 0.09;
    p.setXYZ(i, x, elevation(x, z), z);
  }
  grid.computeVertexNormals();
  const hills = new T.Mesh(
    grid,
    new T.ShaderMaterial({
      uniforms: { field: uniforms.field, sun: uniforms.sun },
      side: T.DoubleSide,
      vertexShader:
        "varying vec3 wp,wn;void main(){wp=position;wn=-normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",
      fragmentShader: noiseCode + land,
    }),
  );
  scene.add(hills);
  const screen = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      defines: { STEPS: mobile ? 18 : 32 },
      fragmentShader: noiseCode + atmosphere,
    }),
  );
  screen.frustumCulled = false;
  const size = new T.Vector2();
  return {
    draw(renderer: T.WebGLRenderer, aspect: number, rise: number) {
      renderer.getDrawingBufferSize(size);
      const scale = Math.min(1, 1440 / size.x, 960 / size.y);
      target.setSize(Math.round(size.x * scale), Math.round(size.y * scale));
      uniforms.rise.value = rise;
      uniforms.sun.value
        .set(Math.min(0.39, aspect * 0.25), 0.063 + 0.123 * rise, -1)
        .normalize();
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      camera.position.set(85 - 104 * rise, 105 + 294 * rise, 365 - 488 * rise);
      camera.lookAt(
        camera.position.x + 72 * rise,
        camera.position.y + 35 - 132 * rise,
        camera.position.z - 1000,
      );
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(screen, camera);
    },
    dispose() {
      target.dispose();
      field.dispose();
      grid.dispose();
      hills.material.dispose();
      screen.geometry.dispose();
      screen.material.dispose();
    },
  };
}
