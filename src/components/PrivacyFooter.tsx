"use client";

import React from "react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { RiLockLine } from "@remixicon/react";

// Keep these in sync with what the site actually collects (see action.ts,
// VisitorGlobeWrapper.tsx, and the Vercel components in layout.tsx).
const facts = [
  { label: "Analytics", value: "Anonymous, via Vercel" },
  { label: "Location", value: "Shown to you, never stored" },
  { label: "Your data", value: "Never sold or shared" },
];

// Page footer with a "Privacy" popover. The panel reuses the project hover-card
// surface, the "Live" badge, and the Bio facts layout so it reads as native.
export default function PrivacyFooter() {
  return (
    <footer className="flex items-center justify-between border-t border-custom pt-6 font-mono text-xs text-secondary-text">
      <span>© {new Date().getFullYear()} Gilberto Arellano</span>

      <Popover className="relative">
        <PopoverButton className="-mr-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 outline-none transition-colors hover:bg-neutral-700/20 hover:text-primary focus-visible:ring-1 focus-visible:ring-[color:var(--primary-color)] data-[open]:text-primary">
          <RiLockLine className="h-3.5 w-3.5" aria-hidden />
          Privacy
        </PopoverButton>

        <PopoverPanel
          transition
          className="absolute -right-2 bottom-[calc(100%+0.75rem)] z-20 w-[min(20rem,calc(100vw-2.5rem))] rounded-md border border-custom p-4 font-sans shadow-panel-inset drop-shadow-[0_8px_8px_var(--hover-shadow)] transition duration-150 ease-out [background:linear-gradient(var(--hover-highlight),var(--hover-highlight)),var(--background-color)] data-[closed]:translate-y-1 data-[closed]:opacity-0"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-primary-text">Privacy</span>
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-600/10 px-2.5 py-0.5 font-mono text-[11px] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              No cookies
            </span>
          </div>

          <dl className="space-y-2">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex items-baseline">
                <dt className="w-[4.75rem] shrink-0 font-mono text-xs text-secondary-text">
                  {label}
                </dt>
                <dd className="text-sm font-bold text-primary-text">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-3.5 border-t border-custom pt-3 text-xs text-secondary-text">
            Questions?{" "}
            <a
              href="https://www.linkedin.com/in/gilbertoarellano/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary-text underline-offset-2 hover:text-primary hover:underline"
            >
              Message me on LinkedIn
            </a>
          </p>
        </PopoverPanel>
      </Popover>
    </footer>
  );
}
