interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lead?: string;
  hindi?: string;
  count?: number;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  hindi,
  count,
  tone = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <header className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p
        className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] ${
          isDark ? "text-gold" : "text-saffron"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${isDark ? "bg-gold" : "bg-saffron"}`}
        />
        {eyebrow}
        {typeof count === "number" && (
          <span className={isDark ? "text-[#a49f96]" : "text-muted"}>
            · {String(count).padStart(2, "0")}
          </span>
        )}
      </p>

      <h2
        className={`display mt-3 text-[clamp(2.4rem,5.4vw,5.4rem)] leading-[0.98] tracking-[-0.04em] ${
          isDark ? "text-paper" : "text-text"
        }`}
      >
        {title}
      </h2>

      {hindi && (
        <p
          className={`dev-serif mt-2.5 text-lg sm:text-xl ${
            isDark ? "text-gold/90" : "text-saffron/90"
          }`}
        >
          {hindi}
        </p>
      )}

      {lead && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-[#b6b1a8]" : "text-body"
          }`}
        >
          {lead}
        </p>
      )}
    </header>
  );
}
