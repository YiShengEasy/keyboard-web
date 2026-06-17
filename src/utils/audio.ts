let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes retro sounds using Web Audio API oscillators.
 */
export function playRetroSound(type: string, noteOffset = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (type) {
    case "clicky-mechanical": {
      // White noise simulator + clean click
      // Buffer creation for mechanical snap
      const bufferSize = ctx.sampleRate * 0.04; // 40ms noise burst
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;

      // Filter noise to sound like mechanical plastic key sliding
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.setValueAtTime(1200 + noteOffset * 50, now);
      noiseFilter.Q.setValueAtTime(4, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      // Low pitch thud component
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(90 + noteOffset * 2, now);
      oscGain.gain.setValueAtTime(0.2, now);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

      noiseNode.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);

      noiseNode.start(now);
      noiseNode.stop(now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
      break;
    }

    case "retro-beep": {
      // Classic pure 8-bit beep
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = "square"; // 8-bit vibe
      // Calculate a retro frequency (middle C pentatonic block-wise)
      const baseFreq = 261.63; // Middle C
      const multiplier = Math.pow(1.059463, noteOffset % 12);
      osc.frequency.setValueAtTime(baseFreq * multiplier, now);

      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
      break;
    }

    case "chiptune-laser": {
      // Retro pitch slide downwards
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sawtooth";
      const startFreq = 800 + noteOffset * 30;
      const endFreq = 150 + noteOffset * 10;
      
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + 0.18);

      gainNode.gain.setValueAtTime(0.08, now);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.19);
      break;
    }

    case "heavy-synth": {
      // Thick 8-bit pulse synth
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "triangle";
      osc2.type = "sawtooth";

      const frequency = 120 + noteOffset * 4;
      osc.frequency.setValueAtTime(frequency, now);
      // detune second oscillator for retro chorus thickness
      osc2.frequency.setValueAtTime(frequency + 2, now);

      gainNode.gain.setValueAtTime(0.12, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.25);

      osc.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.26);
      osc2.start(now);
      osc2.stop(now + 0.26);
      break;
    }

    case "coin-chime": {
      // Classic retro coin pickup chime (two tones: low note fast transition to high note)
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "square";
      const f1 = 987.77; // B5
      const f2 = 1318.51; // E6

      osc.frequency.setValueAtTime(f1, now);
      osc.frequency.setValueAtTime(f2, now + 0.07);

      gainNode.gain.setValueAtTime(0.06, now);
      gainNode.gain.setValueAtTime(0.06, now + 0.07);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.26);
      break;
    }

    case "explosion": {
      // Deep rumble noise burst
      const bufferSize = ctx.sampleRate * 0.35; // 350ms noise
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(250, now);
      lowpass.frequency.exponentialRampToValueAtTime(30, now + 0.3);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

      noise.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now);
      noise.stop(now + 0.35);
      break;
    }

    default:
      break; // Silent
  }
}
