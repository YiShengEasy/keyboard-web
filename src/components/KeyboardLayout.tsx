import React, { useRef } from "react";
import { Shield, Image as ImageIcon, Terminal, Braces, Clipboard, Edit2, Play, AlertCircle } from "lucide-react";
import { KeyConfig } from "../types";

interface KeyboardLayoutProps {
  keys: KeyConfig[];
  activeKeys: Set<string>;
  onKeyTrigger: (key: KeyConfig, elementRect?: { x: number; y: number; width: number; height: number }) => void;
  isEditMode: boolean;
  setIsEditMode: (edit: boolean) => void;
  selectedKeyForEdit: (key: KeyConfig) => void;
}

export default function KeyboardLayout({
  keys,
  activeKeys,
  onKeyTrigger,
  isEditMode,
  setIsEditMode,
  selectedKeyForEdit,
}: KeyboardLayoutProps) {
  // Elements references to calculate centers for spawning floating particle blocks
  const keysRefs = useRef<{ [code: string]: HTMLButtonElement | null }>({});

  const handleKeyClick = (key: KeyConfig, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const elementRect = {
      x: rect.left,
      y: rect.top,
      width: rect.width,
      height: rect.height,
    };

    if (isEditMode) {
      selectedKeyForEdit(key);
    } else {
      onKeyTrigger(key, elementRect);
    }
  };

  // Icon mapping
  const renderKeyIcon = (iconName?: string, colorTheme?: string) => {
    if (!iconName || iconName === "none") return null;

    const iconClasses = {
      green: "text-green-400 drop-shadow-[0_0_6px_rgba(34,197,94,0.6)] animate-pulse",
      orange: "text-orange-400 drop-shadow-[0_0_6px_rgba(234,179,8,0.6)] animate-pulse",
      cyan: "text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)] animate-pulse",
      lavender: "text-purple-400 drop-shadow-[0_0_6px_rgba(192,132,252,0.6)] animate-pulse",
      blue: "text-blue-400 drop-shadow-[0_0_6px_rgba(59,130,246,0.6)] animate-pulse",
      default: "text-gray-400",
    }[colorTheme || "default"];

    const size = "w-7 h-7 md:w-8 md:h-8";

    switch (iconName) {
      case "shield":
        return <Shield className={`${size} ${iconClasses}`} />;
      case "image":
        return <ImageIcon className={`${size} ${iconClasses}`} />;
      case "terminal":
        return <Terminal className={`${size} ${iconClasses}`} />;
      case "braces":
        return <Braces className={`${size} ${iconClasses}`} />;
      case "clipboard":
        return <Clipboard className={`${size} ${iconClasses}`} />;
      default:
        return null;
    }
  };

  // Retrieve matching key config styles
  const getKeyThemeClasses = (key: KeyConfig, isActive: boolean) => {
    const isSpecial = key.iconName && key.iconName !== "none";

    if (isActive) {
      // Pressed state (squashed down, flat chunky borders, inner shadow recesses)
      switch (key.colorTheme) {
        case "green":
          return "bg-[#00ffcc] text-black border-4 border-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.35)] translate-y-[2px]";
        case "orange":
          return "bg-[#f97316] text-white border-4 border-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.35)] translate-y-[2px]";
        case "cyan":
          return "bg-[#00e1ff] text-black border-4 border-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.35)] translate-y-[2px]";
        case "lavender":
          return "bg-[#c084fc] text-black border-4 border-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.35)] translate-y-[2px]";
        case "blue":
          return "bg-[#4a90e2] text-white border-4 border-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.35)] translate-y-[2px]";
        default:
          return "bg-[#ebdcb4] text-black border-4 border-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.25)] translate-y-[2px]";
      }
    }

    // Default resting states (proudly raised with 3D shadow depth offsets)
    if (isSpecial) {
      switch (key.colorTheme) {
        case "green":
          return "bg-[#00ffcc] text-black border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.2)] hover:bg-[#33ffdd] hover:-translate-y-1.5 translate-y-[-4px]";
        case "orange":
          return "bg-[#f97316] text-white border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.2)] hover:bg-[#fa8a3c] hover:-translate-y-1.5 translate-y-[-4px]";
        case "cyan":
          return "bg-[#00e1ff] text-black border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.2)] hover:bg-[#3bf1ff] hover:-translate-y-1.5 translate-y-[-4px]";
        case "lavender":
          return "bg-[#c084fc] text-black border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.2)] hover:bg-[#cd9eff] hover:-translate-y-1.5 translate-y-[-4px]";
        case "blue":
          return "bg-[#4a90e2] text-white border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.2)] hover:bg-[#5da0ef] hover:-translate-y-1.5 translate-y-[-4px]";
        default:
          return "bg-[#e6ddc4] text-black border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.15)] hover:bg-[#ebdcb4] hover:-translate-y-1.5 translate-y-[-4px]";
      }
    }

    // Regular normal alphanumeric key (using the premium warm cream #e6ddc4 keycap skin)
    return "bg-[#e6ddc4] text-black border-4 border-b-8 border-r-8 border-black shadow-[inset_-3px_-3px_0px_rgba(0,0,0,0.15)] hover:bg-[#ebdcb4] hover:-translate-y-1.5 translate-y-[-4px]";
  };

  // Slicing the keys to render exactly in the 4 rows representing typical keyboards
  const row1 = keys.slice(0, 10);  // 1 to 0
  const row2 = keys.slice(10, 20); // Q to P
  const row3 = keys.slice(20, 29); // A to L
  const row4 = keys.slice(29, 36); // Z to M

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Keyboard Panel Frame with thick borders and flat retro block shadow */}
      <div className="bg-[#1a1a1a] border-8 border-black p-4 md:p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.5)] relative overflow-hidden select-none">
        
        {/* Top Control Panel of Keyboard with DevLauncher titles */}
        <div className="flex flex-col sm:flex-row pb-5 mb-5 border-b-2 border-black/30 justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-yellow-400 border border-black rounded-sm inline-block"></span>
            <div>
              <h1 className="text-sm font-pixel text-white tracking-wider flex items-center gap-2">
                DevLauncher <span className="text-[10px] text-gray-500 font-mono">WORKSPACE KEY</span>
              </h1>
              <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                一键启动你的开发工作流 / 8-Bit Pixel Synth Edition
              </p>
            </div>
          </div>

          {/* Interactive Mode toggle button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`flex items-center gap-2 px-3.5 py-1.5 border-2 border-black rounded text-[10px] font-pixel transition-all active:translate-y-0.5 ${
                isEditMode
                  ? "bg-red-500 text-white pixel-shadow-sm translate-y-[-2px] hover:bg-red-600"
                  : "bg-blue-500 text-white pixel-shadow-sm translate-y-[-2px] hover:bg-blue-600"
              }`}
            >
              {isEditMode ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  RETURN TO TYPE
                </>
              ) : (
                <>
                  <Edit2 className="w-3.5 h-3.5 animate-bounce" />
                  KEYS ASSIGNER
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tip Indicator Bar */}
        {isEditMode ? (
          <div className="bg-yellow-950/20 border-2 border-yellow-600/30 rounded p-2 mb-4 flex items-center gap-2 text-xs text-yellow-400 font-mono animate-pulse">
            <AlertCircle className="w-4 h-4 shrink-0 text-yellow-500" />
            <span>
              <strong>TAP CHIP ASSIGNER MODS ACTIVE:</strong> Click any on-screen keycap directly to rewrite its color theme, macro workflow text, and sound chip overrides!
            </span>
          </div>
        ) : null}

        {/* Outer keys grids */}
        <div className="space-y-4">
          {/* ROW 1: Numbers */}
          <div className="grid grid-cols-10 gap-1.5 md:gap-2.5">
            {row1.map((key) => {
              const isActive = activeKeys.has(key.code);
              return (
                <button
                  key={key.code}
                  ref={(el) => (keysRefs.current[key.code] = el)}
                  onClick={(e) => handleKeyClick(key, e)}
                  className={`aspect-square sm:aspect-auto sm:h-16 border-2 border-black rounded-lg flex flex-col items-center justify-between p-1 md:p-1.5 font-pixel text-xs font-bold transition-all ${getKeyThemeClasses(
                    key,
                    isActive
                  )}`}
                >
                  <span className="text-[10px] self-start opacity-40">{key.keyName}</span>
                  {renderKeyIcon(key.iconName, key.colorTheme)}
                  <span className="text-[12px] md:text-sm self-center leading-none">{key.keyName}</span>
                </button>
              );
            })}
          </div>

          {/* ROW 2: QWERTY Row */}
          <div className="grid grid-cols-10 gap-1.5 md:gap-2.5">
            {row2.map((key) => {
              const isActive = activeKeys.has(key.code);
              return (
                <button
                  key={key.code}
                  ref={(el) => (keysRefs.current[key.code] = el)}
                  onClick={(e) => handleKeyClick(key, e)}
                  className={`aspect-square sm:aspect-auto sm:h-16 border-2 border-black rounded-lg flex flex-col items-center justify-between p-1 md:p-1.5 font-pixel text-xs font-bold transition-all ${getKeyThemeClasses(
                    key,
                    isActive
                  )}`}
                >
                  <span className="text-[10px] self-start opacity-40">{key.keyName}</span>
                  {renderKeyIcon(key.iconName, key.colorTheme)}
                  <span className="text-[12px] md:text-sm self-center leading-none">{key.keyName}</span>
                </button>
              );
            })}
          </div>

          {/* ROW 3: ASDF Row (Shifted inwards visually like real QWERTY) */}
          <div className="px-[3%] md:px-[4%]">
            <div className="grid grid-cols-9 gap-1.5 md:gap-2.5">
              {row3.map((key) => {
                const isActive = activeKeys.has(key.code);
                return (
                  <button
                    key={key.code}
                    ref={(el) => (keysRefs.current[key.code] = el)}
                    onClick={(e) => handleKeyClick(key, e)}
                    className={`aspect-square sm:aspect-auto sm:h-16 border-2 border-black rounded-lg flex flex-col items-center justify-between p-1 md:p-1.5 font-pixel text-xs font-bold transition-all ${getKeyThemeClasses(
                      key,
                      isActive
                    )}`}
                  >
                    <span className="text-[10px] self-start opacity-40">{key.keyName}</span>
                    {renderKeyIcon(key.iconName, key.colorTheme)}
                    <span className="text-[12px] md:text-sm self-center leading-none">{key.keyName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ROW 4: ZXCV Row (Shifted inwards visually like real QWERTY) */}
          <div className="px-[12%] md:px-[14%]">
            <div className="grid grid-cols-7 gap-1.5 md:gap-2.5">
              {row4.map((key) => {
                const isActive = activeKeys.has(key.code);
                return (
                  <button
                    key={key.code}
                    ref={(el) => (keysRefs.current[key.code] = el)}
                    onClick={(e) => handleKeyClick(key, e)}
                    className={`aspect-square sm:aspect-auto sm:h-16 border-2 border-black rounded-lg flex flex-col items-center justify-between p-1 md:p-1.5 font-pixel text-xs font-bold transition-all ${getKeyThemeClasses(
                      key,
                      isActive
                    )}`}
                  >
                    <span className="text-[10px] self-start opacity-40">{key.keyName}</span>
                    {renderKeyIcon(key.iconName, key.colorTheme)}
                    <span className="text-[12px] md:text-sm self-center leading-none">{key.keyName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MODIFIERS / SYSTEM SPACEBAR LAYER */}
          <div className="flex gap-2 justify-center pt-2">
            {/* Backspace Key */}
            <button
              onClick={() => isEditMode ? undefined : onKeyTrigger({ keyName: "Backspace", code: "Backspace" })}
              className={`px-3 py-1.5 sm:px-6 h-12 md:h-14 border-4 border-black rounded-sm flex items-center justify-center font-pixel text-[9px] md:text-xs font-bold transition-all active:translate-y-0 ${
                activeKeys.has("Backspace")
                  ? "bg-[#d14d33] border-black text-white shadow-[inset_3px_5px_0px_rgba(0,0,0,0.4)] translate-y-[2px]"
                  : "bg-[#d14d33] border-b-8 border-r-8 border-black text-white hover:bg-[#e25e44] hover:-translate-y-1 translate-y-[-4px]"
              }`}
            >
              BACKDELETE
            </button>

            {/* Spacebar */}
            <button
              onClick={() => isEditMode ? undefined : onKeyTrigger({ keyName: "Space", code: "Space" })}
              className={`flex-grow h-12 md:h-14 border-4 border-black rounded-sm flex items-center justify-center font-pixel text-xs font-bold transition-all active:translate-y-0 ${
                activeKeys.has("Space") || activeKeys.has("Spacebar")
                  ? "bg-[#e1d5ba] border-black text-black shadow-[inset_3px_5px_0px_rgba(0,0,0,0.4)] translate-y-[2px]"
                  : "bg-[#e6ddc4] border-b-8 border-r-8 border-black text-black hover:bg-[#ebdcb4] hover:-translate-y-1 translate-y-[-4px]"
              }`}
            >
              SPACE BAR
            </button>

            {/* Enter Key */}
            <button
              onClick={() => isEditMode ? undefined : onKeyTrigger({ keyName: "Enter", code: "Enter" })}
              className={`px-3 py-1.5 sm:px-6 h-12 md:h-14 border-4 border-black rounded-sm flex items-center justify-center font-pixel text-[9px] md:text-xs font-bold transition-all active:translate-y-0 ${
                activeKeys.has("Enter")
                  ? "bg-[#4a90e2] border-black text-white shadow-[inset_3px_5px_0px_rgba(0,0,0,0.4)] translate-y-[2px]"
                  : "bg-[#4a90e2] border-b-8 border-r-8 border-black text-white hover:bg-[#5da0ef] hover:-translate-y-1 translate-y-[-4px]"
              }`}
            >
              ENTER / NEW
            </button>
          </div>
        </div>

        {/* Tiny Retro Branding lines */}
        <div className="flex justify-between items-center text-[8px] font-pixel text-gray-600 mt-6 pt-3 border-t border-black/10">
          <span>8-BIT SYNTHESIS CODES ACTIVED</span>
          <span>DEV_LAUNCHER PROTOCOL BY AI STUDIO</span>
        </div>
      </div>
    </div>
  );
}
