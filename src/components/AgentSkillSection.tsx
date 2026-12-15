"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/design";

const INSTALL_COMMAND = "npx skills add christex-foundation/problembank";
const SKILL_GITHUB_URL =
  "https://github.com/christex-foundation/problembank/tree/main/skills/problem-bank";

export function AgentSkillSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(INSTALL_COMMAND);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const helper = document.createElement("textarea");
        helper.value = INSTALL_COMMAND;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        ok = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2200);
    }
  }

  return (
    <Reveal
      delay={220}
      className="mt-16 md:mt-24 pt-12 md:pt-16 border-t border-on-dark/15"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="text-[11px] uppercase tracking-[0.22em] font-semibold text-brass">
            Agent Skill &middot; Open Standard
          </div>
          <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-[-0.015em] leading-[1.15] text-on-dark">
            Use Problem Bank from your AI agent.
          </h3>
          <p className="mt-4 text-sm md:text-base text-on-dark/75 leading-[1.6]">
            Anyone can install our open-standard skill in Claude Code, Codex,
            OpenCode, Cursor, or Antigravity to query live reports, cite
            verified Sierra Leone figures, and draft grounded briefs &mdash; no
            credentials required.
          </p>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <div className="border border-on-dark/20 bg-surface-dark-sunken/75">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-on-dark/15">
              <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-on-dark/70">
                Install via Skills CLI
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-brass">
                No API key
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4">
              <div className="min-w-0 flex-1 sm:overflow-x-auto py-1">
                <code className="block font-mono text-[13px] md:text-sm text-on-dark leading-[1.6] whitespace-normal [overflow-wrap:anywhere] sm:whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="text-brass select-none mr-2"
                  >
                    $
                  </span>
                  {INSTALL_COMMAND}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label={
                  copied
                    ? "Copied install command"
                    : "Copy agent skill install command"
                }
                className={`shrink-0 inline-flex items-center justify-center min-h-[44px] min-w-[88px] px-4 py-2.5 border text-[11px] uppercase tracking-[0.2em] font-semibold transition-soft active:scale-[0.97] cursor-pointer ${
                  copied
                    ? "bg-brass border-brass text-foreground"
                    : "border-on-dark/25 text-on-dark hover:bg-brass hover:border-brass hover:text-foreground"
                }`}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <span role="status" aria-live="polite" className="sr-only">
            {copied ? "Install command copied to clipboard." : ""}
          </span>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href={SKILL_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[36px] text-[11px] uppercase tracking-[0.18em] text-brass hover:text-on-dark transition-soft link-underline"
            >
              View skill on GitHub
            </a>
            <a
              href="/llms.txt"
              className="inline-flex items-center min-h-[36px] font-mono text-xs text-on-dark/75 hover:text-on-dark transition-soft link-underline"
            >
              /llms.txt
            </a>
            <a
              href="/api/library"
              className="inline-flex items-center min-h-[36px] font-mono text-xs text-on-dark/75 hover:text-on-dark transition-soft link-underline"
            >
              /api/library
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
