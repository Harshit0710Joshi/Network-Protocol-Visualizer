import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function SlidingWindow() {
  const [windowSize] = useState(3);
  const [totalFrames] = useState(8);
  const [sentFrames, setSentFrames] = useState([]);
  const [ackFrames, setAckFrames] = useState([]);
  const [windowStart, setWindowStart] = useState(1);

  const startAnimation = () => {
    setSentFrames([]);
    setAckFrames([]);
    setWindowStart(1);
    
    let currentFrame = 1;
    const sendInterval = setInterval(() => {
      if (currentFrame <= totalFrames) {
        setSentFrames((prev) => [...prev, currentFrame]);
        
        // Simulate ACK after delay
        setTimeout(() => {
          setAckFrames((prev) => [...prev, currentFrame]);
          // Slide window when ACK received
          if (currentFrame >= windowStart) {
            setWindowStart((prev) => Math.min(prev + 1, totalFrames - windowSize + 1));
          }
        }, 600);
        
        currentFrame++;
      } else {
        clearInterval(sendInterval);
      }
    }, 500);
  };

  const getFrameStatus = (frameNum) => {
    if (ackFrames.includes(frameNum)) return "acked";
    if (sentFrames.includes(frameNum)) {
      if (frameNum >= windowStart && frameNum < windowStart + windowSize) {
        return "in-window";
      }
      return "sent";
    }
    return "pending";
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Flow Control Fundamentals
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Sliding Window Protocol
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Illustrates how dynamic sender windows maintain throughput by overlapping transmission
            and acknowledgement delays. Ideal for explaining sequence numbers and window shifting.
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
          Sender Window (Size: {windowSize}, Start: {windowStart})
        </h2>
        <div className="mt-6 space-y-6">
          <div className="relative h-48 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="absolute top-3 left-4 text-xs uppercase tracking-[0.25em] text-blue-400/80">
              Sender
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {Array.from({ length: totalFrames }, (_, i) => i + 1).map((frame) => {
                const status = getFrameStatus(frame);
                const inWindow = frame >= windowStart && frame < windowStart + windowSize;

                return (
                  <MotionDiv
                    key={frame}
                    className={`flex h-16 w-16 flex-col items-center justify-center rounded-xl text-xs font-semibold uppercase tracking-wide ${
                      status === "acked"
                        ? "bg-emerald-500 text-slate-950 shadow-lg"
                        : status === "in-window"
                        ? "bg-blue-500 text-white shadow-lg"
                        : status === "sent"
                        ? "bg-amber-500 text-slate-950"
                        : "bg-slate-800 text-slate-300"
                    } ${inWindow ? "ring-2 ring-blue-200/60" : ""}`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{
                      opacity: status !== "pending" ? 1 : 0.5,
                      scale: inWindow ? 1.1 : 1,
                    }}
                  >
                    <span>Frame</span>
                    <span>{frame}</span>
                  </MotionDiv>
                );
              })}
            </div>
            <div className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.3em] text-slate-500">
              Window {windowStart} –{" "}
              {Math.min(windowStart + windowSize - 1, totalFrames)}
            </div>
          </div>

          <div className="relative h-32 rounded-2xl border border-slate-900 bg-slate-950/80 p-4">
            <div className="absolute top-3 left-4 text-xs uppercase tracking-[0.25em] text-emerald-400/80">
              Receiver
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {Array.from({ length: totalFrames }, (_, i) => i + 1).map((frame) => (
                <MotionDiv
                  key={frame}
                className={`flex h-12 w-16 items-center justify-center rounded-lg text-xs font-semibold uppercase tracking-wide ${
                  ackFrames.includes(frame)
                    ? "bg-emerald-500 text-slate-950 shadow-lg"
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
        <h2 className="text-xl font-semibold text-white">Window States</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {[
            { label: "Pending", className: "bg-slate-800", accent: "bg-slate-700" },
            { label: "In Window", className: "bg-blue-500", accent: "bg-blue-400" },
            { label: "Dispatched", className: "bg-amber-500", accent: "bg-amber-400" },
            { label: "Acknowledged", className: "bg-emerald-500", accent: "bg-emerald-400" },
          ].map((state) => (
            <div
              key={state.label}
              className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4 text-sm text-slate-300"
            >
              <div className={`mb-3 h-2 rounded-full ${state.accent}`}></div>
              <p className="font-semibold text-white">{state.label}</p>
              <div className={`mt-2 h-8 w-full rounded-lg ${state.className}/90`}></div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-inner">
        <h2 className="text-xl font-semibold text-white">How Sliding Window Works</h2>
        <div className="mt-4 space-y-4 text-sm text-slate-300">
          {[
            "Sender maintains a permissible window of outstanding frames.",
            "Frames within the window can be dispatched without blocking.",
            "ACK arrival advances the left edge of the window.",
            "Sliding the window unlocks the next sequence of frames.",
          ].map((step, index) => (
            <div key={step} className="flex items-start gap-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                {index + 1}
              </div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

