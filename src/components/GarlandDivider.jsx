export default function GarlandDivider() {
  return (
    <svg className="garland" viewBox="0 0 1200 34" preserveAspectRatio="none" aria-hidden="true">
      <polyline points="0,4 1200,4" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
      <g fill="var(--marigold)">
        <polygon points="40,4 60,4 50,26" />
        <polygon points="120,4 140,4 130,26" />
        <polygon points="200,4 220,4 210,26" />
        <polygon points="280,4 300,4 290,26" />
      </g>
      <g fill="var(--sage)">
        <polygon points="80,4 100,4 90,26" />
        <polygon points="160,4 180,4 170,26" />
        <polygon points="240,4 260,4 250,26" />
      </g>
    </svg>
  );
}
 