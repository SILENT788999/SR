/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Instance, InstanceStatus, PerformanceMode, RendererType } from "../types";
import { INITIAL_INSTANCES } from "../mockData";
import { 
  Layers, 
  Plus, 
  Play, 
  Square, 
  Trash2, 
  Settings, 
  Cpu, 
  CheckCircle, 
  FileLock, 
  RefreshCw,
  Zap,
  Info,
  ChevronRight
} from "lucide-react";

interface MultiInstanceManagerProps {
  instances: Instance[];
  onUpdateInstances: (newInsts: Instance[]) => void;
  playAudio: (type: "click" | "hover" | "toggle-on" | "toggle-off" | "boost") => void;
}

export default function MultiInstanceManager({ instances, onUpdateInstances, playAudio }: MultiInstanceManagerProps) {
  // Wizard creation state
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardName, setWizardName] = useState("");
  const [wizardRam, setWizardRam] = useState(4096);
  const [wizardDisk, setWizardDisk] = useState(16);
  const [wizardDpi, setWizardDpi] = useState(320);
  const [wizardRoot, setWizardRoot] = useState(false);

  // Cloning simulator state
  const [cloningInstanceId, setCloningInstanceId] = useState<string | null>(null);
  const [cloneType, setCloneType] = useState<"FULL" | "LINKED" | null>(null);
  const [cloneProgress, setCloneProgress] = useState(0);

  // Sync mode state
  const [syncActive, setSyncActive] = useState(false);
  const [masterInstanceId, setMasterInstanceId] = useState("inst-1");

  const startInstance = (id: string) => {
    playAudio("boost");
    onUpdateInstances(instances.map(inst => {
      if (inst.id === id) {
        return { ...inst, status: InstanceStatus.RUNNING, uptimeMs: 1000 };
      }
      return inst;
    }));
  };

  const stopInstance = (id: string) => {
    playAudio("toggle-off");
    onUpdateInstances(instances.map(inst => {
      if (inst.id === id) {
        return { ...inst, status: InstanceStatus.STOPPED, uptimeMs: 0 };
      }
      return inst;
    }));
  };

  const deleteInstance = (id: string) => {
    playAudio("click");
    if (confirm("Are you sure you want to delete this virtual Android partition? This deletes data.img permanently.")) {
      onUpdateInstances(instances.filter(inst => inst.id !== id));
    }
  };

  // Duplicate an instance
  const handleCloneInstance = (id: string, type: "FULL" | "LINKED") => {
    playAudio("boost");
    setCloningInstanceId(id);
    setCloneType(type);
    setCloneProgress(0);

    const targetInstance = instances.find(inst => inst.id === id);
    if (!targetInstance) return;

    // Simulate progress
    const duration = type === "FULL" ? 4000 : 800; // linked takes 0.8s, full takes 4s
    const steps = 10;
    const intervalTime = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setCloneProgress((currentStep / steps) * 100);

      if (currentStep >= steps) {
        clearInterval(interval);

        // Append cloned instance
        const cloneName = `${targetInstance.name} (${type === "FULL" ? "Full-Clone" : "Linked-Clone"})`;
        const newInstance: Instance = {
          ...targetInstance,
          id: `inst-clone-${Date.now()}`,
          name: cloneName,
          status: InstanceStatus.STOPPED,
          uptimeMs: 0,
          adbPort: targetInstance.adbPort + 2,
          createdAt: Date.now(),
          diskUsedGB: type === "LINKED" ? 1.2 : targetInstance.diskUsedGB, // link only disk changes
        };

        onUpdateInstances([...instances, newInstance]);
        setCloningInstanceId(null);
        setCloneType(null);
      }
    }, intervalTime);
  };

  // Handle Wizard Submission
  const handleFinishWizard = () => {
    playAudio("boost");
    const newInstance: Instance = {
      id: `inst-wiz-${Date.now()}`,
      name: wizardName || `Instance #${instances.length + 1}`,
      androidVersion: 27,
      status: InstanceStatus.STOPPED,
      ramMB: wizardRam,
      diskGB: wizardDisk,
      resolutionWidth: 1280,
      resolutionHeight: 720,
      dpi: wizardDpi,
      rootEnabled: wizardRoot,
      createdAt: Date.now(),
      lastUsedAt: null,
      uptimeMs: 0,
      adbPort: 5560 + instances.length * 2,
      renderer: RendererType.AUTO,
      performanceMode: PerformanceMode.BALANCED,
      gameCount: 0,
      diskUsedGB: 1.5
    };

    onUpdateInstances([...instances, newInstance]);
    setShowWizard(false);
    // Reset parameters
    setWizardName("");
    setWizardStep(1);
    setWizardRam(4096);
    setWizardDisk(16);
    setWizardRoot(false);
  };

  return (
    <div className="flex flex-col gap-6 text-white p-1">
      {/* Wizard Backdrop and Modal */}
      {showWizard && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="sr-glass-heavy w-full max-w-lg rounded-2xl p-6 relative flex flex-col gap-5">
            <h3 className="text-sm font-bold font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-800 pb-3">
              Instance Wizard: Create Android API 27 Node
            </h3>

            {/* Steps indicator */}
            <div className="flex justify-between text-[11px] font-mono text-zinc-400">
              <span className={wizardStep >= 1 ? "text-[#ff003c]" : ""}>1. Profile</span>
              <ChevronRight className="w-3 h-3 text-zinc-600 align-middle" />
              <span className={wizardStep >= 2 ? "text-[#ff003c]" : ""}>2. Resources</span>
              <ChevronRight className="w-3 h-3 text-zinc-600" />
              <span className={wizardStep >= 3 ? "text-[#ff003c]" : ""}>3. Authorization & Finish</span>
            </div>

            {wizardStep === 1 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">Instance Identifier Name</label>
                  <input
                    type="text"
                    value={wizardName}
                    onChange={(e) => setWizardName(e.target.value)}
                    className="px-3 py-2 bg-zinc-950 border border-zinc-850 rounded text-xs text-zinc-100 placeholder:text-zinc-650 font-display outline-none focus:border-[#ff003c]"
                    placeholder="e.g. Bot Farm Node 1"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">Android Oreo Version Build</label>
                  <div className="px-3 py-2 bg-zinc-950 border border-zinc-900 rounded text-xs text-zinc-400 font-mono">
                    Android Oreo 8.1 Base System Image (API Level 27, x86_64) ONLY
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase">DPI Density Profile</label>
                  <select
                    value={wizardDpi}
                    onChange={(e) => setWizardDpi(Number(e.target.value))}
                    className="px-3 py-2 bg-zinc-950 border border-zinc-850 rounded text-xs text-zinc-200 outline-none"
                  >
                    <option value={160}>LDPI (160)</option>
                    <option value={240}>MDPI (240)</option>
                    <option value={320}>HDPI (320)</option>
                    <option value={480}>XHDPI (480)</option>
                  </select>
                </div>
              </div>
            )}

            {wizardStep === 2 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-400 uppercase">Virtual System RAM:</span>
                    <span className="text-white font-bold">{wizardRam / 1024} GB</span>
                  </div>
                  <input
                    type="range"
                    min="1024"
                    max="16384"
                    step="1024"
                    value={wizardRam}
                    onChange={(e) => setWizardRam(Number(e.target.value))}
                    className="accent-[#ff003c]"
                  />
                  <p className="text-[10px] text-zinc-400 font-mono">Requires physical RAM backer allocation.</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-400 uppercase">Virtual Storage:</span>
                    <span className="text-white font-bold">{wizardDisk} GB</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="128"
                    step="8"
                    value={wizardDisk}
                    onChange={(e) => setWizardDisk(Number(e.target.value))}
                    className="accent-[#ff003c]"
                  />
                  <p className="text-[10px] text-zinc-400 font-mono">Creates data.img block partition format.</p>
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3 bg-zinc-950/80 p-3 rounded-lg border border-zinc-900">
                  <input
                    type="checkbox"
                    checked={wizardRoot}
                    onChange={(e) => setWizardRoot(e.target.checked)}
                    id="rootBox"
                    className="mt-1 accent-[#ff003c] cursor-pointer"
                  />
                  <div className="flex flex-col">
                    <label htmlFor="rootBox" className="text-xs font-semibold text-zinc-200 cursor-pointer select-none">
                      Enable Superuser Root Privileges
                    </label>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
                      Installs the superuser + binary package to the virtual /system region. WARNING: Anti-cheat filters may flag this instance!
                    </p>
                  </div>
                </div>

                <div className="bg-[#ff003c]/10 border border-[#ff003c]/20 p-3 rounded text-xs flex gap-2 text-zinc-300">
                  <Info className="w-5 h-5 text-[#ff003c] shrink-0" />
                  <p className="text-[10px] font-mono leading-relaxed">
                    By confirming, the engine will provision virtual caches and structures under your user directory.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation button arrays inside modal wizard */}
            <div className="flex justify-between items-center pt-3 border-t border-zinc-900 mt-2">
              <button
                onClick={() => {
                  playAudio("click");
                  setShowWizard(false);
                }}
                className="px-4 py-2 border border-zinc-800 rounded text-xs font-mono text-zinc-400 hover:text-white hover:border-[#ff003c]/30"
              >
                Cancel
              </button>

              <div className="flex gap-2">
                {wizardStep > 1 && (
                  <button
                    onClick={() => {
                      playAudio("click");
                      setWizardStep(wizardStep - 1);
                    }}
                    className="px-4 py-2 border border-zinc-800 rounded text-xs font-mono text-zinc-300 hover:text-white"
                  >
                    Back
                  </button>
                )}

                {wizardStep < 3 ? (
                  <button
                    onClick={() => {
                      playAudio("click");
                      setWizardStep(wizardStep + 1);
                    }}
                    className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono rounded"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleFinishWizard}
                    className="px-5 py-2 bg-gradient-to-r from-[#ff003c] to-[#ff0080] rounded text-xs font-display font-semibold uppercase tracking-wider"
                  >
                    Create Node
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Synchronized Sync Header Section */}
      <div className="sr-glass rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold font-display uppercase tracking-widest text-zinc-150">
              Instance Controller Hub
            </h2>
            <p className="text-[11px] font-mono text-zinc-400">
              RUNNING NODES: <span className="text-green-400 font-bold">{instances.filter(i => i.status === InstanceStatus.RUNNING).length}</span> • OFFLINE PARTITIONS: <span className="text-zinc-500">{instances.filter(i => i.status === InstanceStatus.STOPPED).length}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Sync mode switch */}
          <div className="flex items-center gap-2 border-r border-zinc-800 pr-4">
            <span className="text-[11px] font-mono text-zinc-400 uppercase">Input Sync Mode:</span>
            <button
              onClick={() => {
                playAudio(syncActive ? "toggle-off" : "toggle-on");
                setSyncActive(!syncActive);
              }}
              className={`px-3 py-1.5 font-mono text-xs font-bold rounded flex items-center gap-1.5 transition ${
                syncActive 
                  ? "bg-blue-600 text-white shadow-[0_0_12px_rgba(0,100,255,0.4)]" 
                  : "bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-zinc-300"
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${syncActive ? "animate-pulse" : ""}`} />
              {syncActive ? "SYNC: ENABLED (MIRROR)" : "SYNC: DISABLED"}
            </button>
          </div>

          <button
            onClick={() => {
              playAudio("boost");
              setShowWizard(true);
            }}
            className="px-4 py-2 flex items-center gap-1.5 bg-[#ff003c] hover:bg-[#ff003c]/90 rounded text-xs font-display font-semibold uppercase tracking-wider cursor-pointer shadow-[0_0_15px_rgba(255,0,60,0.3)] transition-all"
          >
            <Plus className="w-4 h-4" />
            + New Instance
          </button>
        </div>
      </div>

      {/* Cloning indicator overlay alert */}
      {cloningInstanceId && (
        <div className="bg-[#ff003c]/10 border border-[#ff003c]/20 rounded-lg p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-[#ff003c] animate-spin" />
            <div>
              <p className="text-xs font-semibold font-display uppercase text-zinc-150">
                CLONING EMULATOR SECTOR INSTANCE
              </p>
              <p className="text-[11px] font-mono text-zinc-400">
                Type: <span className="text-white font-bold">{cloneType}</span> CLONE • Splitting file blocks blocks in progress...
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-32 bg-zinc-900 rounded-full h-2">
              <div 
                className="bg-[#ff003c] h-2 rounded-full transition-all duration-300"
                style={{ width: `${cloneProgress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-[#ff003c] font-black">{Math.round(cloneProgress)}%</span>
          </div>
        </div>
      )}

      {/* Instance listings grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {instances.map((inst) => {
          const isRunning = inst.status === InstanceStatus.RUNNING;
          return (
            <div 
              key={inst.id} 
              className={`sr-glass rounded-xl p-5 hover:border-[#ff003c]/40 transition duration-300 ${
                isRunning ? "border-l-4 border-l-green-500" : ""
              }`}
            >
              {/* Card header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold font-display tracking-widest text-zinc-100 flex items-center gap-2">
                    {inst.name}
                    {inst.rootEnabled && (
                      <span className="text-[9px] font-mono font-bold bg-[#ff003c]/20 text-[#ff003c] border border-[#ff003c]/30 px-1 py-[0.5px] rounded select-none">
                        ROOT
                      </span>
                    )}
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-400 uppercase mt-0.5">
                    Android build version API {inst.androidVersion} • PORT: {inst.adbPort}
                  </p>
                </div>

                <div className={`w-2.5 h-2.5 rounded-full ${
                  isRunning ? "bg-green-500 shadow-[0_0_8px_#10b981]" : "bg-zinc-650"
                }`} />
              </div>

              {/* Resource specs lists */}
              <div className="grid grid-cols-2 gap-3 bg-zinc-950/60 p-3 rounded-lg text-xs font-mono text-zinc-300 mb-4">
                <div className="flex items-center gap-1.5 text-zinc-400">
                  <Cpu className="w-3.5 h-3.5 text-zinc-550" />
                  <span>RAM: {inst.ramMB / 1024} GB</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-400">
                  <FileLock className="w-3.5 h-3.5 text-zinc-550" />
                  <span>Storage: {inst.diskGB} GB</span>
                </div>
                <div className="text-[10px] text-zinc-500 col-span-2">
                  DENSITY: {inst.dpi} DPI • DISK SPACE: {inst.diskUsedGB} GB used
                </div>
              </div>

              {/* Control triggers */}
              <div className="flex gap-2 items-center justify-between">
                <div>
                  {isRunning ? (
                    <button
                      onClick={() => stopInstance(inst.id)}
                      className="px-3 py-1.5 min-w-[70px] bg-red-950/40 text-red-200 border border-red-900/30 hover:border-red-500 hover:text-white rounded text-xs font-semibold cursor-pointer transition uppercase font-display"
                    >
                      <Square className="w-3 h-3 inline mr-1 align-middle" />
                      Stop
                    </button>
                  ) : (
                    <button
                      onClick={() => startInstance(inst.id)}
                      className="px-3 py-1.5 min-w-[70px] bg-green-950/40 text-green-200 border border-green-900/30 hover:border-green-500 hover:text-white rounded text-xs font-semibold cursor-pointer transition uppercase font-display"
                    >
                      <Play className="w-3 h-3 inline mr-1 align-middle fill-green-400" />
                      Start
                    </button>
                  )}
                </div>

                <div className="flex gap-1">
                  {/* Clone buttons */}
                  <div className="relative group">
                    <button
                      disabled={cloningInstanceId !== null}
                      className="p-1.5 border border-zinc-800 hover:border-[#ff003c] text-zinc-400 hover:text-white rounded text-xs font-mono flex items-center transition disabled:opacity-40"
                    >
                      <Settings className="w-3.5 h-3.5" />
                    </button>
                    {/* Hover floating cloning choices tooltip */}
                    <div className="absolute right-0 bottom-full mb-1 bg-zinc-950 text-[10px] w-28 rounded shadow-lg border border-zinc-800 p-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all z-10 font-mono">
                      <button
                        onClick={() => handleCloneInstance(inst.id, "LINKED")}
                        className="w-full text-left px-2 py-1 text-zinc-300 hover:text-white hover:bg-zinc-900 rounded"
                      >
                        Linked Clone
                      </button>
                      <button
                        onClick={() => handleCloneInstance(inst.id, "FULL")}
                        className="w-full text-left px-2 py-1 text-zinc-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:to-red-400 rounded"
                      >
                        Full Copy
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteInstance(inst.id)}
                    className="p-1.5 border border-zinc-800 bg-red-950/20 hover:border-red-600 text-red-400 hover:text-red-100 rounded text-xs cursor-pointer transition"
                    title="Delete Device Partition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
