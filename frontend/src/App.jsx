import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Overview from "./pages/Overview";
import StopAndWait from "./protocols/StopAndWait";
import GoBackN from "./protocols/GoBackN";
import TCPHandshake from "./protocols/TCPHandshake";
import UDPFlow from "./protocols/UDPFlow";
import SelectiveRepeat from "./protocols/SelectiveRepeat";
import HTTP from "./protocols/HTTP";
import DNS from "./protocols/DNS";
import SlidingWindow from "./protocols/SlidingWindow";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative mx-auto flex min-h-screen max-w-[1600px] bg-slate-950/60 backdrop-blur">
        <Sidebar />
        <div className="flex flex-1 flex-col border-l border-slate-900/80">
          <Navbar />
          <main className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950 px-6 py-10 sm:px-10">
            <div className="mx-auto w-full max-w-6xl space-y-10">
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/stop-and-wait" element={<StopAndWait />} />
                <Route path="/go-back-n" element={<GoBackN />} />
                <Route path="/selective-repeat" element={<SelectiveRepeat />} />
                <Route path="/sliding-window" element={<SlidingWindow />} />
                <Route path="/tcp" element={<TCPHandshake />} />
                <Route path="/udp" element={<UDPFlow />} />
                <Route path="/http" element={<HTTP />} />
                <Route path="/dns" element={<DNS />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
