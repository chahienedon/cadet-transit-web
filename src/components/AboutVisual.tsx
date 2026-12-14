export default function AboutVisual({ badge }: { badge: string }) {
  return (
    <div className="relative mx-auto aspect-square max-w-md">
      <div className="absolute inset-0 rotate-6 rounded-[2rem] bg-brand-100" aria-hidden />
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-brand-gradient">
        {/* Stylised container stack */}
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
          <g opacity=".18" stroke="#fff" strokeWidth="1">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="400" />
            ))}
          </g>
          {[
            [60, 250, "#D83538"], [170, 250, "#0C4A6F"], [280, 250, "#A9D2E8"],
            [115, 190, "#2A86B5"], [225, 190, "#D83538"], [170, 130, "#0C4A6F"],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect width="100" height="56" rx="4" fill={c as string} stroke="#fff" strokeOpacity=".5" />
              {[16, 32, 48, 64, 80].map((lx) => (
                <line key={lx} x1={lx} y1="8" x2={lx} y2="48" stroke="#fff" strokeOpacity=".35" />
              ))}
            </g>
          ))}
          <rect x="30" y="306" width="340" height="14" rx="3" fill="#041E2E" opacity=".6" />
        </svg>
      </div>
      <div className="absolute -bottom-6 start-6 rounded-2xl bg-white px-6 py-5 shadow-xl">
        <p className="text-4xl font-extrabold text-accent-600" dir="ltr">30+</p>
        <p className="mt-1 text-sm font-semibold text-slate-600">{badge}</p>
      </div>
    </div>
  );
}
