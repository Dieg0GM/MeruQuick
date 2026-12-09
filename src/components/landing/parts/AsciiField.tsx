"use client";

import { Box } from "@mui/material";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const CHARS = "アイウエオカキクケコサシスセソメルクイック01[]+-:.";

/**
 * Glowing katakana + ASCII receding tunnel canvas matching Rollway's
 * hero atmosphere. Throttled to ~30fps, pauses off-screen via
 * IntersectionObserver, and renders a crisp static frame under
 * `prefers-reduced-motion`.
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
      const w = canvas.clientWidth || 1440;
      const h = canvas.clientHeight || 840;
      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric cyan/indigo radial glow behind the portal
      const portalX = w < 900 ? w * 0.5 : w * 0.44;
      const portalY = h * 0.36;
      const grad = ctx.createRadialGradient(portalX, portalY, 12, portalX, portalY, w * 0.36);
      grad.addColorStop(0, "rgba(31, 209, 249, 0.16)");
      grad.addColorStop(0.45, "rgba(68, 96, 224, 0.08)");
      grad.addColorStop(1, "rgba(6, 10, 20, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const cellW = w < 640 ? 18 : 19;
      const cellH = w < 640 ? 20 : 21;
      const cols = Math.ceil(w / cellW);
      const rows = Math.ceil(h / cellH);
      const cx = Math.floor(portalX / cellW);
      const cy = Math.floor(portalY / cellH);

      ctx.font = "500 12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const dx = Math.abs(c - cx) / Math.max(6, cols * 0.22);
          const dy = Math.abs(r - cy) / Math.max(5, rows * 0.28);
          const boxDist = Math.max(dx, dy);

          // Glowing concentric rectangular portal rings
          const innerRing = Math.abs(boxDist - 0.56) < 0.065;
          const midRing = Math.abs(boxDist - 0.92) < 0.055;
          const outerPulse = Math.abs(((boxDist * 2.2 - t * 0.32) % 1) - 0.5) < 0.075 && boxDist > 0.35 && boxDist < 1.3;

          // Dense blue-violet corner clusters (Rollway motif)
          const topLeftCluster = c < 11 && r < 10;
          const topRightCluster = c > cols - 12 && r < 9;
          const midRightCluster = c > cols - 10 && r > Math.floor(rows * 0.38) && r < Math.floor(rows * 0.65);

          if (!innerRing && !midRing && !outerPulse && !topLeftCluster && !topRightCluster && !midRightCluster && (c + r) % 6 !== 0) {
            continue;
          }

          const seed = (c * 37 + r * 19 + Math.floor(t * (innerRing || midRing ? 5 : 1.5))) >>> 0;
          const ch = CHARS[seed % CHARS.length] ?? "0";

          if (innerRing) {
            ctx.fillStyle = "rgba(31, 209, 249, 0.72)";
          } else if (midRing || outerPulse) {
            ctx.fillStyle = "rgba(31, 209, 249, 0.28)";
          } else if (topLeftCluster || topRightCluster || midRightCluster) {
            const distCorner = Math.min(c, cols - 1 - c) + r * 0.6;
            const alpha = Math.max(0.08, 0.42 - distCorner * 0.024);
            ctx.fillStyle = `rgba(148, 170, 255, ${alpha.toFixed(2)})`;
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
      if (now - lastDraw < 34) return;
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
