import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('cursor-pointer'))
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <>
      {/* Specular Ambient Metallic Sharp Steel Halo */}
      <div
        className="fixed z-[999] pointer-events-none rounded-full transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: isPointer ? '48px' : '28px',
          height: isPointer ? '48px' : '28px',
          background: isPointer
            ? 'radial-gradient(circle, rgba(241,245,249,0.3) 0%, rgba(241,245,249,0) 70%)'
            : 'radial-gradient(circle, rgba(148,163,184,0.18) 0%, rgba(148,163,184,0) 70%)',
          border: isPointer
            ? '1px solid rgba(255,255,255,0.7)'
            : '1px solid rgba(203,213,225,0.3)',
          boxShadow: isPointer ? '0 0 20px rgba(255,255,255,0.4)' : 'none',
        }}
      />
      {/* Precision Chrome Silver Dot */}
      <div
        className="fixed z-[1000] pointer-events-none w-1.5 h-1.5 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 hidden md:block shadow-[0_0_10px_rgba(255,255,255,0.9)]"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
    </>
  );
};
