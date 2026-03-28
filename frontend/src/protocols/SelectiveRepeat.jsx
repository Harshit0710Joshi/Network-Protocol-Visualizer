import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function SelectiveRepeat() {
  const [windowSize] = useState(4);
  const [frames] = useState([1, 2, 3, 4, 5, 6, 7, 8]);
  const [sentFrames, setSentFrames] = useState([]);
  const [ackFrames, setAckFrames] = useState([]);
  const [lostFrame, setLostFrame] = useState(null);

  const startAnimation = () => {
    setSentFrames([]);
    setAckFrames([]);
    setLostFrame(null);
    
    frames.forEach((frame, index) => {
      const sendDelay = index * 400;
      const ackDelay = sendDelay + 500;
      
      // Send frame
      setTimeout(() => {
        setSentFrames((prev) => [...prev, frame]);
        
        // Simulate frame 3 being lost (no immediate ACK)
        if (frame === 3) {
          setLostFrame(3);
          // Retransmit and ACK frame 3 later (after frame 5)
          setTimeout(() => {
            setAckFrames((prev) => {
              if (!prev.includes(3)) {
                return [...prev, 3];
              }
              return prev;
            });
            setLostFrame(null);
          }, 2000); // ACK frame 3 after a delay
        } else {
          // Normal ACK for other frames
          setTimeout(() => {
            setAckFrames((prev) => [...prev, frame]);
          }, ackDelay - sendDelay);
        }
      }, sendDelay);
    });
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Reliability at Scale
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Selective Repeat ARQ Protocol
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Demonstrates fine-grained retransmissions that maximise bandwidth efficiency on
            high-latency networks. Receiver buffers out-of-order frames until gaps are resolved.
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
          Sender Window (Size: {windowSize})
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="relative h-44 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="absolute top-3 left-4 text-xs uppercase tracking-[0.25em] text-blue-400/80">
              Sender
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {frames.map((frame) => (
                <MotionDiv
                  key={frame}
                    className={`flex h-12 w-16 items-center justify-center rounded-lg text-sm font-semibold transition ${
                      lostFrame === frame
                        ? "bg-rose-500 text-white shadow-lg"
                        : sentFrames.includes(frame) && ackFrames.includes(frame)
                        ? "bg-emerald-500 text-slate-950 shadow-lg"
                        : sentFrames.includes(frame)
                        ? "bg-amber-500 text-slate-950"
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

          <div className="relative h-44 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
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
        <h2 className="text-xl font-semibold text-white">Key Features</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-300">
          <div className="space-y-3 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <p>Receiver buffers out-of-order frames for later reassembly.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <p>Individual ACK frames confirm successful delivery.</p>
            </div>
          </div>
          <div className="space-y-3 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <p>Only lost or corrupted frames are retransmitted, conserving bandwidth.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <p>More efficient than Go-Back-N at the cost of higher receiver complexity.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-inner">
        <h2 className="text-xl font-semibold text-white">Comparison with Go-Back-N</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead>
              <tr className="border-b border-slate-900 text-slate-400">
                <th className="pb-3 font-semibold">Feature</th>
                <th className="pb-3 font-semibold">Selective Repeat</th>
                <th className="pb-3 font-semibold">Go-Back-N</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-900/60">
                <td className="py-3">Retransmission Strategy</td>
                <td className="py-3">Only lost frames</td>
                <td className="py-3">All frames from loss onwards</td>
              </tr>
              <tr className="border-b border-slate-900/60">
                <td className="py-3">Receiver Buffering</td>
                <td className="py-3">Required for reordering</td>
                <td className="py-3">Not required</td>
              </tr>
              <tr className="border-b border-slate-900/60">
                <td className="py-3">Efficiency</td>
                <td className="py-3">Higher throughput on noisy links</td>
                <td className="py-3">Lower due to retransmission bursts</td>
              </tr>
              <tr>
                <td className="py-3">Implementation Complexity</td>
                <td className="py-3">Higher (state tracking per frame)</td>
                <td className="py-3">Moderate</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

