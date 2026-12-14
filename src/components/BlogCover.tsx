import type { Post } from "@/content/blog";

/** Brand-coloured illustration used as the article cover (no external images). */
export default function BlogCover({ cover, className = "" }: { cover: Post["cover"]; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-brand-950 ${className}`} aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#19688F_0%,_transparent_65%)]" />
      <svg viewBox="0 0 400 225" className="relative h-full w-full" preserveAspectRatio="xMidYMid slice">
        <g opacity="0.08" stroke="#fff">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="225" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} />
          ))}
        </g>
        {cover === "containers" && (
          <g>
            {[
              [70, 130, "#D83538"],
              [150, 130, "#2A86B5"],
              [230, 130, "#19688F"],
              [110, 88, "#19688F"],
              [190, 88, "#D83538"],
              [150, 46, "#2A86B5"],
            ].map(([x, y, c], i) => (
              <g key={i}>
                <rect x={x as number} y={y as number} width="76" height="38" rx="3" fill={c as string} />
                {[1, 2, 3, 4, 5, 6].map((k) => (
                  <line key={k} x1={(x as number) + k * 11} y1={(y as number) + 5} x2={(x as number) + k * 11} y2={(y as number) + 33} stroke="#041E2E" strokeOpacity="0.35" strokeWidth="2" />
                ))}
              </g>
            ))}
            <rect x="40" y="170" width="300" height="8" rx="4" fill="#fff" fillOpacity="0.2" />
            <circle cx="330" cy="60" r="26" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" />
            <path d="M330 44 v18 l10 8" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}
        {cover === "route" && (
          <g>
            <path d="M40 170 C 120 60, 260 200, 360 60" fill="none" stroke="#2A86B5" strokeWidth="3" strokeDasharray="8 10" className="animate-dash" />
            <circle cx="40" cy="170" r="10" fill="#2A86B5" />
            <circle cx="360" cy="60" r="10" fill="#D83538" />
            {["EXW", "FCA", "FOB", "CIF", "DAP", "DDP"].map((c, i) => (
              <g key={c} transform={`translate(${52 + i * 52} ${i % 2 ? 190 : 28})`}>
                <rect width="44" height="22" rx="11" fill="#fff" fillOpacity={c === "FCA" ? 0.95 : 0.15} />
                <text x="22" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill={c === "FCA" ? "#0C4A6F" : "#fff"} fontFamily="sans-serif">{c}</text>
              </g>
            ))}
          </g>
        )}
        {cover === "documents" && (
          <g>
            <rect x="120" y="40" width="130" height="160" rx="8" fill="#fff" fillOpacity="0.12" transform="rotate(-8 185 120)" />
            <rect x="140" y="30" width="130" height="160" rx="8" fill="#fff" />
            <rect x="140" y="30" width="130" height="30" rx="8" fill="#19688F" />
            <text x="205" y="51" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="sans-serif">EUR.1</text>
            {[75, 92, 109, 126, 143].map((y, i) => (
              <rect key={y} x="156" y={y} width={i % 2 ? 70 : 98} height="7" rx="3.5" fill="#0C4A6F" fillOpacity="0.18" />
            ))}
            <circle cx="236" cy="166" r="17" fill="none" stroke="#D83538" strokeWidth="3" />
            <path d="M228 166 l6 6 l10 -12" stroke="#D83538" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="300" y="120" fontSize="13" fontWeight="700" fill="#fff" fillOpacity="0.8" fontFamily="sans-serif">GZALE</text>
            <text x="60" y="100" fontSize="13" fontWeight="700" fill="#fff" fillOpacity="0.8" fontFamily="sans-serif">DZ–UE</text>
          </g>
        )}
      </svg>
    </div>
  );
}
