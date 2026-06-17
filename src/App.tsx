import React, { useState, useEffect, useRef } from "react";
import { DEFAULT_KEYS } from "./data/defaultKeys";
import { KeyConfig, AudioPreset, KeyboardTheme } from "./types";
import { playRetroSound } from "./utils/audio";
import CRTMonitor from "./components/CRTMonitor";
import SoundSettings from "./components/SoundSettings";
import KeyboardLayout from "./components/KeyboardLayout";
import KeyCustomizerModal from "./components/KeyCustomizerModal";
import ParticleLayer, { ParticleLayerHandle } from "./components/ParticleLayer";
import { Search, Plus, RefreshCw, Gamepad2, Sparkles, Volume2, Info, MonitorCheck, ExternalLink } from "lucide-react";

export default function App() {
  // --- States ---
  const [keys, setKeys] = useState<KeyConfig[]>(() => {
    const savedKeys = localStorage.getItem("pixel_keyboard_keys_v1");
    if (savedKeys) {
      try {
        return JSON.parse(savedKeys);
      } catch (e) {
        console.error("Failed to parse saved keys, reverting to defaults", e);
      }
    }
    return DEFAULT_KEYS;
  });

  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
  const [inputText, setInputText] = useState<string>("");
  const [keystrokeCount, setKeystrokeCount] = useState<number>(0);
  const [lastMacroUsed, setLastMacroUsed] = useState<string>("");
  
  // Customization & styling preferences
  const [monitorColor, setMonitorColor] = useState<"green" | "amber" | "cyan" | "pink">("cyan");
  const [soundPreset, setSoundPreset] = useState<AudioPreset>("clicky-mechanical");
  const [particleStyle, setParticleStyle] = useState<"explosive" | "fountain" | "stars" | "none">("explosive");
  const [particleDensity, setParticleDensity] = useState<number>(20);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedKey, setSelectedKey] = useState<KeyConfig | null>(null);

  // Active typing metrics
  const [typingSpeed, setTypingSpeed] = useState<number>(0);
  const keypressTimestamps = useRef<number[]>([]);

  // Canvas ref for particle explosions
  const particleLayerRef = useRef<ParticleLayerHandle | null>(null);

  // Mute toggle watcher
  const isMutedRef = useRef(isMuted);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // Sound preset watcher
  const soundPresetRef = useRef(soundPreset);
  useEffect(() => {
    soundPresetRef.current = soundPreset;
  }, [soundPreset]);

  // --- Handlers & Functions ---

  // Trigger key hit (both Click and Physical press)
  const triggerKeyAction = (
    key: KeyConfig,
    clientRect?: { x: number; y: number; width: number; height: number }
  ) => {
    // 1. Calculate center coordinates to spawn particles
    let spawnX = window.innerWidth / 2;
    let spawnY = window.innerHeight * 0.7; // fallback center coordinates

    if (clientRect) {
      spawnX = clientRect.x + clientRect.width / 2;
      spawnY = clientRect.y + clientRect.height / 2;
    } else {
      // If triggered by physical keyboard, query virtual key on screen
      const selector = `button[key="${key.code}"]` || `button`;
      const element = document.querySelector(`[ref]`) || document.getElementById(key.code);
      // Let's do a reliable lookup using physical key buttons inside DOM
      const buttons = document.getElementsByTagName("button");
      for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].textContent?.includes(key.keyName)) {
          const rect = buttons[i].getBoundingClientRect();
          spawnX = rect.left + rect.width / 2;
          spawnY = rect.top + rect.height / 2;
          break;
        }
      }
    }

    // 2. Play Synthesizer Retro Audio Wave
    if (!isMutedRef.current) {
      const activeSound = key.soundOverride || soundPresetRef.current;
      // Calculate a note pitch offset based on character ASCII to vary beep pitches nicely!
      const charCode = key.keyName.charCodeAt(0) || 65;
      const noteOffset = (charCode % 12);
      playRetroSound(activeSound, noteOffset);
    }

    // 3. Spawns Exploding bits
    if (particleLayerRef.current) {
      particleLayerRef.current.spawnExplosion(
        spawnX,
        spawnY,
        key.colorTheme || "default",
        key.keyName,
        particleDensity,
        particleStyle
      );
    }

    // 4. Update CRT Screen Text display buffer
    if (key.code === "Backspace") {
      setInputText((prev) => prev.slice(0, -1));
    } else if (key.code === "Space") {
      setInputText((prev) => prev + " ");
    } else if (key.code === "Enter") {
      setInputText((prev) => prev + "\n");
    } else if (key.macroText) {
      // Trigger macro script output lines onto terminal
      setInputText((prev) => prev + (prev ? "\n" : "") + key.macroText + "\n");
      setLastMacroUsed(key.keyName + ": " + (key.macroText.substring(0, 35) + "..."));
    } else {
      // Standard character append
      setInputText((prev) => prev + key.keyName);
    }

    // 5. Increment statistics metrics
    setKeystrokeCount((prev) => {
      const newCount = prev + 1;
      // Synthesize level-out milestone sound!
      if (newCount % 100 === 0 && !isMutedRef.current) {
        setTimeout(() => playRetroSound("coin-chime"), 200);
      }
      return newCount;
    });

    // Push typing speed timestamp (Keys Per Minute)
    keypressTimestamps.current.push(Date.now());
  };

  // Live calculations for typing speeds (KPM)
  useEffect(() => {
    const calculateKPM = () => {
      const now = Date.now();
      // Look at sliding slot of keys clicked in last 8 seconds
      keypressTimestamps.current = keypressTimestamps.current.filter(
        (ts) => now - ts < 8000
      );
      
      // keypresses / 8 seconds * 60 seconds = KPM
      const kpm = Math.round((keypressTimestamps.current.length / 8) * 60);
      setTypingSpeed(kpm);
    };

    const interval = setInterval(calculateKPM, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- Physical Keyboard Listeners ---
  useEffect(() => {
    if (isEditMode) return; // Prevent text typing capturing when editing key attributes

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore physical typing if user is typing inside text fields or settings menu
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.getAttribute("contenteditable") === "true")
      ) {
        return;
      }

      // Check keycode mapping
      let matchedKey = keys.find(
        (k) => k.code === e.code || k.code.toLowerCase() === e.code.toLowerCase()
      );

      // Handle fallback matching for Backspace / Space / Enter
      if (!matchedKey) {
        if (e.code === "Backspace" || e.key === "Backspace") {
          matchedKey = { keyName: "Backspace", code: "Backspace" };
        } else if (e.code === "Space" || e.key === " " || e.key === "Spacebar") {
          matchedKey = { keyName: "Space", code: "Space" };
        } else if (e.code === "Enter" || e.key === "Enter") {
          matchedKey = { keyName: "Enter", code: "Enter" };
        }
      }

      if (matchedKey) {
        e.preventDefault(); // blocks browser scrolling from Spacebar or history back delete

        // Track active pressed state
        setActiveKeys((prev) => {
          const next = new Set(prev);
          next.add(matchedKey!.code);
          return next;
        });

        triggerKeyAction(matchedKey);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      let matchedCode = e.code;
      
      // Normalize backspace/space
      if (e.key === "Backspace") matchedCode = "Backspace";
      if (e.key === " ") matchedCode = "Space";
      if (e.key === "Enter") matchedCode = "Enter";

      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.delete(matchedCode);
        return next;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [keys, isEditMode, particleDensity, particleStyle]);

  // Save updated custom keys to local storage
  const handleSaveKeyConfig = (updated: KeyConfig) => {
    const updatedKeys = keys.map((k) => (k.code === updated.code ? updated : k));
    setKeys(updatedKeys);
    localStorage.setItem("pixel_keyboard_keys_v1", JSON.stringify(updatedKeys));
    setSelectedKey(null);
    playRetroSound("coin-chime");
  };

  // Restore keyboard to factory defaults
  const handleResetToDefault = () => {
    if (window.confirm("Restore virtual keyboard workflow mapping to standard factory defaults?")) {
      setKeys(DEFAULT_KEYS);
      localStorage.removeItem("pixel_keyboard_keys_v1");
      setInputText("");
      setLastMacroUsed("");
      setKeystrokeCount(0);
      playRetroSound("explosion");
    }
  };

  return (
    <div className="min-h-screen natural-dot-pattern text-[#ebdcb4] flex flex-col justify-between relative overflow-x-hidden pb-12 font-mono">
      {/* Background decoration canvas particles */}
      <ParticleLayer ref={particleLayerRef} particleDensity={particleDensity} />

      {/* Retro desktop navigation menu */}
      <header className="w-full max-w-5xl mx-auto px-4 pt-6">
        <div className="bg-[#1a1a1a] border-8 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#d14d33] border-4 border-black flex items-center justify-center font-pixel text-lg text-white">
              🕹️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs tracking-wider text-[#a89078]">DEVLAUNCHER BOARD</span>
                <span className="bg-[#ebdcb4] text-[8px] font-pixel px-1.5 py-0.5 border-2 border-black text-black rounded-none">
                  8-BIT CHIP
                </span>
              </div>
              <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                Pixel art mechanical keycap synthesizer workstation terminal.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Quick action: reset config */}
            <button
              onClick={handleResetToDefault}
              className="flex items-center gap-1.5 px-3 py-1.5 border-4 border-black text-[9px] font-pixel bg-[#d14d33] hover:bg-[#d14d33]/85 text-white transition-all active:translate-y-0.5 shadow-[2px_2px_0px_black]"
              title="Reset layout map"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
              FACTORY OUT
            </button>

            {/* Simulated window widgets */}
            <div className="flex items-center gap-1.5 bg-black border-2 border-black p-1.5">
              <span className="w-2.5 h-2.5 bg-[#d14d33] inline-block border border-black"></span>
              <span className="w-2.5 h-2.5 bg-[#ebdcb4] inline-block border border-black"></span>
              <span className="w-2.5 h-2.5 bg-[#4a90e2] inline-block border border-black"></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="flex-grow w-full max-w-5xl mx-auto px-4 py-6 flex flex-col justify-center">
        
        {/* ROW 1: CRT display monitor */}
        <CRTMonitor
          inputText={inputText}
          keystrokeCount={keystrokeCount}
          lastMacroUsed={lastMacroUsed}
          monitorColor={monitorColor}
          setMonitorColor={setMonitorColor}
          onClear={() => {
            setInputText("");
            playRetroSound("clicky-mechanical");
          }}
          onCopy={() => {
            navigator.clipboard.writeText(inputText);
            setLastMacroUsed("COPIED TEXT TO CLIPBOARD!");
            playRetroSound("coin-chime");
          }}
          typingSpeed={typingSpeed}
        />

        {/* ROW 2: Custom synth dials & particle sliders */}
        <SoundSettings
          soundPreset={soundPreset}
          setSoundPreset={setSoundPreset}
          particleStyle={particleStyle}
          setParticleStyle={setParticleStyle}
          particleDensity={particleDensity}
          setParticleDensity={setParticleDensity}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
        />

        {/* ROW 3: Fully tactile keycap deck */}
        <KeyboardLayout
          keys={keys}
          activeKeys={activeKeys}
          onKeyTrigger={triggerKeyAction}
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
          selectedKeyForEdit={(k) => setSelectedKey(k)}
        />
      </main>

      {/* Sub-Bezel footer help guides */}
      <footer className="w-full max-w-5xl mx-auto px-4 mt-6 text-center">
        <div className="bg-[#1a1a1a] border-4 border-black p-4 text-[#a89078] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] text-[10px] font-mono leading-relaxed max-w-xl mx-auto flex items-center justify-center gap-2.5">
          <Info className="w-4 h-4 text-[#d14d33] shrink-0" />
          <span>
            <strong>PRO-TIP:</strong> You can type on your real computer keyboard to depress the virtual mechanical keys, synthesize raw 8-bit waveforms, and trigger custom workflow macros in real-time!
          </span>
        </div>
      </footer>

      {/* Custom Key Editor Modal Trigger */}
      {selectedKey && (
        <KeyCustomizerModal
          keyConfig={selectedKey}
          onClose={() => setSelectedKey(null)}
          onSave={handleSaveKeyConfig}
        />
      )}
    </div>
  );
}
