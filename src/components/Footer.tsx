import Link from "next/link";
import type { ComponentType } from "react";
import { FaLinkedin } from "react-icons/fa6";
import {
  SiDiscord,
  SiInstagram,
  SiTiktok,
  SiX,
  SiWhatsapp,
  SiYoutube,
} from "react-icons/si";

type SocialItem = {
  name: string;
  href: string;
  Icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
};

const SOCIAL_LINKS: SocialItem[] = [
  { name: "Discord", href: "https://discord.gg/NbfwJRMcz", Icon: SiDiscord },
  {
    name: "WhatsApp",
    href: "https://chat.whatsapp.com/D2rH0mP8hHV085CWH4rsFC",
    Icon: SiWhatsapp,
  },
  { name: "X", href: "https://x.com/ChristexFndn", Icon: SiX },
  { name: "TikTok", href: "https://www.tiktok.com/@christexfndn", Icon: SiTiktok },
  { name: "YouTube", href: "https://youtube.com/@christexfndn", Icon: SiYoutube },
  {
    name: "Instagram",
    href: "https://www.instagram.com/christexfndn",
    Icon: SiInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/christex-foundation/",
    Icon: FaLinkedin,
  },
];

type FooterTone = "paper" | "navy";

export function Footer({ tone = "paper" }: { tone?: FooterTone } = {}) {
  const isNavy = tone === "navy";

  return (
    <footer
      className={`relative px-6 md:px-10 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] ${
        isNavy
          ? "bg-navy text-on-dark"
          : "bg-background text-foreground border-t border-foreground/15"
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={isNavy ? "/brand/mark-inverse.svg" : "/brand/mark.svg"}
            alt=""
            width={26}
            height={26}
            className="h-[26px] w-[26px]"
          />
          <span className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold leading-none">
              Problem Bank
            </span>
            <span
              className={`text-[8.5px] uppercase tracking-[0.18em] leading-none ${
                isNavy ? "text-on-dark/70" : "text-muted"
              }`}
            >
              Christex Foundation
            </span>
          </span>
        </Link>

        <nav
          aria-label="Social"
          className="flex flex-wrap items-center gap-0.5 -mx-2.5 md:mx-0"
        >
          {SOCIAL_LINKS.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`inline-flex items-center justify-center min-w-11 min-h-11 active:scale-[0.95] transition-soft ${
                isNavy
                  ? "text-on-dark/70 hover:text-on-dark hover:bg-on-dark/[0.08]"
                  : "text-foreground/65 hover:text-foreground hover:bg-foreground/[0.05]"
              }`}
            >
              <Icon size={18} aria-hidden />
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2 md:items-end">
          <Link
            href="/terms"
            className={`text-[9.5px] uppercase tracking-[0.18em] transition-soft link-underline w-fit ${
              isNavy
                ? "text-brass hover:text-on-dark"
                : "text-accent hover:text-foreground"
            }`}
          >
            Terms &amp; Privacy
          </Link>
          <p
            className={`text-[9.5px] uppercase tracking-[0.14em] num ${
              isNavy ? "text-on-dark/65" : "text-muted"
            }`}
          >
            © 2026 Problem Bank
          </p>
        </div>
      </div>
    </footer>
  );
}
