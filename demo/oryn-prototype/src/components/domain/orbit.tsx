import { orbitPhase } from '@/lib/frame'

/**
 * Execution orbit (design spec section 3.5): 100-unit mark, centre (50,50), radii
 * 18/31/44, 1.5 unit rings, one 4 unit node on the middle ring. The node angle is a
 * pure function of `frame`. The arc colour exists only while `running`; on stop the
 * node turns neutral and stays at the frozen frame.
 */
export function Orbit({ frame, running, size = 48 }: { frame: number; running: boolean; size?: number }) {
  const angle = orbitPhase(frame) * 2 * Math.PI - Math.PI / 2
  const x = 50 + 31 * Math.cos(angle)
  const y = 50 + 31 * Math.sin(angle)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={running ? 'Running' : 'Stopped'}
      data-running={running ? 'true' : 'false'}
      className="shrink-0 text-trace"
    >
      {[18, 31, 44].map((r) => (
        <circle key={r} cx={50} cy={50} r={r} fill="none" stroke="currentColor" strokeWidth={1.5} />
      ))}
      <circle
        cx={x}
        cy={y}
        r={2}
        style={{ fill: running ? 'var(--arc-mark)' : 'var(--foreground)' }}
        data-orbit-node=""
      />
    </svg>
  )
}
