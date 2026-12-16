import Link from "next/link";

interface TabButtonProps {
  href: string;
  label: string;
  external?: boolean;
  tone?: "dark" | "light";
  className?: string;
}

function splitLabel(label: string): string[] {
  const [first, ...rest] = label.split(" ");
  return rest.length > 0 ? [first, rest.join(" ")] : [first];
}

export function TabButton({
  href,
  label,
  external = false,
  tone = "dark",
  className = "",
}: TabButtonProps) {
  const cls = `tab-btn ${tone === "light" ? "tab-btn-light" : ""} ${className}`;
  // The word is written twice so it can roll up on hover. Only the first copy is read out, and
  // the link takes its name from that visible text (an aria-label that differed from the
  // visible text failed the "label in name" check).
  const content = splitLabel(label).map((part, index) => (
    <span key={index} className="tab-part">
      <span className="word-window">
        <span className="word-roll">
          <span>{part}</span>
          <span aria-hidden="true">{part}</span>
        </span>
      </span>
    </span>
  ));

  const isInternalRoute = !external && href.startsWith("/") && !href.startsWith("//");
  if (isInternalRoute) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cls}
    >
      {content}
    </a>
  );
}
