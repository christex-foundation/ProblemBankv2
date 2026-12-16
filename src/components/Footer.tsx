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

export const SOCIAL_LINKS: SocialItem[] = [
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
      className={`relative px-6 md:px-10 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] border-t ${
        isNavy
          ? "bg-navy text-on-dark border-on-dark/15"
          : "bg-background text-foreground border-foreground/15"
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
        <Link href="/" className="flex items-center gap-3 w-fit">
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
          className="flex items-center justify-between -mx-2.5 sm:justify-start sm:gap-1 md:mx-0 md:gap-0.5"
        >
          {SOCIAL_LINKS.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`inline-flex items-center justify-center min-w-10 min-h-11 sm:min-w-11 active:scale-[0.95] transition-soft ${
                isNavy
                  ? "text-on-dark/70 hover:text-on-dark hover:bg-on-dark/[0.08]"
                  : "text-foreground/65 hover:text-foreground hover:bg-foreground/[0.05]"
              }`}
            >
              <Icon size={18} aria-hidden />
            </a>
          ))}
        </nav>

        <div
          className={`flex flex-row-reverse flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-5 border-t md:flex-col md:items-end md:justify-start md:gap-2 md:pt-0 md:border-t-0 ${
            isNavy ? "border-on-dark/10" : "border-foreground/10"
          }`}
        >
          <Link
            href="/terms"
            className={`inline-flex items-center py-2 -my-2 md:py-0 md:my-0 text-[9.5px] uppercase tracking-[0.18em] transition-soft link-underline w-fit ${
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
