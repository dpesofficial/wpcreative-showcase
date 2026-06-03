"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// WPC brand colours in logo order: orange slash → green rect → yellow slash → blue circle
const WAVES = [
  { color: "#F7991C", opacity: 0.22, amplitude: 42, frequency: 0.0028, offset: 0,   speed: 0.011, yRatio: 0.54 },
  { color: "#51B048", opacity: 0.17, amplitude: 36, frequency: 0.0022, offset: 2.6, speed: 0.007, yRatio: 0.60 },
  { color: "#FDDB00", opacity: 0.14, amplitude: 24, frequency: 0.0038, offset: 1.0, speed: 0.014, yRatio: 0.50 },
  { color: "#1AA8F5", opacity: 0.20, amplitude: 48, frequency: 0.0019, offset: 3.3, speed: 0.006, yRatio: 0.66 },
  { color: "#F7991C", opacity: 0.08, amplitude: 58, frequency: 0.0014, offset: 1.8, speed: 0.004, yRatio: 0.72 },
];

const LOGO_SHAPES = ["slash-orange", "rect-green", "slash-yellow", "circle-blue"] as const;
type ShapeType = typeof LOGO_SHAPES[number];

interface Particle {
  shape: ShapeType;
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  bobPhase: number;
  bobAmp: number;
}

