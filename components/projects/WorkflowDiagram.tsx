const COLORS = ["bg-white", "bg-lime", "bg-lavender", "bg-peach", "bg-yellow", "bg-lavenderSoft"];

export default function WorkflowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="p-6 rounded-3xl bg-paper border-2 border-ink shadow-hard overflow-x-auto">
      <div className="flex items-center gap-0 w-max min-w-full">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center">
            <div
              className={`${COLORS[i % COLORS.length]} border-2 border-ink rounded-2xl px-4 py-3 text-sm font-semibold text-ink text-center w-[180px] shrink-0`}
            >
              {step}
            </div>
            {i < steps.length - 1 && (
              <svg width="64" height="40" viewBox="0 0 64 40" className="mx-1 shrink-0" aria-hidden="true">
                <path d="M4 20H54" stroke="#101014" strokeWidth="4" fill="none" />
                <path d="M50 11L63 20L50 29Z" fill="#101014" />
                <circle
                  cx="10"
                  cy="20"
                  r="6"
                  fill="#3552F2"
                  className="animate-travel"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
