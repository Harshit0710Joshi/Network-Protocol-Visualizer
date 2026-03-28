import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

const steps = [
  { title: "Client Query", accent: "border-blue-500", badge: "Query Sent" },
  { title: "Local DNS Resolver", accent: "border-amber-500", badge: "Cache Miss" },
  { title: "Root Name Server", accent: "border-purple-500", badge: "Referral" },
  { title: "TLD Name Server", accent: "border-emerald-500", badge: "Referral" },
  { title: "Authoritative Server", accent: "border-rose-500", badge: "Answer" },
  { title: "Response", accent: "border-emerald-500", badge: "IP Returned" },
];

export default function DNS() {
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState("www.example.com");

  const startQuery = () => {
    setStep(1);
    steps.forEach((_, index) => {
      if (index === 0) return;
      setTimeout(() => {
        setStep(index + 1);
        if (index === steps.length - 1) {
          setTimeout(() => setStep(0), 2200);
        }
      }, index * 900);
    });
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Naming Infrastructure
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            DNS Resolution Journey
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Trace how a human-readable hostname is translated into an IP address via recursive and
            iterative queries across the DNS hierarchy.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500/50 sm:w-72"
            placeholder="Enter domain name"
          />
          <button
            onClick={startQuery}
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
          >
            Resolve DNS
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-8 shadow-xl">
        <div className="mx-auto w-full max-w-4xl space-y-5">
          {steps.map((item, index) => {
            const isActive = step >= index + 1;
            return (
              <MotionDiv
                key={item.title}
                className={`rounded-2xl border bg-slate-950/80 p-6 transition ${
                  isActive ? `${item.accent} shadow-lg` : "border-slate-900"
                }`}
                animate={{ scale: isActive ? 1.02 : 1 }}
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                      Step {index + 1}
                    </p>
                    <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                    <p className="mt-1 text-sm text-slate-400">
                      {index === 0 && `Client issues DNS query for ${query}.`}
                      {index === 1 && "Resolver checks cache; proceeds recursively on miss."}
                      {index === 2 && "Root server directs to relevant top-level domain (TLD)."}
                      {index === 3 && "TLD server returns authoritative name server reference."}
                      {index === 4 && "Authoritative server responds with definitive IP mapping."}
                      {index === 5 && "Resolver responds to client and caches the result."}
                    </p>
                  </div>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="self-start rounded-full border border-slate-900 bg-slate-950/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 md:self-center"
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </div>
              </MotionDiv>
            );
          })}

          {step >= steps.length && (
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-emerald-500/50 bg-emerald-500/10 p-6 text-sm text-emerald-100 shadow-inner"
            >
              <p className="font-semibold text-white">Resolution Complete</p>
              <p className="mt-2 font-mono text-base">
                {query} → 93.184.216.34 (cached for subsequent lookups)
              </p>
            </MotionDiv>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">DNS Record Catalogue</h2>
          <div className="mt-3 space-y-3 text-sm text-slate-300">
            <p>
              <span className="font-mono text-blue-300">A</span> — IPv4 address mapping
            </p>
            <p>
              <span className="font-mono text-blue-300">AAAA</span> — IPv6 address mapping
            </p>
            <p>
              <span className="font-mono text-blue-300">CNAME</span> — Alias for canonical name
            </p>
            <p>
              <span className="font-mono text-blue-300">MX</span> — Mail exchange servers
            </p>
            <p>
              <span className="font-mono text-blue-300">NS</span> — Delegated name servers
            </p>
            <p>
              <span className="font-mono text-blue-300">TXT</span> — Metadata (SPF, verification)
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">Operational Insights</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>• Queries typically use UDP port 53; TCP handles zone transfers.</li>
            <li>• Hierarchical namespace enables distributed management.</li>
            <li>• Recursive and iterative resolution reduce lookup latency.</li>
            <li>• Caching dramatically improves response times for repeat queries.</li>
            <li>• DNSSEC adds cryptographic integrity to prevent spoofing.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
