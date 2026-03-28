import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function GoBackN() {
  const [windowSize] = useState(4);
  const [frames] = useState([1, 2, 3, 4, 5, 6, 7, 8]);
  const [sentFrames, setSentFrames] = useState([]);
  const [ackFrames, setAckFrames] = useState([]);

  const startAnimation = () => {
    setSentFrames([]);
    setAckFrames([]);
    
    frames.forEach((frame, index) => {
      setTimeout(() => {
        setSentFrames((prev) => [...prev, frame]);
        if (index >= windowSize - 1) {
          setTimeout(() => {
            setAckFrames((prev) => [...prev, frame - windowSize + 1]);
          }, 500);
        }
      }, index * 300);
    });
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Sliding Window Strategy
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Go-Back-N ARQ Protocol
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Demonstrates cumulative acknowledgements and retransmission bursts. Suitable for
            moderate error rates where receiver buffering is limited.
          </p>
        </div>
        <button
          onClick={startAnimation}
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
        >
          Start Simulation
        </button>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
        <h2 className="text-xl font-semibold text-white">
          Sender & Receiver Windows (Size: {windowSize})
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Observe how the sender pipeline advances frames and how cumulative acknowledgements drive
          retransmissions when faults occur.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="relative h-40 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="absolute top-3 left-4 text-xs uppercase tracking-[0.25em] text-blue-400/80">
              Sender
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {frames.map((frame) => (
                <MotionDiv
                  key={frame}
                  className={`flex h-12 w-16 items-center justify-center rounded-lg text-sm font-semibold transition ${
                    sentFrames.includes(frame)
                      ? "bg-emerald-500 text-slate-950 shadow-lg"
                      : "bg-slate-800 text-slate-300"
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: sentFrames.includes(frame) ? 1 : 0.5,
                  }}
                >
                  F{frame}
                </MotionDiv>
              ))}
            </div>
          </div>
          <div className="relative h-40 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="absolute top-3 left-4 text-xs uppercase tracking-[0.25em] text-emerald-400/80">
              Receiver
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {frames.map((frame) => (
                <MotionDiv
                  key={frame}
                  className={`flex h-12 w-16 items-center justify-center rounded-lg text-sm font-semibold transition ${
                    ackFrames.includes(frame)
                      ? "bg-blue-500 text-white shadow-lg"
                      : "bg-slate-800 text-slate-300"
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: ackFrames.includes(frame) ? 1 : 0.5,
                  }}
                >
                  ACK {frame}
                </MotionDiv>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
        <h2 className="text-xl font-semibold text-white">Protocol Flow</h2>
        <div className="mt-4 space-y-4 text-sm text-slate-300">
          <div className="flex items-start gap-4">
            <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
            <p>
              Sender transmits multiple frames up to the configured window size without waiting for
              individual acknowledgements.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <span className="mt-1 h-2 w-2 rounded-full bg-blue-400" />
            <p>
              Receiver responds with cumulative ACKs, indicating the next expected frame sequence
              number.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <span className="mt-1 h-2 w-2 rounded-full bg-amber-400" />
            <p>
              Loss or corruption causes the sender to retransmit from the failed frame onward,
              leading to bandwidth penalties on noisy channels.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-inner">
        <h2 className="text-xl font-semibold text-white">When to Use Go-Back-N</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-300">
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">Effective When</p>
            <ul className="mt-2 space-y-2">
              <li>• Error rate is moderate and predictable.</li>
              <li>• Receiver storage is constrained.</li>
              <li>• Implementation simplicity outweighs bandwidth cost.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-rose-400">Consider Alternatives</p>
            <ul className="mt-2 space-y-2">
              <li>• High latency channels benefit from Selective Repeat.</li>
              <li>• Mission-critical throughput demands fine-grained retransmissions.</li>
              <li>• Hardware support exists for larger buffering.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

