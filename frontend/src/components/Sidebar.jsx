import React from "react";
import { NavLink } from "react-router-dom";
import { navigationItems } from "../data/navigation";

const Sidebar = () => {
  return (
    <aside className="hidden w-72 flex-col border-r border-slate-900/80 bg-slate-950/90 p-6 text-slate-200 shadow-[inset_-1px_0_0_rgba(15,23,42,0.7)] lg:flex">
      <div className="mb-8 space-y-2">
        <div className="text-xs uppercase tracking-[0.35em] text-blue-400/80">
          Capstone 2025
        </div>
        <h1 className="text-2xl font-semibold text-white">
          Protocol Navigator
        </h1>
        <p className="text-xs text-slate-400">
          Explore simulations for core transport and application layer flows.
        </p>
      </div>

      <nav className="flex-1 space-y-1">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              [
                "group flex flex-col rounded-xl border border-transparent px-4 py-3 transition",
                "hover:border-slate-700 hover:bg-slate-900/70",
                isActive
                  ? "border-blue-500/60 bg-slate-900/90 text-white shadow-lg"
                  : "text-slate-300",
              ].join(" ")
            }
          >
            <span className="text-sm font-semibold">{item.name}</span>
            <span
              className="text-[11px] uppercase tracking-[0.28em] text-slate-500 transition group-hover:text-slate-300"
            >
              {item.path === "/" ? "Summary" : "Simulation"}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 rounded-xl border border-slate-900/80 bg-slate-900/60 p-4 text-xs text-slate-400">
        <p className="font-semibold text-slate-200">
          Submission Essentials
        </p>
        <p className="mt-2">
          Include this dashboard link in the report appendix and viva
          presentation for hands-on demonstrations.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
