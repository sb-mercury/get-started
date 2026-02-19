/**
 * ShimmerIconButton
 * -----------------
 * A clickable icon-button with an animated organic "liquid mesh gradient"
 * background rendered via a WebGL2 fragment shader.
 *
 * Includes a dev control panel (toggle with the gear icon or press Shift+D)
 * that exposes every tunable shader parameter as a slider.
 */

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./ShimmerIconButton.css";

/* ============================================================
   Types
   ============================================================ */

/** All tunable shader / behaviour parameters with their defaults. */
interface ShimmerParams {
  /** Canvas display size in px (default 24) */
  size: number;
  /** Base drift speed (default 0.12) */
  speedIdle: number;
  /** Speed when cursor is nearby (default 0.28) */
  speedNear: number;
  /** Speed when directly hovered (default 0.50) */
  speedHover: number;
  /** Mouse push strength at proximity range (default 0.25) */
  pushNear: number;
  /** Mouse push strength when hovered (default 0.60) */
  pushHover: number;
  /** Noise frequency / scale (default 2.5) */
  noiseScale: number;
  /** Domain warp intensity multiplier (default 4.0) */
  warpIntensity: number;
  /** Saturation at idle (default 0.55) */
  satIdle: number;
  /** Saturation at proximity (default 0.78) */
  satNear: number;
  /** Saturation at hover (default 1.0) */
  satHover: number;
  /** Brightness boost on hover (default 0.04) */
  brightness: number;
  /** Proximity detection radius in px (default 200) */
  proximityRadius: number;
  /** Lerp smoothing rate (default 12) */
  lerpRate: number;
}

const DEFAULT_PARAMS: ShimmerParams = {
  size: 24,
  speedIdle: 0.12,
  speedNear: 0.28,
  speedHover: 0.50,
  pushNear: 0.25,
  pushHover: 0.60,
  noiseScale: 2.5,
  warpIntensity: 4.0,
  satIdle: 0.55,
  satNear: 0.78,
  satHover: 1.0,
  brightness: 0.04,
  proximityRadius: 200,
  lerpRate: 12,
};

/* ============================================================
   Small helper hooks
   ============================================================ */

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/* ============================================================
   WebGL helpers
   ============================================================ */

function hexToGLRgb(hex: string): [number, number, number] | null {
  hex = hex.trim().replace("#", "");
  if (hex.length === 3)
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return null;
  const n = parseInt(hex, 16);
  return [(n >> 16) / 255, ((n >> 8) & 0xff) / 255, (n & 0xff) / 255];
}

function readCssColorAsGLRgb(
  el: HTMLElement,
  prop: string
): [number, number, number] {
  const raw = getComputedStyle(el).getPropertyValue(prop).trim();
  const direct = hexToGLRgb(raw);
  if (direct) return direct;
  const varMatch = raw.match(/var\(\s*(--[^),\s]+)/);
  if (varMatch) {
    const rootVal = getComputedStyle(document.documentElement)
      .getPropertyValue(varMatch[1])
      .trim();
    const resolved = hexToGLRgb(rootVal);
    if (resolved) return resolved;
  }
  return [0.32, 0.4, 0.92];
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  src: string
): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error("Shader compile error:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createGLProgram(
  gl: WebGL2RenderingContext,
  vert: string,
  frag: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vert);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error("Program link error:", gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  gl.detachShader(prog, vs);
  gl.detachShader(prog, fs);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return prog;
}

/* ============================================================
   GLSL sources
   ============================================================ */

