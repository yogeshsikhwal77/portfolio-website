import { Canvas } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { Component } from 'react'
import type { ReactNode } from 'react'

function supportsWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!context
  } catch {
    return false
  }
}

const webglAvailable = supportsWebGL()

class ChalkFallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function ChalkBurst() {
  if (!webglAvailable) return null

  return (
    <span className="chalk-webgl">
      <ChalkFallback>
        <Canvas fallback={null} orthographic camera={{ position: [0, 0, 5], zoom: 60 }} dpr={1}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
          <Sparkles count={20} size={3.1} scale={[2.5, 1.9, 1.2]} speed={1.4} noise={1.5} opacity={0.8} color="#fff0df" />
        </Canvas>
      </ChalkFallback>
    </span>
  )
}
