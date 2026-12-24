import * as T from "three";

// Keep transitions and the route overlay on the GPU without a second live landscape.
export function frame(renderer: T.WebGLRenderer) {
  const image = new T.FramebufferTexture(1, 1);
  const material = new T.ShaderMaterial({
    uniforms: { image: { value: image }, alpha: { value: 1 } },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader:
      "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:
      "varying vec2 v;uniform sampler2D image;uniform float alpha;void main(){gl_FragColor=vec4(texture2D(image,v).rgb,alpha);}",
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const camera = new T.Camera();
  return {
    capture() {
      const { width, height } = renderer.domElement;
      if (image.image.width !== width || image.image.height !== height) {
        image.dispose();
        image.image.width = width;
        image.image.height = height;
        image.needsUpdate = true;
      }
      renderer.copyFramebufferToTexture(image);
    },
    show(alpha = 1) {
      material.uniforms.alpha.value = alpha;
      const clear = renderer.autoClear;
      renderer.autoClear = false;
      renderer.render(quad, camera);
      renderer.autoClear = clear;
    },
    dispose() {
      image.dispose();
      material.dispose();
      quad.geometry.dispose();
    },
  };
}
