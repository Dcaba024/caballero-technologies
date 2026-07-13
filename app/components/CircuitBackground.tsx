const traces = [
  'M0,120 H180 L220,160 H420 L460,120 H700',
  'M0,320 H120 L160,280 H360 L400,320 H620 L660,360 H900',
  'M900,80 H720 L680,120 H520',
  'M0,520 H260 L300,480 H540 L580,520 H820',
  'M900,460 H760 L720,420 H540',
];

const nodes = [
  { cx: 180, cy: 120 },
  { cx: 420, cy: 120 },
  { cx: 160, cy: 280 },
  { cx: 400, cy: 320 },
  { cx: 660, cy: 360 },
  { cx: 720, cy: 120 },
  { cx: 300, cy: 480 },
  { cx: 580, cy: 520 },
  { cx: 720, cy: 420 },
];

export default function CircuitBackground() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.16]"
      viewBox="0 0 900 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#7dd3fc" strokeWidth="1">
        {traces.map((d, i) => (
          <path key={d} d={d} className="circuit-line animate-dash-flow" style={{ animationDelay: `${i * 0.6}s` }} />
        ))}
      </g>
      <g fill="#7dd3fc">
        {nodes.map((node, i) => (
          <circle key={`${node.cx}-${node.cy}`} cx={node.cx} cy={node.cy} r="3" className="animate-pulse-glow" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
      </g>
    </svg>
  );
}
