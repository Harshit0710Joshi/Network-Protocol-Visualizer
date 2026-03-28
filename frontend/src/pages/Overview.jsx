import React from "react";
import { Link } from "react-router-dom";

const protocols = [
  {
    title: "Stop-and-Wait ARQ",
    path: "/stop-and-wait",
    summary:
      "Single-frame transmission with explicit acknowledgements for each packet.",
  },
  {
    title: "Go-Back-N ARQ",
    path: "/go-back-n",
    summary:
      "Sliding window approach that retransmits a burst of frames after an error.",
  },
  {
    title: "Selective Repeat ARQ",
    path: "/selective-repeat",
    summary:
      "Optimised window management that retransmits only the frames that fail.",
  },
  {
    title: "Sliding Window (Concept)",
    path: "/sliding-window",
    summary:
      "Adaptive sender and receiver windows for maintaining throughput efficiency.",
  },
  {
    title: "TCP Three-Way Handshake",
    path: "/tcp",
    summary:
      "Connection-oriented synchronisation sequence that brings reliability to TCP/IP.",
  },
  {
    title: "UDP Transmission Flow",
    path: "/udp",
    summary:
      "Lightweight datagram transport with zero connection state and low latency.",
  },
  {
    title: "HTTP Request Lifecycle",
    path: "/http",
    summary:
      "Client-server interaction pattern that powers the modern web experience.",
  },
  {
    title: "DNS Resolution Journey",
    path: "/dns",
    summary:
      "Hierarchical lookup sequence that converts human readable names to IPs.",
  },
];

const projectHighlights = [
  {
    heading: "Interactive Simulations",
    body: "Protocol flows are visualised through timed animations to reinforce conceptual understanding.",
  },
  {
    heading: "Instructor Ready",
    body: "Includes concise briefings, advantages, and limitations to support viva and presentation sessions.",
  },
  {
    heading: "Scalable Architecture",
    body: "Modular React components and Tailwind styling simplify the addition of new transport or application layer protocols.",
  },
];

const metrics = [
  { label: "Protocols Simulated", value: "8", accent: "from-emerald-500 to-teal-400" },
  { label: "Tech Stack", value: "React + Tailwind + Framer Motion", accent: "from-blue-500 to-indigo-500" },
  { label: "Academic Session", value: "2025-2026 • Final Year Capstone", accent: "from-rose-500 to-orange-400" },
];

export default function Overview() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr] items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-blue-300">
              Department of Computer Science & Engineering
            </p>
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              Network Protocol Visualizer
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl">
              An interactive learning platform that decodes the behaviour of prominent
              transport and application layer protocols through motion-driven
              storytelling. Built to support learners in mastering difficult networking concepts through clear, animated visualizations and hands-on exploration.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <div className="rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-3 shadow-inner">
              <p className="font-semibold text-white">Project Mentor</p>
              <p>Prof. (Dr.) Sandesh Triapti</p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-3 shadow-inner">
              <p className="font-semibold text-white">Team Members</p>
              <p>• Harshit Joshi• Karan Belwal • Gaurav Papnai • Yogesh Janoti</p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-3 shadow-inner">
              <p className="font-semibold text-white">Deliverables</p>
              <p>Web Simulation • Technical Report • Viva Deck</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/tcp"
              className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Explore TCP Handshake
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="#protocol-showcase"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Browse All Protocols
            </a>
          </div>
        </div>
        <aside className="grid gap-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg"
            >
              <p className="text-xs uppercase tracking-wide text-slate-400">
                {metric.label}
              </p>
              <div
                className={`mt-3 inline-flex items-center rounded-full bg-gradient-to-r ${metric.accent} px-4 py-2 text-sm font-semibold text-white shadow-md`}
              >
                {metric.value}
              </div>
            </div>
          ))}
        </aside>
      </section>

      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
        <h2 className="text-2xl font-semibold text-white">Project Highlights</h2>
        <p className="mt-2 max-w-2xl text-slate-300">
          Each simulation is backed by accurate timing diagrams, explanatory content, and structured learning
          outcomes. The goal is to bridge the gap between theoretical syllabus coverage and intuition-building visuals.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {projectHighlights.map((item) => (
            <div
              key={item.heading}
              className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-6 transition hover:border-blue-500/60 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-white group-hover:text-blue-300">
                {item.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="protocol-showcase" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Protocol Showcase</h2>
            <p className="text-sm text-slate-300">
              Dive into a specific protocol to observe real-time frame exchanges, acknowledgement strategies, and flow control nuances.
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Interactive Simulations
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {protocols.map((protocol) => (
            <Link
              to={protocol.path}
              key={protocol.path}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-blue-500/60 hover:bg-slate-900"
            >
              <div className="absolute -right-10 top-10 h-24 w-24 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-400/20" />
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-white group-hover:text-blue-300">
                  {protocol.title}
                </h3>
                <p className="text-sm text-slate-300">{protocol.summary}</p>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 group-hover:text-blue-200">
                  View simulation
                  <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-inner">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-blue-300">Documentation</p>
            <h3 className="text-lg font-semibold text-white">Supporting Artefacts</h3>
            <p className="text-sm text-slate-300">
              Use these quick links while presenting or submitting the final report.
            </p>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p>• Comprehensive protocol theory write-up (PDF)</p>
            <p>• Executive summary slides for viva voce</p>
            <p>• Deployment checklist for faculty evaluation</p>
          </div>
          <div className="space-y-3">
            <a
              href="/project-report.pdf"
              download="Network-Protocol-Visualizer-Report.pdf"
              className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white"
            >
              Download Project Report
              <span>↓</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}