const VERT_SRC = `#version 300 es
void main() {
  float x = -1.0 + float((gl_VertexID & 1) << 2);
  float y = -1.0 + float((gl_VertexID & 2) << 1);
  gl_Position = vec4(x, y, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform float u_time;
uniform vec2  u_resolution;
uniform vec2  u_mouse;
uniform float u_proximity;
uniform float u_hover;
uniform vec3  u_color1;
uniform vec3  u_color2;
uniform vec3  u_color3;
uniform vec3  u_color4;

// Tunable parameters (driven by sliders)
uniform float u_speed_idle;
uniform float u_speed_near;
uniform float u_speed_hover;
uniform float u_push_near;
uniform float u_push_hover;
uniform float u_noise_scale;
uniform float u_warp_intensity;
uniform float u_sat_idle;
uniform float u_sat_near;
uniform float u_sat_hover;
uniform float u_brightness;

out vec4 fragColor;

vec3 mod289(vec3 x) { return x - floor(x / 289.0) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x / 289.0) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                            + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
                           dot(x12.zw,x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
  vec3 h  = abs(x_) - 0.5;
  vec3 ox = floor(x_ + 0.5);
  vec3 a0 = x_ - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x   + h.x  * x0.y;
  g.yz = a0.yz * x12.xz  + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * snoise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;

  float speed = mix(u_speed_idle, u_speed_near, u_proximity);
  speed = mix(speed, u_speed_hover, u_hover);
  float t = u_time * speed;

  float pushStrength = mix(0.0, u_push_near, u_proximity);
  pushStrength = mix(pushStrength, u_push_hover, u_hover);
  vec2 mousePush = u_mouse * pushStrength;

  vec2 warpedUV = uv + mousePush * 0.3;

  vec2 q = vec2(
    fbm(warpedUV * u_noise_scale + vec2(0.0, 0.0) + t * 0.40),
    fbm(warpedUV * u_noise_scale + vec2(5.2, 1.3) + t * 0.35)
  );

  vec2 r = vec2(
    fbm(warpedUV + u_warp_intensity * q + vec2(1.7, 9.2) + t * 0.15 + mousePush * 0.15),
    fbm(warpedUV + u_warp_intensity * q + vec2(8.3, 2.8) + t * 0.20 + mousePush * 0.10)
  );

  float f = fbm(warpedUV + u_warp_intensity * r);

  vec3 col = mix(u_color1, u_color2, smoothstep(-0.4, 0.6, f));
  col = mix(col, u_color3, smoothstep(0.0, 1.2, length(q)));
  col = mix(col, u_color4, smoothstep(-0.2, 1.0, r.x));

  float sat = mix(u_sat_idle, u_sat_near, u_proximity);
  sat = mix(sat, u_sat_hover, u_hover);
  vec3 lum = vec3(dot(col, vec3(0.299, 0.587, 0.114)));
  col = mix(lum, col, sat);

  col += (u_proximity * 0.02 + u_hover * u_brightness);

  fragColor = vec4(col, 1.0);
}
`;

/* ============================================================
   Control Panel
   ============================================================ */

interface SliderDef {
  key: keyof ShimmerParams;
  label: string;
  min: number;
  max: number;
  step: number;
}

const SLIDER_DEFS: SliderDef[] = [
  { key: "size",            label: "Preview Size (px)",   min: 24,   max: 300,  step: 1 },
  { key: "speedIdle",       label: "Speed (idle)",        min: 0,    max: 1,    step: 0.01 },
  { key: "speedNear",       label: "Speed (near)",        min: 0,    max: 1,    step: 0.01 },
  { key: "speedHover",      label: "Speed (hover)",       min: 0,    max: 2,    step: 0.01 },
  { key: "pushNear",        label: "Mouse Push (near)",   min: 0,    max: 2,    step: 0.01 },
  { key: "pushHover",       label: "Mouse Push (hover)",  min: 0,    max: 3,    step: 0.01 },
  { key: "noiseScale",      label: "Noise Scale",         min: 0.5,  max: 8,    step: 0.1 },
  { key: "warpIntensity",   label: "Warp Intensity",      min: 0,    max: 10,   step: 0.1 },
  { key: "satIdle",         label: "Saturation (idle)",   min: 0,    max: 1,    step: 0.01 },
  { key: "satNear",         label: "Saturation (near)",   min: 0,    max: 1,    step: 0.01 },
  { key: "satHover",        label: "Saturation (hover)",  min: 0,    max: 1,    step: 0.01 },
  { key: "brightness",      label: "Brightness Boost",    min: 0,    max: 0.3,  step: 0.005 },
  { key: "proximityRadius", label: "Proximity Radius (px)", min: 50, max: 600, step: 10 },
  { key: "lerpRate",        label: "Lerp Smoothing",      min: 2,    max: 30,   step: 1 },
];

