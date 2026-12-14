import Link from "next/link";

type Props = { href: string; variant?: "color" | "white"; className?: string };

// Swap /public/logo.svg and /public/logo-white.svg for the official files; nothing else needs to change.
export default function Logo({ href, variant = "color", className = "" }: Props) {
  return (
    <Link href={href} className={`inline-flex shrink-0 items-center ${className}`} aria-label="CADET TRANSIT">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={variant === "white" ? "/logo-white.svg" : "/logo.svg"}
        alt="CADET TRANSIT"
        width={176}
        height={51}
        className="h-10 w-auto sm:h-11"
      />
    </Link>
  );
}
