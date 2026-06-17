import { KeyConfig } from "../types";

export const DEFAULT_KEYS: KeyConfig[] = [
  // ROW 1: Numbers
  { keyName: "1", code: "Digit1", iconName: "none", colorTheme: "default" },
  { keyName: "2", code: "Digit2", iconName: "none", colorTheme: "default" },
  {
    keyName: "3",
    code: "Digit3",
    iconName: "shield",
    colorTheme: "green",
    macroText: "🛡️ [FIREWALL] ACCESS RE-ESTABLISHED. INTENSION LEVEL: SECURE.",
    soundOverride: "coin-chime"
  },
  { keyName: "4", code: "Digit4", iconName: "none", colorTheme: "default" },
  {
    keyName: "5",
    code: "Digit5",
    iconName: "image",
    colorTheme: "orange",
    macroText: "🖼️ [PIXEL ART GENERATOR] INITIALIZING COLOR CANVAS STAGE...",
    soundOverride: "coin-chime"
  },
  { keyName: "6", code: "Digit6", iconName: "none", colorTheme: "default" },
  { keyName: "7", code: "Digit7", iconName: "none", colorTheme: "default" },
  { keyName: "8", code: "Digit8", iconName: "none", colorTheme: "default" },
  { keyName: "9", code: "Digit9", iconName: "none", colorTheme: "default" },
  { keyName: "0", code: "Digit0", iconName: "none", colorTheme: "default" },

  // ROW 2: QWERTY Row
  { keyName: "Q", code: "KeyQ", iconName: "none" },
  { keyName: "W", code: "KeyW", iconName: "none" },
  { keyName: "E", code: "KeyE", iconName: "none" },
  { keyName: "R", code: "KeyR", iconName: "none" },
  { keyName: "T", code: "KeyT", iconName: "none" },
  {
    keyName: "Y",
    code: "KeyY",
    iconName: "terminal",
    colorTheme: "green",
    macroText: "💻 [SHELL_KERN] BOOTING SYSTEM RUNTIME. CORE 0: STABLE.",
    soundOverride: "coin-chime"
  },
  { keyName: "U", code: "KeyU", iconName: "none" },
  { keyName: "I", code: "KeyI", iconName: "none" },
  { keyName: "O", code: "KeyO", iconName: "none" },
  { keyName: "P", code: "KeyP", iconName: "none" },

  // ROW 3: ASDF Row
  { keyName: "A", code: "KeyA", iconName: "none" },
  { keyName: "S", code: "KeyS", iconName: "none" },
  {
    keyName: "D",
    code: "KeyD",
    iconName: "braces",
    colorTheme: "lavender",
    macroText: "✨ [SYNTAX] const initApp = () => { buildLevelUp() };",
    soundOverride: "coin-chime"
  },
  { keyName: "F", code: "KeyF", iconName: "none" },
  { keyName: "G", code: "KeyG", iconName: "none" },
  { keyName: "H", code: "KeyH", iconName: "none" },
  { keyName: "J", code: "KeyJ", iconName: "none" },
  { keyName: "K", code: "KeyK", iconName: "none" },
  { keyName: "L", code: "KeyL", iconName: "none" },

  // ROW 4: ZXCV Row
  { keyName: "Z", code: "KeyZ", iconName: "none" },
  { keyName: "X", code: "KeyX", iconName: "none" },
  { keyName: "C", code: "KeyC", iconName: "none" },
  {
    keyName: "V",
    code: "KeyV",
    iconName: "clipboard",
    colorTheme: "blue",
    macroText: "📋 [CLIPBOARD] PASTING CACHED COMMANDS BUFFER INTRO PROD...",
    soundOverride: "coin-chime"
  },
  { keyName: "B", code: "KeyB", iconName: "none" },
  { keyName: "N", code: "KeyN", iconName: "none" },
  { keyName: "M", code: "KeyM", iconName: "none" },
];
