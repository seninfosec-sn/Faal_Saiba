/* Security-printing geometry: hypotrochoid rosettes and interlaced
   wave bands, computed once as SVG paths (no images, no noise). */

function hypotrochoid(R: number, r: number, d: number, cx: number, cy: number, rot = 0, steps = 1400) {
  // Closes after r / gcd(R, r) revolutions for integer R, r
  const g = gcd(R, r)
  const turns = r / g
  const k = (R - r) / r
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns
    const x = (R - r) * Math.cos(t) + d * Math.cos(k * t)
    const y = (R - r) * Math.sin(t) - d * Math.sin(k * t)
    const xr = x * Math.cos(rot) - y * Math.sin(rot) + cx
    const yr = x * Math.sin(rot) + y * Math.cos(rot) + cy
    pts.push(`${xr.toFixed(1)} ${yr.toFixed(1)}`)
  }
  return 'M' + pts.join('L') + 'Z'
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}

interface RosetteProps {
  size?: number
  color?: string
  opacity?: number
  className?: string
  layers?: Array<{ R: number; r: number; d: number; rot?: number; w?: number }>
}

const DEFAULT_LAYERS = [
  { R: 150, r: 46, d: 92, w: 0.6 },
  { R: 150, r: 46, d: 92, rot: Math.PI / 46, w: 0.6 },
  { R: 120, r: 35, d: 64, w: 0.5 },
  { R: 96, r: 29, d: 40, rot: 0.2, w: 0.45 },
]

export function Rosette({ size = 320, color = 'currentColor', opacity = 1, className, layers = DEFAULT_LAYERS }: RosetteProps) {
  const c = 200
  return (
    <svg viewBox="0 0 400 400" width={size} height={size} className={className} aria-hidden focusable="false" style={{ opacity }}>
      {layers.map((l, i) => (
        <path key={i} d={hypotrochoid(l.R, l.r, l.d, c, c, l.rot ?? 0)} fill="none" stroke={color} strokeWidth={l.w ?? 0.5} />
      ))}
    </svg>
  )
}

/* Small seal used beside credentials */
export function Seal({ size = 40, color = 'currentColor', className }: { size?: number; color?: string; className?: string }) {
  return (
    <Rosette
      size={size}
      color={color}
      className={className}
      layers={[
        { R: 180, r: 36, d: 70, w: 5 },
        { R: 100, r: 25, d: 50, rot: 0.3, w: 4 },
      ]}
    />
  )
}

/* Interlaced sine band — the border pattern of banknotes and visas */
export function WaveBand({ height = 60, lines = 14, color = 'currentColor', opacity = 1, className }: {
  height?: number; lines?: number; color?: string; opacity?: number; className?: string
}) {
  const W = 1200
  const paths: string[] = []
  for (let j = 0; j < lines; j++) {
    const phase = (j / lines) * Math.PI * 2
    const amp = height * 0.32
    const pts: string[] = []
    for (let x = 0; x <= W; x += 6) {
      const y = height / 2 + amp * Math.sin((x / W) * Math.PI * 18 + phase) * Math.cos((x / W) * Math.PI * 3 + phase / 2)
      pts.push(`${x} ${y.toFixed(1)}`)
    }
    paths.push('M' + pts.join('L'))
  }
  return (
    <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className={className} aria-hidden focusable="false" style={{ opacity, width: '100%', height }}>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={color} strokeWidth={0.6} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
