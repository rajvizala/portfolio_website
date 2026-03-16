"use client";

interface MarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
}

export default function Marquee({
  items,
  speed = 40,
  reverse = false,
}: MarqueeProps) {
  const separator = (
    <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-[var(--green)] opacity-60 sm:mx-8" />
  );

  const row = items.map((item, i) => (
    <span key={i} className="flex items-center">
      <span className="whitespace-nowrap font-mono text-xs font-medium tracking-widest text-[var(--gray-500)] sm:text-sm">
        {item}
      </span>
      {separator}
    </span>
  ));

  return (
    <div className="overflow-hidden">
      <div
        className={`flex animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={
          { "--marquee-duration": `${speed}s` } as React.CSSProperties
        }
      >
        <div className="flex shrink-0 items-center">{row}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {row}
        </div>
      </div>
    </div>
  );
}
