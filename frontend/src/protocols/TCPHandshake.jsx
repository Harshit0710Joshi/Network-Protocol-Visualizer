import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MotionDiv = motion.div;

export default function TCPHandshake() {
  const [step, setStep] = useState(0);
  const steps = [
    { name: "SYN", from: "Client", to: "Server", color: "blue" },
    { name: "SYN-ACK", from: "Server", to: "Client", color: "green" },
    { name: "ACK", from: "Client", to: "Server", color: "purple" },
  ];

  const startHandshake = () => {
    setStep(0);
    steps.forEach((_, index) => {
      setTimeout(() => {
        setStep(index + 1);
        if (index === steps.length - 1) {
          setTimeout(() => setStep(0), 2000);
        }
      }, (index + 1) * 1000);
    });
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Transport Layer Reliability
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            TCP Three-Way Handshake
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Step-by-step visualisation of the synchronisation sequence used by TCP to establish a
            reliable, ordered communication channel between a client and a server.
          </p>
        </div>
        <button
          onClick={startHandshake}
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
        >
          Start Handshake
        </button>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-8 shadow-xl">
        <div className="flex flex-col items-center gap-10">
          <div className="w-full max-w-lg rounded-2xl border border-slate-900 bg-slate-950/80 p-5 text-center shadow-inner">
            <div className="text-sm font-semibold text-blue-300 uppercase tracking-[0.25em]">
              Client
            </div>
            <p className="mt-2 text-sm text-slate-400">Source Port: 54321</p>
          </div>

          <div className="relative h-60 w-full max-w-2xl">
            <AnimatePresence>
              {step >= 1 && (
                <MotionDiv
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-1/4 top-8"
                >
                  <MotionDiv
                    initial={{ x: -120 }}
                    animate={{ x: 260 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-3 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg"
                  >
                    SYN • seq=100
                  </MotionDiv>
                </MotionDiv>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {step >= 2 && (
                <MotionDiv
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-1/4 top-28"
                >
                  <MotionDiv
                    initial={{ x: 120 }}
                    animate={{ x: -260 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg"
                  >
                    SYN-ACK • seq=200 • ack=101
                  </MotionDiv>
                </MotionDiv>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {step >= 3 && (
                <MotionDiv
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-1/4 bottom-12"
                >
                  <MotionDiv
                    initial={{ x: -120 }}
                    animate={{ x: 260 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-3 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg"
                  >
                    ACK • seq=101 • ack=201
                  </MotionDiv>
                </MotionDiv>
              )}
            </AnimatePresence>

            {step >= 3 && (
              <MotionDiv
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-12"
              >
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-200">
                  Connection Established • Ready for Data Transfer
                </div>
              </MotionDiv>
            )}
          </div>

          <div className="w-full max-w-lg rounded-2xl border border-slate-900 bg-slate-950/80 p-5 text-center shadow-inner">
            <div className="text-sm font-semibold text-emerald-300 uppercase tracking-[0.25em]">
              Server
            </div>
            <p className="mt-2 text-sm text-slate-400">Destination Port: 80</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
        <h2 className="text-xl font-semibold text-white">Handshake Breakdown</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          {steps.map((s, index) => (
            <div
              key={s.name}
              className={`rounded-2xl border border-slate-900 px-4 py-4 transition ${
                step > index ? "bg-emerald-500/10" : "bg-slate-950/80"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-semibold ${
                    step > index ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-white"
                  }`}
                >
                  {index + 1}
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {s.from} → {s.to} • {s.name}
                  </p>
                  <p className="mt-1 text-slate-400">
                    {index === 0 && "Client requests synchronisation with an initial sequence number."}
                    {index === 1 && "Server acknowledges the request while sharing its own sequence."}
                    {index === 2 && "Client confirms receipt; both sides synchronise sequence spaces."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-inner">
        <h2 className="text-xl font-semibold text-white">Presentation Pointers</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          <li>• Highlight that TCP ensures both parties agree on initial sequence numbers.</li>
          <li>• Explain that handshake failure triggers exponential back-off and retries.</li>
          <li>• Connect the handshake to TLS negotiation and congestion control start-up.</li>
        </ul>
      </div>
    </div>
  );
}


