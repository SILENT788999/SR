/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { 
  Flame, 
  Cpu, 
  Layers, 
  Gamepad, 
  Settings, 
  Monitor, 
  Sliders, 
  Volume2, 
  CirclePlay,
  Grid,
  TrendingUp,
  Clock,
  ArrowRight,
  Maximize2,
  Trash2,
  Lock,
  Unlock,
  AlertTriangle,
  UploadCloud,
  FileCode,
  Search,
  Check,
  Power,
  Tv,
  HelpCircle,
  FolderOpen,
  VolumeX,
  Compass,
  RefreshCw
} from "lucide-react";

import { 
  Instance, 
  InstanceStatus, 
  PerformanceMode, 
  RendererType, 
  Game, 
  KeyMapping 
} from "./types";

import { 
  INITIAL_GAMES, 
  INITIAL_INSTANCES, 
  DEFAULT_KEY_MAPPING 
} from "./mockData";

import { SynthEffects, formatBytes, formatDuration } from "./utils";

import SplashScreen from "./components/SplashScreen";
import KeyMappingEditor from "./components/KeyMappingEditor";
import MultiInstanceManager from "./components/MultiInstanceManager";
import ControlsTester from "./components/ControlsTester";
import GpuBoostControl from "./components/GpuBoostControl";
import AndroidEmulatorSIM from "./components/AndroidEmulatorSIM";

