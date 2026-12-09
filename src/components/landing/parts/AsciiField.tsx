"use client";

import { Box } from "@mui/material";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const CHARS = "アイウエオカキクケコサシスセソメルクイック01[]+-:.";

/**
 * Lightweight katakana + ASCII receding tunnel canvas for the hero backdrop.
 * Throttled to ~30fps, pauses off-screen via IntersectionObserver, and
 * renders a single crisp static frame under `prefers-reduced-motion`.
 */
export function AsciiField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let inView = true;
    let lastDraw = 0;
    let phase = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      const w = canvas.clientWidth || 1200;
      const h = canvas.clientHeight || 780;
      ctx.clearRect(0, 0, w, h);

      const cellW = w < 640 ? 20 : 22;
      const cellH = w < 640 ? 22 : 24;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);
      const cx = cols * 0.52;
      const cy = rows * 0.42;

      ctx.font = "500 12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const dx = Math.abs(c - cx) / (cols * 0.48);
          const dy = Math.abs(r - cy) / (rows * 0.48);
          const dist = Math.max(dx, dy);

          // Concentric rectangular tunnel rings like Rollway's ASCII field
          const ring = Math.abs(((dist * 5 - t * 0.25) % 1) - 0.5);
          const isBorderHighlight =
            (dist > 0.16 && dist < 0.21) ||
            (dist > 0.36 && dist < 0.40 && ring < 0.12);

          // Corner clusters + center reticle
          const isCornerCluster =
            (c < 8 && r < 9) ||
            (c > cols - 9 && r < 8) ||
            (c > cols - 9 && r > rows - 10);

          if (!isBorderHighlight && !isCornerCluster && (c + r) % 7 !== 0) {
            continue;
          }

          const seed = (c * 31 + r * 17 + Math.floor(t * (isBorderHighlight ? 4 : 1))) >>> 0;
          const ch = CHARS[seed % CHARS.length] ?? "0";

          if (isBorderHighlight) {
            const alpha = Math.max(0.08, 0.55 - dist * 0.45);
            ctx.fillStyle = `rgba(31, 209, 249, ${alpha.toFixed(2)})`;
          } else if (isCornerCluster) {
            const fade = ((c * 13 + r * 7 + Math.floor(t * 2)) % 10) / 10;
            ctx.fillStyle = `rgba(180, 198, 255, ${(0.08 + fade * 0.24).toFixed(2)})`;
          } else {
            ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
          }

          ctx.fillText(ch, c * cellW + cellW / 2, r * cellH + cellH / 2);
        }
      }
    };

    resize();
    drawFrame(0);

    if (reduced) {
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 },
          )
        : null;
    observer?.observe(canvas);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView || document.hidden) return;
      if (now - lastDraw < 34) return; // ~30 fps cap
      lastDraw = now;
      phase += 0.035;
      drawFrame(phase);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer?.disconnect();
    };
  }, [reduced]);

  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        maskImage:
          "radial-gradient(90% 85% at 50% 42%, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.35) 100%)",
      }}
    >
      <Box
        component="canvas"
        ref={canvasRef}
        sx={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </Box>
  );
}
