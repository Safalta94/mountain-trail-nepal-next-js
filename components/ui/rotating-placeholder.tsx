interface RotatingPlaceholderProps {
  items: string[];
  /** Seconds each phrase owns. Landbook uses 9. */
  interval?: number;
  className?: string;
}

export function RotatingPlaceholder({
  items,
  interval = 9,
  className = "",
}: RotatingPlaceholderProps) {
  const n = items.length;
  if (!n) return null;

  // Landbook's keyframes (3% / 22% / 25% of a 4-slot cycle),
  // rescaled so they work for any number of phrases.
  const slot = 100 / n;
  const fadeInEnd = (slot * 0.12).toFixed(3);
  const holdEnd = (slot * 0.88).toFixed(3);
  const name = `search-placeholder-fade-${n}`;

  const keyframes = `@keyframes ${name}{0%{opacity:0}${fadeInEnd}%,${holdEnd}%{opacity:1}${slot.toFixed(3)}%,100%{opacity:0}}`;

  return (
    <>
      <style>{keyframes}</style>
     <span
        aria-hidden="true"
        className={`search-rotator pointer-events-none absolute top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap text-left leading-[1.2] transition-opacity duration-200 ${className}`}
    >
        {items.map((text, i) => (
          <span
            key={text + i}
            className="search-rotator__item"
            style={{
              animation:
                n > 1
                  ? `${name} ${n * interval}s ease ${i * interval}s infinite`
                  : undefined,
              opacity: n > 1 ? undefined : 1,
            }}
          >
            {text}
          </span>
        ))}
      </span>
    </>
  );
}