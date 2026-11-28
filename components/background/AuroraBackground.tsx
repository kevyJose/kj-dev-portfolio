"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { auroraPalettes, fragmentShader, vertexShader, type AuroraPalette } from "./aurora-shader";

/** Time in seconds used for the single still frame when motion is reduced. */
const STILL_FRAME_TIME = 14;
/** Overall animation speed. Lower is calmer. */
const SPEED = 0.55;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("[aurora] shader compile failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const vs = compile(gl, gl.VERTEX_SHADER, vertexShader);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("[aurora] program link failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * Animated aurora drawn with a hand-written WebGL shader.
 * Pauses when off screen or in a hidden tab, renders one still frame when the
 * visitor prefers reduced motion, and renders nothing if WebGL is unavailable
 * (the static gradient behind it stays visible).
 */
export function AuroraBackground({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const paletteRef = useRef<AuroraPalette>(auroraPalettes.dark);
  const redrawRef = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    paletteRef.current = auroraPalettes[resolvedTheme === "light" ? "light" : "dark"];
    redrawRef.current();
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const program = createProgram(gl);
    if (!program) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    // One triangle larger than the screen; cheaper than a two-triangle quad.
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);

    const uniforms = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      time: gl.getUniformLocation(program, "u_time"),
      colorA: gl.getUniformLocation(program, "u_colorA"),
      colorB: gl.getUniformLocation(program, "u_colorB"),
      colorC: gl.getUniformLocation(program, "u_colorC"),
      intensity: gl.getUniformLocation(program, "u_intensity"),
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallScreen = window.matchMedia("(max-width: 768px)");

    let frame = 0;
    let elapsed = STILL_FRAME_TIME;
    let lastTimestamp: number | null = null;
    let onScreen = true;
    let firstFrameDrawn = false;

    const draw = (time: number) => {
      const palette = paletteRef.current;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, time);
      gl.uniform3fv(uniforms.colorA, palette.colorA);
      gl.uniform3fv(uniforms.colorB, palette.colorB);
      gl.uniform3fv(uniforms.colorC, palette.colorC);
      gl.uniform1f(uniforms.intensity, palette.intensity);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!firstFrameDrawn) {
        firstFrameDrawn = true;
        setReady(true);
      }
    };

    const shouldAnimate = () => onScreen && !document.hidden && !reducedMotion.matches;

    const tick = (timestamp: number) => {
      if (lastTimestamp !== null) {
        // Cap the step so returning to the tab doesn't jump the animation.
        elapsed += Math.min((timestamp - lastTimestamp) / 1000, 0.1) * SPEED;
      }
      lastTimestamp = timestamp;
      draw(elapsed);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || !shouldAnimate()) return;
      lastTimestamp = null;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const update = () => {
      if (shouldAnimate()) start();
      else {
        stop();
        draw(reducedMotion.matches ? STILL_FRAME_TIME : elapsed);
      }
    };

    redrawRef.current = () => {
      if (!frame) draw(reducedMotion.matches ? STILL_FRAME_TIME : elapsed);
    };

    const resize = () => {
      const maxRatio = smallScreen.matches ? 1 : 1.5;
      const ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        if (!frame) draw(reducedMotion.matches ? STILL_FRAME_TIME : elapsed);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? true;
      update();
    });
    intersectionObserver.observe(canvas);

    document.addEventListener("visibilitychange", update);
    reducedMotion.addEventListener("change", update);
    smallScreen.addEventListener("change", resize);

    resize();
    update();

    return () => {
      stop();
      redrawRef.current = () => {};
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
      reducedMotion.removeEventListener("change", update);
      smallScreen.removeEventListener("change", resize);
      // Don't force-lose the context here: React can remount on the same
      // canvas (Strict Mode), and getContext would hand back the dead context.
      // The browser frees it when the canvas element is removed.
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 size-full transition-opacity duration-1000",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