export function GlowyWavesHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const tRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctxOrNull = canvas.getContext("2d");
    if (!ctxOrNull) return;
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const ctx = ctxOrNull as CanvasRenderingContext2D;

    let W = 0;
    let H = 0;

    function resize() {
      if (!canvas) return;
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      ctx!.scale(devicePixelRatio, devicePixelRatio);
    }

    function spawnParticle(spreadY?: number): Particle {
      const shape = LOGO_SHAPES[Math.floor(Math.random() * LOGO_SHAPES.length)];
      const speed = 0.35 + Math.random() * 0.45;
      const angle = Math.random() * Math.PI * 2;
      return {
        shape,
        x: 40 + Math.random() * (W - 80),
        y: spreadY !== undefined ? spreadY : H + 20,
        size: 10 + Math.random() * 11,
        opacity: 0.22 + Math.random() * 0.18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.012,
        bobPhase: Math.random() * Math.PI * 2,
        bobAmp: 0.18 + Math.random() * 0.22,
      };
    }

    function initParticles() {
      particlesRef.current = Array.from({ length: 20 }, (_, i) =>
        spawnParticle((i / 20) * H)
      );
    }

    function updateParticles() {
      const PAD = 30;
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy + Math.sin(tRef.current * 0.02 + p.bobPhase) * p.bobAmp * 0.04;
        p.rotation += p.rotSpeed;
        if (p.x < PAD)     { p.x = PAD;     p.vx =  Math.abs(p.vx); }
        if (p.x > W - PAD) { p.x = W - PAD; p.vx = -Math.abs(p.vx); }
        if (p.y < PAD)     { p.y = PAD;      p.vy =  Math.abs(p.vy); }
        if (p.y > H - PAD) { p.y = H - PAD; p.vy = -Math.abs(p.vy); }
      });
    }

    function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      const s = p.size;

      if (p.shape === "slash-orange") {
        ctx.strokeStyle = "#F7991C";
        ctx.lineWidth = s * 0.22;
        ctx.lineCap = "round";
        ctx.shadowColor = "#F7991C";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(-s * 0.4, s * 0.5);
        ctx.lineTo(s * 0.4, -s * 0.5);
        ctx.stroke();
      } else if (p.shape === "rect-green") {
        const rw = s * 0.9;
        const rh = s * 0.55;
        ctx.fillStyle = "#51B048";
        ctx.shadowColor = "#51B048";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.rect(-rw / 2, -rh / 2, rw, rh);
        ctx.fill();
      } else if (p.shape === "slash-yellow") {
        ctx.strokeStyle = "#FDDB00";
        ctx.lineWidth = s * 0.16;
        ctx.lineCap = "round";
        ctx.shadowColor = "#FDDB00";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(-s * 0.35, s * 0.45);
        ctx.lineTo(s * 0.35, -s * 0.45);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "#1AA8F5";
        ctx.lineWidth = s * 0.15;
        ctx.shadowColor = "#1AA8F5";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawWave(
      ctx: CanvasRenderingContext2D,
      wave: (typeof WAVES)[number],
      t: number,
      mx: number,
      my: number
    ) {
      const baseY = H * wave.yRatio;
      const MOUSE_RADIUS = 280;

      ctx.save();
      ctx.shadowColor = wave.color;
      ctx.shadowBlur = 28;

      const grad = ctx.createLinearGradient(0, baseY - wave.amplitude - 20, 0, H);
      grad.addColorStop(0, wave.color + Math.round(wave.opacity * 255).toString(16).padStart(2, "0"));
      grad.addColorStop(1, wave.color + "00");
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(0, H);

      for (let x = 0; x <= W; x += 3) {
        const primary = Math.sin(x * wave.frequency + t * wave.speed + wave.offset) * wave.amplitude;
        const secondary = Math.sin(x * wave.frequency * 2.3 + t * wave.speed * 1.7 + wave.offset + 1) * wave.amplitude * 0.3;
        const dx = x - mx;
        const dy = baseY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const distortion = dist < MOUSE_RADIUS ? ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 20 : 0;
        const y = baseY + primary + secondary + distortion;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Edge line
      ctx.strokeStyle = wave.color + Math.round(Math.min(wave.opacity * 1.6, 1) * 255).toString(16).padStart(2, "0");
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 3) {
        const primary = Math.sin(x * wave.frequency + t * wave.speed + wave.offset) * wave.amplitude;
        const secondary = Math.sin(x * wave.frequency * 2.3 + t * wave.speed * 1.7 + wave.offset + 1) * wave.amplitude * 0.3;
        const dx = x - mx;
        const dy = baseY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const distortion = dist < MOUSE_RADIUS ? ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 20 : 0;
        const y = baseY + primary + secondary + distortion;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);

      // Subtle dark overlay gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "rgba(14,28,42,0.0)");
      bg.addColorStop(1, "rgba(14,28,42,0.4)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      updateParticles();
      particlesRef.current.forEach((p) => drawParticle(ctx, p));

      const t = tRef.current;
      WAVES.forEach((w) => drawWave(ctx, w, t, mouse.current.x, mouse.current.y));

      tRef.current++;
      rafRef.current = requestAnimationFrame(frame);
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleMouseLeave = () => { mouse.current = { x: -9999, y: -9999 }; };

    resize();
    initParticles();
    frame();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative min-h-[715px] flex items-center justify-center overflow-hidden bg-[#0E1C2A]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
        style={{ pointerEvents: "auto" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-[#F7991C] font-medium mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#51B048] animate-pulse inline-block" />
          Marketech Agency · Revenue-first web design
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          Websites That{" "}
          <span className="bg-gradient-to-r from-[#F7991C] via-[#FDDB00] to-[#51B048] bg-clip-text text-transparent">
            Work As Hard
          </span>{" "}
          As You Do
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-[#7A8FA6] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We combine strategy, design and technology to build digital experiences
          that convert visitors into customers and drive measurable revenue growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="px-8 py-4 rounded-xl bg-[#F7991C] text-[#0E1C2A] font-semibold text-base cursor-pointer shadow-[0_0_32px_rgba(247,153,28,0.35)] hover:shadow-[0_0_48px_rgba(247,153,28,0.5)] transition-shadow"
          >
            Start a Project
          </motion.a>
          <motion.a
            href="#work"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="px-8 py-4 rounded-xl border border-white/15 bg-white/5 text-white font-medium text-base cursor-pointer hover:bg-white/10 hover:border-white/25 transition-colors"
          >
            View Our Work
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 flex flex-wrap gap-8 justify-center text-center"
        >
          {[
            { value: "500+", label: "Websites Delivered" },
            { value: "$2.4M+", label: "Revenue Generated" },
            { value: "98%", label: "Client Retention" },
            { value: "12+", label: "Years Experience" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.08, duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <span className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                {stat.value}
              </span>
              <span className="text-xs text-[#7A8FA6] mt-0.5">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#7A8FA6]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-[#F7991C]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
