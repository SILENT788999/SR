/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SynthEffects } from "../utils";

interface SplashScreenProps {
  onSplashComplete: () => void;
  soundEnabled: boolean;
}

export default function SplashScreen({ onSplashComplete, soundEnabled }: SplashScreenProps) {
  const [phase, setPhase] = useState<number>(0);
  const [typedText, setTypedText] = useState<string>("");
  const fullText = "UI VERSION 666";

  useEffect(() => {
    // Sequence Timeline
    // Phase 0: Init (0s)
    // Phase 1: Logo Entrance & Sound Play (300ms)
    // Phase 2: Grid and background (1200ms)
    // Phase 3: Subtitle letters (2000ms)
    // Phase 4: Hold (2800ms)
    // Phase 5: Fadeout triggering onSplashComplete at 3500ms

    const startSound = setTimeout(() => {
      if (soundEnabled) {
        SynthEffects.play("boot");
      }
      setPhase(1);
    }, 300);

    const startGrid = setTimeout(() => {
      setPhase(2);
    }, 1200);

    const startSubtitle = setTimeout(() => {
      setPhase(3);
    }, 2000);

    const startHold = setTimeout(() => {
      setPhase(4);
    }, 2800);

    const complete = setTimeout(() => {
      onSplashComplete();
    }, 3600);

    return () => {
      clearTimeout(startSound);
      clearTimeout(startGrid);
      clearTimeout(startSubtitle);
      clearTimeout(startHold);
      clearTimeout(complete);
    };
  }, [onSplashComplete, soundEnabled]);

  // Letter by letter typing
  useEffect(() => {
    if (phase >= 3) {
      let currentLength = 0;
      const interval = setInterval(() => {
        if (currentLength < fullText.length) {
          setTypedText(fullText.substring(0, currentLength + 1));
          currentLength++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase]);

  // Escape shortcut handling to bypass boot
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSplashComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onSplashComplete]);

  return (
    <div className="fixed inset-0 bg-[#0a0a0b] z-50 overflow-hidden flex flex-col justify-center items-center font-display text-white select-none">
      {/* Absolute grid lines backing */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 sr-grid-hologram pointer-events-none opacity-40"
          />
        )}
      </AnimatePresence>

      {/* Futuristic glow sphere backer */}
      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.15 }}
            transition={{ duration: 0.8 }}
            className="absolute w-[500px] h-[500px] rounded-full bg-[#ff003c] filter blur-[120px] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Cyberpunk lines/frames decoration */}
      <div className="absolute top-10 left-10 right-10 flex justify-between text-xs tracking-[0.3em] text-zinc-600 font-mono">
        <div>CORE STATE: COLD_BOOT_INIT</div>
        <div>STATION: SR_NODE_ONLINE</div>
      </div>

      <div className="text-center z-10 flex flex-col items-center">
        {/* Main Logo Card */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 14,
                delay: 0.1
              }}
              className="relative select-none"
            >
              {/* Massive metallic display text */}
              <h1 className="text-8xl md:text-9xl font-black tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-white via-red-200 to-white drop-shadow-[0_0_35px_rgba(255,0,60,0.5)]">
                SR
              </h1>
              <motion.div 
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute top-0 left-0 w-full text-8xl md:text-9xl font-black tracking-[0.25em] text-[#ff003c] mix-blend-screen opacity-10 filter blur-[4px]"
              >
                SR
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SR ONLY subtitle with glowing text-shadow */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, letterSpacing: "1.5em" }}
              animate={{ opacity: 0.8, letterSpacing: "0.6em" }}
              transition={{ duration: 0.6 }}
              className="text-lg md:text-xl font-bold text-white mt-4 ml-[0.6em] select-none"
            >
              ONLY
            </motion.div>
          )}
        </AnimatePresence>

        {/* Core dynamic version typewritter */}
        <div className="h-10 mt-14 flex items-center justify-center">
          {phase >= 3 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-sm md:text-base tracking-[0.4em] text-[#ff003c] font-semibold drop-shadow-[0_0_10px_rgba(255,0,60,0.4)] flex items-center gap-1"
            >
              <span>{typedText}</span>
              <motion.span 
                animate={{ opacity: [1, 0, 1] }} 
                transition={{ duration: 0.6, repeat: Infinity }}
                className="inline-block w-2.5 h-4 bg-[#ff003c] -translate-y-0.5"
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Cyber decoration border at bottom */}
      <div className="absolute bottom-12 flex flex-col items-center gap-3">
        <div className="flex gap-1.5 justify-center items-center">
          <motion.div 
            animate={{ scaleX: [1, 1.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-16 h-0.5 bg-gradient-to-r from-transparent to-[#ff003c]"
          />
          <div className="w-2 h-2 rounded-full bg-[#ff003c] animate-ping" />
          <motion.div 
            animate={{ scaleX: [1, 1.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-16 h-0.5 bg-gradient-to-l from-transparent to-[#ff003c]"
          />
        </div>
        
        <button
          onClick={onSplashComplete}
          className="px-4 py-1.5 rounded bg-zinc-900/80 border border-zinc-800 text-[10px] tracking-[0.2em] font-mono text-zinc-500 hover:text-[#ff003c] hover:border-[#ff003c] transition-all duration-300 pointer-events-auto"
        >
          SKIP BOOT SEQUENCE [ESC]
        </button>
      </div>

      {/* Audio initialization disclaimer prompt */}
      <div className="absolute bottom-4 text-[9px] font-mono text-zinc-600 tracking-wider">
        © 2026 SR ONLY ENTERPRISES • BUILT WITH DEEP ENGINE SPEED
      </div>
    </div>
  );
}
