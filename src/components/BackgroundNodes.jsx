import { useEffect, useMemo, useState } from 'react'

const TONES = {
  hairline: '#26406B',
  accent: '#5DA9FF',
  violet: '#9B8CFF',
  green: '#4ADE80',
  card: '#0F2547',
}

const DESKTOP = {
  viewBox: '0 0 1440 720',
  meet: false,
  hideLabels: false,
  farNodes: [
    { id: 'f1', x: 80, y: 90, r: 1.8 },
    { id: 'f2', x: 160, y: 70, r: 1.6 },
    { id: 'f3', x: 240, y: 130, r: 2 },
    { id: 'f4', x: 380, y: 60, r: 1.5 },
    { id: 'f5', x: 460, y: 110, r: 1.8 },
    { id: 'f6', x: 40, y: 220, r: 1.6 },
    { id: 'f7', x: 130, y: 280, r: 2 },
    { id: 'f8', x: 90, y: 360, r: 1.5 },
    { id: 'f9', x: 420, y: 340, r: 1.8 },
    { id: 'f10', x: 500, y: 400, r: 1.6 },
    { id: 'f11', x: 360, y: 620, r: 2 },
    { id: 'f12', x: 480, y: 660, r: 1.5 },
    { id: 'f13', x: 700, y: 40, r: 1.6 },
    { id: 'f14', x: 820, y: 30, r: 1.8 },
    { id: 'f15', x: 1020, y: 48, r: 1.5 },
    { id: 'f16', x: 1380, y: 80, r: 2 },
    { id: 'f17', x: 1400, y: 320, r: 1.6 },
    { id: 'f18', x: 1410, y: 640, r: 1.8 },
  ],
  farEdges: [
    ['f1', 'f2'],
    ['f2', 'f3'],
    ['f3', 'f5'],
    ['f1', 'f6'],
    ['f6', 'f7'],
    ['f7', 'f8'],
    ['f9', 'f10'],
    ['f11', 'f12'],
    ['f13', 'f14'],
    ['f14', 'f15'],
    ['f16', 'f17'],
    ['f17', 'f18'],
  ],
  nodes: [
    { id: 'l1', x: 118, y: 508, kind: 'dot', tone: 'hairline', r: 2.4, depth: 'far' },
    { id: 'l2', x: 214, y: 568, kind: 'sq', tone: 'hairline', r: 3, depth: 'far' },
    { id: 'l3', x: 328, y: 518, kind: 'dot', tone: 'hairline', r: 2.4, depth: 'far' },
    { id: 'l4', x: 196, y: 436, kind: 'dot', tone: 'accent', r: 3, depth: 'mid' },
    { id: 'i2', x: 548, y: 128, kind: 'dot', tone: 'hairline', r: 2.6, depth: 'mid' },
    { id: 'i4', x: 704, y: 118, kind: 'sq', tone: 'hairline', r: 3.5, depth: 'mid' },
    { id: 'i1', x: 628, y: 214, kind: 'badge', tone: 'accent', r: 8, hub: true, pulse: true, label: 'INTAKE', depth: 'near' },
    { id: 'i3', x: 528, y: 276, kind: 'dot', tone: 'hairline', r: 3, depth: 'mid' },
    { id: 'i5', x: 726, y: 286, kind: 'dot', tone: 'violet', r: 3.5, depth: 'near' },
    { id: 'r2', x: 824, y: 104, kind: 'dot', tone: 'hairline', r: 2.5, depth: 'mid' },
    { id: 'r3', x: 964, y: 108, kind: 'dot', tone: 'accent', r: 3.2, depth: 'near' },
    { id: 'r1', x: 892, y: 220, kind: 'badge', tone: 'violet', r: 8, hub: true, pulse: true, label: 'ROUTE', depth: 'near' },
    { id: 'r4', x: 824, y: 332, kind: 'dot', tone: 'hairline', r: 3, depth: 'mid' },
    { id: 'r5', x: 964, y: 340, kind: 'sq', tone: 'hairline', r: 3.8, depth: 'mid' },
    { id: 'r6', x: 918, y: 420, kind: 'dot', tone: 'green', r: 3.6, pulse: true, depth: 'near' },
    { id: 's2', x: 1232, y: 112, kind: 'dot', tone: 'green', r: 3.8, pulse: true, depth: 'near' },
    { id: 's3', x: 1324, y: 192, kind: 'dot', tone: 'hairline', r: 3, depth: 'mid' },
    { id: 's1', x: 1156, y: 212, kind: 'badge', tone: 'accent', r: 8, hub: true, pulse: true, label: 'SEND', depth: 'near' },
    { id: 's4', x: 1248, y: 296, kind: 'dot', tone: 'accent', r: 3.6, depth: 'near' },
    { id: 's5', x: 1352, y: 268, kind: 'sq', tone: 'hairline', r: 3.6, depth: 'mid' },
    { id: 's6', x: 1148, y: 344, kind: 'dot', tone: 'violet', r: 3.2, depth: 'mid' },
    { id: 'o1', x: 978, y: 500, kind: 'sq', tone: 'hairline', r: 3.6, depth: 'mid' },
    { id: 'o2', x: 1114, y: 516, kind: 'dot', tone: 'accent', r: 3.6, depth: 'near' },
    { id: 'o3', x: 1242, y: 536, kind: 'dot', tone: 'hairline', r: 3, depth: 'mid' },
    { id: 'o4', x: 1352, y: 482, kind: 'badge', tone: 'green', r: 7, hub: true, label: 'LOG', depth: 'near' },
    { id: 'o5', x: 1064, y: 598, kind: 'dot', tone: 'hairline', r: 2.5, depth: 'far' },
    { id: 'o6', x: 1214, y: 616, kind: 'dot', tone: 'violet', r: 3, depth: 'mid' },
    { id: 'o7', x: 1336, y: 586, kind: 'sq', tone: 'hairline', r: 3.5, depth: 'mid' },
  ],
  edges: [
    { from: 'l1', to: 'l4', kind: 'line' },
    { from: 'l4', to: 'l2', kind: 'line' },
    { from: 'l2', to: 'l3', kind: 'elbow' },
    { from: 'l4', to: 'i3', kind: 'elbow', dashed: true },
    { from: 'i2', to: 'i1', kind: 'elbow' },
    { from: 'i4', to: 'i1', kind: 'elbow' },
    { from: 'i3', to: 'i1', kind: 'elbow' },
    { from: 'i5', to: 'i1', kind: 'elbow' },
    { from: 'i1', to: 'r1', kind: 'elbow', lit: true },
    { from: 'r2', to: 'r1', kind: 'elbow' },
    { from: 'r3', to: 'r1', kind: 'elbow', lit: true },
    { from: 'r1', to: 'r4', kind: 'elbow' },
    { from: 'r1', to: 'r5', kind: 'elbow' },
    { from: 'r5', to: 'r6', kind: 'line', lit: true },
    { from: 'r1', to: 's1', kind: 'elbow', lit: true },
    { from: 'r6', to: 'o1', kind: 'elbow', dashed: true },
    { from: 's1', to: 's2', kind: 'elbow', lit: true },
    { from: 's1', to: 's3', kind: 'elbow' },
    { from: 's1', to: 's4', kind: 'elbow', lit: true },
    { from: 's4', to: 's5', kind: 'line' },
    { from: 's1', to: 's6', kind: 'line' },
    { from: 's6', to: 'o2', kind: 'elbow' },
    { from: 's4', to: 'o4', kind: 'elbow', lit: true },
    { from: 'o1', to: 'o2', kind: 'elbow' },
    { from: 'o2', to: 'o3', kind: 'elbow' },
    { from: 'o3', to: 'o4', kind: 'elbow' },
    { from: 'o2', to: 'o5', kind: 'line', dashed: true },
    { from: 'o3', to: 'o6', kind: 'line' },
    { from: 'o4', to: 'o7', kind: 'elbow' },
    { from: 'o6', to: 'o7', kind: 'line' },
  ],
}

