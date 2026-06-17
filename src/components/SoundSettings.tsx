import React from "react";
import { Volume2, VolumeX, Sparkles, Sliders, Music, Zap } from "lucide-react";
import { AudioPreset } from "../types";

interface SoundSettingsProps {
  soundPreset: AudioPreset;
  setSoundPreset: (preset: AudioPreset) => void;
  particleStyle: "explosive" | "fountain" | "stars" | "none";
  setParticleStyle: (style: "explosive" | "fountain" | "stars" | "none") => void;
  particleDensity: number; // 5 to 50
  setParticleDensity: (density: number) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export default function SoundSettings({
  soundPreset,
  setSoundPreset,
  particleStyle,
  setParticleStyle,
  particleDensity,
  setParticleDensity,
  isMuted,
  setIsMuted,
}: SoundSettingsProps) {
  const presets: { id: AudioPreset; name: string; desc: string }[] = [
    {
      id: "clicky-mechanical",
      name: "MECHANICAL SNAP",
      desc: "Realistic mechanical key switches with organic plastics friction.",
    },
    {
      id: "retro-beep",
      name: "8-BIT SQUARE BEEP",
      desc: "Vintage pure 8-bit pulse synthesis reminiscent of early 80s arcade.",
    },
    {
      id: "chiptune-laser",
      name: "LASER SWEEP",
      desc: "Fast retro sliding frequency wave used in iconic space shooters.",
    },
    {
      id: "heavy-synth",
      name: "AMPLIFIED SYNTH",
      desc: "Thick analog bass wave for retro-electronic synthesizer boards.",
    },
    {
      id: "silent",
      name: "SILENT TYPE",
      desc: "No acoustic feedback. Ideal for typing in quiet library cells.",
    },
  ];

  const particleStyles: { id: "explosive" | "fountain" | "stars" | "none"; name: string }[] = [
    { id: "explosive", name: "BURST" },
    { id: "fountain", name: "GEASER" },
    { id: "stars", name: "GLOW FLAKES" },
    { id: "none", name: "STILL" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-mono">
      {/* Synthesizer audio engine block */}
      <div className="bg-[#1a1a1a] border-8 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex justify-between items-center pb-2 mb-3 border-b-2 border-black/30">
            <div className="flex items-center gap-1.5 font-pixel text-xs text-[#a89078]">
              <Music className="w-4 h-4 text-[#d14d33] animate-pulse" />
              SYNTH CHIP 8-BIT
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-1.5 border-2 border-black rounded transition-all active:translate-y-0.5 ${
                isMuted
                  ? "bg-[#d14d33] text-white shadow-[2px_2px_0px_black] translate-y-[-2px] hover:bg-[#d14d33]/80"
                  : "bg-[#e6ddc4] text-black shadow-[2px_2px_0px_black] translate-y-[-2px] hover:bg-[#e6ddc4]/80"
              }`}
              title={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          <p className="text-[10px] text-gray-500 mb-4 font-mono leading-relaxed">
            Configure raw audio synthesizer feedback. Values are generated on-the-fly dynamically via the browser's native AudioContext.
          </p>

          {/* Preset Buttons Stack */}
          <div className="space-y-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => {
                  setSoundPreset(preset.id);
                  if (preset.id !== "silent") setIsMuted(false);
                }}
                className={`w-full text-left p-2 border-2 border-black text-xs transition-all active:translate-y-0 ${
                  soundPreset === preset.id && !isMuted
                    ? "bg-[#4a90e2] text-white font-semibold translate-y-0 shadow-[inset_2px_3px_0px_black]"
                    : "bg-[#e6ddc4] text-black hover:bg-[#ebdcb4] translate-y-[-2px] shadow-[2px_2px_0px_black]"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-pixel text-[9px] tracking-wider">{preset.name}</span>
                  {soundPreset === preset.id && !isMuted && (
                    <span className="text-[8px] bg-black text-white px-1.5 py-0.5 font-pixel font-normal">
                      ACTIVE
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-gray-700 font-sans mt-0.5">{preset.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Particle FX controller block */}
      <div className="bg-[#1a1a1a] border-8 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex justify-between items-center pb-2 mb-3 border-b-2 border-black/30">
            <div className="flex items-center gap-1.5 font-pixel text-xs text-[#a89078]">
              <Sparkles className="w-4 h-4 text-[#d14d33]" />
              PARTICLE EXPLODER
            </div>
          </div>

          <p className="text-[10px] text-gray-500 mb-4 font-mono leading-relaxed">
            Dazzling retro physical effects triggered by active keystrokes. Tweak render velocities, emitter styles, and density multipliers.
          </p>

          {/* Particle Styles Selector */}
          <div className="mb-4">
            <label className="block text-[10px] font-pixel text-[#a89078] mb-2 font-bold">SPECTRUM STYLE</label>
            <div className="grid grid-cols-2 gap-2">
              {particleStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setParticleStyle(style.id)}
                  className={`py-1.5 px-2 border-2 border-black text-[9px] font-pixel transition-all active:translate-y-0 ${
                    particleStyle === style.id
                      ? "bg-[#4a90e2] text-white font-bold translate-y-0 shadow-[inset_2px_3px_0px_black]"
                      : "bg-[#e6ddc4] text-black hover:bg-[#ebdcb4] translate-y-[-2px] shadow-[2px_2px_0px_black]"
                  }`}
                >
                  {style.name}
                </button>
              ))}
            </div>
          </div>

          {/* Density range slider */}
          <div className="space-y-2 mt-4">
            <div className="flex justify-between text-[10px] font-pixel text-[#a89078] font-bold">
              <span>PARTICLE QUANTITY:</span>
              <span className="text-[#d14d33]">{particleDensity} BITS</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-gray-500 font-bold">MUTED</span>
              <input
                type="range"
                min="5"
                max="45"
                step="5"
                value={particleDensity}
                onChange={(e) => setParticleDensity(Number(e.target.value))}
                className="flex-grow accent-[#d14d33] h-2 bg-black border border-[#a89078]/40 cursor-pointer"
              />
              <span className="text-[10px] text-gray-500 font-bold">BURST</span>
            </div>
          </div>
        </div>

        {/* Dynamic status line */}
        <div className="mt-4 pt-3 border-t border-black/30 flex items-center justify-between text-[11px] text-gray-400 font-mono">
          <div className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-yellow-500" />
            <span className="text-[9px] font-pixel text-[#a89078] font-bold">ENGINE: CANVAS2D</span>
          </div>
          <span className="text-[9px] font-pixel bg-[#ebdcb4] text-black px-1.5 py-0.5 border-2 border-black font-bold">
            READY
          </span>
        </div>
      </div>
    </div>
  );
}
