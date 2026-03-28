import React, { useState } from "react";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

export default function UDPFlow() {
  const [packets, setPackets] = useState([]);
  const [received, setReceived] = useState([]);

  const sendPackets = () => {
    setPackets([]);
    setReceived([]);
    const packetCount = 5;
    
    for (let i = 0; i < packetCount; i++) {
      setTimeout(() => {
        setPackets((prev) => [...prev, i + 1]);
        // Simulate packet loss (packet 3 is lost)
        if (i + 1 !== 3) {
          setTimeout(() => {
            setReceived((prev) => [...prev, i + 1]);
          }, 400);
        }
      }, i * 300);
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-400/80">
            Connectionless Delivery
          </p>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            UDP Transmission Flow
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Visualise User Datagram Protocol behaviour with best-effort delivery, demonstrating
            packet drops and the absence of acknowledgement or retransmission mechanisms.
          </p>
        </div>
        <button
          onClick={sendPackets}
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
        >
          Send Packets
        </button>
      </div>

      <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-8 shadow-xl">
        <div className="flex flex-col items-center gap-10">
          <div className="w-full max-w-3xl rounded-2xl border border-slate-900 bg-slate-950/80 p-6">
            <div className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
              Sender Application
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {[1, 2, 3, 4, 5].map((num) => (
                <MotionDiv
                  key={num}
                  className={`flex h-16 w-16 items-center justify-center rounded-xl text-lg font-semibold ${
                    packets.includes(num)
                      ? "bg-blue-500 text-white shadow-lg"
                      : "bg-slate-800 text-slate-300"
                  }`}
                  initial={{ scale: 0.8 }}
                  animate={{
                    scale: packets.includes(num) ? 1 : 0.85,
                    opacity: packets.includes(num) ? 1 : 0.6,
                  }}
                >
                  {num}
                </MotionDiv>
              ))}
            </div>
          </div>

          <div className="relative w-full max-w-3xl rounded-2xl border border-slate-900 bg-slate-950/80 p-6">
            <div className="text-center text-xs uppercase tracking-[0.3em] text-slate-500">
              Network Core • Best Effort
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {packets.map((packet) => (
                <MotionDiv
                  key={packet}
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500 text-sm font-semibold text-slate-950 shadow-lg"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                >
                  {packet}
                </MotionDiv>
              ))}
            </div>
            {packets.includes(3) && !received.includes(3) && (
              <MotionDiv
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-x-0 bottom-6 text-center text-sm font-semibold text-rose-400"
              >
                Packet 3 dropped in transit — no recovery attempted.
              </MotionDiv>
            )}
          </div>

          <div className="w-full max-w-3xl rounded-2xl border border-slate-900 bg-slate-950/80 p-6">
            <div className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">
              Receiver Application
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {[1, 2, 3, 4, 5].map((num) => (
                <MotionDiv
                  key={num}
                  className={`flex h-16 w-16 items-center justify-center rounded-xl text-lg font-semibold ${
                    received.includes(num)
                      ? "bg-emerald-500 text-slate-950 shadow-lg"
                      : num === 3 && packets.includes(3)
                      ? "bg-rose-500 text-white shadow-lg"
                      : "bg-slate-800 text-slate-300"
                  }`}
                  initial={{ scale: 0.8 }}
                  animate={{
                    scale:
                      received.includes(num) || (num === 3 && packets.includes(3)) ? 1 : 0.85,
                    opacity:
                      received.includes(num) || (num === 3 && packets.includes(3)) ? 1 : 0.6,
                  }}
                >
                  {received.includes(num)
                    ? "✓"
                    : num === 3 && packets.includes(3)
                    ? "✗"
                    : num}
                </MotionDiv>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">UDP Characteristics</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>✓ Connectionless transport with zero handshake overhead.</li>
            <li>✓ Minimal header size enables faster datagram turnaround.</li>
            <li>✓ Ideal for latency-sensitive workloads that can tolerate loss.</li>
            <li>✗ Delivery, ordering, and integrity are not guaranteed.</li>
            <li>✗ Error recovery must be implemented at the application layer.</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-900/80 bg-slate-950/70 p-6 shadow-md">
          <h2 className="text-xl font-semibold text-white">Industry Use Cases</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>• Domain Name System (DNS)</li>
            <li>• Streaming media (live video/audio)</li>
            <li>• Real-time multiplayer gaming</li>
            <li>• Voice over IP (VoIP) and telepresence</li>
            <li>• Dynamic Host Configuration Protocol (DHCP)</li>
            <li>• Simple Network Management Protocol (SNMP)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

