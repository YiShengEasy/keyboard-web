import React, { useRef, useEffect, useImperativeHandle, forwardRef, useState } from "react";
import { Particle } from "../types";

export interface ParticleLayerHandle {
  spawnExplosion: (
    x: number,
    y: number,
    color: string,
    character?: string,
    density?: number,
    style?: "explosive" | "fountain" | "stars" | "none"
  ) => void;
}

interface ParticleLayerProps {
  particleDensity: number;
}

interface FloatingText {
  id: number;
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  color: string;
  size: number;
}

const ParticleLayer = forwardRef<ParticleLayerHandle, ParticleLayerProps>(
  ({ particleDensity }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const floatingTextRef = useRef<FloatingText[]>([]);
    const animationFrameId = useRef<number | null>(null);
    const nextId = useRef(0);

    // Dynamic coloring preset helper
    const getThemeColors = (colorName: string): string[] => {
      switch (colorName) {
        case "green":
          return ["#22c55e", "#4ade80", "#86efac", "#15803d", "#052e16"];
        case "orange":
          return ["#f97316", "#fb923c", "#fdba74", "#c2410c", "#431407"];
        case "cyan":
          return ["#06b6d4", "#22d3ee", "#67e8f9", "#0e7490", "#083344"];
        case "lavender":
          return ["#a855f7", "#c084fc", "#d8b4fe", "#7e22ce", "#3b0764"];
        case "blue":
          return ["#3b82f6", "#60a5fa", "#93c5fd", "#1d4ed8", "#172554"];
        default:
          return ["#eab308", "#facc15", "#fef08a", "#ca8a04", "#451a03"]; // Default yellow/gold
      }
    };

    useImperativeHandle(ref, () => ({
      spawnExplosion(x, y, themeColor, character, customDensity, style = "explosive") {
        if (style === "none" || typeof window === "undefined") return;

        const colors = getThemeColors(themeColor);
        const count = customDensity || particleDensity;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        // Convert to absolute local canvas coordinates
        const localX = x - rect.left;
        const localY = y - rect.top;

        // 1. Spawning particle bits
        for (let i = 0; i < count; i++) {
          let vx = 0;
          let vy = 0;
          let maxLife = 30 + Math.random() * 25; // life in frames
          let size = 4 + Math.floor(Math.random() * 5); // pixel square size

          if (style === "explosive") {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 7;
            vx = Math.cos(angle) * speed;
            vy = Math.sin(angle) * speed - 1.5; // slight upward bias
          } else if (style === "fountain") {
            vx = (Math.random() * 3 - 1.5);
            vy = -(3 + Math.random() * 6);
          } else if (style === "stars") {
            vx = (Math.random() * 1.5 - 0.75);
            vy = -(1 + Math.random() * 2.5);
            size = 3 + Math.floor(Math.random() * 3);
            maxLife = 50 + Math.random() * 30;
          }

          particlesRef.current.push({
            id: nextId.current++,
            x: localX,
            y: localY,
            vx,
            vy,
            color: colors[Math.floor(Math.random() * colors.length)],
            size,
            life: maxLife,
            maxLife,
          });
        }

        // 2. Spawning floating character text (satisfying neon letter floating up)
        if (character && character !== "Space" && character !== "Backspace" && character !== "Enter") {
          floatingTextRef.current.push({
            id: nextId.current++,
            text: character,
            x: localX,
            y: localY - 20,
            vx: (Math.random() * 1.6 - 0.8), // slight wind
            vy: -(2 + Math.random() * 2), // float up speed
            opacity: 1,
            color: colors[0],
            size: 16 + Math.floor(Math.random() * 6),
          });
        }
      },
    }));

    // Auto-resize canvas to match layout context
    useEffect(() => {
      const handleResize = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const parent = canvas.parentElement;
        if (parent) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
        }
      };

      window.addEventListener("resize", handleResize);
      handleResize(); // trigger initial

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, []);

    // Core Animation Frame update loop
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const animate = () => {
        // Clear frame with alpha transparency for lingering trails
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update Particles
        const currentParticles = particlesRef.current;
        for (let i = currentParticles.length - 1; i >= 0; i--) {
          const p = currentParticles[i];
          p.x += p.vx;
          p.y += p.vy;

          // Apply physics gravity and wind resistance drag
          p.vy += 0.14; // gravity drag
          p.vx *= 0.98; // horizontal friction

          p.life--;

          if (p.life <= 0) {
            currentParticles.splice(i, 1);
            continue;
          }

          // Render square pixel particle
          ctx.fillStyle = p.color;
          const alpha = p.life / p.maxLife;
          ctx.globalAlpha = alpha;
          ctx.fillRect(
            Math.floor(p.x - p.size / 2),
            Math.floor(p.y - p.size / 2),
            p.size,
            p.size
          );
        }

        // Update Float Characters
        const currentTexts = floatingTextRef.current;
        for (let i = currentTexts.length - 1; i >= 0; i--) {
          const t = currentTexts[i];
          t.x += t.vx;
          t.y += t.vy;
          t.opacity -= 0.024; // fade rate

          if (t.opacity <= 0) {
            currentTexts.splice(i, 1);
            continue;
          }

          // Redering character in retro monospace style
          ctx.globalAlpha = t.opacity;
          ctx.fillStyle = t.color;
          ctx.font = `bold ${t.size}px monospace`; // Retro monospace grid
          ctx.textAlign = "center";
          
          // Draw subtle black backing shadow for pixel readability
          ctx.fillStyle = "#000000";
          ctx.fillText(t.text, Math.floor(t.x) + 2, Math.floor(t.y) + 2);

          ctx.fillStyle = t.color;
          ctx.fillText(t.text, Math.floor(t.x), Math.floor(t.y));
        }

        ctx.globalAlpha = 1.0; // Reset canvas global alpha

        animationFrameId.current = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (animationFrameId.current) {
          cancelAnimationFrame(animationFrameId.current);
        }
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-30"
        style={{ imageRendering: "pixelated" }} // Force retro pixel sharpness
      />
    );
  }
);

ParticleLayer.displayName = "ParticleLayer";

export default ParticleLayer;
