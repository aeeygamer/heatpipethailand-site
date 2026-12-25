'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  lane: 'vapor' | 'liquid-top' | 'liquid-bottom';
  size: number;
  alpha: number;
}

export function HeatPipeHeroVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: Particle[] = [];

    function initParticles() {
      particles.length = 0;
      const count = width < 640 ? 34 : 68;
      for (let i = 0; i < count; i++) {
        const roll = i % 5;
        const lane: Particle['lane'] = roll < 3 ? 'vapor' : roll === 3 ? 'liquid-top' : 'liquid-bottom';
        const isVapor = lane === 'vapor';
        particles.push({
          x: Math.random(),
          y: isVapor
            ? 0.36 + Math.random() * 0.28
            : lane === 'liquid-top'
            ? 0.24 + Math.random() * 0.08
            : 0.68 + Math.random() * 0.08,
          vx: isVapor ? 0.0014 + Math.random() * 0.0014 : -(0.0007 + Math.random() * 0.0007),
          vy: (Math.random() - 0.5) * 0.00025,
          lane,
          size: isVapor ? 2.2 + Math.random() * 2.2 : 1.6 + Math.random() * 1.4,
          alpha: isVapor ? 0.45 + Math.random() * 0.4 : 0.35 + Math.random() * 0.35,
        });
      }
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    }

    function colorAt(t: number, alpha: number) {
      // 0 = hot evaporator (coral/amber) -> 0.5 = adiabatic indigo -> 1 = cool condenser cyan
      const clamped = Math.max(0, Math.min(1, t));
      let r: number;
      let g: number;
      let b: number;
      if (clamped < 0.5) {
        const k = clamped * 2;
        r = Math.round(239 + (79 - 239) * k);
        g = Math.round(92 + (70 - 92) * k);
        b = Math.round(38 + (229 - 38) * k);
      } else {
        const k = (clamped - 0.5) * 2;
        r = Math.round(79 + (2 - 79) * k);
        g = Math.round(70 + (132 - 70) * k);
        b = Math.round(229 + (199 - 229) * k);
      }
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function drawFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Soft ambient thermal glow left (evaporator) & right (condenser)
      const px = pointerRef.current.active ? (pointerRef.current.x - 0.5) * 32 : 0;
      const py = pointerRef.current.active ? (pointerRef.current.y - 0.5) * 20 : 0;

      const hotGrad = ctx.createRadialGradient(width * 0.14 + px, height * 0.52 + py, 10, width * 0.14, height * 0.52, width * 0.42);
      hotGrad.addColorStop(0, 'rgba(249, 115, 22, 0.16)');
      hotGrad.addColorStop(0.55, 'rgba(239, 68, 68, 0.06)');
      hotGrad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.fillStyle = hotGrad;
      ctx.fillRect(0, 0, width, height);

      const coolGrad = ctx.createRadialGradient(width * 0.86 - px, height * 0.48 - py, 10, width * 0.86, height * 0.48, width * 0.44);
      coolGrad.addColorStop(0, 'rgba(2, 132, 199, 0.16)');
      coolGrad.addColorStop(0.55, 'rgba(79, 70, 229, 0.07)');
      coolGrad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.fillStyle = coolGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle schematic streamlines
      const padX = width * 0.06;
      const pipeW = width * 0.88;
      const pipeTop = height * 0.22;
      const pipeH = height * 0.56;
      const midY = pipeTop + pipeH * 0.5;

      const lineGrad = ctx.createLinearGradient(padX, 0, padX + pipeW, 0);
      lineGrad.addColorStop(0, 'rgba(239, 68, 68, 0.24)');
      lineGrad.addColorStop(0.45, 'rgba(79, 70, 229, 0.18)');
      lineGrad.addColorStop(1, 'rgba(2, 132, 199, 0.26)');

      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(padX, pipeTop, pipeW, pipeH, Math.min(48, pipeH * 0.35));
      ctx.stroke();

      // Inner wick tracks
      ctx.setLineDash([6, 8]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.beginPath();
      ctx.moveTo(padX + 28, pipeTop + pipeH * 0.22);
      ctx.lineTo(padX + pipeW - 28, pipeTop + pipeH * 0.22);
      ctx.moveTo(padX + 28, pipeTop + pipeH * 0.78);
      ctx.lineTo(padX + pipeW - 28, pipeTop + pipeH * 0.78);
      ctx.stroke();
      ctx.setLineDash([]);

      // Animated particles
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.lane === 'vapor') {
            if (p.x > 1) p.x = 0;
            if (p.y < 0.35 || p.y > 0.65) p.vy *= -1;
          } else {
            if (p.x < 0) p.x = 1;
            const minY = p.lane === 'liquid-top' ? 0.24 : 0.68;
            const maxY = p.lane === 'liquid-top' ? 0.32 : 0.76;
            if (p.y < minY || p.y > maxY) p.vy *= -1;
          }
        }

        const sx = padX + 20 + p.x * (pipeW - 40);
        const sy = pipeTop + (p.y - 0.2) * (pipeH / 0.6);

        // Subtle pointer deflection on desktop
        let dx = 0;
        let dy = 0;
        if (pointerRef.current.active && !reducedMotion) {
          const mx = pointerRef.current.x * width;
          const my = pointerRef.current.y * height;
          const dist = Math.hypot(sx - mx, sy - my);
          if (dist < 140 && dist > 1) {
            const force = (1 - dist / 140) * 10;
            dx = ((sx - mx) / dist) * force;
            dy = ((sy - my) / dist) * force;
          }
        }

        const fx = sx + dx;
        const fy = sy + dy;

        ctx.beginPath();
        ctx.fillStyle = colorAt(p.x, p.alpha);
        ctx.arc(fx, fy, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Short velocity trail
        ctx.beginPath();
        ctx.strokeStyle = colorAt(p.x, p.alpha * 0.45);
        ctx.lineWidth = p.size * 0.7;
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx - p.vx * 6200, fy);
        ctx.stroke();
      }

      // Subtle center thermal axis line
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 0.75;
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.moveTo(padX + 24, midY);
      ctx.lineTo(padX + pipeW - 24, midY);
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) {
        pointerRef.current.active = false;
        return;
      }
      pointerRef.current = {
        x: (e.clientX - rect.left) / Math.max(1, rect.width),
        y: (e.clientY - rect.top) / Math.max(1, rect.height),
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    resize();
    drawFrame();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full opacity-95" />
    </div>
  );
}
