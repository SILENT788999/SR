/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone as PhoneIcon,
  Globe,
  Play,
  Camera,
  Folder,
  Settings as SettingsIcon,
  Clock as ClockIcon,
  BookOpen,
  Users,
  MessageSquare,
  MapPin,
  Youtube,
  Mail,
  HardDrive,
  Image as ImageIcon,
  Compass,
  Cpu,
  Tv,
  Zap,
  Volume2,
  Lock,
  Unlock,
  Battery,
  Wifi,
  Search,
  Bell,
  Sliders,
  Moon,
  Trash2,
  RefreshCw,
  SlidersHorizontal,
  X,
  PlayCircle,
  HelpCircle,
  Activity,
  FileText,
  Bookmark,
  Share2,
  Bluetooth,
  Flame,
  Shield,
  CornerDownLeft,
  Square,
  Circle,
  Triangle,
  Database,
  Gamepad,
  Check,
  RotateCcw,
  Power,
  Heart,
  MessageCircle,
  Send,
  Star,
  ShoppingBag,
  ArrowLeft,
  ArrowUp,
  ArrowDown
} from "lucide-react";

import { PerformanceMode } from "../types";

// Theme Preset definitions
export interface SRTheme {
  id: string;
  name: string;
  primaryColor: string; // Hex code
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textPrimaryColor: string;
  textSecondaryColor: string;
  wallpaperPattern: "neon_nebula" | "cyber_circuits" | "purple_phantom" | "dark_metal";
  particleColor: string;
  rgbColors: string[]; // Gradient cycle colors
  soundPreset: string;
}

export const THEM_PRESETS: SRTheme[] = [
  {
    id: "red_neon",
    name: "SR Red Neon (Default)",
    primaryColor: "#FF003C",
    accentColor: "#FF1A4F",
    backgroundColor: "#0A0A0A",
    surfaceColor: "#1A1A2E",
    textPrimaryColor: "#FFFFFF",
    textSecondaryColor: "#A0A0B0",
    wallpaperPattern: "neon_nebula",
    particleColor: "#FF003C",
    rgbColors: ["#FF003C", "#FF0080", "#FF003C"],
    soundPreset: "aggressive"
  },
  {
    id: "blue_cyber",
    name: "SR Blue Cyber",
    primaryColor: "#00E5FF",
    accentColor: "#1A5CFF",
    backgroundColor: "#0A0A1A",
    surfaceColor: "#1A1A3E",
    textPrimaryColor: "#FFFFFF",
    textSecondaryColor: "#8D99AE",
    wallpaperPattern: "cyber_circuits",
    particleColor: "#00E5FF",
    rgbColors: ["#00E5FF", "#0032FF", "#00E5FF"],
    soundPreset: "digital"
  },
  {
    id: "purple_phantom",
    name: "SR Purple Phantom",
    primaryColor: "#8A2BE2",
    accentColor: "#9B4DED",
    backgroundColor: "#0A001A",
    surfaceColor: "#1A0A2E",
    textPrimaryColor: "#FFFFFF",
    textSecondaryColor: "#9E90A3",
    wallpaperPattern: "purple_phantom",
    particleColor: "#8A2BE2",
    rgbColors: ["#8A2BE2", "#FF0080", "#8A2BE2"],
    soundPreset: "mysterious"
  },
  {
    id: "dark_metal",
    name: "SR Dark Metal",
    primaryColor: "#C0C0C0",
    accentColor: "#E0E0E0",
    backgroundColor: "#0D0D0D",
    surfaceColor: "#1C1C1C",
    textPrimaryColor: "#FFFFFF",
    textSecondaryColor: "#777777",
    wallpaperPattern: "dark_metal",
    particleColor: "#E0E0E0",
    rgbColors: ["#444444", "#C0C0C0", "#444444"],
    soundPreset: "industrial"
  }
];

// App model definition
export interface AppItem {
  id: string;
  name: string;
  category: "system" | "games" | "tools" | "utils";
  packageName: string;
  iconType: string;
  glow?: boolean;
}

// Simulated notification item
export interface PhoneNotification {
  id: string;
  title: string;
  body: string;
  app: string;
  time: string;
  category: "system" | "gaming" | "general";
}

// Full Play Store catalog of installable products
export interface StoreApp {
  id: string;
  name: string;
  developer: string;
  category: "games" | "apps" | "tools";
  description: string;
  rating: number;
  reviewsCount: string;
  downloads: string;
  size: string;
  iconType: string;
  packageName: string;
  glow?: boolean;
}

export const STORE_APPS_CATALOG: StoreApp[] = [
  {
    id: "store-subway",
    name: "Subway Surfers",
    developer: "SYBO Games",
    category: "games",
    description: "Dash as fast as you can. Dodge oncoming trains. Help Jake, Tricky and Fresh escape from the grumpy Inspector and his dog in stylized dynamic vertical railway runs!",
    rating: 4.7,
    reviewsCount: "135M Reviews",
    downloads: "1B+ Downloads",
    size: "142 MB",
    iconType: "app_subway",
    packageName: "com.kiloo.subwaysurf",
    glow: true
  },
  {
    id: "store-minecraft",
    name: "Minecraft PE",
    developer: "Mojang Studios",
    category: "games",
    description: "Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Play in creative mode with interactive block placements grids!",
    rating: 4.8,
    reviewsCount: "92M Reviews",
    downloads: "500M+ Downloads",
    size: "248 MB",
    iconType: "app_minecraft",
    packageName: "com.mojang.minecraftpe",
    glow: true
  },
  {
    id: "store-flappy",
    name: "Flappy Bird PE",
    developer: "DotGEARS",
    category: "games",
    description: "Tap to flap and guide the yellow bird through obstacles. Speed registers clock pacing with interactive scores and real physical gravity mechanics!",
    rating: 4.4,
    reviewsCount: "15M Reviews",
    downloads: "50M+ Downloads",
    size: "4.5 MB",
    iconType: "app_flappy",
    packageName: "com.dotgears.flappybird",
    glow: false
  },
  {
    id: "store-instagram",
    name: "Instagram Lite",
    developer: "Meta Platforms",
    category: "apps",
    description: "Connect with developers, share setup rigs, double-tap to trigger particle liking boosts, and post live commenting messages to active feed ledgers!",
    rating: 4.5,
    reviewsCount: "110M Reviews",
    downloads: "1B+ Downloads",
    size: "15 MB",
    iconType: "app_instagram",
    packageName: "com.instagram.lite",
    glow: false
  },
  {
    id: "store-whatsapp",
    name: "WhatsApp Massages",
    developer: "Meta Platforms",
    category: "apps",
    description: "Simple, reliable private chats messaging channel. Communicate with system companion BOT agents, triggering automated chat dialogues and advice.",
    rating: 4.6,
    reviewsCount: "210M Reviews",
    downloads: "5B+ Downloads",
    size: "35 MB",
    iconType: "app_whatsapp",
    packageName: "com.whatsapp",
    glow: false
  },
  {
    id: "store-spotify",
    name: "Spotify Pulse",
    developer: "Spotify AB",
    category: "apps",
    description: "Futuristic ambient beats player. Render real-time bouncing SVG Equalizer bars, swap custom lo-fi synth tracks, and sync volumes with live audio oscillators!",
    rating: 4.7,
    reviewsCount: "85M Reviews",
    downloads: "1B+ Downloads",
    size: "42 MB",
    iconType: "app_spotify",
    packageName: "com.spotify.music",
    glow: true
  },
  {
    id: "store-chatgpt",
    name: "ChatGPT Mobile",
    developer: "OpenAI Inc.",
    category: "tools",
    description: "Instant smart AI solver. Submit queries asking about Android kernels, custom ROM allocations, and battery configurations, and see fully generated AI sheets replies.",
    rating: 4.8,
    reviewsCount: "25M Reviews",
    downloads: "100M+ Downloads",
    size: "22 MB",
    iconType: "app_chatgpt",
    packageName: "com.openai.chatgpt",
    glow: true
  }
];

interface AndroidEmulatorSIMProps {
  onSettingsSync?: (ram: number, cores: number, mode: string) => void;
  soundEnabled: boolean;
  gameLaunchState?: string | null;
  onGameLaunchStateChange?: (gameTitle: string | null) => void;
}

