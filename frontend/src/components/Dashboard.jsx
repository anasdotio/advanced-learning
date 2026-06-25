import React from "react";
import SideBar from "./SideBar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <div className="flex h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(24,24,27,0.98),_rgba(3,7,18,1)_72%)] text-zinc-100">
        <aside className="flex w-72 flex-shrink-0 border-r border-white/5 bg-zinc-950/95 backdrop-blur-xl">
          <SideBar />
        </aside>

        <main className="flex min-w-0 flex-1">
          <section className="flex min-w-0 flex-[1.1] flex-col border-r border-white/5 bg-zinc-950/75">
            <Outlet />
          </section>
          <section className="flex min-w-0 flex-1 flex-col bg-zinc-900/80">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-3 text-xs uppercase tracking-[0.24em] text-zinc-400">
              <span>Preview</span>
              <span>Live frame</span>
            </div>

            <div className="flex-1 overflow-hidden p-4">
              <iframe
                width="100%"
                height="100%"
                src="http://localhost:5174"
                frameBorder="0"
                className="h-full w-full rounded-2xl border border-white/5 bg-zinc-950 shadow-2xl shadow-black/40"
              ></iframe>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
