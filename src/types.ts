/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum PerformanceMode {
  ECO = "ECO",
  BALANCED = "BALANCED",
  TURBO = "TURBO",
  BEAST_MODE = "BEAST_MODE"
}

export enum RendererType {
  AUTO = "AUTO",
  VULKAN = "VULKAN",
  OPENGL = "OPENGL",
  DIRECTX_11 = "DIRECTX_11"
}

export enum InstanceStatus {
  STOPPED = "STOPPED",
  STARTING = "STARTING",
  RUNNING = "RUNNING",
  STOPPING = "STOPPING",
  ERROR = "ERROR",
  PAUSED = "PAUSED"
}

export interface Instance {
  id: string;
  name: string;
  androidVersion: number;
  status: InstanceStatus;
  ramMB: number;
  diskGB: number;
  resolutionWidth: number;
  resolutionHeight: number;
  dpi: number;
  rootEnabled: boolean;
  createdAt: number;
  lastUsedAt: number | null;
  uptimeMs: number;
  adbPort: number;
  renderer: RendererType;
  performanceMode: PerformanceMode;
  gameCount: number;
  diskUsedGB: number;
}

export interface Game {
  id: string;
  title: string;
  publisher: string;
  genre: string;
  sizeGB: string;
  rating: number;
  playTimeHours: number;
  coverUrl: string;
  packageName: string;
  isFavorite: boolean;
  isInstalled: boolean;
  status?: "idle" | "playing" | "updating";
}

export type TapType = "SINGLE" | "DOUBLE" | "LONG";
export type PathType = "STRAIGHT" | "CURVED";
export type MouseButton = "LEFT" | "RIGHT" | "MIDDLE";

export interface KeyPosition {
  x: number; // Percentage of width 0.0 - 1.0 (or screen coordinates if editing)
  y: number; // Percentage of height 0.0 - 1.0
}

export interface KeyMappingBase {
  id: string;
  label: string;
  keyBind: string[]; // e.g., ["W"], ["Ctrl", "Shift", "F"]
  position: KeyPosition;
  enabled: boolean;
  type: "touch-point" | "touch-area" | "swipe-path" | "joystick" | "dpad" | "trigger" | "macro";
}

export interface TouchPointMapping extends KeyMappingBase {
  type: "touch-point";
  tapType: TapType;
  pressure: number; // 0-100
  radius: number; // pixels
}

export interface TouchAreaMapping extends KeyMappingBase {
  type: "touch-area";
  width: number;
  height: number;
  tapType: TapType;
}

export interface SwipePathMapping extends KeyMappingBase {
  type: "swipe-path";
  endPosition: KeyPosition;
  durationMs: number; // 100-2000
  pathType: PathType;
}

export interface JoystickMapping extends KeyMappingBase {
  type: "joystick";
  radius: number;
  sensitivity: number;
  deadzone: number;
  upKey: string;
  downKey: string;
  leftKey: string;
  rightKey: string;
}

export interface DPadMapping extends KeyMappingBase {
  type: "dpad";
  size: number;
  upKey: string;
  downKey: string;
  leftKey: string;
  rightKey: string;
  centerKey?: string;
}

export interface TriggerMapping extends KeyMappingBase {
  type: "trigger";
  mouseButton: MouseButton | null;
  holdToRepeat: boolean;
  repeatIntervalMs: number;
}

export interface MacroStep {
  type: "KEY_DOWN" | "KEY_UP" | "DELAY" | "TOUCH" | "SWIPE";
  value: number; // Keycode or delay in ms
  x?: number;
  y?: number;
}

export interface MacroMapping extends KeyMappingBase {
  type: "macro";
  sequence: MacroStep[];
  loopCount: number; // 0 = infinite
}

export type KeyMapping =
  | TouchPointMapping
  | TouchAreaMapping
  | SwipePathMapping
  | JoystickMapping
  | DPadMapping
  | TriggerMapping
  | MacroMapping;

export interface KeyMappingProfile {
  name: string;
  version: string;
  game: string;
  createdAt: string;
  mappings: KeyMapping[];
}

export interface ToastData {
  id: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
  timestamp: number;
}
