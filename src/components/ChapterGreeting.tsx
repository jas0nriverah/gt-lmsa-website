export function ChapterFlower({ size = 36 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 text-gt-navy" aria-hidden="true">
      {["#b64533", "#17786d", "#e9a62b", "#79446a"].map((color, index) => (
        <g key={color} fill={color} transform={`rotate(${index * 45} 20 20)`}>
          <ellipse cx="20" cy="7.5" rx="3.5" ry="6.5" />
          <ellipse cx="20" cy="32.5" rx="3.5" ry="6.5" />
        </g>
      ))}
      <circle cx="20" cy="20" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function ChapterGreeting({ children }: { children: string }) {
  return (
    <p lang="es" className="mb-3 flex items-center gap-2.5 font-serif text-2xl italic leading-tight text-[#a03c2c] sm:text-3xl">
      <ChapterFlower size={30} />
      {children}
    </p>
  );
}
