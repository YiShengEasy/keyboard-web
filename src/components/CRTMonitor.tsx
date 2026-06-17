import React from "react";
import { Terminal, Shield, Sparkles, Copy, Trash2, Award } from "lucide-react";

interface CRTMonitorProps {
  inputText: string;
  keystrokeCount: number;
  lastMacroUsed: string;
  monitorColor: "green" | "amber" | "cyan" | "pink";
  setMonitorColor: (color: "green" | "amber" | "cyan" | "pink") => void;
  onClear: () => void;
  onCopy: () => void;
  typingSpeed: number; // keys per minute
}

export default function CRTMonitor({
  inputText,
  keystrokeCount,
  lastMacroUsed,
  monitorColor,
  setMonitorColor,
  onClear,
  onCopy,
  typingSpeed,
}: CRTMonitorProps) {
  // Map colors to retro terminal tailwind colors
  const colorClasses = {
    green: {
      text: "text-green-400 font-terminal neon-glow-green",
      bg: "bg-green-950/20",
      border: "border-green-600/40",
      badge: "bg-green-900/40 text-green-300 border-green-500/30",
    },
    amber: {
      text: "text-amber-400 font-terminal neon-glow-yellow",
      bg: "bg-amber-950/20",
      border: "border-amber-600/40",
      badge: "bg-amber-900/40 text-amber-300 border-amber-500/30",
    },
    cyan: {
      text: "text-cyan-400 font-terminal neon-glow-blue",
      bg: "bg-cyan-950/20",
      border: "border-cyan-600/40",
      badge: "bg-cyan-900/40 text-cyan-300 border-cyan-500/30",
    },
    pink: {
      text: "text-pink-400 font-terminal neon-glow-pink",
      bg: "bg-pink-950/20",
      border: "border-pink-600/40",
      badge: "bg-pink-900/40 text-pink-300 border-pink-500/30",
    },
  };

  const activeTheme = colorClasses[monitorColor];

  // Calculated stats
  const memoryUsage = Math.min(100, Math.floor((inputText.length / 500) * 100));

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      {/* Outer monitor shell with custom 8px borders and flat shadow */}
      <div className="bg-[#1a1a1a] border-8 border-black p-3.5 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Top bezel screws and header */}
        <div className="flex justify-between items-center px-1 pb-2 mb-2 border-b-2 border-black/30 text-xs font-mono text-[#a89078]">
          <div className="flex items-center gap-1.5 font-pixel text-[9px] text-[#a89078]">
            <span className="w-2.5 h-2.5 bg-[#d14d33] inline-block border-2 border-black"></span>
            PIXEL-CRT MONITOR v1.0.8 // CLAY EDITION
          </div>
          
          {/* Monitor Color Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-pixel text-[#a89078] mr-1">TINTS:</span>
            {(["green", "amber", "cyan", "pink"] as const).map((color) => (
              <button
                key={color}
                onClick={() => setMonitorColor(color)}
                className={`w-4.5 h-4.5 border-2 border-black transition-transform active:scale-95 ${
                  color === "green"
                    ? "bg-green-500"
                    : color === "amber"
                    ? "bg-[#ecc94b]"
                    : color === "cyan"
                    ? "bg-cyan-400"
                    : "bg-pink-500"
                } ${monitorColor === color ? "scale-110 ring-2 ring-[#e6ddc4]" : "opacity-75"}`}
                title={`${color} mode`}
              />
            ))}
          </div>
        </div>

        {/* The screen bezel / phosphor viewport */}
        <div className="crt-overlay bg-[#161617] border-4 border-black p-4 rounded-sm relative shadow-inner min-h-[170px] flex flex-col justify-between">
          <div className="crt-flicker">
            {/* Upper static logs / retro stats row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/40 pb-2 mb-3 text-xs">
              <div className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-[#a89078]" />
                <span className={`font-pixel text-[9px] tracking-wide ${activeTheme.text}`}>
                  SYSTEM: STANDBY
                </span>
              </div>

              {/* Badges row */}
              <div className="flex gap-2 font-mono text-[10px]">
                <span className={`px-1.5 py-0.5 rounded border border-black ${activeTheme.badge}`}>
                  KEY_HITS: {keystrokeCount}
                </span>
                <span className={`px-1.5 py-0.5 rounded border border-black ${activeTheme.badge}`}>
                  KPM: {typingSpeed}
                </span>
                <span className={`px-1.5 py-0.5 rounded border border-black ${activeTheme.badge}`}>
                  MEM: {memoryUsage}%
                </span>
              </div>
            </div>

            {/* Core Typed content area */}
            <div className="mt-1 flex-grow overflow-y-auto max-h-[120px] pr-1">
              <div className={`text-base tracking-wider whitespace-pre-wrap break-all ${activeTheme.text}`}>
                {inputText || (
                  <span className="text-gray-500 italic font-mono text-xs">
                    {">"} Begin typing on your physical keyboard OR click the keys below to test the pixels...
                  </span>
                )}
                {/* Blinking Cursor */}
                <span className={`inline-block w-2.5 h-4 ml-1 bg-current animate-pulse align-middle`} />
              </div>
            </div>

            {/* Last macro notification */}
            {lastMacroUsed && (
              <div className="crt-flicker mt-3 pt-1.5 border-t border-black/30 flex items-center gap-1.5 text-xs text-gray-400 italic">
                <Sparkles className="w-3 h-3 text-yellow-500" />
                <span className="text-[11px] truncate">
                  Latest Macro: {lastMacroUsed}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Screen physical controls on bottom bezel */}
        <div className="flex justify-between items-center mt-3 pt-1 px-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded bg-green-500 inline-block border border-black animate-pulse"></span>
            <span className="text-[10px] font-mono text-[#a89078] tracking-wider font-bold">ONLINE RECEIVER ACTIVE</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Clear Screen */}
            <button
              onClick={onClear}
              disabled={!inputText}
              className="flex items-center gap-1.5 bg-[#ebdcb4] hover:bg-[#ebdcb4]/80 disabled:opacity-40 disabled:cursor-not-allowed border-2 border-black rounded px-3 py-1.5 text-[10px] font-pixel text-black font-bold transition-all active:translate-y-0.5 shadow-[2px_2px_0px_black]"
            >
              <Trash2 className="w-3 h-3 text-red-600" />
              CLEAR
            </button>

            {/* Copy Buffer */}
            <button
              onClick={onCopy}
              disabled={!inputText}
              className="flex items-center gap-1.5 bg-[#ebdcb4] hover:bg-[#ebdcb4]/80 disabled:opacity-40 disabled:cursor-not-allowed border-2 border-black rounded px-3 py-1.5 text-[10px] font-pixel text-black font-bold transition-all active:translate-y-0.5 shadow-[2px_2px_0px_black]"
            >
              <Copy className="w-3 h-3 text-blue-600" />
              COPY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
