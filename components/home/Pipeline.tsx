const STEPS = [
  { label: "ingest", x: 20, fill: "#FFFFFF" },
  { label: "validate", x: 230, fill: "#C8F560" },
  { label: "train", x: 440, fill: "#BFC8FF" },
  { label: "compress", x: 650, fill: "#FFC9A8" },
  { label: "deploy", x: 860, fill: "#FFC53D" },
];

const BOX_W = 160;
const BOX_H = 60;
const BOX_Y = 32;

export default function Pipeline() {
  return (
    <section aria-label="How I build" className="max-w-[1120px] mx-auto px-6 py-20">
      <h2 className="m-0 mb-7 font-display font-extrabold text-4xl sm:text-5xl">How I build</h2>
      <div className="p-7 rounded-3xl bg-white border-2 border-ink shadow-hard overflow-x-auto">
        <svg
          viewBox="0 0 1040 124"
          role="img"
          aria-label="Pipeline: ingest, validate, train, compress, deploy"
          className="block w-full font-display"
          style={{ minWidth: 720 }}
        >
          {STEPS.slice(0, -1).map((step, i) => {
            const startX = step.x + BOX_W;
            const endX = STEPS[i + 1].x;
            const midY = BOX_Y + BOX_H / 2;
            return (
              <g key={step.label}>
                <path d={`M${startX + 2} ${midY}H${endX - 2}`} stroke="#101014" strokeWidth="4" fill="none" />
                <path
                  d={`M${endX - 4} ${midY - 9}L${endX + 9} ${midY}L${endX - 4} ${midY + 9}Z`}
                  fill="#101014"
                />
                <circle
                  cx={startX + 8}
                  cy={midY}
                  r="6"
                  fill="#3552F2"
                  className="animate-travel"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              </g>
            );
          })}
          <g stroke="#101014" strokeWidth="2">
            {STEPS.map((step) => (
              <rect
                key={step.label}
                x={step.x}
                y={BOX_Y}
                width={BOX_W}
                height={BOX_H}
                rx="14"
                fill={step.fill}
              />
            ))}
          </g>
          <g fill="#101014" fontSize="18" fontWeight="600" textAnchor="middle">
            {STEPS.map((step) => (
              <text key={step.label} x={step.x + BOX_W / 2} y={BOX_Y + BOX_H / 2 + 6}>
                {step.label}
              </text>
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}
