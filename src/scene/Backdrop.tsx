import { BackSide, Color } from 'three'

const vertex = /* glsl */ `
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragment = /* glsl */ `
  varying vec3 vPosition;
  void main() {
    float horizon = smoothstep(-120.0, 120.0, vPosition.y);
    float nebula = pow(max(0.0, 1.0 - abs(vPosition.x + 70.0) / 220.0), 3.0);
    vec3 low = vec3(0.008, 0.018, 0.052);
    vec3 high = vec3(0.035, 0.070, 0.140);
    vec3 color = mix(low, high, horizon * 0.5) + vec3(0.045, 0.025, 0.065) * nebula;
    gl_FragColor = vec4(color, 1.0);
  }
`

export function Backdrop() {
  return (
    <>
      <color attach="background" args={[new Color('#050914')]} />
      <fog attach="fog" args={['#050914', 150, 315]} />
      <mesh scale={350}>
        <sphereGeometry args={[1, 32, 20]} />
        <shaderMaterial vertexShader={vertex} fragmentShader={fragment} side={BackSide} depthWrite={false} />
      </mesh>
    </>
  )
}
