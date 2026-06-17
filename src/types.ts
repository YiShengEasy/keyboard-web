export interface KeyConfig {
  keyName: string;       // Legend displayed on keycap (e.g., "1", "Q")
  code: string;          // KeyboardEvent.code (e.g., "Digit1", "KeyQ")
  iconName?: "shield" | "image" | "terminal" | "braces" | "clipboard" | "none";
  colorTheme?: "cyan" | "orange" | "green" | "lavender" | "blue" | "default";
  macroText?: string;    // Custom string written to the terminal upon click
  soundOverride?: string; // Special retro audio wave ("laser", "explosion", "coin", etc.)
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

export type KeyboardTheme = "neon-cyber" | "retro-classic" | "gameboy" | "monochrome";

export type AudioPreset = "clicky-mechanical" | "retro-beep" | "chiptune-laser" | "heavy-synth" | "silent";