interface ControlPanelProps {
  params: ShimmerParams;
  onChange: (key: keyof ShimmerParams, value: number) => void;
  onReset: () => void;
  onClose: () => void;
}

function ShimmerControlPanel({ params, onChange, onReset, onClose }: ControlPanelProps) {
  return createPortal(
    <div className="shimmer-cp" role="region" aria-label="Shader controls">
      <div className="shimmer-cp__header">
        <span className="shimmer-cp__title text-label-demi">Shader Controls</span>
        <div className="shimmer-cp__header-actions">
          <button
            className="shimmer-cp__reset text-tiny"
            onClick={onReset}
            type="button"
          >
            Reset
          </button>
          <button
            className="shimmer-cp__close"
            onClick={onClose}
            aria-label="Close controls"
            type="button"
          >
            x
          </button>
        </div>
      </div>
      <div className="shimmer-cp__body">
        {SLIDER_DEFS.map((s) => (
          <label key={s.key} className="shimmer-cp__row">
            <span className="shimmer-cp__label text-tiny">
              {s.label}
            </span>
            <div className="shimmer-cp__slider-row">
              <input
                type="range"
                className="shimmer-cp__slider"
                min={s.min}
                max={s.max}
                step={s.step}
                value={params[s.key]}
                onChange={(e) => onChange(s.key, parseFloat(e.target.value))}
              />
              <span className="shimmer-cp__value text-micro">
                {typeof params[s.key] === "number"
                  ? params[s.key] % 1 === 0
                    ? params[s.key]
                    : params[s.key].toFixed(2)
                  : params[s.key]}
              </span>
            </div>
          </label>
        ))}
      </div>
    </div>,
    document.body
  );
}

/* ============================================================
   Modal
   ============================================================ */

interface ShimmerModalProps {
  open: boolean;
  onClose: () => void;
  children?: ReactNode;
}

