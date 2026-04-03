import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'

export default function FramerGradient() {
  return (
    <ShaderGradientCanvas
      style={{ position: 'absolute', inset: 0, width: '100vw', height: '100vh', }}
      pixelDensity={1.5}
      fov={45}
    >
      <ShaderGradient cDistance={32} cPolarAngle={125} controls={false} />
    </ShaderGradientCanvas>
  )
}