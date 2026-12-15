import { BackSide, Color, Mesh, ShaderMaterial, SphereGeometry, UniformsLib, UniformsUtils, Vector3 } from 'three';
function crearCielo(a, e) {
  let t = new ShaderMaterial({
    uniforms: UniformsUtils.merge([
      UniformsLib.fog,
      {
        uCenit: {
          value: new Color(),
        },
        uSol: {
          value: new Vector3(),
        },
        uGris: {
          value: 0,
        },
      },
    ]),
    side: BackSide,
    depthWrite: false,
    fog: true,
    toneMapped: false,
    vertexShader: `varying vec3 vDir;
void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform vec3 uCenit, uSol; uniform float uGris; varying vec3 vDir;
#ifdef USE_FOG
uniform vec3 fogColor;
#endif
void main() {
  vec3 d = normalize(vDir); float h = max(d.y, 0.), s = max(dot(d, uSol), 0.);
  vec3 c = uCenit + (1. - uGris) * vec3(1., .95, .82) * (pow(s, 1500.) * 8. + pow(s, 24.) * .22);   // disco y halo del sol
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
  #ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, pow(1. - h, 4.));
  #endif
}`,
  });
  t.uniforms.uSol.value.copy(a);
  t.uniforms.uCenit.value.copy(e);
  let n = new Mesh(new SphereGeometry(1, 32, 16), t);
  n.frustumCulled = false;
  n.renderOrder = -1;
  n.matrixAutoUpdate = false;
  let i = e.clone();
  let o = new Color();
  return {
    malla: n,
    cada(r, s, l) {
      n.position.copy(r.position);
      n.scale.setScalar(5000);
      n.updateMatrix();
      t.uniforms.uGris.value = s;
      t.uniforms.uCenit.value.copy(o.copy(i).lerp(l, s));
    },
  };
}
export { crearCielo };
