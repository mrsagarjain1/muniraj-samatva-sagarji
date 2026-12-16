import { ArrowUpRight } from "lucide-react";
import { media } from "../../lib/archive-data";
import { connect } from "../../lib/content";
import { ScrollReveal } from "../ScrollReveal";
import { SectionHeading } from "../SectionHeading";
import { SocialIcon, type SocialName } from "../SocialIcon";
import { TabButton } from "../TabButton";

const primaryKeycaps: { name: SocialName; label: string; href: string }[] = [
  {
    name: "YouTube",
    label: "Wonderful Jainism YouTube",
    href: "https://www.youtube.com/@wonderful_jainism",
  },
  {
    name: "Instagram",
    label: "@wonderful_jainism",
    href: "https://www.instagram.com/wonderful_jainism/",
  },
  {
    name: "WhatsApp",
    label: "WhatsApp Community",
    href: "https://chat.whatsapp.com/BlTDSEoqpXTLgh6G8cXsGI",
  },
  {
    name: "Facebook",
    label: "Facebook Page",
    href: "https://www.facebook.com/wonderfull.jainism#",
  },
  {
    name: "Threads",
    label: "Threads",
    href: "https://www.threads.com/@wonderful_jainism",
  },
  {
    name: "Phone",
    label: "Call Helpdesk",
    href: connect.adityaContact.href,
  },
];

export default function ConnectSection() {
  return (
    <section
      id={connect.id}
      className="bg-paper-grey px-[var(--page-gutter)] py-20 text-text sm:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <ScrollReveal>
              <SectionHeading
                eyebrow={connect.eyebrow}
                title={connect.title}
                lead={connect.lead}
              />
            </ScrollReveal>

            <ScrollReveal delay={0.05} className="mt-8">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-body">
                {connect.chatSms.label}
              </p>
              <a
                href={connect.chatSms.href}
                className="display inline-block text-[clamp(1.5rem,3.4vw,3rem)] leading-tight tracking-[-0.04em] text-text underline decoration-2 underline-offset-[0.2em] transition-colors hover:text-saffron pointer-coarse:-my-2.5 pointer-coarse:py-2.5"
              >
                {connect.chatSms.phone}
              </a>

              <div className="mt-7 flex flex-wrap gap-4">
                <TabButton
                  href={connect.primaryForm.href}
                  label={connect.primaryForm.label}
                  external
                />
                <TabButton href="/archive" label="Inspect All 58 Archives" />
              </div>
            </ScrollReveal>
          </div>

          {/* Physical keycap social links */}
          <ScrollReveal delay={0.1}>
            <ul className="flex flex-wrap gap-3.5 lg:grid lg:grid-cols-3">
              {primaryKeycaps.map((key) => (
                <li key={key.label}>
                  <a
                    href={key.href}
                    aria-label={key.label}
                    title={key.label}
                    target={key.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      key.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="social-key"
                  >
                    <SocialIcon name={key.name} />
                  </a>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        {/* Complete Official Social & Community Handles Directory */}
        <ScrollReveal className="mt-14 border-t border-rule pt-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-body">
            All Official Channels &amp; Instagram Handles ({media.socialHandles.length})
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {media.socialHandles.map((sh) => (
              <a
                key={sh.url}
                href={sh.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 rounded-xl border border-rule/70 bg-paper/85 px-3.5 py-2.5 text-xs transition-colors hover:border-saffron hover:bg-cream"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[0.6rem] max-sm:text-[0.6875rem] uppercase tracking-[0.12em] text-saffron">
                    {sh.platform}
                  </p>
                  <p className="truncate font-semibold text-text group-hover:text-saffron">
                    {sh.name}
                  </p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-saffron" />
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