function ShimmerModal({ open, onClose, children }: ShimmerModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => panelRef.current?.focus());
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="shimmer-modal-backdrop"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        ref={panelRef}
        className="shimmer-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shimmer details"
        tabIndex={-1}
      >
        <button className="shimmer-modal-close" onClick={onClose} aria-label="Close" type="button">
          x
        </button>
        {children ?? (
          <>
            <h2 className="shimmer-modal-title text-title-secondary">Magic Gradient</h2>
            <p className="shimmer-modal-body text-body">
              This organic liquid-mesh gradient is rendered in real time with a
              WebGL fragment shader using domain-warped simplex noise.
            </p>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

/* ============================================================
   Main component
   ============================================================ */

export function ShimmerIconButton() {
  const containerRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [modalOpen, setModalOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [params, setParams] = useState<ShimmerParams>({ ...DEFAULT_PARAMS });

  // Mutable ref so the RAF loop always reads the latest slider values
  // without re-running the useEffect.
  const paramsRef = useRef<ShimmerParams>(params);
  paramsRef.current = params;

  const closeModal = useCallback(() => setModalOpen(false), []);

  const handleParamChange = useCallback((key: keyof ShimmerParams, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setParams({ ...DEFAULT_PARAMS });
  }, []);

  // Keyboard shortcut: Shift+D toggles control panel
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === "D") {
        e.preventDefault();
        setPanelOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* ---------- WebGL lifecycle ---------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) { setWebglFailed(true); return; }

    const program = createGLProgram(gl, VERT_SRC, FRAG_SRC);
    if (!program) { setWebglFailed(true); return; }
    gl.useProgram(program);

    // --- Uniform locations ---
    const loc = {
      time:           gl.getUniformLocation(program, "u_time"),
      resolution:     gl.getUniformLocation(program, "u_resolution"),
      mouse:          gl.getUniformLocation(program, "u_mouse"),
      proximity:      gl.getUniformLocation(program, "u_proximity"),
      hover:          gl.getUniformLocation(program, "u_hover"),
      color1:         gl.getUniformLocation(program, "u_color1"),
      color2:         gl.getUniformLocation(program, "u_color2"),
      color3:         gl.getUniformLocation(program, "u_color3"),
      color4:         gl.getUniformLocation(program, "u_color4"),
      speedIdle:      gl.getUniformLocation(program, "u_speed_idle"),
      speedNear:      gl.getUniformLocation(program, "u_speed_near"),
      speedHover:     gl.getUniformLocation(program, "u_speed_hover"),
      pushNear:       gl.getUniformLocation(program, "u_push_near"),
      pushHover:      gl.getUniformLocation(program, "u_push_hover"),
      noiseScale:     gl.getUniformLocation(program, "u_noise_scale"),
      warpIntensity:  gl.getUniformLocation(program, "u_warp_intensity"),
      satIdle:        gl.getUniformLocation(program, "u_sat_idle"),
      satNear:        gl.getUniformLocation(program, "u_sat_near"),
      satHover:       gl.getUniformLocation(program, "u_sat_hover"),
      brightness:     gl.getUniformLocation(program, "u_brightness"),
    };

    // --- Read design-token colours ---
    const c1 = readCssColorAsGLRgb(container, "--shimmer-color-1");
    const c2 = readCssColorAsGLRgb(container, "--shimmer-color-2");
    const c3 = readCssColorAsGLRgb(container, "--shimmer-color-3");
    const c4 = readCssColorAsGLRgb(container, "--shimmer-color-4");
    gl.uniform3f(loc.color1, c1[0], c1[1], c1[2]);
    gl.uniform3f(loc.color2, c2[0], c2[1], c2[2]);
    gl.uniform3f(loc.color3, c3[0], c3[1], c3[2]);
    gl.uniform3f(loc.color4, c4[0], c4[1], c4[2]);

    // --- Sizing ---
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = container!.getBoundingClientRect();
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas!.width !== w || canvas!.height !== h) {
        canvas!.width = w;
        canvas!.height = h;
        gl!.viewport(0, 0, w, h);
        gl!.uniform2f(loc.resolution, w, h);
      }
    }
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // --- Animation state ---
    let targetHover = 0;
    let currentHover = 0;
    let targetMouseDirX = 0;
    let targetMouseDirY = 0;
    let currentMouseDirX = 0;
    let currentMouseDirY = 0;
    let targetProximity = 0;
    let currentProximity = 0;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now() / 1000;
    const startTime = lastTime;

    const onPointerEnter = () => { targetHover = 1; };
    const onPointerLeave = () => { targetHover = 0; };
    container.addEventListener("pointerenter", onPointerEnter);
    container.addEventListener("pointerleave", onPointerLeave);

    const onDocumentPointerMove = (e: PointerEvent) => {
      const p = paramsRef.current;
      const rect = container!.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let prox = Math.max(0, 1 - dist / p.proximityRadius);
      prox = prox * prox * (3 - 2 * prox);
      targetProximity = prox;

      const maxDist = Math.max(dist, 1);
      const clampDist = Math.min(maxDist, p.proximityRadius);
      targetMouseDirX = Math.max(-1, Math.min(1, dx / clampDist));
      targetMouseDirY = Math.max(-1, Math.min(1, -dy / clampDist));
    };
    document.addEventListener("pointermove", onDocumentPointerMove);

    const io = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0 }
    );
    io.observe(container);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    // --- Upload tunable params each frame from the ref ---
    function uploadParams() {
      const p = paramsRef.current;
      gl!.uniform1f(loc.speedIdle, p.speedIdle);
      gl!.uniform1f(loc.speedNear, p.speedNear);
      gl!.uniform1f(loc.speedHover, p.speedHover);
      gl!.uniform1f(loc.pushNear, p.pushNear);
      gl!.uniform1f(loc.pushHover, p.pushHover);
      gl!.uniform1f(loc.noiseScale, p.noiseScale);
      gl!.uniform1f(loc.warpIntensity, p.warpIntensity);
      gl!.uniform1f(loc.satIdle, p.satIdle);
      gl!.uniform1f(loc.satNear, p.satNear);
      gl!.uniform1f(loc.satHover, p.satHover);
      gl!.uniform1f(loc.brightness, p.brightness);
    }

    function frame() {
      const now = performance.now() / 1000;
      const dt = Math.min(now - lastTime, 0.1);
      lastTime = now;

      const lerpRate = paramsRef.current.lerpRate;
      const f = 1 - Math.exp(-lerpRate * dt);
      currentHover += (targetHover - currentHover) * f;
      currentProximity += (targetProximity - currentProximity) * f;
      currentMouseDirX += (targetMouseDirX - currentMouseDirX) * f;
      currentMouseDirY += (targetMouseDirY - currentMouseDirY) * f;

      if (isVisible) {
        resize();
        uploadParams();

        gl!.uniform1f(loc.time, now - startTime);
        gl!.uniform1f(loc.hover, currentHover);
        gl!.uniform1f(loc.proximity, currentProximity);
        gl!.uniform2f(loc.mouse, currentMouseDirX, currentMouseDirY);
        gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      }

      rafId = requestAnimationFrame(frame);
    }

    if (reducedMotion) {
      uploadParams();
      gl.uniform1f(loc.time, 0);
      gl.uniform1f(loc.hover, 0);
      gl.uniform1f(loc.proximity, 0);
      gl.uniform2f(loc.mouse, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      rafId = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("pointermove", onDocumentPointerMove);
      ro.disconnect();
      io.disconnect();
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [reducedMotion]);

  // Dynamic size from slider
  const displaySize = params.size;

  return (
    <>
      <button
        ref={containerRef}
        type="button"
        className={`shimmer-icon-button${webglFailed ? " shimmer-icon-button--fallback" : ""}`}
        style={{
          width: `${displaySize}px`,
          height: `${displaySize}px`,
          borderRadius: displaySize > 48 ? "var(--radius-lg)" : "var(--radius-md)",
        }}
        onClick={() => setModalOpen(true)}
        aria-label="Open shimmer details"
      >
        {!webglFailed && (
          <canvas
            ref={canvasRef}
            className="shimmer-icon-button__canvas"
            aria-hidden="true"
          />
        )}
      </button>

      {/* Gear toggle for control panel */}
      <button
        type="button"
        className="shimmer-cp-toggle"
        onClick={() => setPanelOpen((v) => !v)}
        aria-label="Toggle shader controls"
        title="Toggle shader controls (Shift+D)"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M7 4.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM5.5 7a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z"
            fill="currentColor"
          />
          <path
            d="M6.1 1h1.8l.3 1.5.8.3 1.3-.8 1.3 1.3-.8 1.3.3.8L12.6 6v1.8l-1.5.3-.3.8.8 1.3-1.3 1.3-1.3-.8-.8.3L7.9 13H6.1l-.3-1.5-.8-.3-1.3.8-1.3-1.3.8-1.3-.3-.8L1.4 8V6.1l1.5-.3.3-.8-.8-1.3L3.7 2.4l1.3.8.8-.3L6.1 1z"
            stroke="currentColor"
            strokeWidth="0.8"
            fill="none"
          />
        </svg>
      </button>

      {panelOpen && (
        <ShimmerControlPanel
          params={params}
          onChange={handleParamChange}
          onReset={handleReset}
          onClose={() => setPanelOpen(false)}
        />
      )}

      <ShimmerModal open={modalOpen} onClose={closeModal} />
    </>
  );
}

export default ShimmerIconButton;
