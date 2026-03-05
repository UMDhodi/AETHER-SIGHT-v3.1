"use client";

import dynamic from 'next/dynamic';
import { Crosshair, ShieldAlert, Satellite, Zap, Activity } from 'lucide-react';

const SpyMap = dynamic(() => import('@/app/components/SpyMap'), { ssr: false });

export default function Home() {
  return (
    <main className="h-screen w-screen bg-black text-emerald-500 overflow-hidden font-mono flex flex-col">
      {/* Header */}
      <header className="border-b border-emerald-900/50 p-4 flex justify-between items-center bg-black/80 backdrop-blur-md z-20">
        <div className="flex items-center gap-2">
          <Zap className="animate-pulse" />
          <h1 className="text-xl font-bold tracking-widest uppercase tracking-tighter">
            AETHER-SIGHT v3.1 // US-GOV-AUTH
          </h1>
        </div>
        <div className="text-xs space-x-4 opacity-70 hidden md:flex items-center">
          <span>LAT: 38.8977° N</span>
          <span>LON: 77.0365° W</span>
          <div className="h-4 w-[1px] bg-emerald-900/50mx-2" />
          <span className="text-red-500 underline underline-offset-4 font-bold animate-pulse">
            THREAT LEVEL: ELEVATED
          </span>
        </div>
      </header>

      {/* Main Grid: 12 Columns Total */}
      <div className="flex-1 grid grid-cols-12 gap-0 overflow-hidden relative">
        
        {/* Left Sidebar (2 Columns) */}
        <aside className="hidden lg:flex col-span-2 border-r border-emerald-900/30 p-4 flex-col gap-6 bg-zinc-950/80 z-10">
          {/* Active Orbits */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold border-b border-emerald-800 pb-1 flex items-center gap-2">
              <Satellite size={14} /> ACTIVE ORBITS
            </h2>
            <div className="text-[10px] space-y-1 opacity-80">
              <div className="flex justify-between"><span>ISS (ZARYA)</span><span className="text-emerald-400 font-bold">TRACKING</span></div>
              <div className="flex justify-between"><span>STARLINK-312</span><span className="text-zinc-600">IDLE</span></div>
              <div className="flex justify-between text-red-400 font-bold"><span>KH-11 SPY</span><span>ENCRYPTED</span></div>
            </div>
          </div>

          {/* Updated System Status */}
          <div className="mt-auto space-y-2 p-2 border border-emerald-900/30 bg-black/40">
            <h2 className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 uppercase">
              <Activity size={12} /> System Status
            </h2>
            <div className="text-[9px] space-y-1">
              <div className="flex justify-between">
                <span>DATA_SRC:</span>
                <span className="text-emerald-400">OPEN_STREET_MAP</span>
              </div>
              <div className="flex justify-between">
                <span>ENCRYPTION:</span>
                <span className="text-emerald-400">OFFLINE_READY</span>
              </div>
              <div className="flex justify-between">
                <span>BILLING:</span>
                <span className="text-blue-400">BYPASSED_SECURE</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Map (8 Columns) */}
        <section className="col-span-12 lg:col-span-8 relative bg-zinc-900 overflow-hidden">
          <SpyMap />

          {/* Radar Sweep Animation */}
          <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] 
                            bg-[conic-gradient(from_0deg,transparent_0deg,rgba(16,185,129,0.1)_360deg)] 
                            animate-[spin_4s_linear_infinite]" />
          </div>
          
          {/* HUD Overlay Components */}
          <div className="absolute inset-0 pointer-events-none z-10">
            {/* Corners */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-emerald-500/30" />
            <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-emerald-500/30" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-emerald-500/30" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-emerald-500/30" />

            {/* Static Crosshair */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="w-full h-[1px] bg-emerald-500/40 absolute" />
              <div className="h-full w-[1px] bg-emerald-500/40 absolute" />
              <Crosshair size={180} strokeWidth={0.5} className="text-emerald-500" />
            </div>
          </div>
        </section>

        {/* Right Sidebar (2 Columns) */}
        <aside className="hidden lg:flex col-span-2 border-l border-emerald-900/30 p-4 flex-col bg-zinc-950/80 z-10">
          <div className="space-y-2">
            <h2 className="text-xs font-bold border-b border-red-900 pb-1 flex items-center gap-2 text-red-500 uppercase">
              <ShieldAlert size={14} /> Threat Intel
            </h2>
            <div id="missile-feed" className="text-[10px] space-y-3">
              <div className="p-2 border border-red-900/30 bg-red-950/10">
                <p className="font-bold text-red-500 uppercase">Packet Intercept</p>
                <p className="opacity-70 mt-1">Satellite signal degradation detected in North Atlantic.</p>
                <p className="text-[8px] mt-1 text-zinc-600">REF: STRATCOM-0992</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="h-8 bg-black border-t border-emerald-900/50 flex items-center px-4 text-[9px] justify-between z-20">
        <div className="flex items-center">
          <span className="animate-pulse mr-2 text-emerald-500">●</span> 
          CORE_ENGINE: ACTIVE // ENCRYPTION: AES-256 // LOCAL_USER: VIVAAN_P
        </div>
        <div className="hidden sm:block opacity-40 uppercase tracking-tighter">
          Proprietary US Gov Spatial Intel System // No Unauthorized Access
        </div>
      </footer>
    </main>
  );
}