import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";

const displayItems = [
  "Full Stack",
  "MERN",
  "IoT",
  "UI/UX",
  "CMS",
  "Next.js",
  "TypeScript",
];

const monoItems = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Arduino",
  "Figma",
  "Tailwind",
  "Framer",
  "Git",
  "ESP32",
];

export function Ticker({ compact = false }: { compact?: boolean }) {
  const displayRow = (
    <>
      {displayItems.map((item, i) => (
        <span
          key={item}
          className={`ticker-item ${i % 2 === 1 ? "is-outline" : ""}`}
        >
          {item}
          <i aria-hidden="true">✦</i>
        </span>
      ))}
    </>
  );

  const monoRow = (
    <>
      {monoItems.map((item) => (
        <span key={item} className="ticker-mono-item">
          {item}
          <i aria-hidden="true">·</i>
        </span>
      ))}
    </>
  );

  return (
    <div className={`ticker-band ${compact ? "ticker-band--compact" : ""}`}>
      <div className="ticker-tilt">
        <ScrollVelocity
          rows={[
            {
              content: displayRow,
              baseVelocity: 34,
              className: "ticker-display",
              copies: 4,
            },
            {
              content: monoRow,
              baseVelocity: -18,
              className: "ticker-mono",
              copies: 4,
            },
          ]}
        />
      </div>
      <ul className="sr-only">
        {displayItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
