import React, { useRef, useState, useEffect } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
  liftPx?: number;
  glareEffect?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
  id?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4,
  scaleOnHover = 1.01,
  liftPx = -4,
  glareEffect = true,
  style = {},
  onClick,
  id,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [allowMotion, setAllowMotion] = useState(true);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
    transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
  });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAllowMotion(finePointer && !reducedMotion);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

    const rotateY = mouseX * maxTilt * 2;
    const rotateX = -mouseY * maxTilt * 2;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateY(${liftPx}px) scale(${scaleOnHover})`,
      transition: 'transform 0.14s cubic-bezier(0.16, 1, 0.3, 1)',
    });

    if (glareEffect) {
      setGlarePosition({
        x: (mouseX + 0.5) * 100,
        y: (mouseY + 0.5) * 100,
        opacity: 0.22,
      });
    }
  };

  const handleMouseLeave = () => {
    if (!allowMotion) return;
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
        ...style,
        ...(allowMotion ? tiltStyle : {}),
      }}
      className={`relative transform-gpu ${className}`}
    >
      {children}

      {allowMotion && glareEffect && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 overflow-hidden z-20"
          style={{
            opacity: glarePosition.opacity,
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.5) 0%, rgba(56,189,248,0.14) 45%, transparent 75%)`,
          }}
        />
      )}
    </div>
  );
};
