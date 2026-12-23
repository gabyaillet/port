// Morceaux de shaders partagés : bruit lu dans une petite texture, ciel, tons de sortie.
export const NOISE = /* glsl */`
uniform sampler2D uNoise;
// bruit lissé : une seule lecture de texture au lieu de quatre hachages
float vn(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return texture2D(uNoise, (i + f + 0.5) / 256.0).r; }
`;

// le ciel, calculé pour une direction : même formule à l'écran, dans les nuages et dans les reflets du logo
export const SKY = /* glsl */`
uniform vec3 uTop, uMid, uHor, uGlow, uSun; uniform float uSet, uSpace;
vec3 skyBase(vec3 d){
  float y = d.y;
  vec3 c = mix(uHor, uMid, smoothstep(-0.03, 0.34, y));
  c = mix(c, uTop, smoothstep(0.18, 0.85, y));
  // l'horizon s'embrase du côté du soleil, reste plus rose à l'opposé
  float side = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(uSun.xz + 1e-5));
  c = mix(c, uGlow, exp(-max(y, 0.0) * mix(16.0, 5.5, uSet)) * mix(0.35, 0.2 + 0.7 * side * side, uSet));
  return c;
}
vec3 spaceSky(vec3 d){
  vec3 sp = mix(vec3(0.004, 0.006, 0.020), vec3(0.010, 0.008, 0.030), smoothstep(-0.2, 0.6, d.y));
  sp += vec3(0.07, 0.13, 0.42) * exp(-abs(d.y + 0.06) * 9.0) * 0.6 + vec3(0.30, 0.12, 0.34) * exp(-abs(d.y + 0.03) * 30.0) * 0.28;
  return sp;
}
vec3 sky(vec3 d){
  vec3 c = skyBase(d);
  float s = max(dot(d, uSun), 0.0);
  vec3 sc = mix(vec3(1.0, 0.95, 0.85), vec3(1.0, 0.62, 0.34), uSet);
  c += sc * (pow(s, mix(700.0, 420.0, uSet)) * 3.0 + pow(s, mix(18.0, 7.0, uSet)) * mix(0.16, 0.42, uSet)) * (1.0 - uSpace);
  c = mix(c, c * 0.45 + vec3(0.16, 0.08, 0.24), smoothstep(0.0, 0.45, uSpace));
  return mix(c, spaceSky(d), smoothstep(0.25, 1.0, uSpace));
}
`;

// sortie écran : courbe « neutre » (Khronos PBR Neutral), les couleurs de la charte et des projets restent justes
export const TONE = /* glsl */`
vec3 tone(vec3 c){
  const float S = 0.8 - 0.04, K = 0.15;
  float x = min(c.r, min(c.g, c.b)), o = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= o; float p = max(c.r, max(c.g, c.b));
  if (p < S) return c;
  float d = 1.0 - S, n = 1.0 - d * d / (p + d - S);
  c *= n / p; float g = 1.0 - 1.0 / (K * (p - n) + 1.0);
  return mix(c, vec3(n), g);
}
vec3 toSRGB(vec3 c){ c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
`;

export const FULL_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
