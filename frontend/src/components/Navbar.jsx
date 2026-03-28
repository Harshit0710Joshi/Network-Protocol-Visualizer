import React, { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigationItems } from "../data/navigation";

export default function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentModule = useMemo(() => {
    const match = navigationItems.find((item) => item.path === location.pathname);
    return match?.name ?? "Protocol Showcase";
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-900/80 bg-slate-950/90 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Final Year Capstone • Academic Session 2025
          </p>
          <h2 className="text-2xl font-semibold text-white md:text-3xl">
            Network Protocol Visualizer
          </h2>
          <p className="mt-1 hidden text-sm text-slate-400 sm:block">
            Interactive visual journeys for transport and application layer communication strategies.
          </p>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-xs uppercase tracking-wide text-slate-400">
            <p className="text-[10px] text-slate-500">Current Module</p>
            <p className="text-sm font-semibold text-white">{currentModule}</p>
          </div>
          <a
            href="/synopsis.pdf"
            download="Network-Protocol-Visualizer-Synopsis.pdf"
            className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white"
          >
            Download Synopsis
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 text-slate-300 transition hover:border-blue-500 hover:text-white md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-slate-900/80 bg-slate-950/95 px-6 py-4 md:hidden">
          <div className="grid gap-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  [
                    "rounded-lg border px-4 py-3 text-sm font-medium transition",
                    isActive
                      ? "border-blue-500/70 bg-blue-500/10 text-blue-200"
                      : "border-slate-800 bg-slate-900/80 text-slate-200 hover:border-blue-400/50 hover:text-white",
                  ].join(" ")
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
