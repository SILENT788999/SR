/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Gauge, Zap, Flame, ShieldAlert, Cpu, Wrench } from "lucide-react";

interface GpuBoostControlProps {
  playAudio: (type: "click" | "hover" | "toggle-on" | "toggle-off" | "boost") => void;
}

export default function GpuBoostControl({ playAudio }: GpuBoostControlProps) {
  // Overclocking slide states
  const [coreOffset, setCoreOffset] = useState<number>(0);
  const [memOffset, setMemOffset] = useState<number>(0);
  const [powerLimit, setPowerLimit] = useState<number>(100);
  const [boostLevel, setBoostLevel] = useState<"IDLE" | "SAFE" | "GAMING" | "EXTREME">("IDLE");
  const [voltage, setVoltage] = useState<string>("STOCK");

  // Automated Profile Boost application
  const applyPresetProfile = (level: "SAFE" | "GAMING" | "EXTREME") => {
    playAudio("boost");
    setBoostLevel(level);

    if (level === "SAFE") {
      setCoreOffset(50);
      setMemOffset(100);
      setPowerLimit(110);
      setVoltage("STOCK");
    } else if (level === "GAMING") {
      setCoreOffset(120);
      setMemOffset(300);
      setPowerLimit(115);
      setVoltage("STOCK (+10mV)");
    } else if (level === "EXTREME") {
      setCoreOffset(200);
      setMemOffset(500);
      setPowerLimit(120);
      setVoltage("VOLTAGE_BUMP (+50mV)");
    }
  };

  const handleReset = () => {
    playAudio("click");
    setBoostLevel("IDLE");
    setCoreOffset(0);
    setMemOffset(0);
    setPowerLimit(100);
    setVoltage("STOCK");
  };

  // Dynamically calculate temperatures/status based on clock offsets
  const baseTemperature = 55; // Celcius
  const computedTemperature = Math.min(95, baseTemperature + Math.round((coreOffset / 10) + (powerLimit - 100) / 2));
  const computedWatts = Math.round(250 * (powerLimit / 100));

  return (
    <div className="flex flex-col gap-6 text-white p-1">
      {/* GPU core status banner specs */}
      <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-semibold font-display uppercase tracking-widest text-zinc-150">
                NVIDIA GeForce RTX 4080 Core Die
              </h2>
              <p className="text-[10px] font-mono text-zinc-400">
                NVIDIA DISPLAY DRIVER: 551.86 • API CORE: VULKAN 1.3 • CUDA GRID: 12.4
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase text-zinc-400">Boost Level:</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black ${
              boostLevel === "IDLE" ? "bg-zinc-950 text-zinc-400 border border-zinc-850" :
              boostLevel === "SAFE" ? "bg-green-950/40 text-green-400 border border-green-900/30" :
              boostLevel === "GAMING" ? "bg-yellow-950/40 text-yellow-400 border border-yellow-900/30" :
              "bg-red-950/40 text-[#ff003c] border border-red-900/30 animate-pulse"
            }`}>
              {boostLevel === "IDLE" ? "STOCK CONTROLS" : `${boostLevel}_PROFILED`}
            </span>
          </div>
        </div>

        {/* Live Gauges Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="bg-zinc-950/70 border border-zinc-900 p-4 rounded-xl">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Interactive Core Temp</span>
            <div className="text-2xl font-bold font-mono mt-2 flex items-center justify-center gap-1.5">
              <Flame className={`w-5 h-5 ${computedTemperature > 80 ? 'text-red-500 animate-ping' : 'text-orange-400'}`} />
              <span className={computedTemperature > 80 ? "text-red-400 font-bold" : "text-zinc-100"}>
                {computedTemperature}°C
              </span>
            </div>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">MAX HEAT CAP: 95°C THROTTLE</p>
          </div>

          <div className="bg-zinc-950/70 border border-zinc-900 p-4 rounded-xl">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">GPU Power draw</span>
            <div className="text-2xl font-bold font-mono mt-2 text-zinc-100">
              {computedWatts}W
            </div>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">TARGET LIMIT: {powerLimit}%</p>
          </div>

          <div className="bg-zinc-950/70 border border-zinc-900 p-4 rounded-xl">
            <span className="text-[10px] font-mono text-zinc-500 uppercase">VRAM Frame allocation</span>
            <div className="text-2xl font-bold font-mono mt-2 text-[#ff0080] drop-shadow-[0_0_8px_rgba(255,0,128,0.4)]">
              8.3 / 16.0 GB
            </div>
            <p className="text-[9px] text-zinc-500 mt-1 uppercase">GRID UTIL: 52% CLOCK</p>
          </div>
        </div>

        {/* Hardware details tag list */}
        <div className="flex flex-wrap text-[10.5px] font-mono text-zinc-400 gap-x-6 gap-y-1.5 bg-zinc-950 p-3 rounded">
          <div>CORE CLOCK: <span className="text-white font-bold">{2520 + coreOffset} MHz</span> <span className="text-zinc-600">({2520} + {coreOffset})</span></div>
          <div>MEM CLOCK: <span className="text-white font-bold">{11200 + memOffset} MHz</span> <span className="text-zinc-600">({11200} + {memOffset})</span></div>
          <div>VOLTAGE STATE: <span className="text-[#ff003c] font-black">{voltage}</span></div>
          <div>SHADER CACHE SIZE: <span className="text-green-400 font-bold">UNLIMITED</span></div>
        </div>
      </div>

      {/* Boost Controllers slider panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Manual overclock core sliders */}
        <div className="sr-glass rounded-xl p-5 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-[#ff003c]" />
            <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
              Manual Overclock Core Offset
            </h3>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-400 uppercase">GPU Core frequency Offset:</span>
              <span className="text-[#ff003c] font-black">+{coreOffset} MHz</span>
            </div>
            <input
              type="range"
              min="0"
              max="200"
              step="10"
              value={coreOffset}
              onChange={(e) => {
                setCoreOffset(Number(e.target.value));
                setBoostLevel("IDLE"); // moving slides resets preset label
              }}
              className="accent-[#ff003c]"
            />
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-400 uppercase">VRAM Core Speed Offset:</span>
              <span className="text-[#ff003c] font-black">+{memOffset} MHz</span>
            </div>
            <input
              type="range"
              min="0"
              max="500"
              step="25"
              value={memOffset}
              onChange={(e) => {
                setMemOffset(Number(e.target.value));
                setBoostLevel("IDLE");
              }}
              className="accent-[#ff003c]"
            />
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-400 uppercase">Voltage Power limit targets:</span>
              <span className="text-white font-bold">{powerLimit}%</span>
            </div>
            <input
              type="range"
              min="100"
              max="120"
              step="5"
              value={powerLimit}
              onChange={(e) => {
                setPowerLimit(Number(e.target.value));
                setBoostLevel("IDLE");
              }}
              className="accent-[#ff003c]"
            />
          </div>

          <div className="flex gap-2 justify-end pt-3 border-t border-zinc-900 mt-2">
            <button
              onClick={handleReset}
              className="px-4 py-1.5 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-400 hover:text-white rounded font-mono uppercase"
            >
              Reset Offsets
            </button>
          </div>
        </div>

        {/* Automatic Boost Profiles choices */}
        <div className="sr-glass rounded-xl p-5 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-[#ffcc00]" />
              <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
                Preset Hyper-Boost Profiles
              </h3>
            </div>
            
            <p className="text-[11px] font-mono text-zinc-400 leading-relaxed mb-4">
              Select an automated hyper-boost tuning profile. The dashboard will automatically calibrate voltage steps and core multipliers for maximum efficiency.
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => applyPresetProfile("SAFE")}
                className="p-3 bg-zinc-950/80 border border-zinc-850 hover:border-green-800 rounded-lg text-left transition hover:scale-[1.02] flex flex-col gap-1 cursor-pointer"
              >
                <span className="text-green-400 text-[10px] font-display font-black tracking-wider block uppercase">SAFE</span>
                <span className="text-[9px] font-mono text-zinc-500 whitespace-nowrap">+50 Core | +100 Mem</span>
              </button>

              <button
                onClick={() => applyPresetProfile("GAMING")}
                className="p-3 bg-zinc-950/80 border border-zinc-850 hover:border-yellow-700 rounded-lg text-left transition hover:scale-[1.02] flex flex-col gap-1 cursor-pointer"
              >
                <span className="text-yellow-400 text-[10px] font-display font-black tracking-wider block uppercase">GAMING</span>
                <span className="text-[9px] font-mono text-zinc-500 whitespace-nowrap">+120 Core | +300 Mem</span>
              </button>

              <button
                onClick={() => applyPresetProfile("EXTREME")}
                className="p-3 bg-zinc-950/80 border border-zinc-850 hover:border-red-600 rounded-lg text-left transition hover:scale-[1.02] flex flex-col gap-1 cursor-pointer"
              >
                <span className="text-red-500 text-[10px] font-display font-black tracking-wider block uppercase">EXTREME</span>
                <span className="text-[9px] font-mono text-zinc-500 whitespace-nowrap">+200 Core | +500 Mem</span>
              </button>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-900/80 p-3 rounded text-zinc-400 flex items-start gap-3 mt-4">
            <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />
            <p className="text-[9px] font-mono leading-relaxed uppercase">
              Extreme Overclock settings voltage-bumps beyond 1.1V. Ensure stable fan profiles and cooling solutions to bypass core thermals scaling!
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
