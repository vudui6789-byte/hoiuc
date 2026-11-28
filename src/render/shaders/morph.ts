export const morphVertexShader = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aSeed;
  attribute float aSize;
  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;

  void main() {
    float delay = aSeed * 0.22;
    float p = smoothstep(delay, min(1.0, delay + 0.74), uProgress);
    vec3 arc = vec3(
      sin(aSeed * 41.0 + uTime * 0.18),
      cos(aSeed * 29.0 + uTime * 0.14),
      sin(aSeed * 17.0)
    ) * sin(3.14159265 * p) * (2.0 + aSeed * 3.0);
    vec3 pos = mix(aFrom, aTo, p) + arc;
    vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = min(7.0, aSize * uPixelRatio * (120.0 / max(1.0, -viewPosition.z)));
    vAlpha = smoothstep(0.0, 0.08, uProgress) * (0.58 + p * 0.42);
  }
`

export const morphFragmentShader = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.08, d) * vAlpha;
    gl_FragColor = vec4(vec3(1.0, 0.87, 0.52), alpha);
  }
`
