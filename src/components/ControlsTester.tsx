/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Gamepad, MousePointer, Keyboard, MonitorSmartphone, Target, Smartphone } from "lucide-react";

interface ControlsTesterProps {
  playAudio: (type: "click" | "hover" | "toggle-on" | "toggle-off" | "boost") => void;
}

export default function ControlsTester({ playAudio }: ControlsTesterProps) {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLmbPressed, setIsLmbPressed] = useState(false);
  const [isRmbPressed, setIsRmbPressed] = useState(false);
  
  // Gamepad simulation variables
  const [gpConnected, setGpConnected] = useState(true);
  const [gpDeadzone, setGpDeadzone] = useState(15);
  const [gpLeftStick, setGpLeftStick] = useState({ x: 0, y: 0 });
  const [gpRightStick, setGpRightStick] = useState({ x: 0, y: 0 });
  const [gpButtons, setGpButtons] = useState<Set<string>>(new Set());
  const [vibrating, setVibrating] = useState(false);

  // Monitor real keyboard hooks
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent mapping scroll interference
      if (["ArrowUp", "ArrowDown", "Space"].includes(e.key)) {
        e.preventDefault();
      }
      playAudio("click");
      setPressedKeys(prev => {
        const copy = new Set(prev);
        copy.add(e.key.toUpperCase());
        return copy;
      });
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setPressedKeys(prev => {
        const copy = new Set(prev);
        copy.delete(e.key.toUpperCase());
        return copy;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [playAudio]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setMousePos({ x, y });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    playAudio("click");
    if (e.button === 0) setIsLmbPressed(true);
    if (e.button === 2) setIsRmbPressed(true);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (e.button === 0) setIsLmbPressed(false);
    if (e.button === 2) setIsRmbPressed(false);
  };

  // Keyboard simulator layouts configuration
  const rows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M", "SPACE"]
  ];

  // Gamepad action helper
  const handleVirtualButtonPress = (btn: string) => {
    playAudio("boost");
    setGpButtons(prev => {
      const copy = new Set(prev);
      if (copy.has(btn)) {
        copy.delete(btn);
      } else {
        copy.add(btn);
      }
      return copy;
    });

    if (btn === "RT") {
      setVibrating(true);
      setTimeout(() => setVibrating(false), 500);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-1 text-white">
      {/* Keyboard and Mouse testing side */}
      <div className="flex flex-col gap-6">
        {/* Keyboard Map component */}
        <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <Keyboard className="w-4 h-4 text-[#ff003c]" />
            <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
              Keyboard Buffer Tracer
            </h3>
          </div>

          <p className="text-[11px] font-mono text-zinc-400">
            Press any key on your keyboard to test hardware matrix. Active keys light up.
          </p>

          <div className="flex flex-col gap-2 bg-zinc-950 p-4 rounded-lg border border-zinc-900">
            {rows.map((row, rIdx) => (
              <div key={rIdx} className="flex justify-center gap-1.5">
                {row.map((k) => {
                  const isPressed = pressedKeys.has(k === "SPACE" ? " " : k);
                  return (
                    <div
                      key={k}
                      className={`h-9 rounded flex items-center justify-center font-mono text-xs font-bold select-none transition-all duration-75 ${
                        k === "SPACE" ? "w-36" : "w-9"
                      } ${
                        isPressed 
                          ? "bg-[#ff003c] text-white shadow-[0_0_12px_#ff003c] scale-90 border-transparent" 
                          : "bg-zinc-900 border border-zinc-800 text-zinc-400"
                      }`}
                    >
                      {k}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-2 text-[10px] font-mono text-zinc-500">
            <span>PRESSED SETS:</span>
            {Array.from(pressedKeys).map(k => (
              <span key={k} className="text-zinc-300 font-bold bg-zinc-900 px-1 py-0.5 rounded">
                {k === " " ? "SPACE" : k}
              </span>
            )) || "None"}
          </div>
        </div>

        {/* Mouse capture visualizer */}
        <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <MousePointer className="w-4 h-4 text-[#ff003c]" />
            <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
              Mouse Core & Cursor tracer
            </h3>
          </div>

          <p className="text-[11px] font-mono text-zinc-400">
            Hover inside the coordinate box to map relative X/Y offsets. Click buttons to register mouse clicks.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div
              onMouseMove={handleMouseMove}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onContextMenu={(e) => { e.preventDefault(); }}
              className="h-32 bg-zinc-950 border border-zinc-850 rounded-lg relative cursor-cell overflow-hidden flex flex-col justify-between p-3"
            >
              <div className="text-[10px] font-mono text-[#ff003c]/80 uppercase">
                X: {mousePos.x}px | Y: {mousePos.y}px
              </div>
              
              {/* Glowing tracer dot inside canvas */}
              <div 
                className="absolute w-2 h-2 rounded-full bg-[#ff003c] pointer-events-none mix-blend-screen shadow-[0_0_8px_#ff003c]"
                style={{ left: `${mousePos.x - 4}px`, top: `${mousePos.y - 4}px` }}
              />

              <div className="text-[9px] font-mono text-zinc-600 uppercase text-center w-full">
                CLICK OR MOVE MOUSE WITHIN SECTOR
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded-lg">
                <span className="text-xs font-mono text-zinc-400">Left Trigger (LMB)</span>
                <span className={`px-2 py-0.5 font-mono text-[10px] font-black rounded ${
                  isLmbPressed ? "bg-green-500/20 text-green-400 border border-green-550/30 font-bold" : "bg-zinc-900 text-zinc-650"
                }`}>
                  {isLmbPressed ? "TAP_ACTIVE" : "IDLE"}
                </span>
              </div>

              <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded-lg">
                <span className="text-xs font-mono text-zinc-400">Right Trigger (RMB)</span>
                <span className={`px-2 py-0.5 font-mono text-[10px] font-black rounded ${
                  isRmbPressed ? "bg-purple-500/20 text-purple-400 border border-purple-550/30" : "bg-zinc-900 text-zinc-650"
                }`}>
                  {isRmbPressed ? "TAP_ACTIVE" : "IDLE"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gamepad test and vibration calibration view */}
      <div className="flex flex-col gap-6">
        <div className="sr-glass rounded-xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <div className="flex items-center gap-2.5">
              <Gamepad className="w-4 h-4 text-[#ff00a0]" />
              <h3 className="text-xs font-bold font-display uppercase tracking-widest text-zinc-200">
                Gamepad Interceptor (XInput)
              </h3>
            </div>
            
            <button
              onClick={() => {
                playAudio("click");
                setGpConnected(!gpConnected);
              }}
              className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border ${
                gpConnected 
                  ? "bg-green-950/40 text-green-400 border-green-900/40" 
                  : "bg-red-950/40 text-red-400 border-red-900/40"
              }`}
            >
              {gpConnected ? "● XINPUT_CONNECTED" : "● DISCONNECTED"}
            </button>
          </div>

          {gpConnected ? (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Left Analog stick coordinates */}
                <div className="flex flex-col gap-2 bg-zinc-950 p-3 rounded-lg border border-zinc-900 items-center justify-center">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">Left Thumbstick</span>
                  {/* Virtual Stick pad */}
                  <div className="w-20 h-20 rounded-full border border-zinc-800 bg-zinc-900/80 relative flex items-center justify-center">
                    {/* deadzone circle */}
                    <div 
                      className="absolute border border-dashed border-red-500/30 rounded-full bg-red-500/5"
                      style={{ width: `${gpDeadzone}%`, height: `${gpDeadzone}%` }}
                    />
                    {/* movable analog stick cap */}
                    <div className="absolute w-6 h-6 rounded-full bg-zinc-700 hover:bg-zinc-600 cursor-pointer flex items-center justify-center shadow-lg border border-zinc-320">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 mt-1">X: 0.00 | Y: 0.00</span>
                </div>

                {/* Right Analog stick coordinates */}
                <div className="flex flex-col gap-2 bg-zinc-950 p-3 rounded-lg border border-zinc-900 items-center justify-center">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">Input Deadzone: {gpDeadzone}%</span>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    value={gpDeadzone}
                    onChange={(e) => setGpDeadzone(Number(e.target.value))}
                    className="accent-[#ff003c] w-full mt-2"
                  />
                  <p className="text-[9px] text-zinc-500 font-mono text-center">
                    Prevents target drift or ghost inputs beyond coordinates.
                  </p>
                </div>
              </div>

              {/* Physical gamepad buttons clickable list indicators */}
              <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-900">
                <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Gamepad Button States</span>
                <div className="grid grid-cols-4 gap-2">
                  {["A", "B", "X", "Y", "LB", "RB", "LT", "RT"].map((btn) => {
                    const isDown = gpButtons.has(btn);
                    return (
                      <button
                        key={btn}
                        onClick={() => handleVirtualButtonPress(btn)}
                        className={`py-1.5 text-center font-mono text-xs font-bold rounded border transition-all ${
                          isDown 
                            ? "bg-[#ff0080]/20 text-[#ff0080] border-[#ff0080] shadow-[0_0_8px_rgba(255,0,128,0.3)]" 
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {btn}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vibration test buzzer output */}
              <div className="flex justify-between items-center bg-zinc-950 p-3 border border-zinc-900 rounded-lg">
                <div>
                  <span className="text-xs font-semibold text-zinc-200 uppercase block">Haptic Rumble Driver Test</span>
                  <span className="text-[10px] font-mono text-zinc-500">Tap virtual "RT" trigger to run motor tests</span>
                </div>
                
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center ${
                  vibrating 
                    ? "bg-red-600/30 border-red-500 text-red-400 animate-bounce" 
                    : "bg-zinc-900 border-zinc-850 text-zinc-650"
                }`}>
                  <Smartphone className="w-4 h-4" />
                </div>
              </div>

            </div>
          ) : (
            <div className="h-44 flex flex-col items-center justify-center text-center p-4">
              <Gamepad className="w-12 h-12 text-zinc-600 mb-2" />
              <p className="text-xs font-mono text-zinc-400">
                Gamepad input disabled. Connect controller to bind physical analogue joysticks.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
