const marks = {
  greenai: (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#F4F7F8" />
      <rect x="48" y="220" width="70" height="120" rx="8" fill="#4385A5" opacity="0.35" />
      <rect x="138" y="160" width="70" height="180" rx="8" fill="#4385A5" opacity="0.55" />
      <rect x="228" y="110" width="70" height="230" rx="8" fill="#26343A" opacity="0.8" />
      <path d="M360 250c40-90 90-120 150-110 20 40-10 90-70 120-40 20-90 16-80-10z" fill="#4385A5" opacity="0.85" />
      <path d="M430 150c18 28 8 62-22 78" fill="none" stroke="#26343A" strokeWidth="6" />
    </svg>
  ),
  daywise: (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="400" fill="#F4F7F8" />
      <rect x="70" y="56" width="500" height="288" rx="18" fill="#FFFFFF" stroke="#DADDE0" />
      <rect x="70" y="56" width="500" height="54" rx="18" fill="#26343A" />
      <rect x="70" y="92" width="500" height="18" fill="#26343A" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={110 + col * 112}
            y={140 + row * 46}
            width="88"
            height="30"
            rx="6"
            fill={col === 1 && row < 3 ? "#4385A5" : "#EEF4F7"}
          />
        )),
      )}
    </svg>
  ),
};

export default function ProjectMark({ slug }) {
  if (marks[slug]) return marks[slug];

  return (
    <div className="flex h-full w-full items-center justify-center bg-soft px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
        Visual pending verification
      </p>
    </div>
  );
}