function edgePath(from, to, kind) {
  if (kind === 'elbow') {
    const midX = Math.round((from.x + to.x) / 2)
    return `M ${from.x} ${from.y} H ${midX} V ${to.y} H ${to.x}`
  }
  return `M ${from.x} ${from.y} L ${to.x} ${to.y}`
}

function NodeMark({ node }) {
  const color = TONES[node.tone]
  const dim = node.tone === 'hairline' || node.depth === 'far'

  if (node.kind === 'badge') {
    const w = 54
    const h = 22
    return (
      <g>
        <rect
          x={node.x - w / 2}
          y={node.y - h / 2}
          width={w}
          height={h}
          rx="4"
          fill={TONES.card}
          fillOpacity="0.72"
          stroke={color}
          strokeOpacity="0.7"
          strokeWidth="1"
        />
        <circle cx={node.x - 16} cy={node.y} r="2.2" fill={color} />
        <text
          x={node.x + 4}
          y={node.y + 3.2}
          textAnchor="middle"
          fill={color}
          fillOpacity="0.92"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
          fontSize="8"
          letterSpacing="0.14em"
        >
          {node.label}
        </text>
      </g>
    )
  }

  if (node.kind === 'sq') {
    const r = node.r
    return (
      <rect
        x={node.x - r}
        y={node.y - r}
        width={r * 2}
        height={r * 2}
        rx="1.5"
        fill={color}
        fillOpacity={dim ? 0.55 : 0.95}
      />
    )
  }

  return (
    <circle
      cx={node.x}
      cy={node.y}
      r={node.r}
      fill={color}
      fillOpacity={dim ? 0.5 : 0.96}
    />
  )
}

