import React, { useEffect, useRef } from 'react';

export const SmokeParticlesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    // Subtle metallic sharp steamy steel, silver, and graphite smoke particles drifting up
    const dustCount = 95;
    const dust = Array.from({ length: dustCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.5,
      vy: -Math.random() * 0.35 - 0.1,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.45 + 0.1,
      type: Math.random() > 0.6 ? 'silver' : Math.random() > 0.3 ? 'steel' : 'gunmetal',
    }));

    let reqId: number;

    const render = () => {
      reqId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      dust.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;

        if (d.y < 0) {
          d.y = height;
          d.x = Math.random() * width;
        }
        if (d.x < 0) d.x = width;
        if (d.x > width) d.x = 0;

        if (d.type === 'silver') ctx.fillStyle = `rgba(241, 245, 249, ${d.alpha})`;
        else if (d.type === 'steel') ctx.fillStyle = `rgba(148, 163, 184, ${d.alpha})`;
        else ctx.fillStyle = `rgba(71, 85, 105, ${d.alpha})`; // Gunmetal / steamy grey

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    render();

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-40" />;
};