export default function App() {
  const [booting, setBooting] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("DASHBOARD");

  // Core App states
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [instances, setInstances] = useState<Instance[]>(INITIAL_INSTANCES);
  const [keymappings, setKeymappings] = useState<KeyMapping[]>(DEFAULT_KEY_MAPPING);
  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>(PerformanceMode.BALANCED);
  
  // Game Center details slider states
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [activeGameSim, setActiveGameSim] = useState<string | null>(null);
  const [apkUploading, setApkUploading] = useState<boolean>(false);
  const [apkProgress, setApkProgress] = useState<number>(0);

  // Stats monitoring simulation states
  const [liveFps, setLiveFps] = useState<number>(144);
  const [cpuUsage, setCpuUsage] = useState<number>(34);
  const [gpuTemp, setGpuTemp] = useState<number>(67);
  const [ramUsed, setRamUsed] = useState<number>(12.4);

  // Telemetry chart histories
  const [history, setHistory] = useState<any[]>(
    Array.from({ length: 15 }, (_, i) => ({
      time: i + "s",
      fps: 144 + Math.round((Math.random() - 0.5) * 8),
      cpu: 34 + Math.round((Math.random() - 0.5) * 6),
      gpu: 67 + Math.round((Math.random() - 0.5) * 4),
      timeMs: 8.3 + (Math.random() - 0.5) * 1.5
    }))
  );

  // Beast Mode overlay countdown states
  const [showBeastConfirm, setShowBeastConfirm] = useState<boolean>(false);
  const [beastCountdown, setBeastCountdown] = useState<number>(5);

  // State configurations for individual segments
  const [allocatedRam, setAllocatedRam] = useState<number>(8);
  const [allocatedCores, setAllocatedCores] = useState<number>(4);
  const [renderer, setRenderer] = useState<RendererType>(RendererType.VULKAN);
  const [vsync, setVsync] = useState<boolean>(false);
  const [fpsCap, setFpsCap] = useState<number>(144);
  const [antialiasing, setAntialiasing] = useState<string>("MSAA_4X");
  const [displayResolution, setDisplayResolution] = useState<string>("1920x1080");
  const [overlayEnabled, setOverlayEnabled] = useState<boolean>(true);
  const [overlayPosition, setOverlayPosition] = useState<string>("top-right");
  const [overlaySize, setOverlaySize] = useState<string>("medium");
  const [screenshotFolder, setScreenshotFolder] = useState<string>("C:\\Users\\Gamer\\Pictures\\SREmulator");

  // Search filter for global settings
  const [settingsFilter, setSettingsFilter] = useState<string>("");

  const playAudio = (type: "click" | "hover" | "toggle-on" | "toggle-off" | "boost") => {
    if (soundEnabled) {
      SynthEffects.play(type);
    }
  };

  // Telemetry sliding calculations loop
  useEffect(() => {
    if (booting) return;

    const interval = setInterval(() => {
      // Small randomized fluctuations based on active Performance Mode
      let multiplier = 1;
      let baseFps = 144;
      if (performanceMode === PerformanceMode.ECO) {
        multiplier = 0.5;
        baseFps = 30;
      } else if (performanceMode === PerformanceMode.TURBO) {
        multiplier = 1.3;
        baseFps = 180;
      } else if (performanceMode === PerformanceMode.BEAST_MODE) {
        multiplier = 1.6;
        baseFps = 240;
      }

      const nextFps = Math.max(10, baseFps + Math.round((Math.random() - 0.5) * 10 * multiplier));
      const nextCpu = Math.max(5, Math.min(100, Math.round(30 + (Math.random() - 0.5) * 15 * multiplier)));
      const nextGpu = Math.max(40, Math.min(100, Math.round(62 + (Math.random() - 0.5) * 8 * multiplier)));
      const nextRam = Math.max(4, Math.min(32, Number((11.5 + (Math.random() - 0.5) * 2 * multiplier).toFixed(1))));
      const nextTimeMs = Number((1000 / nextFps).toFixed(1));

      setLiveFps(nextFps);
      setCpuUsage(nextCpu);
      setGpuTemp(nextGpu);
      setRamUsed(nextRam);

      setHistory(prev => {
        const offsetHistory = prev.slice(1);
        return [
          ...offsetHistory,
          {
            time: "now",
            fps: nextFps,
            cpu: nextCpu,
            gpu: nextGpu,
            timeMs: nextTimeMs
          }
        ];
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [booting, performanceMode]);

  // Beast Mode timer countdown loop
  useEffect(() => {
    if (showBeastConfirm && beastCountdown > 0) {
      const timer = setTimeout(() => {
        setBeastCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (showBeastConfirm && beastCountdown === 0) {
      // Countdown finished, button is active to confirm
    }
  }, [showBeastConfirm, beastCountdown]);

  // Launch Game sequence simulator
  const handleLaunchGame = (gameId: string) => {
    playAudio("boost");
    setGames(prev => prev.map(g => {
      if (g.id === gameId) {
        return { ...g, status: "playing" as const };
      }
      return g;
    }));
    alert(`ENGINE: Connected to ADB serial 127.0.0.1:5555. Direct launching target build ${gameId}...`);
  };

  const handleStopGame = (gameId: string) => {
    playAudio("toggle-off");
    setGames(prev => prev.map(g => {
      if (g.id === gameId) {
        return { ...g, status: "idle" as const };
      }
      return g;
    }));
  };

  const toggleFavorite = (gameId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playAudio("click");
    setGames(prev => prev.map(g => {
      if (g.id === gameId) {
        return { ...g, isFavorite: !g.isFavorite };
      }
      return g;
    }));
  };

  // Interactive APK compilation dragging/uploading mock
  const handleApkFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    triggerFakeApkUpload(file.name);
  };

  const triggerFakeApkUpload = (filename: string) => {
    playAudio("boost");
    setApkUploading(true);
    setApkProgress(0);

    const steps = 10;
    const intervalTime = 180;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setApkProgress((currentStep / steps) * 100);

      if (currentStep >= steps) {
        clearInterval(interval);

        // Append dummy APK to Games list
        const cleanTitle = filename.replace(/\.(apk)/i, "").split(/[-_]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        const newGame: Game = {
          id: `g-custom-${Date.now()}`,
          title: cleanTitle || "Imported Package Node",
          publisher: "Imported APK GUEST",
          genre: "Sideloaded Game",
          sizeGB: "1.2",
          rating: 4,
          playTimeHours: 0,
          coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400",
          packageName: `com.apk.${cleanTitle.toLowerCase().replace(/\s/g, "")}`,
          isFavorite: false,
          isInstalled: true,
          status: "idle"
        };

        setGames(prev => [...prev, newGame]);
        setApkUploading(false);
        setApkProgress(0);
        // Play click notification chime
        setTimeout(() => playAudio("click"), 100);
      }
    }, intervalTime);
  };

  // Trigger Beast Mode activation dialog
  const handleSelectPerformanceMode = (mode: PerformanceMode) => {
    playAudio("click");
    if (mode === PerformanceMode.BEAST_MODE) {
      setBeastCountdown(5);
      setShowBeastConfirm(true);
    } else {
      setPerformanceMode(mode);
    }
  };

  const confirmBeastMode = () => {
    playAudio("boost");
    setPerformanceMode(PerformanceMode.BEAST_MODE);
    setShowBeastConfirm(false);
  };

  if (booting) {
    return (
      <SplashScreen 
        soundEnabled={soundEnabled}
        onSplashComplete={() => {
          setBooting(false);
          SynthEffects.play("click");
        }} 
      />
    );
  }

  // Selected game detail reference
  const selectedGame = games.find(g => g.id === selectedGameId) || null;

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col font-sans select-none overflow-x-hidden sr-grid-bg relative pr-0">
      
      {/* Dynamic Beast Mode ambient background color flashes */}
      {performanceMode === PerformanceMode.BEAST_MODE && (
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#ff003c] animate-pulse shadow-[0_0_20px_#ff003c] z-30" />
      )}

      {/* Extreme Beast Master overlay confirmation lock dialog */}
      {showBeastConfirm && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 animate-fade-in font-display">
          <div className="sr-glass-heavy w-full max-w-md rounded-2xl p-6 flex flex-col gap-5 text-center items-center shadow-[0_0_50px_rgba(255,0,60,0.5)]">
            <div className="w-16 h-16 rounded-full bg-[#ff003c]/20 flex items-center justify-center border-2 border-[#ff003c] mb-1 animate-bounce">
              <AlertTriangle className="w-8 h-8 text-[#ff003c]" />
            </div>

            <div>
              <h3 className="text-lg font-black tracking-widest text-[#ff003c] uppercase">
                CRITICAL WARNING: ACTIVATE BEAST MODE
              </h3>
              <p className="text-[11px] font-mono text-zinc-400 mt-2 leading-relaxed uppercase">
                THIS WILL DISABLE SYSTEM THROTTLING. CPU GUEST GOVERNORS WILL RUN AT MAXIMUM CLOCK VOLTAGES. FANS WILL RUN AT 100%. SYSTEM STABILITY AND HEAT ACCUMULATIONS DEPEND ON PHYSICAL COOLING SOLUTION STABS.
              </p>
            </div>

            <div className="bg-zinc-950 px-4 py-2.5 rounded-lg border border-zinc-900 font-mono text-xs text-zinc-300">
              SAFETY REVERT TRIGGER OVERRIDE UNLOCKED IN CLOCK CYCLE
            </div>

            {/* Confirm button active matching countdown zero */}
            <div className="w-full flex gap-3 mt-2">
              <button
                onClick={() => {
                  playAudio("click");
                  setShowBeastConfirm(false);
                }}
                className="flex-1 py-3 rounded-lg border border-zinc-800 text-xs text-zinc-400 hover:text-white transition uppercase font-semibold cursor-pointer"
              >
                Decline
              </button>

              <button
                disabled={beastCountdown > 0}
                onClick={confirmBeastMode}
                className={`flex-1 py-3 rounded-lg text-xs tracking-wider uppercase font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                  beastCountdown > 0 
                  ? "bg-zinc-900 border border-zinc-800 text-zinc-650" 
                  : "bg-gradient-to-r from-[#ff003c] to-[#ff0080] text-white shadow-[0_0_20px_rgba(255,0,60,0.4)]"
                }`}
              >
                {beastCountdown > 0 ? (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    LOCKOUT: {beastCountdown}S
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    UNLOCK BEAST GOVERNORS
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Core Layout structure container */}
      <div className="flex flex-1 relative">
        
        {/* Sleek metallic navigation sidebar menu (Left side) */}
        <div className="w-64 bg-zinc-950/90 border-r border-zinc-900 flex flex-col justify-between p-4 z-20 shrink-0 font-display">
          <div className="flex flex-col gap-6">
            
            {/* Logo area */}
            <div className="flex items-center gap-2 px-2 py-4 select-none border-b border-zinc-900">
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-[#ff003c] to-[#ff0080] flex items-center justify-center font-black text-white text-md shadow-[0_0_12px_#ff003c]">
                SR
              </div>
              <div>
                <h1 className="text-sm font-black tracking-widest text-zinc-100 uppercase">
                  SR Emulator
                </h1>
                <p className="text-[9px] font-mono text-[#ff003c] font-black tracking-[0.2em] uppercase">
                  UI_VERSION_666
                </p>
              </div>
            </div>

            {/* Navigation Lists */}
            <div className="flex flex-col gap-1.5">
              {[
                { id: "DASHBOARD", label: "Dashboard", icon: Monitor },
                { id: "UI_666_LAUNCHER", label: "Mobile OS 666", icon: CirclePlay },
                { id: "GAME_CENTER", label: "Game Library", icon: Gamepad },
                { id: "PERFORMANCE", label: "Tuning Engine", icon: Sliders },
                { id: "KEYMAPPING", label: "HUD Mapping", icon: Grid },
                { id: "DISPLAY", label: "Display Engine", icon: Tv },
                { id: "BOOST", label: "GPU Overclock", icon: Flame },
                { id: "INPUTS", label: "Inputs Tester", icon: Compass },
                { id: "MULTIDEVICE", label: "Multi Instance", icon: Layers },
                { id: "SETTINGS", label: "General Config", icon: Settings },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      playAudio("click");
                      setActiveTab(tab.id);
                    }}
                    className={`w-full px-3.5 py-3 rounded-lg flex items-center gap-3.5 text-xs tracking-wider uppercase font-semibold transition-all duration-150 text-left cursor-pointer select-none ${
                      isActive 
                        ? "bg-gradient-to-r from-[#ff003c] to-[#ff003c]/10 text-white border-l-4 border-l-[#ff003c] drop-shadow-[0_0_15px_rgba(255,0,60,0.15)]" 
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#ff003c] font-bold" : "text-zinc-550"}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sound control button toggle & health diagnostics */}
          <div className="flex flex-col gap-3 font-mono border-t border-zinc-900 pt-4 px-2">
            
            <button
              onClick={() => {
                const target = !soundEnabled;
                setSoundEnabled(target);
                SynthEffects.enabled = target;
                if (target) {
                  // immediately test play
                  setTimeout(() => SynthEffects.play("click"), 100);
                }
              }}
              className="w-full flex items-center gap-2 text-[11px] text-zinc-500 hover:text-white transition tracking-wide text-left cursor-pointer"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#ff003c]" />
                  <span>SYNTH SOUNDS: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>SYNTH SOUNDS: OFF</span>
                </>
              )}
            </button>

            <div className="text-[9px] text-zinc-600 space-y-1 select-none">
              <div className="flex justify-between">
                <span>VULKAN_STATE:</span>
                <span className="text-green-500 font-bold">READY</span>
              </div>
              <div className="flex justify-between">
                <span>ADB_OVERFLOW:</span>
                <span className="text-zinc-500">NOMINAL</span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Display workspace views (Right side flexes) */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 relative">
          
          {/* Main Top status ribbon banner */}
          <div className="flex justify-between items-center bg-zinc-950/70 border border-zinc-900 px-5 py-4 rounded-xl">
            <div>
              <h2 className="text-xl font-bold font-display uppercase tracking-widest text-[#ff003c] drop-shadow-[0_0_8px_rgba(255,0,60,0.2)]">
                {activeTab.replace("_", " ")}
              </h2>
              <p className="text-xs font-mono text-zinc-400 mt-1">
                SR EMULATOR PLATFORM ENGINE v1.0.0 • POWER MODE: <span className="text-white font-black uppercase text-[#ffcc00]">{performanceMode}</span>
              </p>
            </div>

            {/* Mini gauges state readout on ribbon */}
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-zinc-400">
              <div className="flex flex-col items-end border-r border-zinc-850 pr-4">
                <span className="text-[10px] text-zinc-550 uppercase">CPU load</span>
                <span className="text-zinc-100 font-black">{cpuUsage}%</span>
              </div>
              <div className="flex flex-col items-end border-r border-zinc-850 pr-4">
                <span className="text-[10px] text-zinc-550 uppercase">VRAM GPU TEMP</span>
                <span className="text-orange-400 font-black">{gpuTemp}°C</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-zinc-550 uppercase">Live FPS</span>
                <span className="text-green-400 font-extrabold shadow-sm">{liveFps} FPS</span>
              </div>
            </div>
          </div>

          {/* DYNAMIC VIEW ROUTING SWAP */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              
              {/* index: DASHBOARD VIEWS */}
              {activeTab === "DASHBOARD" && (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column (7 cols): Controls and Telemetry */}
                  <div className="xl:col-span-7 flex flex-col gap-6">
                  {/* Performance Gauges HUD overlay row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
                    
                    {/* Gauge 1: Live FPS */}
                    <div className="sr-glass rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase">
                        <span>LIVE GAME_RATE</span>
                        <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold font-mono tracking-tighter text-green-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                          {liveFps} <span className="text-xs text-zinc-500 font-medium tracking-normal">FPS</span>
                        </div>
                        <p className="text-[9px] font-mono text-zinc-500 mt-1 uppercase">1% LOW: {Math.round(liveFps * 0.85)} FPS</p>
                      </div>
                    </div>

                    {/* Gauge 2: CPU LOAD */}
                    <div className="sr-glass rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase">
                        <span>CPU OVERALL LOAD</span>
                        <Cpu className="w-3.5 h-3.5 text-[#ff003c]" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold font-mono tracking-tighter text-zinc-100">
                          {cpuUsage}%
                        </div>
                        {/* custom micro progress line indicator */}
                        <div className="w-full bg-zinc-900 h-1 rounded-full mt-2">
                          <div 
                            className="bg-[#ff003c] h-1 rounded-full' transition-all duration-300"
                            style={{ width: `${cpuUsage}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Gauge 3: GPU DEGREES */}
                    <div className="sr-glass rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase">
                        <span>GPU TEMP INDEX</span>
                        <Flame className="w-3.5 h-3.5 text-orange-400" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold font-mono tracking-tighter text-orange-400">
                          {gpuTemp}°C
                        </div>
                        <p className="text-[9px] font-mono text-zinc-500 mt-1 uppercase">FAN PWM PROFILES: AUTO ({Math.round(gpuTemp * 1.1)}%)</p>
                      </div>
                    </div>

                    {/* Gauge 4: ALLOCATED MEMORY */}
                    <div className="sr-glass rounded-xl p-4 flex flex-col justify-between min-h-[110px]">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase">
                        <span>RAM ALLOCATIONS</span>
                        <Layers className="w-3.5 h-3.5 text-purple-400" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold font-mono tracking-tighter text-purple-400">
                          {ramUsed} <span className="text-xs text-zinc-500 font-medium tracking-normal">/ 32GB</span>
                        </div>
                        <p className="text-[9px] font-mono text-zinc-500 mt-1 uppercase">GUEST SYSTEM SWAPS: {Math.round(ramUsed * 1024)}MB</p>
                      </div>
                    </div>

                  </div>

                  {/* Quick performance governor action select matrix */}
                  <div className="sr-glass rounded-xl p-5 flex flex-col gap-4 font-display">
                    <div className="border-b border-zinc-900 pb-3 flex justify-between items-center flex-wrap gap-2">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#ff003c]">
                        Engine Governors Tuning Profile
                      </h3>
                      <span className="text-[11px] text-zinc-400 font-mono">Select power budget limits</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      {[
                        { id: PerformanceMode.ECO, label: "ECO SAVER", desc: "Caps FPS to 30. Restricts background CPU and voltage clocks to lower cooling." },
                        { id: PerformanceMode.BALANCED, label: "BALANCED MODE", desc: "Clocks auto-scale dynamically based on target game graphics load." },
                        { id: PerformanceMode.TURBO, label: "TURBO TURBO", desc: "Lifts GPU constraints. Maximizes Android partition performance scales index." },
                        { id: PerformanceMode.BEAST_MODE, label: "BEAST MODE", desc: "No core parking. Maximum raw voltage boost overrides. Warning caps are deleted!" },
                      ].map((mode) => {
                        const isCurrent = performanceMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            onClick={() => handleSelectPerformanceMode(mode.id)}
                            className={`p-4 rounded-lg text-left transition duration-150 select-none cursor-pointer flex flex-col justify-between min-h-[120px] ${
                              isCurrent 
                                ? mode.id === PerformanceMode.BEAST_MODE 
                                  ? "bg-gradient-to-br from-red-650 to-red-950 border-2 border-red-500 shadow-[0_0_20px_rgba(255,0,60,0.3)]"
                                  : "bg-zinc-900 border-2 border-[#ff003c] shadow-md" 
                                : "bg-zinc-950 border border-zinc-900 hover:border-zinc-800"
                            }`}
                          >
                            <div>
                              <span className={`text-[11px] font-bold tracking-widest block ${isCurrent ? 'text-white' : 'text-[#ff003c]'}`}>
                                {mode.label}
                              </span>
                              <p className="text-[10px] text-zinc-400 leading-normal mt-1.5 font-normal tracking-wide lowercase">
                                {mode.desc}
                              </p>
                            </div>
                            
                            {isCurrent && (
                              <span className="text-[9px] font-mono text-white/50 uppercase font-black block mt-2">
                                [ ACTIVE POWER PLAN ]
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Real-time Telemetry curves charts */}
                  <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-[#ff003c]" />
                        <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
                          Real-time Telemetry Rolling Streams (60s window)
                        </h3>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-zinc-900 text-[10px] font-mono text-zinc-400">
                        POLLING RATE: 1200MS
                      </span>
                    </div>

                    <div className="h-64 font-mono select-none" style={{ pointerEvents: 'none' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="fpsColor" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="cpuColor" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ff003c" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#ff003c" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" opacity={0.3} />
                          <XAxis dataKey="time" stroke="#555" fontSize={9} />
                          <YAxis stroke="#555" fontSize={9} />
                          <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#ff003c' }} />
                          <Area type="monotone" dataKey="fps" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#fpsColor)" name="Live FPS" />
                          <Area type="monotone" dataKey="cpu" stroke="#ff003c" strokeWidth={2} fillOpacity={1} fill="url(#cpuColor)" name="CPU load %" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Recent running virtual application blocks */}
                  <div className="sr-glass rounded-xl p-5 flex flex-col gap-4 select-none">
                    <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-900 pb-3">
                      Recently Synced Android App Packages
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {games.slice(0, 3).map((g) => {
                        const isPlaying = g.status === "playing";
                        return (
                          <div key={g.id} className="bg-zinc-950/70 border border-zinc-900/80 p-4 rounded-xl flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <img src={g.coverUrl} className="w-11 h-14 object-cover rounded border border-zinc-850 shadow-md" />
                              <div>
                                <h4 className="text-xs font-bold font-display uppercase tracking-wide text-zinc-100">{g.title}</h4>
                                <span className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5 block">{g.genre} • Playtime: {g.playTimeHours}H</span>
                              </div>
                            </div>

                            {isPlaying ? (
                              <button
                                onClick={() => handleStopGame(g.id)}
                                className="px-2.5 py-1.5 bg-red-950/40 border border-red-900/40 text-[10px] uppercase font-mono tracking-widest font-bold hover:text-white hover:bg-red-900 text-red-300 rounded cursor-pointer"
                              >
                                KILL
                              </button>
                            ) : (
                              <button
                                onClick={() => handleLaunchGame(g.id)}
                                className="px-2.5 py-1.5 bg-green-950/40 border border-green-900/40 text-[10px] uppercase font-mono tracking-widest font-bold hover:text-white hover:bg-green-900 text-green-300 rounded cursor-pointer"
                              >
                                PLAY
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  </div> {/* Close Left Column (7 cols) */}
                  
                  {/* Right Column (5 cols): Embedded Phone Simulation Viewport */}
                  <div className="xl:col-span-5 flex flex-col gap-4">
                    <div className="sr-glass rounded-xl p-5 flex flex-col gap-3">
                      <div className="border-b border-zinc-900 pb-2.5 flex justify-between items-center">
                        <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c]">
                          SR ONLY UI 666 Virtual ROM
                        </h3>
                        <span className="px-1.5 py-0.5 bg-zinc-900 rounded text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                          EMULATING AT 120HZ
                        </span>
                      </div>
                      <p className="text-[10.5px] font-mono text-zinc-400 leading-normal uppercase">
                        Fully interact with the custom mobile launcher: home page swipeable grids, lock screen fingerprint scans, slide control panel systems, notification logs, settings panels, widgets and theme morphing!
                      </p>
                      
                      <div className="pt-2">
                        <AndroidEmulatorSIM 
                          soundEnabled={soundEnabled}
                          onSettingsSync={(ram, cores, mode) => {
                            setAllocatedRam(ram);
                            setAllocatedCores(cores);
                            if (mode === "TURBO") setPerformanceMode(PerformanceMode.TURBO);
                            else setPerformanceMode(PerformanceMode.BALANCED);
                          }}
                          gameLaunchState={activeGameSim}
                          onGameLaunchStateChange={setActiveGameSim}
                        />
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* index: STANDALONE MOBILE LAUNCHER 666 */}
              {activeTab === "UI_666_LAUNCHER" && (
                <div className="flex flex-col gap-4 items-center justify-center">
                  <div className="sr-glass rounded-2xl p-6 flex flex-col gap-4 max-w-lg w-full text-center">
                    <h3 className="text-sm font-black font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-900 pb-2.5">
                      SR ONLY UI 666 Dedicated Interface
                    </h3>
                    <p className="text-xs font-mono text-zinc-400 lowercase italic">
                      Interact with your custom Android launcher using touch gestures, navigation swipes, widget updates, and custom theme layouts.
                    </p>
                    <div className="pt-2">
                      <AndroidEmulatorSIM 
                        soundEnabled={soundEnabled}
                        onSettingsSync={(ram, cores, mode) => {
                          setAllocatedRam(ram);
                          setAllocatedCores(cores);
                          if (mode === "TURBO") setPerformanceMode(PerformanceMode.TURBO);
                          else setPerformanceMode(PerformanceMode.BALANCED);
                        }}
                        gameLaunchState={activeGameSim}
                        onGameLaunchStateChange={setActiveGameSim}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* index: GAME CENTER VIEWS (API uploads sideloads) */}
              {activeTab === "GAME_CENTER" && (
                <div className="flex flex-col gap-6">
                  
                  {/* APK upload simulator container */}
                  <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
                    <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
                      Import Android APK Package
                    </h3>

                    {/* Sideload Drag and Drop field */}
                    <div className="relative border-2 border-dashed border-zinc-800 hover:border-[#ff003c]/50 bg-zinc-950 p-6 rounded-lg text-center flex flex-col items-center justify-center gap-3 cursor-pointer group transition duration-300">
                      <input
                        type="file"
                        accept=".apk"
                        onChange={handleApkFileSelect}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        disabled={apkUploading}
                      />
                      
                      {apkUploading ? (
                        <div className="flex flex-col items-center gap-3 py-4">
                          <RefreshCw className="w-10 h-10 text-[#ff003c] animate-spin" />
                          <span className="text-xs font-mono font-bold uppercase text-[#ff003c]">
                            COMPILING AND WRITING VIRTUAL SENSE BLOCKS: {Math.round(apkProgress)}%
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2.5 py-2">
                          <UploadCloud className="w-10 h-10 text-zinc-550 group-hover:text-[#ff003c] transition duration-300" />
                          <div>
                            <span className="text-xs font-bold font-display text-zinc-200 block uppercase tracking-wider">
                              Drag and Drop APK File or Browse Directory
                            </span>
                            <span className="text-[10px] font-mono text-zinc-500 uppercase block mt-1">
                              Max package limit: 4.8 GB • Direct flash compilation simulator
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Main Games library listing */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {games.map((game) => (
                      <div
                        key={game.id}
                        onClick={() => {
                          playAudio("click");
                          setSelectedGameId(game.id);
                        }}
                        className="sr-glass hover:border-[#ff003c]/40 rounded-xl overflow-hidden cursor-pointer flex flex-col group transition duration-200 select-none pb-3"
                      >
                        {/* Image banner details */}
                        <div className="relative aspect-[3/4] bg-zinc-900 border-b border-zinc-900 group-hover:brightness-110 transition duration-300">
                          <img src={game.coverUrl} className="w-full h-full object-cover" />
                          
                          {/* Favorite hover overlays */}
                          <button
                            onClick={(e) => toggleFavorite(game.id, e)}
                            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/70 flex items-center justify-center border border-zinc-800 text-zinc-400 hover:text-red-400 select-none"
                          >
                            <span className={game.isFavorite ? "text-red-500" : "text-zinc-500"}>♥</span>
                          </button>

                          {/* Quick Launch overlay when hovering */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-3 transition duration-150">
                            {game.status === "playing" ? (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleStopGame(game.id);
                                }}
                                className="w-full py-1.5 bg-red-650 hover:bg-red-500 rounded text-[11px] font-display font-medium uppercase tracking-widest text-center"
                              >
                                Halt App
                              </button>
                            ) : (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleLaunchGame(game.id);
                                }}
                                className="w-full py-1.5 bg-gradient-to-r from-[#ff003c] to-[#ff0080] rounded text-[11px] font-display font-medium uppercase tracking-widest text-center"
                              >
                                Launch Play
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Text descriptions details under card */}
                        <div className="px-3 pt-3 flex flex-col gap-0.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-[#ff003c] font-black uppercase">{game.genre}</span>
                            {game.status === "playing" && (
                              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                            )}
                          </div>
                          <h4 className="text-xs font-bold uppercase truncate font-display tracking-wider text-zinc-150">
                            {game.title}
                          </h4>
                          <span className="text-[9px] font-mono text-zinc-500 mt-0.5">
                            SIZE: {game.sizeGB} GB • {game.playTimeHours} H Total
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Slide-in Game detail panel */}
                  <AnimatePresence>
                    {selectedGame && (
                      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-zinc-950/95 border-l border-zinc-900 z-40 p-6 flex flex-col justify-between overflow-y-auto animate-fade-in shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                        <div className="flex flex-col gap-5">
                          
                          {/* Close button anchor */}
                          <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                            <span className="text-xs font-bold font-display uppercase text-zinc-400">Application Meta specs</span>
                            <button
                              onClick={() => setSelectedGameId(null)}
                              className="px-2 py-1 text-xs text-zinc-500 hover:text-[#ff003c] font-mono uppercase"
                            >
                              [ Close ]
                            </button>
                          </div>

                          <div className="relative h-60 w-full rounded-lg overflow-hidden border border-zinc-900">
                            <img src={selectedGame.coverUrl} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                          </div>

                          <div>
                            <h2 className="text-xl font-bold font-display uppercase tracking-widest text-[#ff003c]">
                              {selectedGame.title}
                            </h2>
                            <p className="text-xs font-mono text-zinc-400 uppercase mt-1">
                              PUBLISHED BY: {selectedGame.publisher} • PACKAGE ID: {selectedGame.packageName}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-3 bg-zinc-900/60 p-4 rounded-lg font-mono text-xs">
                            <div>PLAYTIME TRACK: <span className="text-white font-bold">{selectedGame.playTimeHours} HOURS</span></div>
                            <div>GRID SCORE: <span className="text-yellow-400 font-bold">★ {selectedGame.rating}.0 / 5</span></div>
                            <div className="col-span-2 text-zinc-500 pt-1 border-t border-zinc-850 mt-1">
                              ALLOCATED SHADER CACHE: 512 MB COMPRESSED BLOCK
                            </div>
                          </div>

                          {/* Quick actions inside the overlay slider */}
                          <div className="flex flex-col gap-2">
                            {selectedGame.status === "playing" ? (
                              <button
                                onClick={() => handleStopGame(selectedGame.id)}
                                className="w-full py-2.5 bg-red-950/80 border border-red-650/40 rounded text-xs font-display font-black tracking-widest text-center text-white"
                              >
                                HALT APP GAME
                              </button>
                            ) : (
                              <button
                                onClick={() => handleLaunchGame(selectedGame.id)}
                                className="w-full py-2.5 bg-gradient-to-r from-[#ff003c] to-[#ff0080] rounded text-xs font-display font-black tracking-widest text-center text-white"
                              >
                                LAUNCH VIRTUAL PLAY
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-zinc-900 mt-6 text-center text-[10px] font-mono text-zinc-600 uppercase">
                          * ADB launch trigger forwards raw touchscreen matrix codes coordinates.
                        </div>
                      </div>
                    )}
                  </AnimatePresence>

                </div>
              )}

              {/* index: PERFORMANCE TUNING VIEWS */}
              {activeTab === "PERFORMANCE" && (
                <div className="flex flex-col gap-6">
                  
                  {/* Common Power budget selections mapped from quick actions */}
                  <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
                    <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c]">
                      Governor Allocator Settings Engine
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* RAM slider allocation config */}
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-zinc-400 uppercase">Allocated Guest memory (RAM) limit:</span>
                          <span className="text-white font-bold">{allocatedRam} GB</span>
                        </div>
                        <input
                          type="range"
                          min="2"
                          max="32"
                          step="2"
                          value={allocatedRam}
                          onChange={(e) => {
                            playAudio("click");
                            setAllocatedRam(Number(e.target.value));
                          }}
                          className="accent-[#ff003c]"
                        />
                        <p className="text-[10px] text-zinc-500 font-mono">
                          Caps the RAM allocated dynamically to block instances. Min: 2GB, Recommended: 12GB.
                        </p>
                      </div>

                      {/* CPU slider core limit config */}
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-zinc-400 uppercase">Guest CPU Cores limit allocations:</span>
                          <span className="text-white font-bold">{allocatedCores} CORES</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="16"
                          step="1"
                          value={allocatedCores}
                          onChange={(e) => {
                            playAudio("click");
                            setAllocatedCores(Number(e.target.value));
                          }}
                          className="accent-[#ff003c]"
                        />
                        <p className="text-[10px] text-zinc-500 font-mono">
                          Pins virtual device thread threads. Leaves cores for host OS background stability.
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Rendering options and smart temperatures */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Graphics renderer setup */}
                    <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
                      <h4 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
                        Graphics Backend Renderer Select
                      </h4>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">API SELECTOR</label>
                        <select
                          value={renderer}
                          onChange={(e) => {
                            playAudio("click");
                            setRenderer(e.target.value as RendererType);
                          }}
                          className="px-3 py-2 bg-zinc-950 border border-zinc-850 rounded text-xs uppercase font-semibold text-zinc-200 outline-none"
                        >
                          <option value={RendererType.AUTO}>AUTO-SELECT GRAPHICS API</option>
                          <option value={RendererType.VULKAN}>VULKAN DRIVER v1.3 (HIGH COMPATIBILITY)</option>
                          <option value={RendererType.OPENGL}>OPENGL CORE 4.6 (STABLE SPEC)</option>
                          <option value={RendererType.DIRECTX_11}>DIRECTX 11 OVERRIDE COMPILER</option>
                        </select>
                      </div>

                      <div className="mt-2 bg-zinc-950 p-3 rounded text-[10.5px] text-zinc-400 font-mono">
                        Vulkan is highly recommended for android games rendering pipelines to alleviate input latency lags.
                      </div>
                    </div>

                    {/* Cooling and Smart Thermal */}
                    <div className="sr-glass rounded-xl p-5 flex flex-col justify-between gap-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
                          Smart CPU thermal throttling manager
                        </h4>
                        <span className="text-[10px] text-green-400 font-mono">AUTO_STABLE</span>
                      </div>

                      <p className="text-[11px] text-zinc-400 leading-normal lowercase font-mono">
                        monitors guest core temperatures in real-time. Automatically scales core thread allocations down if processor exceeds 85°C to bypass hardware crashes.
                      </p>

                      <div className="bg-zinc-950/80 p-3 rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                        <span className="font-mono text-zinc-400">THERMAL CONTROL OVERRIDE:</span>
                        <span className="text-green-500 font-bold">ENABLED</span>
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* index: HUD KEYMAPPING VIEW */}
              {activeTab === "KEYMAPPING" && (
                <KeyMappingEditor 
                  mappings={keymappings} 
                  onSaveMappings={setKeymappings} 
                  playAudio={playAudio} 
                />
              )}

              {/* index: DISPLAY CONFIG VIEWS */}
              {activeTab === "DISPLAY" && (
                <div className="flex flex-col gap-6">
                  
                  {/* Resolution and aspects block */}
                  <div className="sr-glass rounded-xl p-5 flex flex-col gap-5">
                    <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-900 pb-3">
                      Display Resolution Scale configuration
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Preset resolution buttons selector */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">RESOLUTION RATIOS SETUP</label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {[
                            { label: "Phone Standard (720p)", val: "1280x720" },
                            { label: "Widescreen FHD (1080p)", val: "1920x1080" },
                            { label: "QHD Monitor Spec (2K)", val: "2560x1440" },
                            { label: "Custom Aspect", val: "custom" },
                          ].map((res) => {
                            const isCurrent = displayResolution === res.val;
                            return (
                              <button
                                key={res.val}
                                onClick={() => {
                                  playAudio("click");
                                  setDisplayResolution(res.val);
                                }}
                                className={`p-3 text-left rounded border transition font-mono text-xs font-semibold ${
                                  isCurrent 
                                    ? "bg-[#ff003c]/10 text-[#ff003c] border-[#ff003c]" 
                                    : "bg-zinc-950/70 border-zinc-900 text-zinc-400 hover:border-zinc-800"
                                }`}
                              >
                                {res.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Vsync triggers card */}
                      <div className="flex flex-col justify-between gap-3 bg-zinc-950 p-4 rounded-lg border border-zinc-900">
                        <div>
                          <span className="text-[10px] font-mono text-zinc-400 uppercase block">Monitor VSync syncing</span>
                          <p className="text-[11px] text-zinc-500 font-mono mt-1 leading-normal">
                            Synchronizes game outputs with monitor refresh rate to eliminate tearing. Turn off to unlock max frame rates.
                          </p>
                        </div>

                        <div className="flex justify-between items-center text-xs">
                          <span className="font-mono text-zinc-400">VSYNC STATE:</span>
                          <button
                            onClick={() => {
                              playAudio(vsync ? "toggle-off" : "toggle-on");
                              setVsync(!vsync);
                            }}
                            className={`px-3 py-1 font-mono text-[10px] font-black rounded ${
                              vsync ? "bg-green-600 text-white" : "bg-zinc-900 text-zinc-650"
                            }`}
                          >
                            {vsync ? "VSYNC: ENABLED" : "VSYNC: DISABLED (MAX FPS)"}
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Rendering details limits */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    <div className="sr-glass rounded-xl p-5 flex flex-col gap-3">
                      <span className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200 block">Antialiasing Filter MSAA</span>
                      <p className="text-[11px] font-mono text-zinc-400">Smoothes out jagged edges in 3D gaming blocks.</p>
                      
                      <select
                        value={antialiasing}
                        onChange={(e) => {
                          playAudio("click");
                          setAntialiasing(e.target.value);
                        }}
                        className="px-3 py-2 bg-zinc-950 border border-zinc-850 rounded text-xs select-none uppercase text-zinc-300 outline-none"
                      >
                        <option value="OFF">AA FILTER: DISABLED Core</option>
                        <option value="MSAA_2X">MSAA FILTER: 2X</option>
                        <option value="MSAA_4X">MSAA FILTER: 4X (RECOMMENDED)</option>
                        <option value="MSAA_8X">MSAA FILTER: 8X EXTREME GRAPHICS</option>
                      </select>
                    </div>

                    <div className="sr-glass rounded-xl p-5 flex flex-col justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200 block">DPI density profile scaling</span>
                        <p className="text-[11px] font-mono text-zinc-400 mt-1">Changes size scale of guest UI controls layout.</p>
                      </div>

                      <div className="bg-zinc-950 p-3 rounded">
                        <span className="text-[10px] font-mono text-green-400 font-bold block">CURRENT VALUE: 320 DPI (HIGH_DENSITY)</span>
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* index: FPS MONITOR CAP LAYOUT */}
              {activeTab === "DISPLAY" || activeTab === "DISPLAY" /* fallback triggers tab views */ ? null : null}

              {/* index: GPU BOOST VIEWS */}
              {activeTab === "BOOST" && (
                <GpuBoostControl playAudio={playAudio} />
              )}

              {/* index: INPUT TESTING VIEWS */}
              {activeTab === "INPUTS" && (
                <ControlsTester playAudio={playAudio} />
              )}

              {/* index: MULTI RUNNING INSTANCES VIEWS */}
              {activeTab === "MULTIDEVICE" && (
                <MultiInstanceManager 
                  instances={instances} 
                  onUpdateInstances={setInstances} 
                  playAudio={playAudio} 
                />
              )}

              {/* index: SYSTEM GLOBAL SETTINGS VIEWS */}
              {activeTab === "SETTINGS" && (
                <div className="flex flex-col gap-6">
                  
                  {/* Option groups layout filter search index */}
                  <div className="sr-glass rounded-xl p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 flex-grow max-w-md">
                      <Search className="w-4 h-4 text-zinc-550 mr-1" />
                      <input
                        type="text"
                        value={settingsFilter}
                        onChange={(e) => {
                          playAudio("click");
                          setSettingsFilter(e.target.value);
                        }}
                        className="bg-transparent text-xs outline-none text-zinc-200 w-full placeholder:text-zinc-650"
                        placeholder="SEARCH EMULATOR CONFIG GROUPS..."
                      />
                    </div>

                    <span className="text-[10px] font-mono text-zinc-500 uppercase">
                      SYSTEM COMPILATION: v19041 STABLE
                    </span>
                  </div>

                  {/* Settings lists tab groups */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* List Group 1: General Paths config */}
                    <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
                      <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-900 pb-3">
                        File Paths and Screenshot capture Storage
                      </h3>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">CAP SYSTEM DIRECTORY</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={screenshotFolder}
                            onChange={(e) => setScreenshotFolder(e.target.value)}
                            className="flex-grow px-2.5 py-1.5 bg-zinc-950 border border-zinc-850 rounded text-xs outline-none font-mono text-zinc-300 focus:border-[#ff003c]"
                          />
                          <button
                            onClick={() => playAudio("click")}
                            className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded font-mono text-xs hover:text-white hover:border-[#ff003c] transition-all cursor-pointer select-none"
                          >
                            Browse
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase">CAP FORMAT TYPE</label>
                        <div className="flex gap-2">
                          {["PNG (LOSSLESS)", "JPG", "WEBP"].map((format) => (
                            <button
                              key={format}
                              onClick={() => playAudio("click")}
                              className={`px-3 py-1.5 rounded border text-[11px] font-mono ${
                                format.startsWith("PNG") 
                                  ? "bg-[#ff003c]/10 text-[#ff003c] border-[#ff003c] font-black" 
                                  : "bg-zinc-950/70 border-zinc-900 text-zinc-500 hover:text-white"
                              }`}
                            >
                              {format}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* List Group 2: Advanced Network setup */}
                    <div className="sr-glass rounded-xl p-5 flex flex-col gap-4 justify-between">
                      <div>
                        <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-900 pb-3">
                          Virtual Net Bridges Adapters (ADB override)
                        </h3>

                        <p className="text-[11px] font-mono text-zinc-400 mt-3 leading-relaxed lowercase">
                          forwards guest socket ports directly through an virtual adapter driver NAT pipeline. Useful for multiplayer games requiring bridged IP packets.
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-900 pt-3 text-xs">
                        <span className="font-mono text-zinc-400">NET ROUTER BRIDGE TARGET:</span>
                        <span className="text-[#ff003c] font-black uppercase font-display tracking-widest">
                          [ DIRECT_NAT_5555 ]
                        </span>
                      </div>
                    </div>

                  </div>

                </div>
              )}

            </motion.div>
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
