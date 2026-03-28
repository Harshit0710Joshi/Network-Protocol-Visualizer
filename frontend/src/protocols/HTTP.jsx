import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function HTTP() {
  const [step, setStep] = useState(0);
  const [method, setMethod] = useState("GET");

  const startRequest = () => {
    setStep(1);
    setTimeout(() => {
      setStep(2);
      setTimeout(() => setStep(0), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Application Layer Exchange
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            HTTP Request Lifecycle
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Observe how clients and servers communicate over HTTP, from crafting a request to
            returning structured responses. Switch between verbs to discuss CRUD semantics.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
          <button
            onClick={startRequest}
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
          >
            Send Request
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-8 shadow-xl">
        <div className="flex flex-col items-center gap-10">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-900 bg-slate-950/80 p-5 text-center shadow-inner">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
              Client (Browser)
            </div>
            <p className="mt-2 text-sm text-slate-400">https://example.com/api/data</p>
          </div>

          <div className="relative h-64 w-full max-w-2xl">
            {step >= 1 && (
              <MotionDiv
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-1/2 top-8 w-full max-w-lg -translate-x-1/2"
              >
                <div className="rounded-2xl border border-blue-500/40 bg-blue-500/15 p-5 text-sm text-blue-100 shadow-lg">
                  <p className="font-mono text-base font-semibold text-blue-200">
                    {method} /api/data HTTP/1.1
                  </p>
                  <div className="mt-3 space-y-1 font-mono text-xs">
                    <p>Host: example.com</p>
                    <p>User-Agent: Mozilla/5.0</p>
                    <p>Accept: application/json</p>
                    {method === "POST" && <p>Content-Type: application/json</p>}
                    {method === "POST" && <p>Content-Length: 42</p>}
                  </div>
                </div>
              </MotionDiv>
            )}

            {step >= 2 && (
              <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-8 left-1/2 w-full max-w-lg -translate-x-1/2"
              >
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm text-emerald-100 shadow-lg">
                  <p className="font-mono text-base font-semibold text-emerald-200">
                    HTTP/1.1 200 OK
                  </p>
                  <div className="mt-3 space-y-1 font-mono text-xs">
                    <p>Content-Type: application/json</p>
                    <p>Content-Length: 156</p>
                    <p>Date: Mon, 01 Jan 2024 12:00:00 GMT</p>
                    <p className="mt-3 border-t border-emerald-500/30 pt-2">
                      {`{"data": "response"}`}
                    </p>
                  </div>
                </div>
              </MotionDiv>
            )}
          </div>

          <div className="w-full max-w-2xl rounded-2xl border border-slate-900 bg-slate-950/80 p-5 text-center shadow-inner">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">
              Server
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Listening on 80 (HTTP) • 443 (HTTPS)
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">HTTP Methods</h2>
          <div className="mt-3 space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-blue-500/30 px-3 py-1 font-mono text-xs text-blue-200">
                GET
              </span>
              <span>Retrieve representations of resources.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-emerald-500/30 px-3 py-1 font-mono text-xs text-emerald-200">
                POST
              </span>
              <span>Create subordinate resources or submit forms.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-amber-500/30 px-3 py-1 font-mono text-xs text-amber-200">
                PUT
              </span>
              <span>Replace the target resource entirely.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-rose-500/30 px-3 py-1 font-mono text-xs text-rose-200">
                DELETE
              </span>
              <span>Remove the addressed resource.</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">Status Code Families</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-300">
            <p>• 2xx — Success (200 OK, 201 Created)</p>
            <p>• 3xx — Redirection (301 Moved Permanently, 304 Not Modified)</p>
            <p>• 4xx — Client Error (400 Bad Request, 404 Not Found)</p>
            <p>• 5xx — Server Error (500 Internal Server Error, 503 Service Unavailable)</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-inner">
        <h2 className="text-xl font-semibold text-white">Protocol Characteristics</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-300">
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <p className="font-semibold text-white">Design Principles</p>
            <ul className="mt-2 space-y-2">
              <li>✓ Stateless request-response communication pattern.</li>
              <li>✓ Text-based and human-readable headers.</li>
              <li>✓ Cache-friendly via metadata directives.</li>
              <li>✓ Extensible through custom headers and methods.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <p className="font-semibold text-white">Evolution</p>
            <ul className="mt-2 space-y-2">
              <li>• HTTP/1.0 — Single request per TCP connection.</li>
              <li>• HTTP/1.1 — Persistent connections, chunked transfers.</li>
              <li>• HTTP/2 — Multiplexed streams and HPACK compression.</li>
              <li>• HTTP/3 — QUIC transport for reduced latency.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
