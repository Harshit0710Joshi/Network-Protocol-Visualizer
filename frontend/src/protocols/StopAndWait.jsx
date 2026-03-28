import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function StopAndWait() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [frameSent, setFrameSent] = useState(false);
  const [ackReceived, setAckReceived] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(1);

  const startAnimation = () => {
    setIsAnimating(true);
    setFrameSent(false);
    setAckReceived(false);

    setTimeout(() => {
      setFrameSent(true);
      setTimeout(() => {
        setAckReceived(true);
        setTimeout(() => {
          setFrameSent(false);
          setAckReceived(false);
          setCurrentFrame((prev) => prev + 1);
          setIsAnimating(false);
        }, 1000);
      }, 1500);
    }, 500);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Automatic Repeat reQuest (ARQ)
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Stop-and-Wait Protocol
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Visualise the simplest ARQ mechanism where every frame must be acknowledged before the
            next transmission. Ideal for demonstrating fundamentals of flow control and reliability.
          </p>
        </div>
        <button
          onClick={startAnimation}
          disabled={isAnimating}
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          {isAnimating ? "Simulating..." : `Send Frame ${currentFrame}`}
        </button>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-8 shadow-xl">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-stretch lg:justify-between">
          <div className="w-full max-w-sm rounded-2xl border border-slate-900 bg-slate-950/80 p-5 text-center shadow-inner">
            <div className="text-sm font-semibold text-blue-300">Sender</div>
            <div className="mt-4">
              <div
                className={`inline-block rounded-xl px-5 py-3 text-sm font-semibold uppercase tracking-wide transition ${
                  frameSent ? "bg-amber-500/90 text-slate-950" : "bg-slate-800 text-slate-300"
                }`}
              >
                Frame {currentFrame}
              </div>
            </div>
          </div>

          <div className="relative h-56 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-900 bg-slate-950/80 p-6">
            <div className="absolute inset-x-0 top-4 flex justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
              <span>Sender</span>
              <span>Receiver</span>
            </div>

            {frameSent && (
              <MotionDiv
                className="absolute left-10 top-20 inline-flex rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-slate-50 shadow-lg"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: 220, opacity: 1 }}
                transition={{ duration: 1 }}
              >
                Frame {currentFrame}
              </MotionDiv>
            )}

            {ackReceived && (
              <MotionDiv
                className="absolute right-10 bottom-16 inline-flex rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: -220, opacity: 1 }}
                transition={{ duration: 1 }}
              >
                ACK {currentFrame}
              </MotionDiv>
            )}

            {!frameSent && !ackReceived && (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-500">
                Press “Send Frame” to initiate transmission
              </div>
            )}
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-slate-900 bg-slate-950/80 p-5 text-center shadow-inner">
            <div className="text-sm font-semibold text-emerald-300">Receiver</div>
            <div className="mt-4">
              {ackReceived ? (
                <div className="inline-block rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 uppercase tracking-wide">
                  ACK {currentFrame} Sent
                </div>
              ) : frameSent ? (
                <div className="inline-block rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white uppercase tracking-wide">
                  Frame {currentFrame} Received
                </div>
              ) : (
                <div className="inline-block rounded-xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-300 uppercase tracking-wide">
                  Awaiting Transmission
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">Protocol Snapshot</h2>
          <p className="mt-2 text-sm text-slate-300">
            Stop-and-Wait transmits exactly one outstanding frame at a time. The sender blocks until
            an acknowledgement is received or a timeout expires.
          </p>
          <div className="mt-5 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-900 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">
                Advantages
              </p>
              <ul className="mt-2 space-y-2 text-slate-300">
                <li>• Straightforward to implement</li>
                <li>• Minimal buffering requirements</li>
                <li>• Predictable control flow</li>
              </ul>
            </div>
            <div className="rounded-xl border border-slate-900 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-rose-400">
                Limitations
              </p>
              <ul className="mt-2 space-y-2 text-slate-300">
                <li>• Channel idle time between frames</li>
                <li>• Inefficient on high-latency links</li>
                <li>• Throughput capped by RTT</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">Operational Timeline</h2>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            {[
              "Sender transmits a frame and starts a timer.",
              "Receiver validates the frame and returns an acknowledgement.",
              "Sender clears the timer upon receiving the ACK.",
              "Next frame dispatch begins immediately after acknowledgement.",
            ].map((step, index) => (
              <div key={step} className="flex items-start gap-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-slate-50">
                  {index + 1}
                </div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-inner">
        <h2 className="text-xl font-semibold text-white">Evaluation Checklist</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.25em] text-blue-300">Laboratory Notes</p>
            <ul className="mt-2 space-y-2">
              <li>• Timer expiry triggers frame retransmission.</li>
              <li>• ACK loss is equivalent to frame loss for the sender.</li>
              <li>• Sequence numbers alternate between 0 and 1.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-900 bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.25em] text-blue-300">Presentation Tips</p>
            <ul className="mt-2 space-y-2">
              <li>• Highlight its role as a baseline for Go-Back-N.</li>
              <li>• Emphasise reliability versus efficiency trade-off.</li>
              <li>• Showcase simulation to explain acknowledgement flow.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
