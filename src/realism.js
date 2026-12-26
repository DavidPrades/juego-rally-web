// Lo que quita el aspecto de dibujo: sombras en los huecos entre piezas, tela con pliegues, desgaste y barro.
import * as THREE from 'three';

const CELL = .02, NX = 60, NY = 112, NZ = 140, OX = -.6, OY = -.06, OZ = -1.4;
const DIRS = Array.from({ length: 18 }, (_, i) => { const y = 1 - (i + .5) / 9, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
const ramp = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Calcula una sola vez, al cargar, cuánta luz ambiente llega a cada punto y cuánto se mancha.
// Rellena una rejilla con lo que ocupan las piezas y mira alrededor de cada vértice si hay algo cerca.
export function weather(targets, occluders, grime) {
  const grid = new Uint8Array(NX * NY * NZ), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], n = new THREE.Vector3(), nm = new THREE.Matrix3();
  const cell = (x, y, z) => { const i = (x - OX) / CELL | 0, j = (y - OY) / CELL | 0, k = (z - OZ) / CELL | 0; return i < 0 || j < 0 || k < 0 || i >= NX || j >= NY || k >= NZ ? -1 : (k * NY + j) * NX + i; };
  const each = (list, f) => { for (const g of list) { g.updateMatrixWorld(true); g.traverse(o => { if (o.isMesh) f(o); }); } };
  each(occluders, o => {
    const p = o.geometry.attributes.position, ix = o.geometry.index.array;
    for (let i = 0; i < ix.length; i += 3) {
      for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, ix[i + k]).applyMatrix4(o.matrixWorld);
      const s = Math.min(24, Math.ceil(Math.max(v[0].distanceTo(v[1]), v[1].distanceTo(v[2]), v[2].distanceTo(v[0])) / CELL) || 1);
      for (let a = 0; a <= s; a++) for (let b = 0; b <= s - a; b++) { const q = a / s, r = b / s, t = 1 - q - r, c = cell(v[0].x * t + v[1].x * q + v[2].x * r, v[0].y * t + v[1].y * q + v[2].y * r, v[0].z * t + v[1].z * q + v[2].z * r); if (c >= 0) grid[c] = 1; }
    }
  });
  each(targets, o => {
    const p = o.geometry.attributes.position, N = o.geometry.attributes.normal, out = new Float32Array(p.count * 2), q = v[0]; nm.getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < p.count; i++) {
      q.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
      let sum = 0, all = 0;
      for (const [x, y, z] of DIRS) {
        const d = x * n.x + y * n.y + z * n.z; if (d < .2) continue; all += d;
        for (let k = 1; k < 9; k++) { const t = k * CELL * 1.1, c = cell(q.x + n.x * .03 + x * t, q.y + n.y * .03 + y * t, q.z + n.z * .03 + z * t); if (c >= 0 && grid[c]) { sum += d * (1 - (k - 1) / 9); break; } }
      }
      out[i * 2] = 1 - .68 * Math.min(1, sum / all * 1.1); out[i * 2 + 1] = grime(q, n);
    }
    o.geometry.setAttribute('wear', new THREE.BufferAttribute(out, 2));
  });
}
export const bikeGrime = (p, n) => Math.min(1, (1 - ramp(.2, 1.08, p.y)) * .95 + Math.max(0, -n.y) * .2);
export const riderGrime = (p, n) => Math.min(1, (1 - ramp(.45, 1.15, p.y)) * .9 + Math.max(0, -n.z) * .16 + .06);

const NOISE = `
varying vec3 vObj; varying vec2 vWear; uniform float uMud, uLight; uniform vec3 uDirt;
float h3(vec3 p){ p = fract(p * .3183099 + vec3(.71, .113, .419)); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
#ifdef CLOTH
uniform mat3 normalMatrix;
float fold(vec3 p){ float w = n3(p * vec3(7., 5., 7.)) * 2.2; return 1. - abs(2. * n3(vec3(p.x * 7. + w, p.y * 11. + w, p.z * 7.)) - 1.) + .35 * n3(p * 34.); }
#endif
float gMud;
`;
// Añade a un material normal de Three.js los efectos de arriba
export function weathered(mat, uniforms, cloth) {
  if (cloth) mat.defines.CLOTH = '';
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 wear; varying vec3 vObj; varying vec2 vWear;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vWear = wear;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float spots = n3(vObj * 17.) * .3 + n3(vObj * 71.) * .35 + n3(vObj * 190.) * .35;
        gMud = max(smoothstep(.62, .8, vWear.y * uMud * .75 + spots * .55), vWear.y * uMud * .3);
        diffuseColor.rgb = mix(diffuseColor.rgb * (.9 + .2 * spots), uDirt * (.65 + .6 * spots), gMud) * vWear.x;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(clamp(roughnessFactor + (spots - .5) * .22, .05, 1.), .96, gMud);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1. - gMud;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        #ifdef CLOTH
        { float e = .012, h = fold(vObj); vec3 g = vec3(fold(vObj + vec3(e,0,0)), fold(vObj + vec3(0,e,0)), fold(vObj + vec3(0,0,e))) - h; normal = normalize(normal - normalMatrix * g * 1.1); }
        #endif`)
      // El paisaje se refleja, pero la luz ambiente ya la pone la escena: así los colores no se lavan
      .replace('#include <lights_fragment_maps>', 'vec3 sceneLight = irradiance;\n#include <lights_fragment_maps>\nirradiance = mix(sceneLight, irradiance, .35) * uLight; radiance *= vWear.x * vWear.x;');
  };
  return mat;
}
