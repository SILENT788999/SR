/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { KeyMapping, KeyPosition, TapType } from "../types";
import { DEFAULT_KEY_MAPPING } from "../mockData";
import { SynthEffects } from "../utils";
import { 
  Crosshair, 
  Move, 
  Trash2, 
  Plus, 
  Compass, 
  CircleDot, 
  Eye, 
  EyeOff, 
  Undo, 
  Grid, 
  Download, 
  Upload, 
  Save, 
  MousePointer, 
  Sparkles,
  RefreshCw
} from "lucide-react";

interface KeyMappingEditorProps {
  mappings: KeyMapping[];
  onSaveMappings: (newMappings: KeyMapping[]) => void;
  playAudio: (type: "click" | "hover" | "toggle-on" | "toggle-off" | "boost") => void;
}

export default function KeyMappingEditor({ mappings: initialMappings, onSaveMappings, playAudio }: KeyMappingEditorProps) {
  const [mappings, setMappings] = useState<KeyMapping[]>(initialMappings.length > 0 ? initialMappings : DEFAULT_KEY_MAPPING);
  const [selectedMappingId, setSelectedMappingId] = useState<string | null>(null);
  const [gridSize, setGridSize] = useState<number>(16);
  const [snapToGrid, setSnapToGrid] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [displayGridLines, setDisplayGridLines] = useState<boolean>(true);
  const [selectedProfileName, setSelectedProfileName] = useState<string>("FPS General Combat");
  const [opacity, setOpacity] = useState<number>(75);

  const containerRef = useRef<HTMLDivElement>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Get currently selected mapping
  const selectedMapping = mappings.find(m => m.id === selectedMappingId) || null;

  // Keybindings presets
  const presets: { [key: string]: KeyMapping[] } = {
    "FPS General Combat": DEFAULT_KEY_MAPPING,
    "MOBA 3-Lane Arena": [
      {
        type: "joystick",
        id: "movement_moba",
        label: "Left Thumb Move",
        keyBind: ["W", "S", "A", "D"],
        position: { x: 0.15, y: 0.72 },
        radius: 65,
        sensitivity: 1.2,
        deadzone: 0.1,
        upKey: "W",
        downKey: "S",
        leftKey: "A",
        rightKey: "D",
        enabled: true
      },
      {
        type: "touch-point",
        id: "skill-1",
        label: "Skill Alpha Q",
        keyBind: ["Q"],
        position: { x: 0.73, y: 0.82 },
        tapType: "SINGLE",
        pressure: 60,
        radius: 22,
        enabled: true
      },
      {
        type: "touch-point",
        id: "skill-2",
        label: "Skill Beta W",
        keyBind: ["W"],
        position: { x: 0.79, y: 0.65 },
        tapType: "SINGLE",
        pressure: 60,
        radius: 22,
        enabled: true
      },
      {
        type: "touch-point",
        id: "skill-3",
        label: "Ultimate R Skill",
        keyBind: ["R"],
        position: { x: 0.88, y: 0.52 },
        tapType: "SINGLE",
        pressure: 80,
        radius: 24,
        enabled: true
      },
      {
        type: "touch-area",
        id: "moba-attack",
        label: "Basic Strike Area",
        keyBind: ["Space"],
        position: { x: 0.88, y: 0.78 },
        width: 100,
        height: 100,
        tapType: "SINGLE",
        enabled: true
      }
    ],
    "Retro Racing Wheeled": [
      {
        type: "dpad",
        id: "steering",
        label: "Direction D-Pad",
        keyBind: ["ArrowLeft", "ArrowRight"],
        position: { x: 0.16, y: 0.75 },
        size: 80,
        upKey: "ArrowUp",
        downKey: "ArrowDown",
        leftKey: "ArrowLeft",
        rightKey: "ArrowRight",
        enabled: true
      },
      {
        type: "touch-point",
        id: "gas",
        label: "Acceleration",
        keyBind: ["W"],
        position: { x: 0.86, y: 0.76 },
        tapType: "SINGLE",
        pressure: 90,
        radius: 26,
        enabled: true
      },
      {
        type: "touch-point",
        id: "brake",
        label: "Brake S Pedal",
        keyBind: ["S"],
        position: { x: 0.74, y: 0.82 },
        tapType: "SINGLE",
        pressure: 70,
        radius: 22,
        enabled: true
      }
    ]
  };

  const handleApplyPreset = (presetName: string) => {
    playAudio("click");
    setSelectedProfileName(presetName);
    setMappings(presets[presetName]);
    setSelectedMappingId(null);
  };

  // Add new dynamic keys
  const handleAddNewKey = (type: "touch-point" | "touch-area" | "joystick") => {
    playAudio("boost");
    const randId = `key_${Date.now().toString().slice(-4)}`;
    let newKey: KeyMapping;

    if (type === "touch-point") {
      newKey = {
        type: "touch-point",
        id: randId,
        label: `Tap ${randId.toUpperCase()}`,
        keyBind: ["F"],
        position: { x: 0.5, y: 0.5 },
        tapType: "SINGLE",
        pressure: 50,
        radius: 20,
        enabled: true
      };
    } else if (type === "touch-area") {
      newKey = {
        type: "touch-area",
        id: randId,
        label: `Area ${randId.toUpperCase()}`,
        keyBind: ["E"],
        position: { x: 0.45, y: 0.45 },
        width: 80,
        height: 80,
        tapType: "SINGLE",
        enabled: true
      };
    } else {
      newKey = {
        type: "joystick",
        id: randId,
        label: `Stick ${randId.toUpperCase()}`,
        keyBind: ["W", "S", "A", "D"],
        position: { x: 0.5, y: 0.5 },
        radius: 70,
        sensitivity: 1.0,
        deadzone: 0.15,
        upKey: "W",
        downKey: "S",
        leftKey: "A",
        rightKey: "D",
        enabled: true
      };
    }

    setMappings([...mappings, newKey]);
    setSelectedMappingId(randId);
  };

  const handleDeleteKey = (id: string) => {
    playAudio("click");
    setMappings(mappings.filter(m => m.id !== id));
    if (selectedMappingId === id) {
      setSelectedMappingId(null);
    }
  };

  const handleChangeProperty = (id: string, updates: Partial<KeyMapping>) => {
    setMappings(mappings.map(m => {
      if (m.id === id) {
        return { ...m, ...updates } as KeyMapping;
      }
      return m;
    }));
  };

  // Draggability Logic inside Emulator display area
  const handleStartDrag = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    e.stopPropagation();
    playAudio("hover");
    setDraggedId(id);
    setSelectedMappingId(id);

    const mapping = mappings.find(m => m.id === id);
    if (!mapping || !containerRef.current) return;

    const bounds = containerRef.current.getBoundingClientRect();
    const currentAbsoluteX = mapping.position.x * bounds.width;
    const currentAbsoluteY = mapping.position.y * bounds.height;

    const mouseX = e.clientX - bounds.left;
    const mouseY = e.clientY - bounds.top;

    setDragOffset({
      x: mouseX - currentAbsoluteX,
      y: mouseY - currentAbsoluteY
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggedId || !containerRef.current) return;

    const bounds = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - bounds.left;
    const mouseY = e.clientY - bounds.top;

    // Relative to offsets
    let absoluteX = mouseX - dragOffset.x;
    let absoluteY = mouseY - dragOffset.y;

    // Apply grid snap
    if (snapToGrid) {
      absoluteX = Math.round(absoluteX / gridSize) * gridSize;
      absoluteY = Math.round(absoluteY / gridSize) * gridSize;
    }

    // Convert back to percentages (capped 0 to 1)
    const relativeX = Math.max(0.01, Math.min(0.99, absoluteX / bounds.width));
    const relativeY = Math.max(0.01, Math.min(0.99, absoluteY / bounds.height));

    handleChangeProperty(draggedId, {
      position: { x: Number(relativeX.toFixed(3)), y: Number(relativeY.toFixed(3)) }
    });
  };

  const handleEndDrag = () => {
    if (draggedId) {
      setDraggedId(null);
    }
  };

  const handleSave = () => {
    playAudio("boost");
    onSaveMappings(mappings);
    alert(`Configuration Profile [${selectedProfileName}] successfully flushed to secure memory storage config.enc!`);
  };

  const handleRestoreDefaults = () => {
    playAudio("click");
    setMappings(DEFAULT_KEY_MAPPING);
    setSelectedProfileName("FPS General Combat");
    setSelectedMappingId(null);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 p-1 text-white">
      {/* Visual Workspace Canvas & Toolbar Area */}
      <div className="xl:col-span-3 flex flex-col gap-4">
        {/* Editor Toolbar Header */}
        <div className="sr-glass flex flex-wrap items-center justify-between p-4 rounded-xl gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-[#ff003c] to-[#ff0080] rounded shadow-md">
              <Crosshair className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-semibold font-display uppercase tracking-widest text-zinc-100">
                Visual HUD Mapping Engine
              </h2>
              <p className="text-[11px] font-mono text-zinc-400">
                CURRENT PROFILE: <span className="text-[#ff003c] font-bold uppercase">{selectedProfileName}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Template Dropdown */}
            <select
              value={selectedProfileName}
              onChange={(e) => handleApplyPreset(e.target.value)}
              className="px-3 py-1.5 bg-zinc-900 border border-zinc-700 rounded text-xs text-zinc-200 uppercase font-display focus:border-[#ff003c] outline-none"
            >
              {Object.keys(presets).map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>

            <button
              onClick={handleRestoreDefaults}
              className="px-2.5 py-1.5 flex items-center gap-1.5 rounded-md border border-zinc-800 text-xs text-zinc-400 hover:text-white hover:border-[#ff003c] transition font-mono uppercase cursor-pointer"
              title="Reset Profile"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Floating Tool Controls Panel */}
        <div className="flex flex-wrap items-center justify-between bg-zinc-950/70 border border-zinc-900/80 px-4 py-2.5 rounded-lg text-xs gap-3">
          <div className="flex flex-wrap items-center gap-4 text-zinc-400 font-mono">
            {/* Quick Add key binds */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase text-zinc-500 mr-2 border-r border-zinc-800 pr-2">Add Overlay:</span>
              <button
                onClick={() => handleAddNewKey("touch-point")}
                className="px-2 py-1 flex items-center gap-1 bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20 hover:bg-[#ff003c]/20 rounded text-[11px] font-semibold transition"
              >
                <Plus className="w-3 h-3" /> Tap point
              </button>
              <button
                onClick={() => handleAddNewKey("touch-area")}
                className="px-2 py-1 flex items-center gap-1 bg-[#ff0080]/10 text-[#ff0080] border border-[#ff0080]/20 hover:bg-[#ff0080]/20 rounded text-[11px] font-semibold transition"
              >
                <Plus className="w-3 h-3" /> Area point
              </button>
              <button
                onClick={() => handleAddNewKey("joystick")}
                className="px-2 py-1 flex items-center gap-1 bg-[#003cff]/10 text-[#003cff] border border-[#003cff]/20 hover:bg-[#003cff]/20 rounded text-[11px] font-semibold transition"
              >
                <Plus className="w-3 h-3" /> Joystick
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Options */}
            <label className="flex items-center gap-1.5 font-mono text-zinc-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={displayGridLines}
                onChange={(e) => {
                  playAudio("click");
                  setDisplayGridLines(e.target.checked);
                }}
                className="accent-[#ff003c]"
              />
              Grid Layers
            </label>

            <label className="flex items-center gap-1.5 font-mono text-zinc-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={snapToGrid}
                onChange={(e) => {
                  playAudio("click");
                  setSnapToGrid(e.target.checked);
                }}
                className="accent-[#ff003c]"
              />
              Snap Grid
            </label>

            <select
              value={gridSize}
              onChange={(e) => {
                playAudio("click");
                setGridSize(Number(e.target.value));
              }}
              disabled={!snapToGrid}
              className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-[11px] font-mono text-zinc-300 disabled:opacity-40 outline-none"
            >
              <option value={8}>8px Grid</option>
              <option value={16}>16px Grid</option>
              <option value={32}>32px Grid</option>
            </select>
          </div>
        </div>

        {/* Actual Draggable Device Mock Screen Display */}
        <div className="relative select-none pointer-events-auto">
          {/* Bezel frame of premium Android phone container */}
          <div className="bg-zinc-900 rounded-3xl p-4 shadow-[0_0_50px_rgba(0,0,0,0.8)] border-4 border-zinc-800">
            {/* Speaker & notch detail */}
            <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-24 h-3 bg-zinc-850 rounded-full flex justify-center items-center gap-1.5 z-20 pointer-events-none">
              <div className="w-10 h-1 bg-zinc-700 rounded-full" />
              <div className="w-2 h-2 rounded-full bg-zinc-800" />
            </div>

            {/* Inner viewport (16:9 widescreen ratio context) */}
            <div
              ref={containerRef}
              onPointerMove={handlePointerMove}
              onPointerUp={handleEndDrag}
              style={{ paddingBottom: "56.25%" }} // exactly 16:9 aspect ratio
              className="relative w-full h-0 rounded-2xl bg-zinc-950 overflow-hidden cursor-crosshair border border-black"
            >
              {/* Gameplay Wallpaper simulation inside the virtual android view */}
              <div 
                className="absolute inset-0 bg-cover bg-center select-none brightness-75 bg-zinc-950"
                style={{ 
                  backgroundImage: "url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200')" 
                }}
              />

              {/* Grid-mesh line overlays when active */}
              {displayGridLines && (
                <div 
                  className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)
                    `,
                    backgroundSize: `${gridSize}px ${gridSize}px`
                  }}
                />
              )}

              {/* HUD / In-game status bar mockup to increase fidelity */}
              <div className="absolute top-2 left-4 right-4 flex justify-between items-center text-[10px] font-mono text-white/50 pointer-events-none drop-shadow-md">
                <div className="flex gap-2">
                  <span className="text-green-400 font-bold">144.2 FPS</span>
                  <span>PING: 14ms</span>
                </div>
                <span>CYBER-ONSLAUGHT: ARENA STAGE V</span>
              </div>

              {/* Visual overlays of mappings */}
              {mappings.map((mapping) => {
                const isSelected = selectedMappingId === mapping.id;
                const percentStyle = {
                  left: `${mapping.position.x * 100}%`,
                  top: `${mapping.position.y * 100}%`,
                  opacity: opacity / 100
                };

                if (mapping.type === "touch-point") {
                  return (
                    <div
                      key={mapping.id}
                      style={percentStyle}
                      onPointerDown={(e) => handleStartDrag(e, mapping.id)}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-grab select-none z-30 group`}
                    >
                      {/* Outer red/neon aura */}
                      <div 
                        style={{ 
                          width: `${mapping.radius * 2}px`, 
                          height: `${mapping.radius * 2}px` 
                        }}
                        className={`rounded-full flex items-center justify-center transition-all duration-150 ${
                          isSelected 
                            ? "bg-red-500/30 border-2 border-red-400 shadow-[0_0_15px_#ff003c]" 
                            : "bg-white/10 border border-white/40 group-hover:bg-[#ff003c]/20 group-hover:border-[#ff003c]"
                        }`}
                      >
                        <CircleDot className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-zinc-300'}`} />
                      </div>
                      
                      {showLabels && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 bg-black/80 px-1 py-0.5 rounded text-[10px] font-sans font-medium text-white border border-zinc-800 whitespace-nowrap">
                          {mapping.keyBind.join("+") || "??"}
                        </div>
                      )}
                    </div>
                  );
                }

                if (mapping.type === "touch-area") {
                  return (
                    <div
                      key={mapping.id}
                      style={percentStyle}
                      onPointerDown={(e) => handleStartDrag(e, mapping.id)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-grab select-none z-30 group"
                    >
                      <div
                        style={{
                          width: `${mapping.width}px`,
                          height: `${mapping.height}px`
                        }}
                        className={`rounded border transition-all duration-150 flex items-center justify-center ${
                          isSelected
                            ? "bg-purple-500/20 border-2 border-purple-400 shadow-[0_0_15px_#ff0080]"
                            : "bg-white/5 border border-white/20 group-hover:border-purple-400 group-hover:bg-purple-500/10"
                        }`}
                      >
                        <span className="text-[10px] font-mono text-purple-200 uppercase font-black tracking-widest">{mapping.keyBind.join("+") || "AREA"}</span>
                      </div>
                    </div>
                  );
                }

                if (mapping.type === "joystick") {
                  return (
                    <div
                      key={mapping.id}
                      style={percentStyle}
                      onPointerDown={(e) => handleStartDrag(e, mapping.id)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-grab select-none z-30 group"
                    >
                      {/* Large Outer Joystick ring */}
                      <div
                        style={{
                          width: `${mapping.radius * 2}px`,
                          height: `${mapping.radius * 2}px`
                        }}
                        className={`rounded-full border-2 border-dashed flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-blue-500/10 border-blue-400 shadow-[0_0_20px_rgba(0,60,255,0.4)]"
                            : "border-zinc-500/40 group-hover:border-blue-400 bg-black/10"
                        }`}
                      >
                        {/* Static joystick track directions guides */}
                        <div className="absolute top-1 text-[8px] font-mono text-zinc-500">W</div>
                        <div className="absolute bottom-1 text-[8px] font-mono text-zinc-500">S</div>
                        <div className="absolute left-1 text-[8px] font-mono text-zinc-500">A</div>
                        <div className="absolute right-1 text-[8px] font-mono text-zinc-500">D</div>

                        {/* Center Thumb Stick */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                          isSelected 
                            ? "bg-blue-500/50 border-blue-300" 
                            : "bg-white/20 border-white/50"
                        }`}>
                          <Compass className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                  );
                }

                // Fallback render
                return <div key={mapping.id} />;
              })}
            </div>
          </div>
        </div>

        {/* Save/CTA actions list footer */}
        <div className="flex justify-between items-center bg-zinc-950 px-4 py-3 rounded-lg border border-zinc-900 mt-2">
          <p className="text-[11px] font-mono text-zinc-500">
            * Drag keys to position. Snap rules apply dynamically to percentage calculations.
          </p>

          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-2 rounded bg-gradient-to-r from-[#ff003c] to-[#ff0080] hover:scale-105 active:scale-95 transition-all text-xs font-display font-bold uppercase tracking-wider cursor-pointer shadow-[0_0_15px_rgba(255,0,60,0.4)]"
          >
            <Save className="w-3.5 h-3.5" />
            Flushed Secure Save
          </button>
        </div>
      </div>

      {/* Selected Key Details / Interactive Properties Panel (Right 1 column) */}
      <div className="xl:col-span-1">
        <div className="sr-glass rounded-xl p-4 flex flex-col gap-4 min-h-[400px]">
          <h3 className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c] border-b border-zinc-800 pb-3">
            Overlay Properties
          </h3>

          {selectedMapping ? (
            <div className="flex flex-col gap-4 md:grid md:grid-cols-2 xl:flex xl:flex-col">
              {/* Common Fields */}
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[10px] font-mono uppercase text-zinc-400">Element ID Key</label>
                <input
                  type="text"
                  value={selectedMapping.id}
                  disabled
                  className="px-2.5 py-1.5 bg-zinc-950 border border-zinc-800 rounded font-mono text-xs text-zinc-500 outline-none"
                />
              </div>

              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="text-[10px] font-mono uppercase text-zinc-400">Display Label</label>
                <input
                  type="text"
                  value={selectedMapping.label}
                  onChange={(e) => handleChangeProperty(selectedMapping.id, { label: e.target.value })}
                  className="px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 focus:border-[#ff003c] rounded text-xs outline-none text-zinc-100 transition"
                />
              </div>

              {/* Physical Keyboard Binding input */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono uppercase text-zinc-400">Key Binding</label>
                <input
                  type="text"
                  value={selectedMapping.keyBind.join("+")}
                  onChange={(e) => handleChangeProperty(selectedMapping.id, { keyBind: e.target.value.split("+") })}
                  className="px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 focus:border-[#ff003c] rounded text-xs outline-none text-zinc-100 font-mono transition"
                  placeholder="e.g. W, Space, LMB"
                />
              </div>

              {/* Position coordinates */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono uppercase text-zinc-400">Position coordinates (X, Y)</label>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="flex items-center gap-1 px-1 py-1.5 bg-zinc-950 border border-zinc-900 rounded font-mono text-[11px] text-zinc-400">
                    <span className="text-zinc-650 font-bold pl-1 text-[9px]">X:</span>{selectedMapping.position.x}
                  </div>
                  <div className="flex items-center gap-1 px-1 py-1.5 bg-zinc-950 border border-zinc-900 rounded font-mono text-[11px] text-zinc-400">
                    <span className="text-zinc-650 font-bold pl-1 text-[9px]">Y:</span>{selectedMapping.position.y}
                  </div>
                </div>
              </div>

              {/* Key Mapping specific fields */}
              {selectedMapping.type === "touch-point" && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Pressure: {selectedMapping.pressure}%</label>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      value={selectedMapping.pressure}
                      onChange={(e) => handleChangeProperty(selectedMapping.id, { pressure: Number(e.target.value) })}
                      className="accent-[#ff003c]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Touch Radius: {selectedMapping.radius}px</label>
                    <input
                      type="range"
                      min="10"
                      max="48"
                      value={selectedMapping.radius}
                      onChange={(e) => handleChangeProperty(selectedMapping.id, { radius: Number(e.target.value) })}
                      className="accent-[#ff003c]"
                    />
                  </div>
                </>
              )}

              {selectedMapping.type === "touch-area" && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Area Width: {selectedMapping.width}px</label>
                    <input
                      type="range"
                      min="20"
                      max="200"
                      value={selectedMapping.width}
                      onChange={(e) => handleChangeProperty(selectedMapping.id, { width: Number(e.target.value) })}
                      className="accent-[#ff003c]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Area Height: {selectedMapping.height}px</label>
                    <input
                      type="range"
                      min="20"
                      max="200"
                      value={selectedMapping.height}
                      onChange={(e) => handleChangeProperty(selectedMapping.id, { height: Number(e.target.value) })}
                      className="accent-[#ff003c]"
                    />
                  </div>
                </>
              )}

              {selectedMapping.type === "joystick" && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Sensitivity: {selectedMapping.sensitivity}x</label>
                    <input
                      type="range"
                      min="0.5"
                      max="3.0"
                      step="0.1"
                      value={selectedMapping.sensitivity}
                      onChange={(e) => handleChangeProperty(selectedMapping.id, { sensitivity: Number(e.target.value) })}
                      className="accent-[#ff003c]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono uppercase text-zinc-400">Deadzone: {Math.round(selectedMapping.deadzone * 100)}%</label>
                    <input
                      type="range"
                      min="0.05"
                      max="0.4"
                      step="0.05"
                      value={selectedMapping.deadzone}
                      onChange={(e) => handleChangeProperty(selectedMapping.id, { deadzone: Number(e.target.value) })}
                      className="accent-[#ff003c]"
                    />
                  </div>
                </>
              )}

              {/* Global opacity indicator for this UI view */}
              <div className="flex flex-col gap-1 md:col-span-2 pt-3 border-t border-zinc-900 mt-2">
                <label className="text-[10px] font-mono uppercase text-zinc-500">Display Overlay Opacity: {opacity}%</label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="accent-[#ff003c]"
                />
              </div>

              {/* Action utilities */}
              <button
                onClick={() => handleDeleteKey(selectedMapping.id)}
                className="md:col-span-2 w-full mt-4 flex items-center justify-center gap-1.5 px-3 py-2 bg-red-950/40 hover:bg-red-900/60 border border-red-910/30 text-red-100 hover:text-white rounded text-xs font-semibold cursor-pointer transition uppercase font-display"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Uninstall Overlay Match
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
              <MousePointer className="w-10 h-10 text-zinc-500 animate-bounce mb-3" />
              <p className="text-xs font-mono text-zinc-400">
                Click map elements or create points above to configure physical bindings.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