function Graph({ graph }) {
  const nodeMap = useMemo(
    () => Object.fromEntries(graph.nodes.map((node) => [node.id, node])),
    [graph],
  )
  const farMap = useMemo(
    () => Object.fromEntries(graph.farNodes.map((node) => [node.id, node])),
    [graph],
  )

  return (
    <svg
      className="h-full w-full"
      viewBox={graph.viewBox}
      preserveAspectRatio={graph.meet ? 'xMidYMax meet' : 'xMidYMid slice'}
      fill="none"
    >
      <g className="hero-nodes-far">
        {graph.farEdges.map(([fromId, toId]) => {
          const from = farMap[fromId]
          const to = farMap[toId]
          if (!from || !to) return null
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#26406B"
              strokeOpacity="0.35"
              strokeWidth="0.75"
            />
          )
        })}
        {graph.farNodes.map((node) => (
          <circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="#26406B"
            fillOpacity="0.7"
          />
        ))}
      </g>

      <g className="hero-nodes-drift">
        {graph.edges.map((edge) => {
          const from = nodeMap[edge.from]
          const to = nodeMap[edge.to]
          if (!from || !to) return null
          const lit = edge.lit
          return (
            <path
              key={`${edge.from}-${edge.to}`}
              className={lit ? 'hero-edge-lit' : undefined}
              d={edgePath(from, to, edge.kind)}
              stroke={lit ? '#5DA9FF' : '#26406B'}
              strokeOpacity={edge.dashed ? 0.4 : lit ? 0.55 : 0.72}
              strokeWidth={lit ? 1.15 : 1}
              strokeDasharray={edge.dashed ? '5 7' : lit ? '3 10' : undefined}
            />
          )
        })}

        {graph.nodes.map((node) => {
          const color = TONES[node.tone]
          return (
            <g key={node.id}>
              {node.hub || node.pulse ? (
                <circle
                  className={node.pulse ? 'hero-node-pulse' : undefined}
                  cx={node.x}
                  cy={node.y}
                  r={node.kind === 'badge' ? 22 : node.r + 10}
                  fill={color}
                  fillOpacity="0.1"
                  stroke={color}
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
              ) : null}
              <NodeMark node={node} />
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function useDesktopGraph() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return desktop
}

export default function BackgroundNodes() {
  const desktop = useDesktopGraph()
  if (!desktop) return null

  return (
    <div
      className="hero-nodes hero-nodes-desktop pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <Graph graph={DESKTOP} />
    </div>
  )
}
