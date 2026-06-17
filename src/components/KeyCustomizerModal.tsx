import React, { useState } from "react";
import { KeyConfig } from "../types";
import { X, Save, RotateCcw, Shield, Terminal, Braces, Clipboard, Settings } from "lucide-react";

interface KeyCustomizerModalProps {
  keyConfig: KeyConfig;
  onSave: (updatedConfig: KeyConfig) => void;
  onClose: () => void;
}

export default function KeyCustomizerModal({
  keyConfig,
  onSave,
  onClose,
}: KeyCustomizerModalProps) {
  const [keyName, setKeyName] = useState(keyConfig.keyName);
  const [macroText, setMacroText] = useState(keyConfig.macroText || "");
  const [colorTheme, setColorTheme] = useState<KeyConfig["colorTheme"]>(
    keyConfig.colorTheme || "default"
  );
  const [iconName, setIconName] = useState<KeyConfig["iconName"]>(
    keyConfig.iconName || "none"
  );
  const [soundOverride, setSoundOverride] = useState(
    keyConfig.soundOverride || "default"
  );

  const colorsList: { value: KeyConfig["colorTheme"]; label: string; class: string }[] = [
    { value: "default", label: "GREY CLOUD", class: "bg-gray-400" },
    { value: "green", label: "NEON GREEN", class: "bg-green-500" },
    { value: "cyan", label: "CYAN GLOW", class: "bg-cyan-400" },
    { value: "orange", label: "AMBER FLAME", class: "bg-orange-500" },
    { value: "lavender", label: "LAVENDER SKY", class: "bg-purple-400" },
    { value: "blue", label: "OCEAN COBALT", class: "bg-blue-500" },
  ];

  const iconsList: { value: KeyConfig["iconName"]; label: string; icon: any }[] = [
    { value: "none", label: "NONE", icon: X },
    { value: "shield", label: "SHIELD Security", icon: Shield },
    { value: "terminal", label: "TERMINAL Code", icon: Terminal },
    { value: "braces", label: "BRACES Syntax", icon: Braces },
    { value: "clipboard", label: "CLIPBOARD Memo", icon: Clipboard },
  ];

  const soundsList = [
    { value: "default", label: "PRESET DIRECT" },
    { value: "clicky-mechanical", label: "MECHANICAL SW" },
    { value: "retro-beep", label: "SQUARE BEEP" },
    { value: "chiptune-laser", label: "LASER SWEEP" },
    { value: "heavy-synth", label: "THICK BASS" },
    { value: "coin-chime", label: "COIN CHIME" },
    { value: "explosion", label: "DEEP EXPLOSION" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...keyConfig,
      keyName: keyName.substring(0, 10), // clamp length
      macroText: macroText.trim() ? macroText : undefined,
      colorTheme: colorTheme === "default" ? undefined : colorTheme,
      iconName: iconName === "none" ? undefined : iconName,
      soundOverride: soundOverride === "default" ? undefined : soundOverride,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4 antialiased font-mono">
      <div className="bg-[#1a1a1a] border-8 border-black w-full max-w-md shadow-[12px_12px_0px_0px_rgba(0,0,0,0.5)] overflow-hidden relative">
        {/* Modal Top Ribbon Header */}
        <div className="bg-black p-3.5 border-b-4 border-black flex justify-between items-center">
          <div className="flex items-center gap-1.5 font-pixel text-[10px] text-[#e6ddc4]">
            <Settings className="w-4 h-4 text-[#d14d33] animate-spin-slow" />
            CORE KEY CHANGER: CODE [{keyConfig.code}]
          </div>
          <button
            onClick={onClose}
            className="p-1 border-2 border-black rounded-none bg-[#d14d33] hover:bg-[#d14d33]/85 active:translate-y-0.5 text-white shadow-[2px_2px_0px_black]"
          >
            <X className="w-4 h-4 animate-pulse" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Keycap Label Input */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-pixel text-[#a89078] font-bold">KEYCAP SYMBOL / LABEL</label>
            <input
              type="text"
              value={keyName}
              onChange={(e) => setKeyName(e.target.value)}
              maxLength={10}
              className="w-full bg-black text-[#e6ddc4] border-4 border-black px-3 py-2 text-xs focus:outline-none focus:border-[#4a90e2] font-pixel font-bold"
              required
            />
          </div>

          {/* Macro Trigger String */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-pixel text-[#a89078] font-bold">
              MACRO RESPONSE WORD/PHRASE
            </label>
            <textarea
              value={macroText}
              onChange={(e) => setMacroText(e.target.value)}
              placeholder="e.g. const count = 0; // Prints on keyboard tap..."
              rows={2}
              className="w-full bg-black text-[#e6ddc4] border-4 border-black px-3 py-2 text-xs focus:outline-none focus:border-[#4a90e2] font-semibold"
            />
            <p className="text-[9px] text-gray-500 leading-relaxed font-sans">
              When pressed in standard keyboard layout mode, this custom text is printed directly onto the CRT console monitor screen!
            </p>
          </div>

          {/* Glowing Neon Colour Theme */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-pixel text-[#a89078] font-bold">KEY GLOW COLORS</label>
            <div className="grid grid-cols-3 gap-1.5">
              {colorsList.map((col) => (
                <button
                  type="button"
                  key={col.value || "default"}
                  onClick={() => setColorTheme(col.value)}
                  className={`py-1.5 px-1 border-2 border-black rounded-none text-[9px] flex items-center justify-center gap-1.5 transition-all text-white font-semibold ${
                    (colorTheme || "default") === (col.value || "default")
                      ? "bg-black border-[#4a90e2] scale-105 shadow-[inset_1px_2px_0px_white]"
                      : "bg-[#ebdcb4] text-black hover:bg-[#ebdcb4]/85"
                  }`}
                >
                  <span className={`w-2.5 h-2.5 ${col.class} border border-black inline-block`} />
                  <span className="truncate text-[8px] font-pixel">{col.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Glowing Vector Icon Selection */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-pixel text-[#a89078] font-bold">WORKFLOW ICON PRESENTS</label>
            <div className="grid grid-cols-5 gap-1.5">
              {iconsList.map((ico) => {
                const IconComponent = ico.icon;
                return (
                  <button
                    type="button"
                    key={ico.value}
                    onClick={() => setIconName(ico.value)}
                    className={`p-2 border-2 border-black rounded-none flex flex-col items-center justify-center gap-1.5 transition-all ${
                      (iconName || "none") === ico.value
                        ? "bg-[#4a90e2] text-white border-black scale-105 shadow-[inset_1px_2px_0px_white]"
                        : "bg-[#e6ddc4] hover:bg-[#ebdcb4] text-black"
                    }`}
                    title={ico.label}
                  >
                    <IconComponent className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Private Key Sound Override */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-pixel text-[#a89078] font-bold">SPECIFIC KEY AUDIO CAP</label>
            <select
              value={soundOverride}
              onChange={(e) => setSoundOverride(e.target.value)}
              className="w-full bg-black text-[#e6ddc4] border-4 border-black px-3 py-1.5 text-xs focus:outline-none font-semibold"
            >
              {soundsList.map((snd) => (
                <option key={snd.value} value={snd.value} className="bg-[#1a1a1a] text-[#ebdcb4]">
                  {snd.label}
                </option>
              ))}
            </select>
          </div>

          {/* Form Actions Footer Panel */}
          <div className="flex justify-end gap-3 pt-3 border-t-2 border-black/30">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 border-4 border-black text-[10px] font-pixel bg-[#ebdcb4] hover:bg-[#ebdcb4]/80 text-black font-bold transition-all active:translate-y-0.5 shadow-[2px_2px_0px_black]"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="px-3.5 py-2 border-4 border-black text-[10px] font-pixel bg-[#d14d33] hover:bg-[#d14d33]/80 text-white font-bold transition-all active:translate-y-0.5 shadow-[2px_2px_0px_black] flex items-center gap-1.5"
            >
              <Save className="w-3 h-3" />
              SAVE KEY
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
