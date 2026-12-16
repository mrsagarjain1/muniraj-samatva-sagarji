import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface SubpageHeaderProps {
  eyebrow: string;
  title: string;
  hindi?: string;
  lead: string;
  stats?: Array<{ value: string; label: string }>;
}

export function SubpageHeader({
  eyebrow,
  title,
  hindi,
  lead,
  stats,
}: SubpageHeaderProps) {
  return (
    <section className="paper-grid border-b border-rule/70 px-[var(--page-gutter)] pb-14 pt-28 text-text sm:pb-18 sm:pt-32">
      <div className="mx-auto max-w-[110rem]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-saffron pointer-coarse:min-h-11"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Sanctuary
        </Link>

        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-saffron">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-saffron" />
              {eyebrow}
            </p>
            <h1 className="display mt-3 text-[clamp(2.4rem,6vw,5.75rem)] leading-[0.96] tracking-[-0.04em] text-text">
              <span className="mask-line">
                <span className="mask-inner">{title}</span>
              </span>
            </h1>
            {hindi && (
              <p className="dev-serif mt-3 text-lg text-saffron sm:text-2xl">
                {hindi}
              </p>
            )}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {lead}
            </p>
          </div>

          {stats && stats.length > 0 && (
            <dl className="flex flex-wrap gap-6 border-t border-text/15 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {stats.map((st) => (
                <div key={st.label}>
                  <dd className="display text-3xl tracking-[-0.04em] text-text tabular-nums">
                    {st.value}
                  </dd>
                  <dt className="mt-0.5 font-mono text-[0.66rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
                    {st.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
