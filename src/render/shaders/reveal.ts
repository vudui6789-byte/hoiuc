export const revealVertexShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uProgress;
  void main() {
    vUv = uv;
    float eased = uProgress * uProgress * (3.0 - 2.0 * uProgress);
    vec3 p = position;
    p.xy *= mix(0.08, 1.0, eased);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

export const revealFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uProgress;
  void main() {
    vec2 centered = vUv - 0.5;
    float radius = length(centered) * 1.35;
    float mask = 1.0 - smoothstep(uProgress - 0.05, uProgress + 0.08, radius);
    float edge = smoothstep(0.055, 0.0, abs(radius - uProgress));
    vec4 image = texture2D(uTexture, vUv);
    vec3 warmEdge = vec3(0.91, 0.78, 0.47) * edge * 1.4;
    gl_FragColor = vec4(image.rgb + warmEdge, image.a * mask * smoothstep(0.0, 0.18, uProgress));
  }
`
