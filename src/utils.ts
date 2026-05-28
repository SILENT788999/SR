/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export function formatDuration(ms: number): string {
  if (ms <= 0) return "0s";
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (seconds > 0 && parts.length < 3) parts.push(`${seconds}s`);

  return parts.join(" ") || "0s";
}

export class SynthEffects {
  private static context: AudioContext | null = null;
  public static enabled: boolean = true;

  public static getContext(): AudioContext | null {
    if (!this.context) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          this.context = new AudioCtx();
        }
      } catch (e) {
        console.warn("AudioContext not supported or blocked by sandbox permissions", e);
      }
    }
    return this.context;
  }

  public static play(type: "click" | "hover" | "toggle-on" | "toggle-off" | "boot" | "boost") {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;

      if (type === "click") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.frequency.setValueAtTime(1800, now);
        osc.type = "sine";
        
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === "hover") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.frequency.setValueAtTime(3200, now);
        osc.type = "sine";
        
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === "toggle-on") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(700, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.12);
        
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === "toggle-off") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(700, now + 0.12);
        
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === "boot") {
        const oscDrone = ctx.createOscillator();
        const oscHarmonic = ctx.createOscillator();
        const gainDrone = ctx.createGain();
        const gainHarmonic = ctx.createGain();

        oscDrone.connect(gainDrone);
        gainDrone.connect(ctx.destination);
        oscHarmonic.connect(gainHarmonic);
        gainHarmonic.connect(ctx.destination);

        oscDrone.type = "sawtooth";
        oscDrone.frequency.setValueAtTime(45, now);
        oscDrone.frequency.exponentialRampToValueAtTime(90, now + 1.2);

        gainDrone.gain.setValueAtTime(0.001, now);
        gainDrone.gain.linearRampToValueAtTime(0.08, now + 0.4);
        gainDrone.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

        oscHarmonic.type = "sine";
        oscHarmonic.frequency.setValueAtTime(1200, now + 0.8);
        gainHarmonic.gain.setValueAtTime(0.0, now);
        gainHarmonic.gain.setValueAtTime(0.04, now + 0.8);
        gainHarmonic.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

        oscDrone.start(now);
        oscDrone.stop(now + 2.0);
        oscHarmonic.start(now + 0.8);
        oscHarmonic.stop(now + 1.8);
      } else if (type === "boost") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(1760, now + 0.45);

        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

        osc.start(now);
        osc.stop(now + 0.5);
      }
    } catch (e) {
      console.warn("Synthesis play error:", e);
    }
  }
}
