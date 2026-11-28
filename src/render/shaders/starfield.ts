export const starVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vGlow;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.76 + 0.24 * sin(uTime * (0.7 + aSeed) + aSeed * 23.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = min(8.0, aSize * uPixelRatio * (110.0 / max(1.0, -viewPosition.z)));
    vGlow = twinkle;
  }
`

export const starFragmentShader = /* glsl */ `
  varying float vGlow;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.04, d);
    vec3 champagne = vec3(1.0, 0.92, 0.72);
    gl_FragColor = vec4(champagne * (0.72 + core), core * vGlow);
  }
`