export default function AndroidEmulatorSIM({
  onSettingsSync,
  soundEnabled,
  gameLaunchState,
  onGameLaunchStateChange
}: AndroidEmulatorSIMProps) {
  // Mobile Simulator power states
  const [powerOn, setPowerOn] = useState<boolean>(true);
  const [bootPhase, setBootPhase] = useState<number>(4); // 0=Off, 1=Phase1, 2=Phase2, 3=Phase3, 4=Running
  const [bootProgress, setBootProgress] = useState<number>(0);
  const [isLocked, setIsLocked] = useState<boolean>(true);
  
  // Custom theme engine state
  const [currentTheme, setCurrentTheme] = useState<SRTheme>(THEM_PRESETS[0]);
  const [activePage, setActivePage] = useState<number>(0); // 5 home pages: 0=System, 1=Gaming, 2=Performance Tools, 3=Utilities, 4=Dashboard Widgets
  const [gestureNav, setGestureNav] = useState<boolean>(true); // false = 3-button tray
  
  // HUD overlay sliders
  const [brightness, setBrightness] = useState<number>(85);
  const [volume, setVolume] = useState<number>(70);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFlashlightOn, setIsFlashlightOn] = useState<boolean>(false);
  
  // Simulated charger plugin states
  const [isCharging, setIsCharging] = useState<boolean>(false);
  const [batteryLevel, setBatteryLevel] = useState<number>(87);
  const [showChargingOverlay, setShowChargingOverlay] = useState<boolean>(false);
  
  // Control center and notification panel slide gestures
  const [showControlCenter, setShowControlCenter] = useState<boolean>(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState<boolean>(false);
  
  // Bottom sheet app drawer panel
  const [showAppDrawer, setShowAppDrawer] = useState<boolean>(false);
  const [appDrawerQuery, setAppDrawerQuery] = useState<string>("");
  const [appDrawerCategory, setAppDrawerCategory] = useState<string>("all");

  // Recent apps view
  const [showRecentApps, setShowRecentApps] = useState<boolean>(false);

  // Sub-settings screen in-simulation state
  const [subSettingsView, setSubSettingsView] = useState<string | null>(null);

  // Game center inside simulation states
  const [gamingModeOverride, setGamingModeOverride] = useState<boolean>(false);
  const [activeRunningGame, setActiveRunningGame] = useState<string | null>(null);
  const [showGameCenter, setShowGameCenter] = useState<boolean>(false);
  const [gameLaunchOverlay, setGameLaunchOverlay] = useState<string | null>(null); // name of game launching

  // Interactive metrics simulation inside phone dashboard
  const [emulatorFps, setEmulatorFps] = useState<number>(120);
  const [cpuTemp, setCpuTemp] = useState<number>(42);
  const [ramUsed, setRamUsed] = useState<string>("4.2");
  const [gpuUsage, setGpuUsage] = useState<number>(34);
  const [netPing, setNetPing] = useState<number>(45);
  const [gamingTimer, setGamingTimer] = useState<number>(1425); // value in seconds

  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartY = useRef<number>(0);

  // 18 sound types synthesizers list using Web Audio API
  const playSound = (soundType: string) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      switch (soundType) {
        case "boot": {
          const drone = ctx.createOscillator();
          const gainNode = ctx.createGain();
          drone.connect(gainNode);
          gainNode.connect(ctx.destination);
          drone.type = "sawtooth";
          drone.frequency.setValueAtTime(30, now);
          drone.frequency.exponentialRampToValueAtTime(360, now + 1.8);
          gainNode.gain.setValueAtTime(0.001, now);
          gainNode.gain.linearRampToValueAtTime(0.08, now + 0.4);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
          drone.start();
          drone.stop(now + 2.8);

          // glitch clicks
          setTimeout(() => {
            const clickOsc = ctx.createOscillator();
            const clickGain = ctx.createGain();
            clickOsc.connect(clickGain);
            clickGain.connect(ctx.destination);
            clickOsc.frequency.setValueAtTime(880, now + 1.2);
            clickGain.gain.setValueAtTime(0.05, now + 1.2);
            clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
            clickOsc.start(now + 1.2);
            clickOsc.stop(now + 1.5);
          }, 1200);
          break;
        }
        case "lock": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.linearRampToValueAtTime(300, now + 0.2);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
          osc.start();
          osc.stop(now + 0.3);
          break;
        }
        case "unlock": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.linearRampToValueAtTime(600, now + 0.3);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
          osc.start();
          osc.stop(now + 0.5);
          break;
        }
        case "click": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(1200, now);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
          osc.start();
          osc.stop(now + 0.05);
          break;
        }
        case "hover": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(2600, now);
          gain.gain.setValueAtTime(0.01, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
          osc.start();
          osc.stop(now + 0.03);
          break;
        }
        case "charge_start": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "triangle";
          osc.frequency.setValueAtTime(150, now);
          osc.frequency.exponentialRampToValueAtTime(450, now + 0.3);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
          osc.start();
          osc.stop(now + 0.4);
          break;
        }
        case "charge_end": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(450, now);
          osc.frequency.exponentialRampToValueAtTime(900, now + 0.4);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
          osc.start();
          osc.stop(now + 0.6);
          break;
        }
        case "notif": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(620, now);
          osc.frequency.setValueAtTime(820, now + 0.12);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
          osc.start();
          osc.stop(now + 0.5);
          break;
        }
        case "game_notif": {
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);
          osc1.type = "sawtooth";
          osc2.type = "sine";
          osc1.frequency.setValueAtTime(110, now);
          osc1.frequency.linearRampToValueAtTime(330, now + 0.6);
          osc2.frequency.setValueAtTime(220, now);
          osc2.frequency.linearRampToValueAtTime(660, now + 0.6);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
          osc1.start();
          osc2.start();
          osc1.stop(now + 1.25);
          osc2.stop(now + 1.25);
          break;
        }
        case "turbo_on": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(80, now);
          osc.frequency.exponentialRampToValueAtTime(400, now + 0.85);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
          osc.start();
          osc.stop(now + 1.05);
          break;
        }
        case "turbo_off": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.linearRampToValueAtTime(100, now + 0.7);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
          osc.start();
          osc.stop(now + 0.8);
          break;
        }
        case "screenshot": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "sine";
          osc.frequency.setValueAtTime(880, now);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          osc.start();
          osc.stop(now + 0.25);
          break;
        }
        case "toggle_on": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(700, now);
          osc.frequency.setValueAtTime(1200, now + 0.07);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
          osc.start();
          osc.stop(now + 0.15);
          break;
        }
        case "toggle_off": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(1200, now);
          osc.frequency.setValueAtTime(600, now + 0.07);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
          osc.start();
          osc.stop(now + 0.15);
          break;
        }
        case "error": {
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);
          osc1.type = "sawtooth";
          osc2.type = "sawtooth";
          osc1.frequency.setValueAtTime(115, now);
          osc2.frequency.setValueAtTime(112, now);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
          osc1.start();
          osc2.start();
          osc1.stop(now + 0.45);
          osc2.stop(now + 0.45);
          break;
        }
        case "game_launch": {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          
          osc.type = "triangle";
          osc.frequency.setValueAtTime(60, now);
          osc.frequency.exponentialRampToValueAtTime(320, now + 1.2);
          
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(200, now);
          filter.frequency.exponentialRampToValueAtTime(1600, now + 1.2);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.12, now + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
          
          osc.start();
          osc.stop(now + 1.5);
          break;
        }
        case "perf_change": {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = "triangle";
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.setValueAtTime(200, now + 0.1);
          osc.frequency.setValueAtTime(450, now + 0.2);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
          osc.start();
          osc.stop(now + 0.6);
          break;
        }
      }
    } catch (err) {
      console.warn("Simulator sound failed to synthesize:", err);
    }
  };

  // Complete List of over 80 custom SVG based icons categorized
  const ALL_APPS_STATIC: AppItem[] = [
    // Page 1 - System (20 apps)
    { id: "app-phone", name: "Phone", category: "system", packageName: "com.android.dialer", iconType: "PhoneIcon" },
    { id: "app-browser", name: "Chrome", category: "system", packageName: "com.android.chrome", iconType: "Globe" },
    { id: "app-play", name: "Play Store", category: "system", packageName: "com.android.vending", iconType: "Play" },
    { id: "app-camera", name: "Camera", category: "system", packageName: "com.android.camera", iconType: "Camera" },
    { id: "app-gallery", name: "Gallery", category: "system", packageName: "com.android.gallery", iconType: "ImageIcon" },
    { id: "app-settings", name: "Settings", category: "system", packageName: "com.android.settings", iconType: "SettingsIcon" },
    { id: "app-clock", name: "Clock", category: "system", packageName: "com.android.deskclock", iconType: "ClockIcon" },
    { id: "app-calculator", name: "Calculator", category: "system", packageName: "com.android.calculator2", iconType: "FileText" },
    { id: "app-contacts", name: "Contacts", category: "system", packageName: "com.android.contacts", iconType: "Users" },
    { id: "app-messages", name: "Messages", category: "system", packageName: "com.android.mms", iconType: "MessageSquare" },
    { id: "app-files", name: "Files", category: "system", packageName: "com.android.documentsui", iconType: "Folder" },
    { id: "app-calendar", name: "Calendar", category: "system", packageName: "com.android.calendar", iconType: "BookOpen" },
    { id: "app-maps", name: "Maps", category: "system", packageName: "com.google.android.apps.maps", iconType: "MapPin" },
    { id: "app-youtube", name: "YouTube", category: "system", packageName: "com.google.android.youtube", iconType: "Youtube" },
    { id: "app-gmail", name: "Gmail", category: "system", packageName: "com.google.android.gm", iconType: "Mail" },
    { id: "app-drive", name: "Drive", category: "system", packageName: "com.google.android.apps.docs", iconType: "HardDrive" },
    { id: "app-photos", name: "Photos", category: "system", packageName: "com.google.android.apps.photos", iconType: "ImageIcon" },
    { id: "app-duo", name: "Duo", category: "system", packageName: "com.google.android.apps.tachyon", iconType: "Video" },
    { id: "app-keep", name: "Keep", category: "system", packageName: "com.google.android.keep", iconType: "Bookmark" },
    { id: "app-music", name: "Play Music", category: "system", packageName: "com.google.android.music", iconType: "Volume2" },

    // Page 2 - Games (20 apps)
    { id: "game-freefire", name: "Free Fire", category: "games", packageName: "com.dts.freefireth", iconType: "game_freefire", glow: true },
    { id: "game-pubg", name: "PUBG Mobile", category: "games", packageName: "com.tencent.ig", iconType: "game_pubg", glow: true },
    { id: "game-cod", name: "COD Mobile", category: "games", packageName: "com.activision.callofduty.shooter", iconType: "game_cod", glow: true },
    { id: "game-bgmi", name: "BGMI", category: "games", packageName: "com.pubg.imobile", iconType: "game_bgmi", glow: true },
    { id: "game-ml", name: "Mobile Legends", category: "games", packageName: "com.mobile.legends", iconType: "game_ml" },
    { id: "game-wildrift", name: "Wild Rift", category: "games", packageName: "com.riotgames.league.wildrift", iconType: "game_wildrift" },
    { id: "game-genshin", name: "Genshin Impact", category: "games", packageName: "com.miHoYo.GenshinImpact", iconType: "game_genshin", glow: true },
    { id: "game-arena", name: "Arena of Valor", category: "games", packageName: "com.ngame.allstar.eu", iconType: "game_arena" },
    { id: "game-clash", name: "Clash Royale", category: "games", packageName: "com.supercell.clashroyale", iconType: "game_clash" },
    { id: "game-amongus", name: "Among Us", category: "games", packageName: "com.innersloth.spacemafia", iconType: "game_amongus" },
    { id: "tool-booster", name: "SR Game Booster", category: "games", packageName: "sr.booster.engine", iconType: "tool_booster", glow: true },
    { id: "tool-fpstool", name: "SR FPS Tool", category: "games", packageName: "sr.tool.fps", iconType: "tool_fpstool" },
    { id: "tool-controls", name: "SR Controls", category: "games", packageName: "sr.tool.controls", iconType: "tool_controls" },
    { id: "tool-turbo", name: "SR Turbo Engine", category: "games", packageName: "sr.tool.turbo", iconType: "tool_turbo" },
    { id: "tool-screenrec", name: "SR Screen Rec", category: "games", packageName: "sr.tool.rec", iconType: "tool_screenrec" },
    { id: "tool-pingopt", name: "SR Ping Opt", category: "games", packageName: "sr.tool.ping", iconType: "tool_pingopt" },
    { id: "tool-macro", name: "SR Macro", category: "games", packageName: "sr.tool.macro", iconType: "tool_macro" },
    { id: "tool-keymap", name: "SR Keymap", category: "games", packageName: "sr.tool.keymap", iconType: "tool_keymap" },
    { id: "tool-cooling", name: "SR Cooling", category: "games", packageName: "sr.tool.cooling", iconType: "tool_cooling" },
    { id: "tool-rgbctrl", name: "SR RGB Control", category: "games", packageName: "sr.tool.rgb", iconType: "tool_rgbctrl", glow: true },

    // Page 3 - Performance profiles (20 apps)
    { id: "perf-cpu", name: "CPU Monitor", category: "tools", packageName: "com.sr.cpu", iconType: "perf_cpu" },
    { id: "perf-gpu", name: "GPU Engine", category: "tools", packageName: "com.sr.gpu", iconType: "perf_gpu", glow: true },
    { id: "perf-ram", name: "RAM Cleaner", category: "tools", packageName: "com.sr.ram", iconType: "perf_ram" },
    { id: "perf-netboost", name: "Network Boost", category: "tools", packageName: "com.sr.netboost", iconType: "perf_netboost" },
    { id: "perf-display", name: "Display Engine", category: "tools", packageName: "com.sr.display", iconType: "perf_display" },
    { id: "perf-cool", name: "Cooling Syst", category: "tools", packageName: "com.sr.coolsys", iconType: "perf_cool" },
    { id: "perf-bat", name: "Battery Ctrl", category: "tools", packageName: "com.sr.battery", iconType: "perf_bat" },
    { id: "perf-mode", name: "Perf Modes", category: "tools", packageName: "com.sr.modes", iconType: "perf_mode" },
    { id: "perf-therm", name: "Thermal Monitor", category: "tools", packageName: "com.sr.thermal", iconType: "perf_therm" },
    { id: "perf-vram", name: "VRAM Info", category: "tools", packageName: "com.sr.vram", iconType: "perf_vram" },
    { id: "perf-usb", name: "USB Turbo", category: "tools", packageName: "com.sr.usb", iconType: "perf_usb" },
    { id: "perf-wifi", name: "WiFi Boost", category: "tools", packageName: "com.sr.wifi", iconType: "perf_wifi" },
    { id: "perf-latency", name: "Latency Opt", category: "tools", packageName: "com.sr.latency", iconType: "perf_latency" },
    { id: "perf-frame", name: "Frame Pacing", category: "tools", packageName: "com.sr.framepacing", iconType: "perf_frame" },
    { id: "perf-hdr", name: "HDR Engine", category: "tools", packageName: "com.sr.hdr", iconType: "perf_hdr" },
    { id: "perf-audio", name: "Audio Engine", category: "tools", packageName: "com.sr.audio", iconType: "perf_audio" },
    { id: "perf-mic", name: "Mic Boost", category: "tools", packageName: "com.sr.mic", iconType: "perf_mic" },
    { id: "perf-touch", name: "Touch Samp", category: "tools", packageName: "com.sr.touch", iconType: "perf_touch" },
    { id: "perf-refresh", name: "Refresh Rate", category: "tools", packageName: "com.sr.refresh", iconType: "perf_refresh" },
    { id: "perf-vib", name: "Vibration Ctrl", category: "tools", packageName: "com.sr.vibration", iconType: "perf_vib" },

    // Page 4 - Utilities (20 apps)
    { id: "util-dl", name: "Downloads", category: "utils", packageName: "com.android.providers.downloads", iconType: "util_dl" },
    { id: "util-rec", name: "Recorder", category: "utils", packageName: "com.sr.recorder", iconType: "util_rec" },
    { id: "util-mirror", name: "Screen Mir", category: "utils", packageName: "com.sr.mirror", iconType: "util_mirror" },
    { id: "util-vpn", name: "VPN", category: "utils", packageName: "com.sr.vpn", iconType: "util_vpn" },
    { id: "util-dns", name: "DNS Changer", category: "utils", packageName: "com.sr.dns", iconType: "util_dns" },
    { id: "util-shred", name: "File Shred", category: "utils", packageName: "com.sr.shredder", iconType: "util_shred" },
    { id: "util-backup", name: "Backup", category: "utils", packageName: "com.sr.backup", iconType: "util_backup" },
    { id: "util-restore", name: "Restore", category: "utils", packageName: "com.sr.restore", iconType: "util_restore" },
    { id: "util-recovery", name: "Recovery", category: "utils", packageName: "com.sr.recovery", iconType: "util_recovery" },
    { id: "util-bootmenu", name: "Boot Menu", category: "utils", packageName: "com.sr.bootmenu", iconType: "util_bootmenu" },
    { id: "util-killer", name: "Task Killer", category: "utils", packageName: "com.sr.taskkiller", iconType: "util_killer" },
    { id: "util-applock", name: "App Lock", category: "utils", packageName: "com.sr.applock", iconType: "util_applock" },
    { id: "util-dual", name: "Dual Apps", category: "utils", packageName: "com.sr.dualapps", iconType: "util_dual" },
    { id: "util-clone", name: "Clone Tool", category: "utils", packageName: "com.sr.clonetool", iconType: "util_clone" },
    { id: "util-otg", name: "OTG Ctrl", category: "utils", packageName: "com.sr.otg", iconType: "util_otg" },
    { id: "util-netinfo", name: "Network Info", category: "utils", packageName: "com.sr.netinfo", iconType: "util_netinfo" },
    { id: "util-devinfo", name: "Device Info", category: "utils", packageName: "com.sr.devinfo", iconType: "util_devinfo" },
    { id: "util-benchmark", name: "Benchmark", category: "utils", packageName: "com.sr.benchmark", iconType: "util_benchmark" },
    { id: "util-sensortest", name: "Sensor Test", category: "utils", packageName: "com.sr.sensortest", iconType: "util_sensortest" },
    { id: "util-systemui", name: "System UI", category: "utils", packageName: "com.sr.systemui", iconType: "util_systemui" }
  ];

  // Helper dictionary to dynamically draw custom SVG mock vectors based on iconType
  const renderAppIconVector = (type: string, themeColor: string) => {
    const commonProps = { className: "w-6 h-6", stroke: "#FFFFFF", strokeWidth: 2, fill: "none" };

    if (type === "PhoneIcon") return <PhoneIcon {...commonProps} />;
    if (type === "Globe") return <Globe {...commonProps} />;
    if (type === "Play") return <Play {...commonProps} fill="currentColor" className="w-5 h-5 translate-x-0.5" />;
    if (type === "Camera") return <Camera {...commonProps} />;
    if (type === "ImageIcon") return <ImageIcon {...commonProps} />;
    if (type === "SettingsIcon") return <SettingsIcon {...commonProps} className="w-6 h-6 animate-spin" style={{ animationDuration: "12s" }} />;
    if (type === "ClockIcon") return <ClockIcon {...commonProps} />;
    if (type === "FileText") return <FileText {...commonProps} />;
    if (type === "Users") return <Users {...commonProps} />;
    if (type === "MessageSquare") return <MessageSquare {...commonProps} />;
    if (type === "Folder") return <Folder {...commonProps} />;
    if (type === "BookOpen") return <BookOpen {...commonProps} />;
    if (type === "MapPin") return <MapPin {...commonProps} />;
    if (type === "Youtube") return <Youtube {...commonProps} stroke={themeColor} />;
    if (type === "Mail") return <Mail {...commonProps} />;
    if (type === "HardDrive") return <HardDrive {...commonProps} />;
    if (type === "Bookmark") return <Bookmark {...commonProps} />;
    if (type === "Volume2") return <Volume2 {...commonProps} />;

    // Gaming app icons
    if (type.startsWith("game_")) {
      return (
        <div className="relative w-7 h-7 flex items-center justify-center">
          <Gamepad className="w-6 h-6 text-white" />
          <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-red-650 rounded border border-white flex items-center justify-center">
            <span className="text-[7px] font-black leading-none text-white font-mono">G</span>
          </div>
        </div>
      );
    }

    // Gaming proprietary tools
    if (type.startsWith("tool_")) {
      return (
        <div className="relative w-7 h-7 flex items-center justify-center">
          <Zap className="w-6 h-6 text-[#ff003c] fill-[#ff003c]/20" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
        </div>
      );
    }

    // Performance app icons
    if (type.startsWith("perf_")) {
      if (type === "perf_cpu") return <Cpu className="w-6 h-5 stroke-cyan-400" />;
      if (type === "perf_gpu") return <Flame className="w-6 h-6 stroke-orange-400" />;
      if (type === "perf_ram") return <Database className="w-5 h-5 stroke-purple-400" />;
      return <Activity className="w-5 h-5 stroke-white" />;
    }

    // Default Fallback
    return <Compass className="w-5 h-5 stroke-zinc-400" />;
  };

  // Simulated notification roster
  const [notifications, setNotifications] = useState<PhoneNotification[]>([
    {
      id: "nt-1",
      title: "BOOST COMPLETED",
      body: "Free Fire optimized automatically for Turbo plan.",
      app: "GAME CENTER",
      time: "2m ago",
      category: "gaming"
    },
    {
      id: "nt-2",
      title: "THERMALS STABLE",
      body: "Beast Mode active. Core registers at 42°C nominal.",
      app: "PERFORMANCE",
      time: "5m ago",
      category: "system"
    },
    {
      id: "nt-3",
      title: "UPDATE RECEIVED",
      body: "New customized launcher configuration loaded.",
      app: "SYSTEM UI",
      time: "15m ago",
      category: "general"
    }
  ]);

  // Handle particle live wallpaper logic on HTML5 Canvas
  useEffect(() => {
    if (!powerOn || bootPhase < 4) return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 380);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      alpha: number;
      color: string;
    }> = [];

    // Create 150 floating particles
    for (let i = 0; i < 90; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        speedY: -(Math.random() * 0.6 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.6 + 0.2,
        color: currentTheme.particleColor
      });
    }

    // Shooting star state
    let shootingStar: { x: number; y: number; speedX: number; speedY: number; length: number; active: boolean } | null = null;
    let shootingStarCooldown = 150;

    const render = () => {
      ctx.fillStyle = currentTheme.backgroundColor;
      ctx.fillRect(0, 0, width, height);

      // Simple grid pattern drawing for sci-fi look
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw custom theme patterns
      if (currentTheme.wallpaperPattern === "neon_nebula") {
        ctx.fillStyle = "rgba(255, 0, 60, 0.04)";
        ctx.beginPath();
        ctx.arc(width * 0.3, height * 0.4, 180, 0, Math.PI * 2);
        ctx.fill();
      } else if (currentTheme.wallpaperPattern === "cyber_circuits") {
        ctx.strokeStyle = "rgba(0, 229, 255, 0.03)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, height * 0.7);
        ctx.lineTo(width * 0.5, height * 0.7);
        ctx.lineTo(width * 0.7, height * 0.85);
        ctx.stroke();
      }

      // Render shooting stars
      if (shootingStar && shootingStar.active) {
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.length, shootingStar.y - shootingStar.length * 0.6);
        ctx.stroke();
        
        shootingStar.x += shootingStar.speedX;
        shootingStar.y += shootingStar.speedY;
        
        if (shootingStar.x > width + 50 || shootingStar.y > height + 50) {
          shootingStar.active = false;
        }
      } else {
        shootingStarCooldown--;
        if (shootingStarCooldown <= 0) {
          shootingStar = {
            x: Math.random() * (width / 2),
            y: 0,
            speedX: Math.random() * 6 + 4,
            speedY: Math.random() * 4 + 3,
            length: Math.random() * 40 + 20,
            active: true
          };
          shootingStarCooldown = Math.floor(Math.random() * 300) + 150;
        }
      }

      // Drift and draw particles
      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 380;
      height = canvas.height = canvas.parentElement?.clientHeight || 650;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [powerOn, bootPhase, currentTheme]);

  // Simulate sequential BOOT sequence (3.5s total)
  const triggerSimulationBoot = () => {
    playSound("boot");
    setPowerOn(true);
    setBootPhase(1); // Scanline horizontal glow
    setBootProgress(0);

    // Boot step timer loops
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setBootProgress(currentStep * 5);

      if (currentStep === 10) {
        setBootPhase(2); // Logo Particle buildup
      } else if (currentStep === 16) {
        setBootPhase(3); // Orbitron title reveal
      } else if (currentStep >= 20) {
        clearInterval(interval);
        setBootPhase(4); // Run inside Lock Screen
        setIsLocked(true);
        playSound("lock");
      }
    }, 180);
  };

  const shutDownSimulation = () => {
    playSound("lock");
    setPowerOn(false);
    setBootPhase(0);
    setIsLocked(true);
    setActivePage(0);
    setShowAppDrawer(false);
    setShowControlCenter(false);
    setShowNotificationPanel(false);
  };

  // Unlocking triggers
  const handleUnlockSwipe = () => {
    setIsLocked(false);
    playSound("unlock");
  };

  // Floating FPS tracking simulation connected to telemetry mode
  useEffect(() => {
    if (!powerOn || bootPhase < 4) return;
    const intv = setInterval(() => {
      // Fluctuating values updating real widgets
      let minF = 118, maxF = 124;
      if (gamingModeOverride) {
        minF = 142; maxF = 146;
      }
      setEmulatorFps(Math.floor(Math.random() * (maxF - minF) + minF));
      setCpuTemp(Math.floor(Math.random() * 5 + 40));
      setGpuUsage(Math.floor(Math.random() * 10 + 32));
      setRamUsed((4.1 + Math.random() * 0.3).toFixed(1));
      setGamingTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(intv);
  }, [powerOn, bootPhase, gamingModeOverride]);

  // Synchronize internal settings adjustments up to standard parent
  const handleThemePresetSelect = (theme: SRTheme) => {
    playSound("perf_change");
    setCurrentTheme(theme);
    if (onSettingsSync) {
      onSettingsSync(8, 4, theme.id === "red_neon" ? "TURBO" : "BALANCED");
    }
  };

  // Launch app action matching customized expansion overlay
  const handleTriggerSimAppLaunch = (app: AppItem) => {
    playSound("click");
    if (app.id === "app-settings") {
      setSubSettingsView("main");
      return;
    }
    if (app.id === "tool-rgbctrl" || app.id === "app-settings" && app.category === "system") {
      setSubSettingsView("themes");
      return;
    }
    if (app.id === "app-play" || app.packageName.startsWith("com.apk")) {
      setShowGameCenter(true);
      return;
    }

    if (app.category === "games") {
      setGameLaunchOverlay(app.name);
      playSound("game_launch");
      
      // overlay timings (1.5s total)
      setTimeout(() => {
        setGameLaunchOverlay(null);
        setActiveRunningGame(app.name);
        setGamingModeOverride(true);
        if (onGameLaunchStateChange) {
          onGameLaunchStateChange(app.name);
        }
      }, 1500);
    } else {
      // Simple pop animation trigger
      alert(`VIRTUAL OS: Sideload query loaded. Executed successfully: ${app.packageName}`);
    }
  };

  // Keyboard gestures handlers Y-coordinates tracking
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diffY = touchStartY.current - e.changedTouches[0].clientY;
    if (diffY > 80 && isLocked) {
      handleUnlockSwipe();
    } else if (diffY > 80 && !showAppDrawer && !showControlCenter && !showNotificationPanel) {
      playSound("click");
      setShowAppDrawer(true);
    }
  };

  const formatSecsToHrs = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Interactive filtration matching drawer categories query
  const filteredApps = ALL_APPS.filter((app) => {
    const matchesSearch = app.name.toLowerCase().includes(appDrawerQuery.toLowerCase());
    const matchesCategory =
      appDrawerCategory === "all" ||
      (appDrawerCategory === "games" && app.category === "games") ||
      (appDrawerCategory === "tools" && (app.category === "tools" || app.category === "utils")) ||
      (appDrawerCategory === "favorites" && (app.glow && app.category === "games"));
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="emulator-smartphone-frame" className="relative flex flex-col items-center justify-center p-2 bg-[#0d0d0f] border border-zinc-900 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] max-w-full w-[410px] mx-auto select-none">
      
      {/* Visual hardware bevel details and status overlays */}
      <div className="absolute -top-3 w-32 h-6 bg-zinc-950 rounded-b-2xl border-x border-b border-zinc-900 flex items-center justify-center z-50">
        <div className="w-16 h-1 w-full max-w-[40px] bg-zinc-800 rounded-full" />
        <div className="w-2.5 h-2.5 bg-[#ff003c]/30 rounded-full border border-zinc-900 ml-4 animate-pulse" /> {/* Camera lens */}
      </div>

      {/* Edge border gradient mapping cycles */}
      <div 
        className="w-full h-[690px] rounded-2xl p-1 relative overflow-hidden bg-zinc-950 transition-all duration-1000"
        style={{
          boxShadow: powerOn && bootPhase === 4 && !isLocked
            ? `0 0 15px ${currentTheme.primaryColor}20, inset 0 0 10px ${currentTheme.primaryColor}40`
            : "none"
        }}
      >
        <div 
          className="absolute inset-0 transition-opacity duration-1000 animate-pulse"
          style={{
            border: `2px solid ${currentTheme.primaryColor}`,
            opacity: powerOn && bootPhase === 4 ? 0.35 : 0,
            borderRadius: "1rem",
            pointerEvents: "none"
          }}
        />

        {/* MAIN EMBEDDED PHONE VIEWPORTS SCREEN */}
        <div 
          className="w-full h-full rounded-xl bg-[#000000] relative overflow-hidden flex flex-col justify-between"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Real-time Drift animation backer canvas */}
          {powerOn && bootPhase === 4 && (
            <canvas 
              ref={particleCanvasRef} 
              className="absolute inset-0 w-full h-full pointer-events-none z-0" 
            />
          )}

          {/* 1. POWER OFF HOOD OVERLAY */}
          {!powerOn && (
            <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center gap-4 text-center font-display">
              <div className="text-zinc-700 animate-pulse font-mono uppercase text-xs tracking-widest mt-10">
                SYSTEM STANDBY • SR ONLY 666
              </div>
              <button
                onClick={triggerSimulationBoot}
                className="w-14 h-14 rounded-full border border-[#ff003c] bg-zinc-950 hover:bg-[#ff003c]/10 flex items-center justify-center text-[#ff003c] transition shadow-[0_0_15px_rgba(255,0,60,0.3)] cursor-pointer select-none"
              >
                <Zap className="w-6 h-6 animate-pulse" />
              </button>
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                TAP TO BOOT KERNEL
              </span>
            </div>
          )}

          {/* 2. DYNAMIC BOOT SCREEN SEQUENCE */}
          {powerOn && bootPhase < 4 && (
            <div className="absolute inset-0 z-50 bg-[#0a0a0d] flex flex-col items-center justify-between py-12 px-6 font-display">
              
              {/* Phase 1: Scanline red scanner line */}
              {bootPhase === 1 && (
                <div className="flex-1 flex flex-col items-center justify-center w-full relative">
                  <div className="w-full h-0.5 bg-[#ff003c] animate-pulse shadow-[0_0_12px_#ff003c]" />
                  <div className="text-[#ff003c] font-mono text-[10px] tracking-[0.3em] uppercase mt-4 animate-pulse">
                    MAPPING NEON GRID... {bootProgress}%
                  </div>
                </div>
              )}

              {/* Phase 2: Logo and Particle accumulation */}
              {bootPhase === 2 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-tr from-[#ff003c] to-[#ff0080] flex items-center justify-center text-white text-3xl font-black shadow-[0_0_20px_rgba(255,0,60,0.6)]">
                    SR
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400 tracking-[0.2em] uppercase text-center mt-2">
                    LOADING EMBEDDED MEMORIES<br />
                    <span className="text-[#ff003c] font-bold">STABILITY GUARANTEED</span>
                  </div>
                </div>
              )}

              {/* Phase 3: Text fade reveals branding */}
              {bootPhase === 3 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-[#ff003c] flex items-center justify-center text-white text-2xl font-black">
                    SR
                  </div>
                  <div>
                    <h1 className="text-xl font-extrabold tracking-widest text-[#ff003c] text-center uppercase">
                      SR ONLY
                    </h1>
                    <p className="text-[10px] font-mono text-white/50 tracking-[0.5em] text-center mt-1 uppercase">
                      UI VERSION 666
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom generic logs */}
              <div className="w-full font-mono text-[9px] text-zinc-600 flex justify-between tracking-wider uppercase select-none">
                <span>VULKAN SDK LOADED</span>
                <span>ADB_PORT: 5555</span>
              </div>
            </div>
          )}

          {/* 3. SIMULATOR INTERACTION RUNNING STATES */}
          {powerOn && bootPhase === 4 && (
            <>
              {/* TOP STATUS BAR INTEGRATION */}
              <div 
                className="w-full px-4 pt-1.5 pb-1 relative z-30 flex items-center justify-between text-[11px] font-mono text-zinc-300 pointer-events-auto bg-gradient-to-b from-black/80 to-transparent cursor-pointer"
                onClick={() => {
                  playSound("click");
                  setShowControlCenter(true);
                }}
              >
                {/* Left block - Chronos clocks */}
                <div className="flex items-center gap-1.5 font-bold tracking-tight">
                  <ClockIcon className="w-3.5 h-3.5 text-[#ff003c]" />
                  <span>12:45</span>
                </div>

                {/* Speaker system and sensors metrics right side */}
                <span className="text-[9px] px-1 bg-[#ff003c]/20 text-[#ff003c] rounded border border-[#ff003c]/30 font-bold uppercase tracking-wider animate-pulse hidden xs:inline">
                  {emulatorFps} FPS
                </span>

                {/* Right widgets network icons and battery levels */}
                <div className="flex items-center gap-1.5 font-medium pr-0.5">
                  <Wifi className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] text-zinc-400 font-mono hidden xs:inline">{cpuTemp}°C</span>
                  
                  {/* Interactive battery body display */}
                  <div className="flex items-center gap-1 text-green-400">
                    <Battery className="w-4 h-3.5" />
                    <span className="text-[10px]">{batteryLevel}%</span>
                  </div>
                </div>
              </div>

              {/* LOCK LOCK SCREEN COVERS */}
              <AnimatePresence>
                {isLocked && (
                  <motion.div 
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -200 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="absolute inset-0 bg-black/75 z-40 flex flex-col justify-between p-6 pt-14 text-center font-display"
                  >
                    {/* Upper date & hours lock widget */}
                    <div className="flex flex-col gap-1 select-none animate-pulse" style={{ animationDuration: "3s" }}>
                      <div className="text-5xl font-black text-white tracking-widest font-display">
                        12:45<span className="text-xl text-[#ff003c]/90">:23</span>
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400 tracking-[0.2em] uppercase mt-1">
                        MON, MAY 28 • Sunny 25°C
                      </div>
                    </div>

                    {/* Central pulsating gaming emblem */}
                    <div className="flex flex-col items-center gap-3 py-6 select-none">
                      <div className="w-16 h-16 rounded-full bg-zinc-950 border-2 border-red-500/80 flex items-center justify-center relative shadow-[0_0_20px_rgba(255,0,60,0.3)] animate-pulse" style={{ animationDuration: "2s" }}>
                        <span className="text-[#ff003c] font-black text-2xl tracking-normal">SR</span>
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 tracking-[0.3em] uppercase">
                        DEVICE LOCKED UNDER SECURITY
                      </span>
                    </div>

                    {/* Circular Fingerprints scan triggers */}
                    <div className="flex flex-col items-center gap-4">
                      <button
                        onMouseDown={() => {
                          playSound("unlock");
                          setIsLocked(false);
                        }}
                        onTouchStart={() => {
                          playSound("unlock");
                          setIsLocked(false);
                        }}
                        className="w-14 h-14 rounded-full border border-[#ff003c]/40 hover:border-[#ff003c] bg-zinc-950 flex items-center justify-center relative touch-none select-none transition cursor-pointer"
                      >
                        <div className="absolute inset-0 rounded-full border-2 border-[#ff003c]/20 animate-ping" />
                        <Unlock className="w-5 h-5 text-[#ff003c]" />
                      </button>
                      
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest animate-pulse">
                          TAP FINGER TO UNLOCK
                        </span>
                        <span className="text-[9px] font-mono text-zinc-600 uppercase">
                          OR SWIPE UP TO RUN EMULATION
                        </span>
                      </div>
                    </div>

                    {/* bottom shortcuts */}
                    <div className="flex justify-between items-center text-xs text-zinc-550 pt-2 font-mono uppercase">
                      <button 
                        onClick={() => {
                          playSound("click");
                          alert("CAMERA: Launching simulated camera hardware...");
                        }}
                        className="flex items-center gap-1 hover:text-white"
                      >
                        <Camera className="w-4 h-4 text-[#ff003c]" /> Camera
                      </button>
                      <button 
                        onClick={() => {
                          playSound("click");
                          setIsFlashlightOn(!isFlashlightOn);
                        }}
                        className={`flex items-center gap-1 hover:text-white ${isFlashlightOn ? "text-yellow-400" : ""}`}
                      >
                        <Zap className="w-4 h-4" /> Flash [ {isFlashlightOn ? "ON" : "OFF"} ]
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: FLOATING GAME LAUNCH PREVIEW SCREEN */}
              <AnimatePresence>
                {gameLaunchOverlay && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-black z-50 flex flex-col items-center justify-center p-6 text-center font-display"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#ff003c]/30 border-2 border-[#ff003c] flex items-center justify-center animate-ping mb-5 mb-5">
                      <Gamepad className="w-8 h-8 text-[#ff003c]" />
                    </div>
                    
                    <h2 className="text-xl font-black text-white tracking-widest uppercase mb-2">
                      GAMING MODE ACTIVE
                    </h2>
                    <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      TUNING PROCESSOR GOVERNORS FOR <span className="text-[#ff003c] font-black">{gameLaunchOverlay}</span>
                    </p>

                    <div className="w-36 h-1 bg-zinc-900 rounded-full mt-6 overflow-hidden">
                      <div className="w-2/3 h-full bg-[#ff003c] animate-pulse" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ACTIVE FULL-SCREEN RUNNING GAME MODULE */}
              <AnimatePresence>
                {activeRunningGame && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black z-45 flex flex-col justify-between p-4 pt-10"
                  >
                    <div className="flex justify-between items-center bg-zinc-950/80 border border-zinc-900 px-3 py-2 rounded">
                      <div className="flex items-center gap-2">
                        <Gamepad className="w-4 h-4 text-[#ff003c]" />
                        <span className="text-xs font-bold font-display uppercase tracking-wider text-white">
                          {activeRunningGame}
                        </span>
                      </div>
                      
                      {/* Floating FPS graph widget overlay */}
                      <span className="px-1.5 py-0.5 bg-green-950 text-[10px] font-mono text-green-300 rounded border border-green-900 border-green-800">
                        {emulatorFps} FPS STABLE
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center py-6">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-[#ff003c] border-t-transparent animate-spin" />
                        <Gamepad className="w-7 h-7 text-[#ff003c] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                      
                      <div>
                        <span className="text-[10px] font-mono text-[#ffcc00] font-bold block uppercase tracking-widest animate-pulse">
                          Turbo beast hardware accelerated
                        </span>
                        <p className="text-xs font-mono text-zinc-55s mt-2 max-w-xs uppercase leading-relaxed">
                          Synchronizing touchscreen touch points. Porting mapped layout bounds automatically.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 w-full max-w-xs font-mono text-[9.5px]">
                        <div className="bg-zinc-950/40 p-2 border border-zinc-900 text-zinc-400">MEM INDEX: <span className="text-white font-bold">12GB LOCKED</span></div>
                        <div className="bg-zinc-950/40 p-2 border border-zinc-900 text-zinc-400">LATENCY: <span className="text-green-400 font-bold">12ms PING</span></div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        playSound("toggle_off");
                        setActiveRunningGame(null);
                        setGamingModeOverride(false);
                        if (onGameLaunchStateChange) {
                          onGameLaunchStateChange(null);
                        }
                      }}
                      className="w-full py-2 bg-red-950/80 border border-red-600/40 rounded font-display text-[11px] font-black tracking-widest uppercase text-white hover:bg-red-900"
                    >
                      EXIT GAME & BOOST CORES
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: INTERACTIVE GAME CENTER */}
              <AnimatePresence>
                {showGameCenter && (
                  <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    className="absolute inset-0 bg-[#06060a]/98 z-45 p-5 pt-12 flex flex-col justify-between"
                  >
                    <div className="flex flex-col gap-4 overflow-y-auto max-h-[85%] font-display">
                      
                      {/* header block */}
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <div className="flex items-center gap-2">
                          <Gamepad className="w-5 h-5 text-[#ff003c]" />
                          <h2 className="text-xs font-bold uppercase tracking-widest">SR ONLY GAME CENTER</h2>
                        </div>
                        <button 
                          onClick={() => {
                            playSound("click");
                            setShowGameCenter(false);
                          }}
                          className="text-xs font-mono text-zinc-500 hover:text-white uppercase"
                        >
                          [ Exit ]
                        </button>
                      </div>

                      {/* Featured Artwork cards */}
                      <div className="bg-gradient-to-r from-red-950/40 to-cyan-950/40 border border-zinc-850 p-4 rounded-xl flex flex-col gap-2 relative overflow-hidden">
                        <div className="text-[9px] font-mono text-[#ff003c] font-black uppercase tracking-wider animate-pulse">[ FEATURED TITLE ]</div>
                        <h3 className="text-sm font-black uppercase tracking-widest leading-none">PUBG Mobile Battlegrounds</h3>
                        <p className="text-[10px] font-mono text-zinc-400">FPS Limit: 120Hz unlocked</p>
                        
                        <button
                          onClick={() => {
                            setShowGameCenter(false);
                            handleTriggerSimAppLaunch(ALL_APPS.find(a => a.id === "game-pubg")!);
                          }}
                          className="px-3 py-1 bg-gradient-to-r from-[#ff003c] to-[#ff0080] rounded text-[10px] font-bold uppercase tracking-widest w-fit mt-1 text-white"
                        >
                          PLAY NOW
                        </button>
                      </div>

                      {/* List of Game packages toggles */}
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">AVAILABLE GAME APKS</span>
                        <div className="grid grid-cols-1 gap-2.5">
                          {ALL_APPS.filter(a => a.category === "games" && !a.id.startsWith("tool_")).slice(0, 5).map((g) => (
                            <div 
                              key={g.id} 
                              onClick={() => {
                                setShowGameCenter(false);
                                handleTriggerSimAppLaunch(g);
                              }}
                              className="bg-zinc-950 border border-zinc-900 hover:border-red-500/30 p-2.5 rounded-lg flex items-center justify-between cursor-pointer transition hover:bg-zinc-900/40"
                            >
                              <div className="flex items-center gap-2.5 text-left">
                                <div className="w-8 h-8 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[#ff003c] font-black text-xs font-display">
                                  {g.name.charAt(0)}
                                </div>
                                <div className="truncate max-w-[140px]">
                                  <h4 className="text-xs font-black uppercase text-zinc-150 leading-none">{g.name}</h4>
                                  <span className="text-[8.5px] font-mono text-zinc-500 uppercase mt-0.5 block">{g.packageName}</span>
                                </div>
                              </div>

                              <span className="px-1.5 py-0.5 bg-green-950/50 text-green-300 text-[8px] font-mono rounded">BOOSTED</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    <p className="text-center text-[9px] font-mono text-zinc-600 uppercase border-t border-zinc-900 pt-3">
                      * Direct memory mappings bypass Android system overhead lags.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: CONTROLS SETTINGS INTERNALS SCREEN */}
              <AnimatePresence>
                {subSettingsView && (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    className="absolute inset-0 bg-[#08080a]/98 z-45 p-5 pt-12 flex flex-col justify-between"
                  >
                    <div className="flex flex-col gap-4 max-h-[85%] overflow-y-auto">
                      <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                        <span className="text-xs font-bold font-display uppercase tracking-widest text-zinc-300">
                          ⚙ launcher Settings
                        </span>
                        <button
                          onClick={() => {
                            playSound("click");
                            setSubSettingsView(null);
                          }}
                          className="text-xs font-mono text-[#ff003c] uppercase"
                        >
                          [ BACK ]
                        </button>
                      </div>

                      {subSettingsView === "main" && (
                        <div className="flex flex-col gap-3 font-display">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">PRESET CONFIGURATIONS</span>
                          
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => setSubSettingsView("themes")}
                              className="bg-zinc-950 p-3 rounded-lg border border-zinc-900 hover:border-zinc-800 text-left flex justify-between items-center cursor-pointer"
                            >
                              <span className="text-xs font-bold block uppercase text-zinc-200">Switch Theme Presets</span>
                              <span className="text-[10px] font-mono text-[#ff003c]">{currentTheme.name}</span>
                            </button>

                            <button
                              onClick={() => {
                                playSound("click");
                                setGestureNav(!gestureNav);
                              }}
                              className="bg-zinc-950 p-3 rounded-lg border border-zinc-900 hover:border-zinc-800 text-left flex justify-between items-center cursor-pointer"
                            >
                              <div>
                                <span className="text-xs font-bold block uppercase text-zinc-200">Navigation Gestures</span>
                                <span className="text-[9px] font-mono text-zinc-500">Enable bottom gesture bar</span>
                              </div>
                              <span className="text-xs font-bold font-mono text-[#ff003c]">{gestureNav ? "GESTURES" : "3-BUTTON"}</span>
                            </button>

                            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-900 text-left flex flex-col gap-2">
                              <span className="text-xs font-bold block uppercase text-zinc-200">Simulate Charger Plugin</span>
                              <button
                                onClick={() => {
                                  if (!isCharging) {
                                    playSound("charge_start");
                                    setIsCharging(true);
                                    setShowChargingOverlay(true);
                                    setTimeout(() => setShowChargingOverlay(false), 2000);
                                  } else {
                                    playSound("charge_end");
                                    setIsCharging(false);
                                  }
                                }}
                                className={`py-1.5 rounded font-mono text-[10px] font-black uppercase text-center ${
                                  isCharging 
                                    ? "bg-green-600 text-white" 
                                    : "bg-zinc-900 text-zinc-400 hover:text-white"
                                }`}
                              >
                                {isCharging ? "PLUGGED_IN: CHARGING" : "DISCONNECTED: TAP TO CHARGE"}
                              </button>
                            </div>

                            <button
                              onClick={shutDownSimulation}
                              className="bg-zinc-950 p-3 rounded-lg border border-red-950 text-left flex justify-between items-center hover:bg-red-950/20 cursor-pointer"
                            >
                              <span className="text-xs font-bold block uppercase text-red-400 font-display">Power Down Simulator</span>
                              <span className="text-zinc-650 font-mono text-xs">OFF ›</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {subSettingsView === "themes" && (
                        <div className="flex flex-col gap-3 font-display">
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">SELECT THEME PACK STYLES</span>
                          <div className="grid grid-cols-1 gap-2.5">
                            {THEM_PRESETS.map((t) => (
                              <div
                                key={t.id}
                                onClick={() => handleThemePresetSelect(t)}
                                className={`p-4 rounded-xl border text-left cursor-pointer transition ${
                                  currentTheme.id === t.id
                                    ? "bg-zinc-900 border-[#ff003c]/80 shadow-md"
                                    : "bg-zinc-950/80 border-zinc-900 hover:border-zinc-850"
                                }`}
                              >
                                <div className="flex justify-between items-center">
                                  <h4 className="text-xs font-black uppercase tracking-wider text-white">
                                    {t.name}
                                  </h4>
                                  <div 
                                    className="w-3.5 h-3.5 rounded-full" 
                                    style={{ backgroundColor: t.primaryColor }}
                                  />
                                </div>
                                <span className="text-[9px] font-mono text-zinc-500 uppercase block mt-1">
                                  WALLPAPER: {t.wallpaperPattern} • SOUND_EQ: {t.soundPreset}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>

                    <p className="text-center text-[9px] font-mono text-zinc-600 uppercase border-t border-zinc-900 pt-3">
                      SR Emulator Android Launcher reemplazo • SDK API 27
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: DROPDOWN QUICK CONTROL CENTER (10 TOGGLES & NEON SLIDERS) */}
              <AnimatePresence>
                {showControlCenter && (
                  <motion.div
                    initial={{ y: -500, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -500, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute inset-x-0 top-0 bg-[#08080c]/97 border-b border-zinc-900 z-45 p-5 pt-12 flex flex-col gap-5 shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
                  >
                    {/* Header bar controls */}
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold font-display uppercase tracking-widest text-[#ff003c]">
                        Control panel center
                      </span>
                      <button 
                        onClick={() => {
                          playSound("click");
                          setShowControlCenter(false);
                        }}
                        className="w-7 h-7 rounded bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Quick Toggles Grid (10 interactive triggers) */}
                    <div className="grid grid-cols-5 gap-3.5 font-display text-center">
                      {[
                        { label: "WIFI", icon: Wifi, val: true, color: "text-cyan-400" },
                        { label: "BLUE", icon: Bluetooth, val: false, color: "text-blue-500" },
                        { label: "BOOST", icon: Flame, val: gamingModeOverride, toggle: () => setGamingModeOverride(!gamingModeOverride), color: "text-red-500" },
                        { label: "SILENT", icon: Volume2, val: isMuted, toggle: () => setIsMuted(!isMuted), color: "text-purple-400" },
                        { label: "DND", icon: Moon, val: false, color: "text-[#8A2BE2]" },
                        { label: "LOCK", icon: Lock, val: isLocked, toggle: () => setIsLocked(true), color: "text-[#ff003c]" },
                        { label: "FLASH", icon: Zap, val: isFlashlightOn, toggle: () => setIsFlashlightOn(!isFlashlightOn), color: "text-yellow-400" },
                        { label: "G-CENTER", icon: Gamepad, val: showGameCenter, toggle: () => setShowGameCenter(true), color: "text-green-400" },
                        { label: "THEMES", icon: SlidersHorizontal, val: true, toggle: () => setSubSettingsView("themes"), color: "text-white" },
                        { label: "SCREEN", icon: Camera, val: false, toggle: () => { playSound("screenshot"); alert("SCREENSHOT: Clip written!"); }, color: "text-zinc-400" },
                      ].map((tog, idx) => {
                        const Icon = tog.icon;
                        const active = tog.val;
                        return (
                          <div 
                            key={idx} 
                            onClick={() => {
                              playSound(active ? "toggle_off" : "toggle_on");
                              if (tog.toggle) tog.toggle();
                              else alert(`STATUS: Simulator toggled ${tog.label}`);
                            }}
                            className="flex flex-col items-center gap-1.5 cursor-pointer hover:brightness-110"
                          >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition border ${
                              active 
                                ? `bg-zinc-900 border-[#ff003c]/50 ${tog.color} shadow-[0_0_8px_rgba(255,0,60,0.15)]` 
                                : "bg-zinc-950 border-zinc-900 text-zinc-650"
                            }`}>
                              <Icon className="w-4.5 h-4.5" />
                            </div>
                            <span className="text-[8.5px] font-mono font-bold tracking-tight text-zinc-400 uppercase">{tog.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Dual sliders brightness with neon rails */}
                    <div className="flex flex-col gap-3.5 pt-2 border-t border-zinc-900 pr-1">
                      
                      {/* brightness slider */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[10px] font-mono text-zinc-400 uppercase">
                          <span>☀ PANEL BRIGHTNESS</span>
                          <span className="text-white font-bold">{brightness}%</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={brightness}
                          onChange={(e) => {
                            playSound("click");
                            setBrightness(Number(e.target.value));
                          }}
                          className="accent-[#ff003c] h-1 bg-zinc-900 rounded-full"
                        />
                      </div>

                      {/* volume slider */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[10px] font-mono text-zinc-400 uppercase">
                          <span>🔊 MEDIA SOUND VOL</span>
                          <span className="text-white font-bold">{isMuted ? "MUTED" : `${volume}%`}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={isMuted ? 0 : volume}
                          onChange={(e) => {
                            playSound("click");
                            setVolume(Number(e.target.value));
                            setIsMuted(false);
                          }}
                          className="accent-cyan-400 h-1 bg-zinc-900 rounded-full"
                        />
                      </div>

                    </div>

                    {/* Media playback row controls */}
                    <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-2.5 flex items-center justify-between text-left font-mono">
                      <div>
                        <span className="text-[9px] text-[#ff003c] font-black block uppercase">[ NOW PLAYING ]</span>
                        <h5 className="text-[10.5px] font-extrabold text-white truncate max-w-[140px] uppercase">GRID WARRIORS OST</h5>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => playSound("click")} className="text-xs text-zinc-500 hover:text-white uppercase">[ PREV ]</button>
                        <button onClick={() => { playSound("click"); setIsMuted(!isMuted); }} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-black text-[#ffaa00]">
                          {isMuted ? "PAUSED" : "PLAYING"}
                        </button>
                        <button onClick={() => playSound("click")} className="text-xs text-zinc-500 hover:text-white uppercase">[ NEXT ]</button>
                      </div>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: PLUGGED-IN CHARGING RING PULSES */}
              <AnimatePresence>
                {showChargingOverlay && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-6 text-center font-display"
                  >
                    <div className="relative mb-5 flex items-center justify-center">
                      <div className="absolute w-24 h-24 rounded-full border border-green-500 animate-ping" style={{ animationDuration: "1.2s" }} />
                      <div className="absolute w-16 h-16 rounded-full border-2 border-green-400 animate-ping" style={{ animationDuration: "2s" }} />
                      <div className="w-14 h-14 rounded-full bg-green-950 border border-green-500 flex items-center justify-center text-green-400 shadow-[0_0_20px_#22c55e]">
                        <Zap className="w-7 h-7" />
                      </div>
                    </div>

                    <h3 className="text-xl font-black text-green-400 tracking-widest uppercase">
                      RAPID CHARGER DETECTED
                    </h3>
                    <div className="text-4xl font-extrabold font-mono text-zinc-50 tracking-tighter mt-1">
                      {isLocked ? "87%" : `${batteryLevel}%`}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-2 block animate-pulse">
                      Simulated electrical circuit stabilizing
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: SYSTEM NOTIFICATION LOGS PANEL */}
              <AnimatePresence>
                {showNotificationPanel && (
                  <motion.div
                    initial={{ x: -400 }}
                    animate={{ x: 0 }}
                    exit={{ x: -400 }}
                    className="absolute inset-y-0 left-0 w-4/5 bg-[#07070ad] border-r border-[#ff003c]/20 z-45 p-4 pt-12 flex flex-col justify-between"
                  >
                    <div className="flex flex-col gap-4 max-h-[85%] overflow-y-auto font-display">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <span className="text-xs font-bold text-zinc-300 uppercase tracking-widest">
                          🔔 Android Logs Notifications
                        </span>
                        <button 
                          onClick={() => {
                            playSound("click");
                            setShowNotificationPanel(false);
                          }}
                          className="w-6 h-6 rounded bg-zinc-950 flex items-center justify-center text-zinc-500 hover:text-white"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Notif cards stack */}
                      {notifications.length === 0 ? (
                        <div className="py-20 text-center font-mono text-[#ff003c]/40 text-xs uppercase select-none animate-pulse">
                          ALL CLOCK PIPELINES DELETED<br />
                          <span>NO EVENTS REGISTERED</span>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2.5">
                          {notifications.map((nt) => (
                            <div 
                              key={nt.id} 
                              className="bg-zinc-950/70 border border-zinc-900 p-3 rounded-lg flex flex-col gap-1 positionrelative group hover:border-[#ff003c]/20"
                            >
                              <div className="flex justify-between items-center select-none">
                                <span className="text-[9px] font-mono text-[#ff003c] font-black uppercase tracking-wider">{nt.app}</span>
                                <span className="text-[8px] font-mono text-zinc-600">{nt.time}</span>
                              </div>
                              <h5 className="text-[11px] font-extrabold text-white uppercase">{nt.title}</h5>
                              <p className="text-[10px] font-mono text-zinc-400 leading-normal font-normal lowercase">{nt.body}</p>
                              
                              <button
                                onClick={() => {
                                  playSound("toggle_off");
                                  setNotifications(prev => prev.filter(n => n.id !== nt.id));
                                }}
                                className="text-[8.5px] font-mono text-zinc-550 hover:text-[#ff00c3] self-end mt-1.5 uppercase"
                              >
                                [ DISMISS ]
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {notifications.length > 0 && (
                      <button
                        onClick={() => {
                          playSound("turbo_off");
                          setNotifications([]);
                        }}
                        className="w-full py-2 bg-[#ff003c]/10 hover:bg-[#ff00c3]/20 border border-[#ff003c]/30 rounded text-center text-xs font-black tracking-widest uppercase text-[#ff00c3]"
                      >
                        PURGE ALL EVENTS LOGS
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: SYSTEM APP DRAWER DRAINDOWN SLIDING SHEET */}
              <AnimatePresence>
                {showAppDrawer && (
                  <motion.div
                    initial={{ y: 600 }}
                    animate={{ y: 0 }}
                    exit={{ y: 600 }}
                    transition={{ type: "spring", stiffness: 320, damping: 25 }}
                    className="absolute inset-0 bg-[#060608]/98 z-45 p-4 pt-12 flex flex-col justify-between"
                  >
                    <div className="flex flex-col gap-3.5 max-h-[85%] overflow-y-auto">
                      
                      {/* Search header container */}
                      <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-900 rounded-lg px-3 py-1.5 focus-within:border-[#ff003c]/70 transition">
                        <Search className="w-4 h-4 text-zinc-500 shrink-0" />
                        <input
                          type="text"
                          value={appDrawerQuery}
                          onChange={(e) => {
                            playSound("click");
                            setAppDrawerQuery(e.target.value);
                          }}
                          placeholder="SEARCH ALL 80+ ENGINE INSTALLED... "
                          className="bg-transparent text-xs text-white outline-none w-full placeholder:text-zinc-600 font-mono uppercase"
                        />
                        {appDrawerQuery && (
                          <X 
                            onClick={() => setAppDrawerQuery("")} 
                            className="w-3.5 h-3.5 text-zinc-400 cursor-pointer" 
                          />
                        )}
                      </div>

                      {/* Categories filter tabs slider row */}
                      <div className="flex gap-1 overflow-x-auto select-none no-scrollbar py-0.5">
                        {[
                          { id: "all", label: "ALL APPLICATIONS" },
                          { id: "games", label: "ONLY GAMES" },
                          { id: "tools", label: "OPTIMIZER TOOLS" },
                          { id: "favorites", label: "FAVORITES" },
                        ].map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => {
                              playSound("click");
                              setAppDrawerCategory(cat.id);
                            }}
                            className={`px-3 py-1 rounded text-[9.5px] font-mono font-bold tracking-tight whitespace-nowrap uppercase cursor-pointer select-none transition ${
                              appDrawerCategory === cat.id
                                ? "bg-[#ff003c]/20 text-[#ff003c] border border-[#ff003c]/40 font-black"
                                : "bg-zinc-950 border border-zinc-900 text-zinc-400 hover:border-zinc-800"
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>

                      {/* Grid render of filtered apps */}
                      {filteredApps.length === 0 ? (
                        <div className="text-center py-20 font-mono text-xs uppercase text-zinc-650 tracking-wider">
                          No matching applications found
                        </div>
                      ) : (
                        <div className="grid grid-cols-4 gap-2.5 font-display text-center pt-1 max-h-[350px] overflow-y-auto no-scrollbar">
                          {filteredApps.map((app) => (
                            <div
                              key={app.id}
                              onClick={() => {
                                setShowAppDrawer(false);
                                handleTriggerSimAppLaunch(app);
                              }}
                              className="flex flex-col items-center gap-1.5 p-1 rounded hover:bg-zinc-900/40 cursor-pointer transition select-none group"
                            >
                              <div className={`w-11 h-11 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center transition ${
                                app.glow 
                                  ? "shadow-[0_0_8px_rgba(255,0,60,0.25)] border-[#ff003c]" 
                                  : "group-hover:border-zinc-700"
                              }`}>
                                {renderAppIconVector(app.iconType, currentTheme.accentColor)}
                              </div>
                              <span className="text-[8.5px] leading-tight text-zinc-400 group-hover:text-white truncate w-full uppercase px-0.5">
                                {app.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>

                    {/* Bottom suggestions actions */}
                    <div className="border-t border-zinc-900 pt-3.5 flex justify-between items-center text-[10px] font-mono">
                      <span className="text-zinc-600 uppercase">AI RECENT: Phone, G-Booster, Chrome</span>
                      <button
                        onClick={() => {
                          playSound("click");
                          setShowAppDrawer(false);
                        }}
                        className="text-cyan-400 uppercase font-bold"
                      >
                        [ CLOSE SHEET ]
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

              {/* OVERLAYS: RECENT APPS SCREEN CAROUSEL (3 MOCK SCREENSHOT STACKS) */}
              <AnimatePresence>
                {showRecentApps && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/95 z-44 p-6 pt-12 flex flex-col justify-between text-center"
                  >
                    <div className="flex flex-col gap-4 font-display">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                        <span className="text-xs font-black uppercase text-zinc-300">RECENT APPLICATION MEM SHUTTLES</span>
                        <button
                          onClick={() => { playSound("click"); setShowRecentApps(false); }}
                          className="text-xs font-mono text-[#ff003c]"
                        >
                          [ CLOSE ]
                        </button>
                      </div>

                      {/* Stack offset cards */}
                      <div className="flex flex-col gap-3 py-4 max-h-[360px] overflow-y-auto no-scrollbar">
                        {[
                          { id: "rc-1", name: "Free Fire (Optimized)", publisher: "Garena", ram: "1.4 GB Cached" },
                          { id: "rc-2", name: "Chrome Browser", publisher: "Google Node", ram: "512 MB Standby" },
                          { id: "rc-3", name: "Settings Launcher", publisher: "SR ONLY KERNEL", ram: "64 MB Locked" },
                        ].map((app, idx) => (
                          <div 
                            key={app.id}
                            className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 flex items-center justify-between hover:border-[#ff00c3]/20"
                          >
                            <div className="text-left font-display">
                              <h5 className="text-[10.5px] font-black text-white uppercase">{app.name}</h5>
                              <span className="text-[8.5px] font-mono text-zinc-550 block uppercase mt-0.5">{app.publisher} • {app.ram}</span>
                            </div>

                            <button
                              onClick={() => {
                                playSound("toggle_off");
                                // simple dismiss alerts
                              }}
                              className="text-[9px] font-mono text-red-500 uppercase"
                            >
                              [ SWIPE CLEAR ]
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        playSound("turbo_off");
                        setShowRecentApps(false);
                      }}
                      className="w-full py-2 bg-zinc-950 border border-zinc-900 rounded font-mono text-[10px] font-black uppercase tracking-wider text-zinc-500 hover:text-white"
                    >
                      CLEAR ALL CACHED MEMORY REGISTERS
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* CORE LAUNCHER HOME SCREEN CONTENT VIEWPORT GRID */}
              <div className="flex-1 w-full relative overflow-hidden z-10 flex flex-col justify-between pt-2">
                
                {/* Visual dynamic RGB edge line lights on sides */}
                <div 
                  className="absolute inset-y-10 left-0.5 w-0.5 animate-pulse rounded"
                  style={{
                    backgroundColor: currentTheme.primaryColor,
                    boxShadow: `0 0 8px ${currentTheme.primaryColor}`
                  }}
                />
                <div 
                  className="absolute inset-y-10 right-0.5 w-0.5 animate-pulse rounded"
                  style={{
                    backgroundColor: currentTheme.primaryColor,
                    boxShadow: `0 0 8px ${currentTheme.primaryColor}`
                  }}
                />

                <div className="flex-1 flex flex-col justify-start">
                  
                  {/* Dynamic swipes rendering columns page based on state */}
                  {activePage === 0 && (
                    <div className="grid grid-cols-4 gap-3.5 px-3 py-1 font-display text-center">
                      {ALL_APPS.filter(app => app.category === "system").slice(0, 16).map((app) => (
                        <div
                          key={app.id}
                          onClick={() => handleTriggerSimAppLaunch(app)}
                          className="flex flex-col items-center gap-1.5 p-1 rounded hover:bg-white/5 cursor-pointer selection-none group transition"
                        >
                          <div className="w-10 h-10 rounded-xl bg-zinc-950/90 border border-zinc-850 flex items-center justify-center relative transition group-hover:border-[#ff003c]/40 group-hover:scale-105">
                            {renderAppIconVector(app.iconType, currentTheme.accentColor)}
                          </div>
                          <span className="text-[8.5px] font-mono font-medium text-zinc-400 group-hover:text-white truncate w-full uppercase">
                            {app.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activePage === 1 && (
                    <div className="flex flex-col gap-2">
                      <div className="px-4 py-1 flex justify-between items-center text-[10px] font-mono">
                        <span className="text-[#ffaa00] font-bold">🎮 gaming modes active</span>
                        <span className="text-zinc-550 uppercase">Page 2 of 5</span>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-3.5 px-3 text-center">
                        {ALL_APPS.filter(app => app.category === "games").slice(0, 16).map((app) => (
                          <div
                            key={app.id}
                            onClick={() => handleTriggerSimAppLaunch(app)}
                            className="flex flex-col items-center gap-1.5 p-1 rounded hover:bg-white/5 cursor-pointer selection-none group transition"
                          >
                            <div className="w-10 h-10 rounded-xl bg-zinc-950/90 border border-[#ff003c]/30 flex items-center justify-center relative transition group-hover:border-[#ff003c] shadow-[0_0_6px_rgba(255,0,0,0.1)] group-hover:scale-105">
                              {renderAppIconVector(app.iconType, currentTheme.accentColor)}
                            </div>
                            <span className="text-[8.5px] font-mono text-zinc-400 group-hover:text-white truncate w-full uppercase font-bold">
                              {app.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePage === 2 && (
                    <div className="flex flex-col gap-2">
                      <div className="px-4 py-1 flex justify-between items-center text-[10px] font-mono">
                        <span className="text-purple-400 font-bold">🔌 optimizer modules</span>
                        <span className="text-zinc-550">Page 3 of 5</span>
                      </div>

                      <div className="grid grid-cols-4 gap-3.5 px-3 text-center">
                        {ALL_APPS.filter(app => app.category === "tools").slice(0, 16).map((app) => (
                          <div
                            key={app.id}
                            onClick={() => handleTriggerSimAppLaunch(app)}
                            className="flex flex-col items-center gap-1.5 p-1 rounded hover:bg-white/5 cursor-pointer selection-none group transition"
                          >
                            <div className="w-10 h-10 rounded-xl bg-zinc-950/90 border border-zinc-850 flex items-center justify-center relative transition group-hover:border-zinc-650 group-hover:scale-105">
                              {renderAppIconVector(app.iconType, currentTheme.accentColor)}
                            </div>
                            <span className="text-[8.5px] font-mono text-zinc-400 group-hover:text-white truncate w-full uppercase">
                              {app.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePage === 3 && (
                    <div className="flex flex-col gap-2">
                      <div className="px-4 py-1 flex justify-between items-center text-[10px] font-mono">
                        <span className="text-cyan-400 font-bold">🛠 utilities suite</span>
                        <span className="text-zinc-550">Page 4 of 5</span>
                      </div>

                      <div className="grid grid-cols-4 gap-3.5 px-3 text-center">
                        {ALL_APPS.filter(app => app.category === "utils").slice(0, 16).map((app) => (
                          <div
                            key={app.id}
                            onClick={() => handleTriggerSimAppLaunch(app)}
                            className="flex flex-col items-center gap-1.5 p-1 rounded hover:bg-white/5 cursor-pointer selection-none group transition"
                          >
                            <div className="w-10 h-10 rounded-xl bg-zinc-950/90 border border-zinc-900 flex items-center justify-center relative transition group-hover:border-zinc-700 group-hover:scale-105">
                              {renderAppIconVector(app.iconType, currentTheme.accentColor)}
                            </div>
                            <span className="text-[8.5px] font-mono text-zinc-400 group-hover:text-white truncate w-full uppercase">
                              {app.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activePage === 4 && (
                    <div className="flex flex-col gap-3 px-4 font-display text-left">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1">
                        ⚡ live widgets HUD gauges
                      </span>
                      
                      <div className="grid grid-cols-2 gap-2.5">
                        {/* widget 1: fps */}
                        <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-2.5 flex flex-col justify-between h-[64px]">
                          <span className="text-[8px] font-mono text-zinc-500 uppercase font-black">⚡ FPS METER</span>
                          <div className="text-lg font-black text-green-400 font-mono tracking-tight">{emulatorFps} Hz</div>
                          <span className="text-[8px] font-mono text-zinc-600 uppercase">SYS: STABLE_VULKAN</span>
                        </div>

                        {/* widget 2: CPU temp */}
                        <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-2.5 flex flex-col justify-between h-[64px]">
                          <span className="text-[8px] font-mono text-zinc-500 uppercase font-black">🌡 CORES HEAT</span>
                          <div className="text-lg font-black text-orange-400 font-mono tracking-tight">{cpuTemp}°C</div>
                          <span className="text-[8px] font-mono text-zinc-600 uppercase">SPEED: MAX PWM</span>
                        </div>

                        {/* widget 3: Memory */}
                        <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-2.5 flex flex-col justify-between h-[64px]">
                          <span className="text-[8px] font-mono text-zinc-500 uppercase font-black">💾 MEM STATE</span>
                          <div className="text-lg font-black text-purple-400 font-mono tracking-tight">{ramUsed} GB</div>
                          <span className="text-[8px] font-mono text-zinc-600 uppercase">LIMIT: 12GB ALLOC</span>
                        </div>

                        {/* widget 4: Latency png */}
                        <div className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-2.5 flex flex-col justify-between h-[64px]">
                          <span className="text-[8px] font-mono text-zinc-500 uppercase font-black">🌐 NET ROUTING</span>
                          <div className="text-lg font-black text-cyan-400 font-mono tracking-tight">45 ms</div>
                          <span className="text-[8px] font-mono text-zinc-600 uppercase">TYPE: BRIDGED NAT</span>
                        </div>
                      </div>

                      {/* Widget 5: Gaming Timer session metrics */}
                      <div className="bg-zinc-950/80 border border-zinc-900 p-2.5 rounded-lg flex flex-col gap-1 text-center font-mono select-none">
                        <span className="text-[8.5px] text-[#ff003c] font-black uppercase text-left">[ CURRENT GAMING SESSION ]</span>
                        <div className="text-xl font-extrabold text-white tracking-widest">{formatSecsToHrs(gamingTimer)}</div>
                        <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden mt-1 mt-1">
                          <div className="h-full bg-[#ff003c] w-3/5 animate-pulse" />
                        </div>
                      </div>

                    </div>
                  )}

                </div>

                {/* Home Page carousel Indicators row */}
                <div className="flex justify-center items-center gap-2 py-1 select-none pointer-events-auto">
                  {[0, 1, 2, 3, 4].map((pageIndex) => (
                    <button
                      key={pageIndex}
                      onClick={() => {
                        playSound("click");
                        setActivePage(pageIndex);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 pointer-events-auto cursor-pointer ${
                        activePage === pageIndex 
                          ? "w-4 bg-[#ff003c]" 
                          : "w-1.5 bg-zinc-700 hover:bg-zinc-550"
                      }`}
                    />
                  ))}
                </div>

                {/* BOTTOM FLOATING GLASS PANEL DOCK ENGINE */}
                <div className="mx-3 my-2 bg-zinc-950/70 border border-zinc-900 rounded-xl p-2.5 flex items-center justify-between z-20 backdrop-blur-md relative">
                  
                  {/* Dock apps shortcuts slots */}
                  {[
                    { id: "app-phone", icon: PhoneIcon, col: "text-green-500" },
                    { id: "app-browser", icon: Globe, col: "text-cyan-400" },
                    { id: "g-center-shortcut", icon: Gamepad, col: "text-[#ff003c]", toggle: () => setShowGameCenter(true) },
                    { id: "app-settings", icon: SettingsIcon, col: "text-zinc-400" },
                  ].map((sh, idx) => {
                    const Icon = sh.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          playSound("click");
                          if (sh.toggle) {
                            sh.toggle();
                          } else {
                            const found = ALL_APPS.find(a => a.id === sh.id);
                            if (found) handleTriggerSimAppLaunch(found);
                          }
                        }}
                        className={`w-11 h-11 rounded-lg bg-zinc-950/60 border border-zinc-900 hover:border-zinc-700 transition flex items-center justify-center cursor-pointer select-none ${sh.col}`}
                      >
                        <Icon className="w-5 h-5" />
                      </button>
                    );
                  })}

                  {/* Drawer Launcher Button */}
                  <button
                    onClick={() => {
                      playSound("click");
                      setShowAppDrawer(true);
                    }}
                    className="w-11 h-11 rounded-lg bg-[#ff003c]/10 border border-[#ff003c]/30 hover:border-[#ff003c] transition flex items-center justify-center text-[#ff003c] cursor-pointer select-none"
                  >
                    <Search className="w-5 h-5" />
                  </button>

                </div>

              </div>

              {/* NAVIGATION BAR NAVIGATION SYSTEM */}
              <div className="w-full h-8 px-4 flex items-center justify-between text-zinc-500 border-t border-zinc-950/60 z-35 relative bg-zinc-950/90 gap-4">
                
                {gestureNav ? (
                  /* gesture thin bar line */
                  <div 
                    onClick={() => {
                      playSound("click");
                      setIsLocked(true);
                      playSound("lock");
                    }}
                    className="w-24 h-1 bg-zinc-700 hover:bg-zinc-500 rounded-full mx-auto cursor-pointer flex justify-self-center pointer-events-auto" 
                  />
                ) : (
                  /* Standard 3 physical buttons */
                  <div className="w-full flex justify-between items-center px-6 text-zinc-550">
                    <button 
                      onClick={() => {
                        playSound("click");
                        // simulation back
                        if (showAppDrawer) setShowAppDrawer(false);
                        else if (showControlCenter) setShowControlCenter(false);
                        else if (showNotificationPanel) setShowNotificationPanel(false);
                        else if (showRecentApps) setShowRecentApps(false);
                        else if (subSettingsView) setSubSettingsView(null);
                        else if (showGameCenter) setShowGameCenter(false);
                        else alert("VIRTUAL_NAV: Already on Home page");
                      }}
                      className="cursor-pointer"
                    >
                      <Triangle className="w-3.5 h-3.5 rotate-270 hover:text-white" />
                    </button>

                    <button 
                      onClick={() => {
                        playSound("click");
                        setShowAppDrawer(false);
                        setShowControlCenter(false);
                        setShowNotificationPanel(false);
                        setShowRecentApps(false);
                        setSubSettingsView(null);
                        setShowGameCenter(false);
                      }}
                      className="cursor-pointer"
                    >
                      <Circle className="w-3.5 h-3.5 hover:text-white" />
                    </button>

                    <button 
                      onClick={() => {
                        playSound("click");
                        setShowRecentApps(true);
                      }}
                      className="cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5 hover:text-white" />
                    </button>
                  </div>
                )}
                
              </div>

            </>
          )}

        </div>

      </div>

      {/* QUICK HARDWARE ACCORDIONS BUTTONS LABELS OVER EXTERIOR SHELL */}
      <div className="w-full flex justify-between items-center px-4 py-2 bg-zinc-900/40 border border-zinc-900 rounded-xl mt-3 select-none text-[10px] font-mono text-zinc-500 uppercase leading-none">
        <button 
          onClick={() => {
            playSound("click");
            setShowNotificationPanel(!showNotificationPanel);
          }}
          className="hover:text-white focus:outline-none flex articles-center gap-1 cursor-pointer"
        >
          <Bell className="w-3 h-3 text-[#ff003c]" /> Logs Notifs
        </button>

        <button 
          onClick={() => {
            playSound("click");
            setShowControlCenter(!showControlCenter);
          }}
          className="hover:text-white focus:outline-none flex items-center gap-1 cursor-pointer"
        >
          <Sliders className="w-3 h-3 text-cyan-400" /> Toggles PANEL
        </button>

        <button 
          onClick={() => {
            playSound("click");
            if (powerOn) {
              shutDownSimulation();
            } else {
              triggerSimulationBoot();
            }
          }}
          className={`hover:text-white focus:outline-none flex items-center gap-1 cursor-pointer font-bold ${powerOn ? "text-red-500" : "text-green-500"}`}
        >
          <Power className="w-3 h-3" /> Power {powerOn ? "OFF" : "ON"}
        </button>
      </div>

    </div>
  );
}
