import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_IMAGES } from '../data/watches';
import { audioEngine } from '../utils/audio';

interface IntroSequenceProps {
  onComplete: () => void;
  isReplay?: boolean;
}

const TOTAL_DURATION_SEC = 10;

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_DURATION_SEC);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [phase, setPhase] = useState<'loader' | 'warrior' | 'editorial' | 'assembly'>('loader');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Disable body scrolling during intro
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    audioEngine.startAmbient();

    const startTime = Date.now();
    const durationMs = TOTAL_DURATION_SEC * 1000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, Math.floor((elapsed / durationMs) * 100));
      const remainingSec = Math.max(0, Math.ceil((durationMs - elapsed) / 1000));

      setLoadingPercent(progress);
      setSecondsLeft(remainingSec);

      // Phase transitions based on 10s timeline
      if (progress < 25) {
        setPhase('loader');
      } else if (progress >= 25 && progress < 55) {
        setPhase('warrior');
      } else if (progress >= 55 && progress < 80) {
        setPhase('editorial');
      } else {
        setPhase('assembly');
      }

      if (elapsed >= durationMs) {
        clearInterval(interval);
        document.body.style.overflow = 'auto';
        onComplete();
      }
    }, 100);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = 'auto';
    };
  }, [onComplete]);

  // 3D Canvas Engine: Rotating Chrome Spiked Ball + Smoke & Metallic Dust Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate 3D Spiked Sphere Geometry
    const numPoints = 28;
    const spikeLength = 65;
    const baseRadius = 45;
    const points: { x: number; y: number; z: number; isSpike: boolean }[] = [];

    // Sphere distribution with Fibonacci Spiral + conical spikes
    const phi = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numPoints; i++) {
      const theta = (2 * Math.PI * i) / phi;
      const z = 1 - (2 * (i + 0.5)) / numPoints;
      const radiusAtZ = Math.sqrt(1 - z * z);

      const nx = radiusAtZ * Math.cos(theta);
      const ny = radiusAtZ * Math.sin(theta);
      const nz = z;

      // Base sphere point
      points.push({
        x: nx * baseRadius,
        y: ny * baseRadius,
        z: nz * baseRadius,
        isSpike: false,
      });

      // Spike tip point extending along normal
      points.push({
        x: nx * (baseRadius + spikeLength),
        y: ny * (baseRadius + spikeLength),
        z: nz * (baseRadius + spikeLength),
        isSpike: true,
      });
    }

    // Metallic Floating Dust Particles
    const dustParticles = Array.from({ length: 180 }).map(() => ({
      x: (Math.random() - 0.5) * width,
      y: (Math.random() - 0.5) * height,
      z: Math.random() * 800 - 400,
      size: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      color: Math.random() > 0.4 ? '#E2E8F0' : '#64748B',
    }));

    let rotX = 0;
    let rotY = 0;
    let rotZ = 0;
    let animationId: number;

    const render = () => {
      animationId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // Center stage coordinates
      const cx = width / 2;
      const cy = height * 0.32; // Top/center position matching video

      // Update rotations
      rotX += 0.012;
      rotY += 0.018;
      rotZ += 0.005;

      // Draw metallic background glow in sharp steamy steel & gunmetal
      const bgGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 340);
      bgGrad.addColorStop(0, 'rgba(226, 232, 240, 0.18)'); // Crisp Silver
      bgGrad.addColorStop(0.35, 'rgba(148, 163, 184, 0.08)'); // Metallic Steel
      bgGrad.addColorStop(0.75, 'rgba(30, 35, 45, 0.04)'); // Steamy Gunmetal
      bgGrad.addColorStop(1, 'rgba(5, 6, 8, 0)'); // Obsidian Black
      ctx.fillStyle = bgGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 340, 0, Math.PI * 2);
      ctx.fill();

      // Project & Render 3D Spiked Ball
      const projected: { px: number; py: number; pz: number; isSpike: boolean }[] = [];

      points.forEach((p) => {
        // Rotation matrices
        // Y rotation
        let x1 = p.x * Math.cos(rotY) + p.z * Math.sin(rotY);
        let y1 = p.y;
        let z1 = -p.x * Math.sin(rotY) + p.z * Math.cos(rotY);

        // X rotation
        let x2 = x1;
        let y2 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = y1 * Math.sin(rotX) + z1 * Math.cos(rotX);

        // Perspective projection
        const fov = 400;
        const scale = fov / (fov + z2 + 300);

        projected.push({
          px: cx + x2 * scale,
          py: cy + y2 * scale,
          pz: z2,
          isSpike: p.isSpike,
        });
      });

      // Sort points by Z for depth rendering
      // Draw metallic spikes as conical sharp steel, chrome & silver specular rays
      for (let i = 0; i < projected.length; i += 2) {
        const base = projected[i];
        const tip = projected[i + 1];

        if (!base || !tip) continue;

        // Draw spike cone with sharp metallic steel and chrome gradient
        const spikeGrad = ctx.createLinearGradient(base.px, base.py, tip.px, tip.py);
        const depthAlpha = Math.max(0.2, Math.min(1, (base.pz + 200) / 400));

        spikeGrad.addColorStop(0, `rgba(30, 35, 45, ${depthAlpha})`); // Dark Gunmetal
        spikeGrad.addColorStop(0.35, `rgba(148, 163, 184, ${depthAlpha})`); // Steel Grey
        spikeGrad.addColorStop(0.75, `rgba(226, 232, 240, ${depthAlpha})`); // Crisp Silver
        spikeGrad.addColorStop(1, `rgba(255, 255, 255, ${depthAlpha * 0.95})`); // Chrome Specular

        ctx.strokeStyle = spikeGrad;
        ctx.lineWidth = Math.max(1.5, 4.8 * (400 / (400 + base.pz + 300)));
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(base.px, base.py);
        ctx.lineTo(tip.px, tip.py);
        ctx.stroke();

        // Tip specular silver starburst glint
        if (tip.pz > 0 && Math.sin(rotY * 3 + i) > 0.65) {
          ctx.save();
          ctx.fillStyle = '#FFFFFF'; // Pure Chrome Starburst
          ctx.shadowColor = '#E2E8F0';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(tip.px, tip.py, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Draw Central Core Sharp Steel & Chrome Sphere
      const coreGrad = ctx.createRadialGradient(cx - 10, cy - 10, 5, cx, cy, baseRadius);
      coreGrad.addColorStop(0, '#FFFFFF'); // Pure White Chrome Shine
      coreGrad.addColorStop(0.3, '#CBD5E1'); // Crisp Silver
      coreGrad.addColorStop(0.65, '#475569'); // Steamy Gunmetal
      coreGrad.addColorStop(1, '#0F1015'); // Dark Steel

      ctx.save();
      ctx.fillStyle = coreGrad;
      ctx.shadowBlur = 30;
      ctx.shadowColor = 'rgba(226, 232, 240, 0.4)'; // Crisp metallic silver glow
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Render Floating Silver & Steel Particles
      dustParticles.forEach((dp) => {
        dp.x += dp.vx;
        dp.y += dp.vy;

        if (dp.x < -width / 2) dp.x = width / 2;
        if (dp.x > width / 2) dp.x = -width / 2;
        if (dp.y < -height / 2) dp.y = height / 2;
        if (dp.y > height / 2) dp.y = -height / 2;

        const screenX = cx + dp.x;
        const screenY = cy + dp.y + 120;

        ctx.fillStyle = dp.color === '#E2E8F0' ? '#FFFFFF' : '#888888';
        ctx.globalAlpha = Math.max(0.2, Math.min(0.85, (dp.z + 400) / 800));
        ctx.beginPath();
        ctx.arc(screenX, screenY, dp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleSkip = () => {
    document.body.style.overflow = 'auto';
    audioEngine.playMetallicClick();
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      className="fixed inset-0 z-[100] bg-[#0A0B0E] text-[#E2E8F0] overflow-hidden select-none font-serif flex flex-col justify-between p-6 sm:p-10"
    >
      {/* 3D Spiked Metallic Sphere Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* TOP HEADER: 3DYCO x MONOCHROME SONS & MENU | PERCENTAGE */}
      <div className="relative z-20 flex items-center justify-between text-xs font-mono tracking-[0.3em] uppercase text-zinc-400 border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-6">
          <span className="font-extrabold tracking-[0.4em] text-sm bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-white to-slate-400">
            3DYCO &bull; MONOCHROME SONS
          </span>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded border border-zinc-700/60 text-[10px] bg-black/50 text-slate-300">
            MENU
          </span>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-bold font-mono text-sm tracking-widest text-slate-200">
            {loadingPercent < 10 ? `0${loadingPercent}` : loadingPercent}%
          </span>
          <button
            onClick={handleSkip}
            className="px-4 py-1.5 text-[11px] font-mono tracking-widest text-slate-200 hover:text-white border border-zinc-700 hover:border-white rounded-full bg-zinc-900/80 hover:bg-zinc-800 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            SKIP ({secondsLeft}S)
          </button>
        </div>
      </div>

      {/* CENTER STAGE: Dark Armored Warrior & Giant Editorial Vertical Text */}
      <div className="relative z-20 flex-1 flex flex-col justify-center items-center my-4 overflow-hidden">
        {/* Background Dark Armored Warrior / Armed Men Reveal */}
        <AnimatePresence>
          {phase !== 'loader' && (
            <motion.div
              key="warrior-layer"
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 0.85, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            >
              <img
                src={HERO_IMAGES.warrior}
                alt="Dark Armored Steel Guard & Warrior"
                referrerPolicy="no-referrer"
                className="h-[75vh] w-auto max-w-full object-cover filter contrast-125 brightness-90 saturate-80 drop-shadow-[0_0_60px_rgba(255,255,255,0.15)] rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-[#0A0B0E]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 3: Giant Vertical Editorial Menu & Assembly */}
        <AnimatePresence mode="wait">
          {phase === 'editorial' && (
            <motion.div
              key="editorial-menu"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative z-30 flex flex-col items-center sm:items-start space-y-3 sm:space-y-4 text-center sm:text-left max-w-2xl mt-12 bg-black/70 backdrop-blur-md p-6 rounded-2xl border border-zinc-800"
            >
              {[
                { label: 'COMMERCIAL WORKS', sub: '01 FEATURED TIMEPIECES' },
                { label: 'PERSONAL WORKS', sub: '02 MEN & WOMEN VAULT' },
                { label: 'SHOP', sub: '03 FUTURISTIC SMARTWATCHES' },
                { label: 'ABOUT', sub: '04 GENEVA STEEL HOROLOGY' },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.15 }}
                  className="group cursor-pointer flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                >
                  <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-serif tracking-tight text-white group-hover:text-slate-200 transition-colors uppercase bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-white to-slate-400">
                    {item.label}
                  </span>
                  <span className="text-xs font-mono tracking-widest text-zinc-400 group-hover:text-slate-300 uppercase">
                    / {item.sub}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Phase 4: Final Logo Assembly */}
          {phase === 'assembly' && (
            <motion.div
              key="assembly-logo"
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5 }}
              className="relative z-30 text-center space-y-6 mt-12 bg-black/70 backdrop-blur-md px-10 py-8 rounded-3xl border border-zinc-700/80 shadow-2xl"
            >
              <h1 className="text-4xl sm:text-7xl font-extrabold tracking-[0.3em] font-serif uppercase text-white bg-clip-text text-transparent bg-gradient-to-b from-slate-100 via-white to-slate-400 drop-shadow-[0_20px_40px_rgba(255,255,255,0.2)]">
                MONOCHROME SONS
              </h1>
              <p className="text-xs sm:text-sm font-mono tracking-[0.5em] text-slate-300 uppercase">
                GENEVA &bull; FORGED IN SHARP METALLIC STEEL &bull; EST. 2026
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM FOOTER BAR */}
      <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-800/80 pt-4 text-[10px] font-mono tracking-[0.3em] text-zinc-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#FFFFFF] animate-pulse" />
          <span>CINEMATIC VAULT REVEAL &bull; 10 SECONDS EXPERIENCE</span>
        </div>

        {/* 30-Second Metallic Progress Bar */}
        <div className="w-full sm:w-64 h-[3px] bg-zinc-800/90 rounded-full overflow-hidden border border-zinc-700/50">
          <div
            className="h-full bg-gradient-to-r from-slate-600 via-slate-200 to-white transition-all duration-100 shadow-[0_0_10px_#FFFFFF]"
            style={{ width: `${loadingPercent}%` }}
          />
        </div>

        <div className="text-zinc-400">
          TIME REMAINING: <span className="text-white font-bold">{secondsLeft}S</span>
        </div>
      </div>
    </motion.div>
  );
};
